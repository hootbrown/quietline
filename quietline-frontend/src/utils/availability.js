/*
 * availability.js
 * Works out which tables are free for a booking. This is the same overlap
 * rule as the Z3 backend: two bookings on the same table clash when each
 * one starts before the other one ends.
 *
 * Written with help from Claude (Anthropic).
 */
import { tables, combos } from '../data/floorPlan.js'

// How long a party keeps its table, in minutes
export function stayMinutes(guests) {
  if (guests >= 6) {
    return 120      // 2 hours
  }
  return 90         // 1.5 hours
}

// Which physical tables a booking uses. A combo uses several tables.
export function tablesUsedBy(tableId) {
  const combo = combos.find((c) => c.id === tableId)
  if (combo) {
    return combo.uses
  }
  return [tableId]
}

// True if two bookings overlap in time
export function overlaps(startA, guestsA, startB, guestsB) {
  const endA = startA + stayMinutes(guestsA)
  const endB = startB + stayMinutes(guestsB)
  return startA < endB && startB < endA
}

// The set of physical tables that are busy for a new booking at this time
export function busyTables(reservations, time, guests) {
  const busy = new Set()
  for (const r of reservations) {
    if (overlaps(time, guests, r.time, r.guests)) {
      for (const t of tablesUsedBy(r.tableId)) {
        busy.add(t)
      }
    }
  }
  return busy
}

// The choices a party can pick from: each choice is a table or a combo.
// Parties of 7 or more need pushed-together tables (combos).
// Smaller parties get single tables that fit them without wasting seats:
// a table can have at most 2 more seats than the party, so a party of 2
// can't take a 6-top.
export function choicesFor(reservations, time, guests) {
  const busy = busyTables(reservations, time, guests)
  const isFree = (choice) => choice.uses.every((t) => !busy.has(t))

  let candidates
  if (guests >= 7) {
    candidates = combos.filter((c) => c.maxSeats >= guests)
  } else {
    candidates = tables
      .filter((t) => t.maxSeats >= guests && t.seats <= guests + 2)
      .map((t) => ({ id: t.id, uses: [t.id], seats: t.seats, maxSeats: t.maxSeats }))
  }

  // Smallest first, so clicking a table picks the snuggest fit
  candidates.sort((a, b) => a.maxSeats - b.maxSeats)
  return { busy, choices: candidates.filter(isFree) }
}
