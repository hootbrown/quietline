/*
 * floorPlan.js
 * Placibo's tables and where they sit on the floor plan.
 *
 * x, y, w and h are percentages of the floor plan box, so the plan
 * scales to any screen size. Positions come from my original sketch of the room.
 * seats is the normal number of chairs; maxSeats counts the extra chair
 * a 4-top can take.
 *
 * Written with help from Claude (Anthropic).
 */
export const tables = [
  { id: 'T1', seats: 4, maxSeats: 5, x: 2, y: 64, w: 16, h: 16 },
  { id: 'T2', seats: 4, maxSeats: 5, x: 4, y: 34, w: 14, h: 18 },
  { id: 'T3', seats: 4, maxSeats: 5, x: 8, y: 8, w: 13, h: 16 },
  { id: 'T4', seats: 6, maxSeats: 6, x: 27, y: 6, w: 13, h: 27 },
  { id: 'T5', seats: 6, maxSeats: 6, x: 50, y: 5, w: 13, h: 25 },
  { id: 'T6', seats: 4, maxSeats: 5, x: 73, y: 6, w: 13, h: 17 },
  { id: 'T7', seats: 4, maxSeats: 5, x: 84, y: 25, w: 12, h: 15 },
  { id: 'T8', seats: 2, maxSeats: 2, x: 82, y: 47, w: 10, h: 10 },
  { id: 'T9', seats: 4, maxSeats: 5, x: 61, y: 36, w: 12, h: 22 },
  { id: 'T10', seats: 2, maxSeats: 2, x: 33, y: 37, w: 10, h: 9 },
  { id: 'T11', seats: 4, maxSeats: 5, x: 34, y: 49, w: 13, h: 15 },
  { id: 'T12', seats: 2, maxSeats: 2, x: 31, y: 68, w: 8, h: 9 },
  { id: 'T13', seats: 2, maxSeats: 2, x: 45, y: 67, w: 8, h: 9 },
]

// Tables that get pushed together for big parties.
// "uses" lists every table the combo takes out of service.
export const combos = [
  { id: 'C1', uses: ['T4', 'T10'], seats: 8, maxSeats: 8 },
  { id: 'C2', uses: ['T4', 'T10', 'T11'], seats: 10, maxSeats: 11 },
  { id: 'C3', uses: ['T5', 'T9'], seats: 10, maxSeats: 11 },
]

// The bar isn't bookable, but it's drawn so the room looks familiar
export const bar = { x: 19, y: 80, w: 38, h: 20 }
