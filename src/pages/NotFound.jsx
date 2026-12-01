import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="prose">
      <h1>Page not found</h1>
      <p>That address does not exist. <Link to="/">Go back to the dashboard.</Link></p>
    </section>
  )
}
