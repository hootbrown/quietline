/*
 * time.js
 * Helpers for showing times. Times are stored as minutes after midnight.
 *
 * Written with help from Claude (Anthropic).
 */

// Turn minutes after midnight into a clock time, for example 1140 -> "7:00 pm"
export function formatTime(minutes) {
  const hour24 = Math.floor(minutes / 60)
  const minute = minutes % 60
  const hour12 = hour24 > 12 ? hour24 - 12 : hour24
  const amPm = hour24 >= 12 ? 'pm' : 'am'
  return hour12 + ':' + String(minute).padStart(2, '0') + ' ' + amPm
}

// Turn "2026-12-02" into "Wed, Dec 2"
export function formatDate(dateString) {
  // Adding T00:00 makes JavaScript read the date in local time, not UTC
  const date = new Date(dateString + 'T00:00')
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
}
