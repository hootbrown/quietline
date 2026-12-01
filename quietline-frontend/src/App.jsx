/*
 * App.jsx
 * The app's layout: the header on every page, plus the routes that
 * decide which page shows for each URL.
 *
 * Written with help from Claude (Anthropic).
 */
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import RestaurantPage from './pages/RestaurantPage.jsx'
import BookPage from './pages/BookPage.jsx'
import TablePage from './pages/TablePage.jsx'
import ConfirmedPage from './pages/ConfirmedPage.jsx'
import MyReservationsPage from './pages/MyReservationsPage.jsx'
import StaffPage from './pages/StaffPage.jsx'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="mx-auto max-w-md p-4">
        {/* Only the Route whose path matches the URL gets shown */}
        <Routes>
          <Route path="/" element={<RestaurantPage />} />
          <Route path="/book" element={<BookPage />} />
          <Route path="/table" element={<TablePage />} />
          <Route path="/confirmed" element={<ConfirmedPage />} />
          <Route path="/my-reservations" element={<MyReservationsPage />} />
          <Route path="/staff" element={<StaffPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
