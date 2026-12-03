import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './css/Navbar.css'
import './css/Home.css'
import './css/Login.css'
import App from './App.jsx'
import './css/DealCards.css'
import './css/PopularRestaurants.css'
import './css/KnowMoreAboutUs.css'
import './css/Footer.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
