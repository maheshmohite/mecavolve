import { Link } from 'react-router-dom'
import SEO from '../components/ui/SEO'

export default function NotFoundPage() {
  return (
    <>
      <SEO title="404 — Page Not Found | Mecavolve Engineering" description="Page not found." />
      <section className="bg-bg min-h-[70vh] flex items-center justify-center px-6">
        <div className="text-center max-w-[480px]">
          <p className="text-[5rem] font-bold text-accent/20 leading-none mb-4">404</p>
          <h1 className="text-[1.6rem] font-bold text-white mb-3">Page not found.</h1>
          <p className="text-muted text-[0.92rem] mb-8">
            The page you are looking for does not exist or has been moved.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/" className="btn btn-accent px-7 py-2.5">Back to home</Link>
            <Link to="/contact" className="btn btn-outline px-7 py-2.5">Contact us</Link>
          </div>
        </div>
      </section>
    </>
  )
}
