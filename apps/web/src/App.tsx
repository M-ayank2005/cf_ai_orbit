import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/Dashboard'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/chat" element={<Dashboard />} />
        <Route path="/chat/:id" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
