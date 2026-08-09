import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import SEO from '../components/ui/SEO'
import PageHero from '../components/ui/PageHero'
import CTABanner from '../components/home/CTABanner'

const values = [
  { title: 'Precision', desc: 'Every dimension, tolerance, and specification is deliberate and verified.' },
  { title: 'Partnership', desc: 'We act as an extension of your team, invested in your project\'s success.' },
  { title: 'Excellence', desc: 'Production-ready outcomes that meet the highest engineering standards.' },
  { title: 'Innovation', desc: 'Modern tools and methods applied to complex engineering challenges.' },
]

const milestones = [
  { year: '2020', title: 'Founded', desc: 'Mecavolve Engineering established to serve US and UK industrial markets.' },
  { year: '2021', title: 'Expansion', desc: 'Added reverse engineering and GD&T implementation to the service portfolio.' },
  { year: '2023', title: 'Growth', desc: 'Doubled project capacity and added conveyor system design capability.' },
  { year: '2026', title: 'Today', desc: 'Trusted engineering partner across manufacturing, automotive, and aerospace.' },
]

export default function AboutPage() {
  return (
    <>
      <SEO
        title="About Us | Mecavolve Engineering"
        description="Mecavolve Engineering — precision mechanical design and CAD engineering partner for US and UK engineering teams since 2020."
      />
      <PageHero
        eyebrow="About Mecavolve"
        title="Engineering built on precision and trust."
        subtitle="We transform concepts into practical, manufacturable, and cost-effective engineering solutions — serving industrial teams across the United States and United Kingdom since 2020."
      />

      {/* Mission */}
      <section className="bg-bg py-20">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <p className="section-eyebrow">Our Mission</p>
              <h2 className="section-title">Practical engineering that moves ideas to production.</h2>
              <p className="text-muted text-[0.95rem] leading-relaxed mb-4">
                Every project we take on is driven by a simple principle: engineering should solve real problems, not create new ones. We focus on designs that are manufacturable, serviceable, and built to last.
              </p>
              <p className="text-muted text-[0.95rem] leading-relaxed mb-6">
                Whether you need a single drawing package or an embedded engineering partner, we bring the same commitment to precision, clarity, and timely delivery.
              </p>
              <Link to="/contact" className="btn btn-accent text-[0.9rem] px-6 py-2.5">
                Start a project
              </Link>
            </motion.div>

            {/* Values */}
            <div>
              <p className="section-eyebrow">What We Value</p>
              <h2 className="section-title mb-6">Principles that guide every project.</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {values.map((v, i) => (
                  <motion.div key={v.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className="card p-5"
                  >
                    <h3 className="text-[0.97rem] font-semibold text-white mb-2">{v.title}</h3>
                    <p className="text-[0.84rem] text-muted leading-relaxed">{v.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="border-t border-border pt-16">
            <p className="section-eyebrow">Our Journey</p>
            <h2 className="section-title mb-12">Milestones along the way.</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {milestones.map((m, i) => (
                <motion.div key={m.year}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="card p-6"
                >
                  <p className="text-[1.6rem] font-bold text-accent leading-none mb-1">{m.year}</p>
                  <h3 className="text-[0.97rem] font-semibold text-white mb-2">{m.title}</h3>
                  <p className="text-[0.84rem] text-muted leading-relaxed">{m.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
