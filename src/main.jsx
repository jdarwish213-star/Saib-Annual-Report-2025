import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import "@emran-alhaddad/saudi-riyal-font/index.css";
function setPageScale() {
  const w = document.documentElement.clientWidth; 
  const scale = w >= 1489 && w < 1920 ? w / 1920 : 1;
  document.documentElement.style.setProperty('--page-scale', scale);
}

setPageScale();
window.addEventListener('resize', setPageScale);
createRoot(document.getElementById('root')).render(
  <StrictMode>
      <BrowserRouter>
          <App />
       </BrowserRouter>
  </StrictMode>,
)
