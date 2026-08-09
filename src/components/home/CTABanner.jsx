import { Link } from 'react-router-dom'
import AnimatedSection from '../ui/AnimatedSection'
import { companyInfo } from '../../data/siteData'

export default function CTABanner({
  heading = 'Ready to bring your concept to production?',
  sub = "Share your engineering challenge and we'll recommend the right service, scope, and next steps.",
}) {
  return (
    <section className="bg-bg py-20 md:py-24">
      <div className="max-w-[1280px] mx-auto px-6">
        <AnimatedSection>
          <div className="relative rounded-card border border-border bg-bg-surface overflow-hidden px-8 py-14 md:px-16 md:py-20 text-center">
            {/* Glow */}
            <div className="absolute inset-0 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 100%, rgba(0,245,255,0.07) 0%, transparent 70%)' }} />

            <p className="section-eyebrow mb-4">Start a project</p>
            <h2 className="text-[1.9rem] md:text-[2.4rem] font-bold text-white leading-tight mb-4 max-w-[580px] mx-auto">
              {heading}
            </h2>
            <p className="text-muted text-[0.95rem] leading-relaxed mb-8 max-w-[500px] mx-auto">
              {sub}
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/contact" className="btn btn-accent text-[0.95rem] px-8 py-3">
                Start a project
              </Link>
              <Link to="/services" className="btn btn-outline text-[0.95rem] px-8 py-3">
                Explore services
              </Link>
            </div>
            <p className="text-[0.8rem] text-muted/60 mt-5">{companyInfo.email}</p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
