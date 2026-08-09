import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Factory, Car, Plane, Zap, Package, Settings } from 'lucide-react'
import SEO from '../components/ui/SEO'
import PageHero from '../components/ui/PageHero'
import { industries } from '../data/industries'
import CTABanner from '../components/home/CTABanner'

const iconMap = { Factory, Car, Plane, Zap, Package, Settings }

export default function IndustriesPage() {
  return (
    <>
      <SEO
        title="Industries | Mecavolve Engineering"
        description="Mecavolve Engineering delivers precision mechanical design and CAD services across manufacturing, automotive, aerospace, energy, consumer products, and industrial equipment sectors."
      />
      <PageHero
        eyebrow="Industries We Serve"
        title="Engineering across diverse sectors."
        subtitle="From manufacturing floors to aerospace programs, we deliver precision engineering solutions tailored to the demands of each industry."
      />

      <section className="bg-bg py-20">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
            {industries.map((ind, i) => {
              const Icon = iconMap[ind.icon] || Factory
              return (
                <motion.div key={ind.slug}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="card p-6"
                >
                  <Icon size={22} className="text-accent mb-4" strokeWidth={1.5} />
                  <h3 className="text-[0.97rem] font-semibold text-white mb-2">{ind.title}</h3>
                  <p className="text-[0.84rem] text-muted leading-relaxed mb-4">{ind.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {ind.tags.map((tag) => (
                      <span key={tag} className="text-[0.7rem] px-2 py-0.5 rounded bg-bg border border-border text-muted">
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="card p-8 text-center"
          >
            <h3 className="text-[1.1rem] font-semibold text-white mb-2">Don't see your industry?</h3>
            <p className="text-[0.88rem] text-muted mb-5">
              We work across many sectors. Tell us about your project and we'll confirm how we can help.
            </p>
            <Link to="/contact" className="btn btn-accent px-7 py-2.5 text-[0.9rem]">
              Start a project
            </Link>
          </motion.div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
