/*
 * sampleReservations.js
 * Made-up bookings so the floor plan has some taken tables to show.
 * For now they count for every date. Later, real bookings saved by the
 * app will replace these.
 *
 * time is minutes after midnight (19 * 60 = 7:00 pm).
 * tableId can be a single table (T7) or a combo (C3).
 *
 * Written with help from Claude (Anthropic). Names are made up.
 */
export const sampleReservations = [
  { id: 'R1', name: 'Alvarez', guests: 4, time: 17 * 60 + 30, tableId: 'T1' },
  { id: 'R2', name: 'Brooks', guests: 2, time: 18 * 60, tableId: 'T8' },
  { id: 'R3', name: 'Chen', guests: 5, time: 18 * 60 + 30, tableId: 'T7' },
  { id: 'R4', name: 'Dawson', guests: 10, time: 18 * 60 + 45, tableId: 'C3' },
  { id: 'R5', name: 'Ellis', guests: 2, time: 19 * 60, tableId: 'T12' },
  { id: 'R6', name: 'Foster', guests: 4, time: 19 * 60 + 15, tableId: 'T3' },
  { id: 'R7', name: 'Garcia', guests: 3, time: 20 * 60, tableId: 'T2' },
]
