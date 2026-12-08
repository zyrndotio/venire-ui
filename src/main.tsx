import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { VenireProvider } from './components/retro/VenireProvider'
import './index.css'

document.documentElement.dataset.retroTheme = '90s'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <VenireProvider defaultTheme="90s">
      <App />
    </VenireProvider>
  </StrictMode>,
)
