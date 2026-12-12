import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import './styles.css'
import './spatial.css'

const root = document.getElementById('root')
if (!root) throw new Error('The portfolio root element is missing.')

if (root.firstElementChild) {
  hydrateRoot(root, <App />)
} else {
  createRoot(root).render(<App />)
}
