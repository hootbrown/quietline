/*
 * Quietline
 * A reservation app for Placido's Pasta Shop. Guests book a table online
 * instead of calling during service, and staff manage the night's book.
 *
 * Author: Blake Gilmore
 * Created: November 30, 2026
 *
 * Starter code from Vite's React template. Routing setup written with
 * help from Claude (Anthropic); see the AI Use section in README.md.
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* BrowserRouter lets the app change pages based on the URL */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
