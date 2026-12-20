import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../../index.css'
import ClubPage from './ClubPage.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ClubPage />
  </StrictMode>,
)
