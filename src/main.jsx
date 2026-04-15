
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BroswserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <BroswserRouter>
    <App />
  </BroswserRouter>,
)
