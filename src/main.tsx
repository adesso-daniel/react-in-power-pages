import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { PagesProvider } from './services/PagesContext.tsx'

createRoot(document.getElementById('hello-world')!).render(
  <StrictMode>
    <PagesProvider>
      <App />
    </PagesProvider>
  </StrictMode>,
)
