/*
 * ConfirmedPage.jsx
 * The confirmation screen shown after a booking is made.
 *
 * Written with help from Claude (Anthropic).
 */
import { Link, useLocation } from 'react-router-dom'
import { stayMinutes, tablesUsedBy } from '../utils/availability.js'
import { formatTime, formatDate } from '../utils/time.js'

function ConfirmedPage() {
  const location = useLocation()
  const booking = location.state?.booking

  if (!booking) {
    return (
      <section>
        <p>There's no reservation to show yet.</p>
        <Link to="/book" className="mt-4 inline-block rounded-full bg-red-300 px-6 py-2">
          Book a Table
        </Link>
      </section>
    )
  }

  const endTime = booking.time + stayMinutes(booking.guests)
  const numbers = tablesUsedBy(booking.tableId).map((t) => t.slice(1))
  const tableLabel = (numbers.length === 1 ? 'Table ' : 'Tables ') + numbers.join(' + ')

  return (
    <section className="rounded-lg bg-gray-100 p-6 text-center">
      <h1 className="text-3xl italic">You got the table!</h1>
      <p className="mt-2 italic text-gray-600">Reservation confirmed for:</p>
      <p className="mt-4 text-2xl">{booking.name}, party of {booking.guests}</p>
      <p className="mt-2 text-2xl">{formatDate(booking.date)}</p>
      <p className="mt-2 text-2xl">
        {formatTime(booking.time)} to {formatTime(endTime)}
      </p>
      <p className="mt-2 text-lg text-gray-700">{tableLabel}</p>
      <Link to="/" className="mt-6 inline-block rounded-full bg-red-300 px-6 py-2">
        Back to Home
      </Link>
    </section>
  )
}

export default ConfirmedPage
