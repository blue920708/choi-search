import { Route, Routes } from 'react-router-dom'
import SearchPage from './pages/SearchPage.jsx'
import AboutPage from './pages/AboutPage.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<SearchPage />} />
      <Route path="/about" element={<AboutPage />} />
    </Routes>
  )
}

export default App
