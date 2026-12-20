import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../../index.css'
import BreadPage from './BreadPage.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BreadPage />
  </StrictMode>,
)
