import { Route, Routes } from 'react-router-dom'
import PortfolioPage from './pages/PortfolioPage.jsx'
import SearchPage from './pages/SearchPage.jsx'
import AboutPage from './pages/AboutPage.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<PortfolioPage />} />
      <Route path="/portfolio" element={<PortfolioPage />} />
      <Route path="/news" element={<SearchPage />} />
      <Route path="/about" element={<AboutPage />} />
    </Routes>
  )
}

export default App
