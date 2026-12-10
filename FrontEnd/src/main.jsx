import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Lablec from './components/Footer.jsx'
import { DarkGreenBackdrop } from './components/DarkGreenBackDrop.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <DarkGreenBackdrop>
     <App />
    <Lablec/>
    </DarkGreenBackdrop>
   
  </StrictMode>,
)
