import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './App.css'
import './components/MainLayout.css'
import './components/PageHeader.css'
import './components/SettingPage.css'
import './components/SideBar.css'
import './components/StactCard.css'
import './components/TopBar.css'
import './components/Forms.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
