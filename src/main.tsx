import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('./sw2.js').catch(() => {})
}

createRoot(document.getElementById('root')!).render(
  <StrictMode><App /></StrictMode>,
)
