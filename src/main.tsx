import '@fontsource/fusion-pixel-12px-proportional-sc/index.css'
import { createRoot } from 'react-dom/client'
import App from './App'

const rootEl = document.getElementById('root')
if (rootEl) createRoot(rootEl).render(<App />)
