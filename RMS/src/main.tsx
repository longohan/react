import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'

// Thay thế dòng import cũ bằng dòng này để chỉ định chính xác vị trí file
import './index.css'

import { NextUIProvider } from '@nextui-org/react'
import { BrowserRouter } from 'react-router-dom'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <NextUIProvider>
        <App />
      </NextUIProvider>
    </BrowserRouter>
  </React.StrictMode>,
)