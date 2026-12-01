/*
 * TablePage.jsx
 * The floor plan, where the guest picks an open table. Taken tables are
 * hatched in red, tables that don't fit the party are faded, and the
 * chosen table is outlined.
 *
 * Written with help from Claude (Anthropic).
 */
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { tables, bar } from '../data/floorPlan.js'
import { sampleReservations } from '../data/sampleReservations.js'
import { choicesFor } from '../utils/availability.js'
import { formatTime, formatDate } from '../utils/time.js'

// Red diagonal stripes for taken tables
const hatched = {
  backgroundImage:
    'repeating-linear-gradient(45deg, #f87171 0, #f87171 4px, #fff 4px, #fff 8px)',
}

function TablePage() {
  const location = useLocation()
  const navigate = useNavigate()
  const booking = location.state?.booking

  // The choice the guest clicked (a table or a combo), or null
  const [selected, setSelected] = useState(null)

  // If someone opens /table directly, there's no booking yet
  if (!booking) {
    return (
      <section>
        <p>Please fill out the booking form first.</p>
        <Link to="/book" className="mt-4 inline-block rounded-full bg-red-300 px-6 py-2">
          Go to Booking
        </Link>
      </section>
    )
  }

  const { busy, choices } = choicesFor(sampleReservations, booking.time, booking.guests)

  // Clicking a table selects the smallest open choice that includes it
  function handleClick(tableId) {
    const choice = choices.find((c) => c.uses.includes(tableId))
    if (choice) {
      setSelected(choice)
    }
  }

  function handleConfirm() {
    navigate('/confirmed', { state: { booking: { ...booking, tableId: selected.id } } })
  }

  // Describe the selection in words, for example "Table 7" or "Tables 4, 10 and 11"
  function describe(choice) {
    const numbers = choice.uses.map((t) => t.slice(1))
    if (numbers.length === 1) {
      return 'Table ' + numbers[0]
    }
    return 'Tables ' + numbers.slice(0, -1).join(', ') + ' and ' + numbers[numbers.length - 1]
  }

  return (
    <section>
      <h1 className="text-2xl font-bold">Choose a Table</h1>
      <p className="mt-1 text-gray-600">
        {formatDate(booking.date)} at {formatTime(booking.time)} · {booking.guests} guests
      </p>

      {choices.length === 0 ? (
        // No open tables: explain what happened and how to fix it
        <div className="mt-6 rounded-lg bg-amber-50 p-4">
          <p className="font-semibold">Sorry, we're full at {formatTime(booking.time)}.</p>
          <p className="mt-1">Try a different time or date.</p>
          <Link to="/book" className="mt-4 inline-block rounded-full bg-red-300 px-6 py-2">
            Change Time
          </Link>
        </div>
      ) : (
        <>
          <p className="mt-3">
            {booking.guests >= 7
              ? 'Tap a table to see which tables we can push together for your party.'
              : 'Tap an open table to choose it.'}
          </p>

          {/* The floor plan. aspect-[4/3] keeps the room's shape on any screen. */}
          <div className="relative mt-3 aspect-[4/3] w-full rounded-lg bg-stone-700">
            {tables.map((t) => {
              const isBusy = busy.has(t.id)
              const isChoice = choices.some((c) => c.uses.includes(t.id))
              const isSelected = selected !== null && selected.uses.includes(t.id)

              let look = 'bg-stone-300 opacity-40'           // doesn't fit this party
              if (isChoice) look = 'bg-stone-100 cursor-pointer hover:bg-white'
              if (isSelected) look = 'bg-indigo-300 ring-4 ring-indigo-500'

              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => handleClick(t.id)}
                  disabled={!isChoice}
                  aria-label={'Table ' + t.id.slice(1) + (isBusy ? ', taken' : '')}
                  className={'absolute flex items-center justify-center rounded text-sm font-bold ' + look}
                  style={{
                    left: t.x + '%',
                    top: t.y + '%',
                    width: t.w + '%',
                    height: t.h + '%',
                    ...(isBusy ? hatched : {}),
                  }}
                >
                  {t.id.slice(1)}
                </button>
              )
            })}

            <div
              className="absolute flex items-center justify-center rounded-t-full bg-stone-500 text-sm text-white"
              style={{ left: bar.x + '%', top: bar.y + '%', width: bar.w + '%', height: bar.h + '%' }}
            >
              Bar
            </div>
          </div>

          {/* A key so guests know what the colors mean */}
          <div className="mt-2 flex gap-4 text-sm text-gray-600">
            <span className="flex items-center gap-1">
              <span className="inline-block h-3 w-3 rounded bg-stone-100 ring-1 ring-gray-400" /> Open
            </span>
            <span className="flex items-center gap-1">
              <span className="inline-block h-3 w-3 rounded" style={hatched} /> Taken
            </span>
            <span className="flex items-center gap-1">
              <span className="inline-block h-3 w-3 rounded bg-indigo-300" /> Your pick
            </span>
          </div>

          <p className="mt-4 text-center text-lg">
            {selected ? describe(selected) + ' selected' : 'No table selected yet'}
          </p>

          <div className="mt-2 text-center">
            <button
              type="button"
              onClick={handleConfirm}
              disabled={selected === null}
              className="rounded-full bg-red-300 px-8 py-2 text-lg disabled:opacity-40"
            >
              Confirm
            </button>
          </div>
        </>
      )}
    </section>
  )
}

export default TablePage
