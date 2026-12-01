import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import OnePage from './pages/OnePage.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main" className="page">
        <Routes>
          {/* All three routes show the same single page. */}
          <Route path="/" element={<OnePage />} />
          <Route path="/about" element={<OnePage />} />
          <Route path="/contact" element={<OnePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  )
}
