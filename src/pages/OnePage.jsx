import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Home from './Home.jsx'
import About from './About.jsx'
import Contact from './Contact.jsx'

// Which section each route scrolls to.
const SECTION_FOR_PATH = { '/': 'home', '/about': 'about', '/contact': 'contact' }

// Home, About and Contact all live on this one page.
// The navbar links change the URL and scroll to the matching section.
export default function OnePage() {
  const { pathname } = useLocation()

  useEffect(() => {
    const target = document.getElementById(SECTION_FOR_PATH[pathname] ?? 'home')
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [pathname])

  return (
    <>
      <Home />
      <About />
      <Contact />
    </>
  )
}
