import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle } from 'lucide-react'
import SEO from '../components/ui/SEO'
import PageHero from '../components/ui/PageHero'
import { serviceCategories } from '../data/services'
import CTABanner from '../components/home/CTABanner'

export default function ServicesPage() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    const id = hash.replace('#', '')
    // Delay to allow DOM and Framer Motion initial render to settle
    const timer = setTimeout(() => {
      const el = document.getElementById(id)
      if (el) {
        const navbarHeight = 80
        const top = el.getBoundingClientRect().top + window.scrollY - navbarHeight - 16
        window.scrollTo({ top, behavior: 'smooth' })
      }
    }, 120)
    return () => clearTimeout(timer)
  }, [hash])

  return (
    <>
      <SEO
        title="Engineering Services | Mecavolve Engineering"
        description="Mechanical design, 3D CAD modeling, product development, sheet metal, reverse engineering, GD&T, manufacturing drawings, and more."
      />
      <PageHero
        eyebrow="Services"
        title="Engineering services tailored to your project."
        subtitle="From initial concept through to production-ready deliverables — we provide the full range of mechanical design and CAD engineering services."
      />

      <section className="bg-bg py-20">
        <div className="max-w-[1280px] mx-auto px-6 space-y-20">
          {serviceCategories.map((cat, catIdx) => (
            <div key={cat.id} id={cat.id}>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
              >
                <p className="section-eyebrow">{catIdx + 1 < 10 ? `0${catIdx + 1}` : catIdx + 1}</p>
                <h2 className="text-[1.7rem] font-bold text-white mb-10">{cat.group}</h2>
              </motion.div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {cat.services.map((svc, i) => (
                  <motion.div
                    key={svc.slug}
                    id={svc.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className="card p-7 flex flex-col"
                  >
                    <h3 className="text-[1.05rem] font-semibold text-white mb-3">{svc.title}</h3>
                    <p className="text-[0.87rem] text-muted leading-relaxed mb-5 flex-1">
                      {svc.description}
                    </p>
                    <ul className="space-y-2 mb-6">
                      {svc.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-[0.83rem] text-muted">
                          <CheckCircle size={13} className="text-accent mt-0.5 flex-shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Link to="/contact"
                      className="flex items-center gap-1.5 text-[0.83rem] text-accent
                                 hover:text-accent-dark transition-colors font-medium mt-auto">
                      Discuss this service <ArrowRight size={13} />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTABanner />
    </>
  )
}
