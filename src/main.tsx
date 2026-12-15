import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { MoviesProvider } from './context/MoviesProvider.tsx'
import { ToastProvider } from './context/ToastProvider.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ToastProvider>
        <MoviesProvider>
          <App />
        </MoviesProvider>
      </ToastProvider>
    </BrowserRouter>
  </StrictMode>,
)
