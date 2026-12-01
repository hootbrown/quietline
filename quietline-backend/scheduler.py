"""Quietline's Z3 model: find a table for one new party.

No file loading and no printing here. The data comes in as Python lists,
so later it can come from SQLite instead of CSV files without changing this file.
"""
from z3 import Solver, Optimize, Int, Bool, And, Or, Implies, If, sat, unsat

FIRST_SEATING = 16 * 60 + 30    # 4:30 pm, in minutes after midnight
SLOT_MINUTES = 15
LAST_SLOT = 17                  # 8:45 pm, last seating

GROUP_NAMES = ["domain", "time_window", "capacity", "no_overlap"]


def slot_to_time(slot):
    """Turn a slot number into a clock time, for example 10 -> '7:00'."""
    minutes = FIRST_SEATING + slot * SLOT_MINUTES
    return str(minutes // 60 - 12) + ":" + str(minutes % 60).zfill(2)


def slots_needed(party_size):
    """How many 15-minute slots a party keeps its table."""
    if party_size >= 6:
        return 8      # 2 hours
    return 6          # 1.5 hours


def build_options(tables, combinations):
    """Every way to seat a party: each single table, then each push-together combo.

    Each option knows which physical tables it uses, so a booking on C2
    also blocks T4, T10 and T11.
    """
    options = []
    for table in tables:
        options.append({"id": table["table_id"], "uses": [table["table_id"]],
                        "max_seats": table["max_seats"]})
    for combo in combinations:
        options.append({"id": combo["combo_id"], "uses": combo["tables"],
                        "max_seats": combo["max_seats"]})
    return options


def find_table(tables, combinations, reservations, party_size, earliest_slot, latest_slot):
    """Find a table and time for a new party.

    The guest asks for a range of times, for example 'around 7:00' could be
    slots 9 to 11 (6:45 to 7:15). Z3 picks the table and the exact slot.

    Returns a dictionary:
      {"status": "sat", "table_id": "T7", "slot": 10, "time": "7:00"}
      {"status": "unsat", "conflicts": ["capacity", ...]}
      {"status": "unknown", "reason": "timeout"}
    """
    options = build_options(tables, combinations)
    stay = slots_needed(party_size)

    # Decision variables: which option (index into options) and which slot
    choice = Int("choice")
    slot = Int("slot")

    # Every constraint is stored with its group, so the same list can go
    # into a Solver (to explain conflicts) or an Optimize (to pick the best fit)
    constraints = []

    def add(group, constraint):
        constraints.append((group, constraint))

    # domain: the choice is a real option, and the slot is a real seating time
    add("domain", And(choice >= 0, choice < len(options)))
    add("domain", And(slot >= 0, slot <= LAST_SLOT))

    # time_window: the slot is inside the range the guest asked for
    add("time_window", And(slot >= earliest_slot, slot <= latest_slot))

    # capacity: the option must seat the whole party (extra chair allowed)
    fits = []
    for o in range(len(options)):
        if options[o]["max_seats"] >= party_size:
            fits.append(choice == o)
    add("capacity", Or(fits))

    # no_overlap: if we pick option o, the new party can't overlap any booking
    # that uses one of the same physical tables.
    # Two bookings overlap when each one starts before the other one ends,
    # so "no overlap" means one of them ends before the other starts.
    option_index = {}
    for o in range(len(options)):
        option_index[options[o]["id"]] = o
    for o in range(len(options)):
        for booking in reservations:
            booked = options[option_index[booking["table_id"]]]
            shares_a_table = False
            for t in options[o]["uses"]:
                if t in booked["uses"]:
                    shares_a_table = True
            if shares_a_table:
                start = booking["slot"]
                end = start + slots_needed(booking["party_size"])
                add("no_overlap", Implies(choice == o,
                                          Or(slot + stay <= start, slot >= end)))

    # Step 1: a Solver with tracking flags, to explain why it's impossible
    flags = {}
    for name in GROUP_NAMES:
        flags[name] = Bool(name)
    solver = Solver()
    solver.set("timeout", 5000)
    for group, constraint in constraints:
        solver.add(Implies(flags[group], constraint))
    result = solver.check(list(flags.values()))

    if result == unsat:
        names = [str(flag) for flag in solver.unsat_core()]
        return {"status": "unsat", "conflicts": names}
    if result != sat:
        return {"status": "unknown", "reason": solver.reason_unknown()}

    # Step 2: we know a seat exists, so now find the best one.
    # Best = the smallest table that fits (don't waste a 6-top on a 2-top),
    # then the time closest to the middle of what the guest asked for.
    optimizer = Optimize()
    optimizer.set("timeout", 5000)
    for group, constraint in constraints:
        optimizer.add(constraint)    # every rule is on, no flags needed

    seats_used = 0
    for o in range(len(options)):
        seats_used = If(choice == o, options[o]["max_seats"], seats_used)
    requested = (earliest_slot + latest_slot) // 2
    distance = If(slot >= requested, slot - requested, requested - slot)
    optimizer.minimize(seats_used)     # first priority
    optimizer.minimize(distance)       # second priority

    if optimizer.check() != sat:
        # Fall back to the first answer the Solver found
        model = solver.model()
    else:
        model = optimizer.model()

    chosen = model.eval(choice, model_completion=True).as_long()
    chosen_slot = model.eval(slot, model_completion=True).as_long()
    return {"status": "sat",
            "table_id": options[chosen]["id"],
            "slot": chosen_slot,
            "time": slot_to_time(chosen_slot)}