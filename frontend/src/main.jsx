import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

// Styles : couleurs -> bases -> mise en page -> composants -> pages
import './styles/theme.css'
import './styles/base.css'
import './styles/layout.css'
import './styles/composants.css'
import './styles/pages.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
