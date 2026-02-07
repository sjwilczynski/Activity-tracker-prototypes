import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './index.css'
import Design0 from './designs/design0/Design0'
import Design1 from './designs/design1/Design1'
import Design2 from './designs/design2/Design2'
import Design3 from './designs/design3/Design3'
import Design4 from './designs/design4/Design4'
import Home from './Home'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/0/*" element={<Design0 />} />
        <Route path="/1/*" element={<Design1 />} />
        <Route path="/2/*" element={<Design2 />} />
        <Route path="/3/*" element={<Design3 />} />
        <Route path="/4/*" element={<Design4 />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
