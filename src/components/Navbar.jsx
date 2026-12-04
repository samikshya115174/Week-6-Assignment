// Import NavLink from React Router to create navigation links between pages.
import { NavLink } from 'react-router-dom'

// Import the useSettings hook to access and update the application's theme.
import { useSettings } from '../context/SettingsContext.jsx'

// Store the navigation links and their corresponding labels in an array.
const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

// Navbar component that displays navigation links and the theme toggle button.
export default function Navbar() {
  // Get the current theme and the function to update it from the settings context.
  const { theme, setTheme } = useSettings()

  // Determine the next theme based on the current theme.
  const nextTheme = theme === 'dark' ? 'light' : 'dark'

  return (
    // Header section containing the navigation bar.
    <header className="navbar">
      <div className="navbar__inner">

        {/* Brand name that navigates to the Home page. */}
        <NavLink to="/" className="navbar__brand">SkyCast</NavLink>

        {/* Navigation section containing links to different pages. */}
        <nav aria-label="Main">
          <ul className="navbar__links">
            {/* Loop through the LINKS array to display navigation items. */}
            {LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  // Ensures the Home link is active only on the exact root path.
                  end={link.to === '/'}

                  // Apply different CSS classes depending on whether the link is active.
                  className={({ isActive }) => (isActive ? 'navlink is-active' : 'navlink')}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Button to switch between light and dark themes. */}
        <button
          type="button"
          className="button button--ghost"

          // Update the theme when the button is clicked.
          onClick={() => setTheme(nextTheme)}

          // Provides an accessible label describing the next theme.
          aria-label={`Switch to ${nextTheme} mode`}
        >
          {/* Display the opposite theme as the button text. */}
          {theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </button>
      </div>
    </header>
  )
}
