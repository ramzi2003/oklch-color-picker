import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ColorPicker } from './components/ColorPicker'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ColorPicker />
  </StrictMode>,
)
