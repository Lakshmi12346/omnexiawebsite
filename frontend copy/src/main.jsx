import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

console.log('React boot')

try {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
} catch (err) {
  console.error('React mount failed:', err)
  const root = document.getElementById('root')
  if (root) root.innerHTML = `\n    <div style="padding:20px; font-family: sans-serif; color: #900;">\n      <h2>App failed to start</h2>\n      <pre style="white-space:pre-wrap">${String(err && err.message ? err.message : err)}</pre>\n    </div>\n  `
}