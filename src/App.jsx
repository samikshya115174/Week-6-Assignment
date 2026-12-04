// Import Route and Routes from React Router to define the application's navigation paths.
import { Route, Routes } from 'react-router-dom'

// Import the Navbar component displayed at the top of the application.
import Navbar from './components/Navbar.jsx'

// Import page components for different sections of the application.
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'

// Main App component that manages the application's layout and routing.
export default function App() {
  return (
    <>
      {/* Provides a skip link for keyboard users to jump directly to the main content. */}
      <a className="skip-link" href="#main">Skip to content</a>

      {/* Displays the navigation bar on every page. */}
      <Navbar />

      {/* Main content area where the selected page is displayed. */}
      <main id="main" className="page">
        {/* Defines routes for navigating between different pages. */}
        <Routes>
          {/* Displays the Home page when the user visits the root URL. */}
          <Route path="/" element={<Home />} />

          {/* Displays the About page. */}
          <Route path="/about" element={<About />} />

          {/* Displays the Contact page. */}
          <Route path="/contact" element={<Contact />} />

          {/* Displays the NotFound page for any undefined URL. */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  )
}
