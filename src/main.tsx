import '@fontsource/fusion-pixel-12px-proportional-sc/index.css'
import { createRoot } from 'react-dom/client'
import App from './App'
import { TEXT } from './texts/text'

document.documentElement.style.setProperty('--text-preface', JSON.stringify(TEXT.document.preface))
document.documentElement.style.setProperty('--text-new-year', JSON.stringify(TEXT.document.newYear))

const rootEl = document.getElementById('root')
if (rootEl) createRoot(rootEl).render(<App />)
