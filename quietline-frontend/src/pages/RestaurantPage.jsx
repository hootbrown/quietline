/*
 * RestaurantPage.jsx
 * The restaurant's home page: photo, info, popular menu items and a Book Now button.
 * All of the details come from data/restaurants.js.
 *
 * Written with help from Claude (Anthropic).
 */
import { Link } from 'react-router-dom'
import { restaurants } from '../data/restaurants.js'

function RestaurantPage() {
  // Only one restaurant for now, so use the first one in the list
  const restaurant = restaurants[0]

  return (
    <section>
      {/* Show the photo if there is one, otherwise a color banner with the name */}
      {restaurant.photo ? (
                <img
          src={restaurant.photo}
          alt={restaurant.name}
          className="relative left-1/2 -mt-4 h-56 w-screen max-w-none -translate-x-1/2 object-cover"
        />
      ) : (
        <div className="flex h-48 items-center justify-center rounded-lg bg-gradient-to-br from-amber-300 via-orange-500 to-red-700">
          <span className="text-4xl italic text-white drop-shadow">{restaurant.name}</span>
        </div>
      )}

      <h1 className="mt-4 text-2xl font-bold">{restaurant.name}</h1>

      <ul className="mt-2 space-y-1 text-gray-700">
        <li>📍 {restaurant.address}</li>
        <li>📞 {restaurant.phone}</li>
        <li>⭐ {restaurant.rating} · {restaurant.cuisine}</li>
      </ul>

      <div className="mt-6 text-center">
        <Link to="/book" className="inline-block rounded-full bg-red-300 px-8 py-2 text-lg">
          Book Now
        </Link>
      </div>

      <h2 className="mt-8 text-center text-xl italic">Popular Menu Items</h2>
      <ul className="mt-3 rounded-lg bg-gray-100 p-4">
        {/* map() turns each menu item into a list row. key helps React keep track of them */}
        {restaurant.menu.map((item) => (
          <li key={item.name} className="flex justify-between py-1">
            <span>{item.name}</span>
            <span>${item.price}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default RestaurantPage
