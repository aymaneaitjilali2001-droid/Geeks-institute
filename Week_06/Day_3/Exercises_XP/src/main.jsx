import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// StrictMode removed : in dev it mounts, unmounts and remounts every component,
// which would trigger the componentWillUnmount alert (Exercise 3) on page load
createRoot(document.getElementById('root')).render(<App />)
