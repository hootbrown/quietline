"""Try a few booking requests against the test night."""
from data_loader import load_data
from scheduler import find_table, slot_to_time


def try_booking(tables, combinations, reservations, party_size, earliest, latest):
    print("Party of", party_size, "between", slot_to_time(earliest), "and", slot_to_time(latest))
    answer = find_table(tables, combinations, reservations, party_size, earliest, latest)
    if answer["status"] == "sat":
        print("  Booked:", answer["table_id"], "at", answer["time"])
    elif answer["status"] == "unsat":
        print("  No table. Conflicting rules:", ", ".join(answer["conflicts"]))
    else:
        print("  The solver gave up:", answer["reason"])


def main():
    tables, combinations, reservations = load_data("Data")
    try_booking(tables, combinations, reservations, 4, 10, 10)    # exactly 7:00
    try_booking(tables, combinations, reservations, 2, 9, 11)     # around 7:00
    try_booking(tables, combinations, reservations, 5, 8, 12)     # 6:30 to 7:30
    try_booking(tables, combinations, reservations, 10, 10, 10)   # big party at 7:00
    try_booking(tables, combinations, reservations, 14, 10, 10)   # too big for any table


main()
