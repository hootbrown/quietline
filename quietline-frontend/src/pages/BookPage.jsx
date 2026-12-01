/*
 * BookPage.jsx
 * The booking form: date, time, number of guests, name and phone.
 * Checks every field before letting the guest move on to choosing a table.
 *
 * Written with help from Claude (Anthropic).
 */
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { restaurants } from '../data/restaurants.js'

// Turn minutes after midnight into a clock time, for example 1140 -> "7:00 pm"
function formatTime(minutes) {
  const hour24 = Math.floor(minutes / 60)
  const minute = minutes % 60
  const hour12 = hour24 > 12 ? hour24 - 12 : hour24
  const amPm = hour24 >= 12 ? 'pm' : 'am'
  return hour12 + ':' + String(minute).padStart(2, '0') + ' ' + amPm
}

// Today's date as "YYYY-MM-DD", the format a date input uses
function todayString() {
  return new Date().toLocaleDateString('en-CA')
}

function BookPage() {
  const restaurant = restaurants[0]
  const navigate = useNavigate()

  // One piece of state per field. Each starts with a sensible default.
  const [date, setDate] = useState(todayString())
  const [time, setTime] = useState('')
  const [guests, setGuests] = useState(2)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [errors, setErrors] = useState({})

  // Build the list of seating times: 4:30, 4:45, 5:00 ... 8:45
  const times = []
  for (let m = restaurant.firstSeating; m <= restaurant.lastSeating; m += restaurant.slotMinutes) {
    times.push(m)
  }

  // Check every field. Returns an object like { name: 'Please enter your name' }.
  // An empty object means everything is valid.
  function validate() {
    const found = {}

    if (date < todayString()) {
      found.date = 'Please pick today or a future date.'
    }

    if (time === '') {
      found.time = 'Please pick a time.'
    } else if (date === todayString()) {
      const now = new Date()
      const nowMinutes = now.getHours() * 60 + now.getMinutes()
      if (Number(time) <= nowMinutes) {
        found.time = 'That time has already passed today. Please pick a later time.'
      }
    }

    if (name.trim().length < 2) {
      found.name = 'Please enter your name.'
    }

    // Keep only the digits, so "(541) 555-0123" and "541.555.0123" both work
    const digits = phone.replace(/\D/g, '')
    if (digits.length !== 10) {
      found.phone = 'Please enter a 10-digit phone number.'
    }

    return found
  }

  function handleSubmit(event) {
    event.preventDefault()          // stop the browser from reloading the page
    const found = validate()
    setErrors(found)

    // Only move on if there are no errors
    if (Object.keys(found).length === 0) {
      const booking = {
        date,
        time: Number(time),
        guests,
        name: name.trim(),
        phone: phone.replace(/\D/g, ''),
      }
      // Send the booking along to the table page
      navigate('/table', { state: { booking } })
    }
  }

  // Shared look for each label and input
  const labelClass = 'block font-semibold'
  const inputClass = 'mt-1 w-full rounded border border-gray-300 p-2'
  const errorClass = 'mt-1 text-sm text-red-600'

  return (
    <section>
      <h1 className="text-2xl font-bold">Book a Table</h1>
      <p className="mt-1 text-gray-600">
        {restaurant.name} seats guests from {formatTime(restaurant.firstSeating)} to{' '}
        {formatTime(restaurant.lastSeating)}.
      </p>

      {/* noValidate turns off the browser's own pop-ups so our messages show instead */}
      <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-4">
        <div>
          <label htmlFor="date" className={labelClass}>Date</label>
          <input
            id="date"
            type="date"
            min={todayString()}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={inputClass}
          />
          {errors.date && <p className={errorClass}>{errors.date}</p>}
        </div>

        <div>
          <label htmlFor="time" className={labelClass}>Time</label>
          {/* A dropdown means guests can only pick real seating times */}
          <select
            id="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className={inputClass}
          >
            <option value="">Choose a time</option>
            {times.map((m) => (
              <option key={m} value={m}>{formatTime(m)}</option>
            ))}
          </select>
          {errors.time && <p className={errorClass}>{errors.time}</p>}
        </div>

        <div>
          <span className={labelClass}>Number of guests</span>
          <div className="mt-1 flex items-center gap-4">
            {/* The buttons can't go below 1 or above the restaurant's max */}
            <button
              type="button"
              onClick={() => setGuests(guests - 1)}
              disabled={guests <= 1}
              className="h-10 w-10 rounded-full border text-xl disabled:opacity-30"
              aria-label="Fewer guests"
            >
              −
            </button>
            <span className="w-24 text-center text-lg">
              {guests} {guests === 1 ? 'guest' : 'guests'}
            </span>
            <button
              type="button"
              onClick={() => setGuests(guests + 1)}
              disabled={guests >= restaurant.maxGuests}
              className="h-10 w-10 rounded-full border text-xl disabled:opacity-30"
              aria-label="More guests"
            >
              +
            </button>
          </div>
          {guests >= restaurant.maxGuests && (
            <p className="mt-1 text-sm text-gray-600">
              For parties over {restaurant.maxGuests}, please call {restaurant.phone}.
            </p>
          )}
        </div>

        <div>
          <label htmlFor="name" className={labelClass}>Name</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
            autoComplete="name"
          />
          {errors.name && <p className={errorClass}>{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="phone" className={labelClass}>Phone</label>
          <input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(541) 555-0123"
            className={inputClass}
            autoComplete="tel"
          />
          {errors.phone && <p className={errorClass}>{errors.phone}</p>}
        </div>

        <div className="text-center">
          <button type="submit" className="rounded-full bg-red-300 px-8 py-2 text-lg">
            Next: Choose a Table
          </button>
        </div>
      </form>
    </section>
  )
}

export default BookPage
