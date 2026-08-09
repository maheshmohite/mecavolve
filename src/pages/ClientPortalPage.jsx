import { Link } from 'react-router-dom'
import { LayoutDashboard } from 'lucide-react'
import SEO from '../components/ui/SEO'
import PageHero from '../components/ui/PageHero'

export default function ClientPortalPage() {
  return (
    <>
      <SEO
        title="Client Portal | Mecavolve Engineering"
        description="Track the status of your engineering requests and manage your engagement history with Mecavolve."
      />
      <PageHero
        eyebrow="Client Portal"
        title="Your project dashboard."
        subtitle="Track the status of your engineering requests, review project details, and manage your engagement history with Mecavolve."
      />

      <section className="bg-bg py-20">
        <div className="max-w-[640px] mx-auto px-6">
          <div className="card p-12 text-center">
            <LayoutDashboard size={36} className="text-accent/40 mx-auto mb-5" strokeWidth={1.4} />
            <h2 className="text-[1.2rem] font-semibold text-white mb-3">No projects yet</h2>
            <p className="text-muted text-[0.9rem] leading-relaxed mb-7">
              Submit a project brief to get started. Your requests will appear here.
            </p>
            <Link to="/contact" className="btn btn-accent px-8 py-2.5 text-[0.9rem]">
              Start a project
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
