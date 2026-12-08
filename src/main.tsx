import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

const root = document.documentElement
root.dataset.theme = 'dark'
root.dataset.density = 'comfortable'
root.dataset.motion = 'full'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
