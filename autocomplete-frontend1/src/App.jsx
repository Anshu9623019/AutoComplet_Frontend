import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        {/* Future routes go here:
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/trending"  element={<Trending />} />
        */}
      </Routes>
    </BrowserRouter>
  )
}
