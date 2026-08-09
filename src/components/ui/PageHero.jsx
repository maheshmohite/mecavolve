import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

/**
 * Reusable inner-page hero — Mecavolve dark theme.
 */
export default function PageHero({ eyebrow, title, subtitle, breadcrumbs = [] }) {
  return (
    <section className="relative bg-bg-surface border-b border-border overflow-hidden pt-14 pb-12 md:pt-20 md:pb-16">
      <div className="absolute inset-0 bg-grid-overlay pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 relative z-10">
        {/* Breadcrumb */}
        {breadcrumbs.length > 0 && (
          <nav className="flex items-center gap-1.5 mb-6 text-[0.76rem] text-muted/60 flex-wrap">
            <Link to="/" className="hover:text-accent transition-colors">Home</Link>
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <ChevronRight size={11} className="text-muted/40" />
                {crumb.to ? (
                  <Link to={crumb.to} className="hover:text-accent transition-colors">{crumb.label}</Link>
                ) : (
                  <span className="text-muted/80">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}

        <h1 className="text-[2rem] md:text-[2.6rem] lg:text-[3rem] font-bold text-white leading-tight mb-4 max-w-[700px]">
          {title}
        </h1>
        {subtitle && (
          <p className="text-[1rem] text-muted leading-relaxed max-w-[600px]">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
