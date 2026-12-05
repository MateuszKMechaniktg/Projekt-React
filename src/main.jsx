import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

import './global.css'
import { FavoritesProvider } from './context/FavoritesContext.jsx'
import Home from './pages/Home.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <FavoritesProvider>
        <Home />
      </FavoritesProvider>
    </BrowserRouter>
  </StrictMode>
)
