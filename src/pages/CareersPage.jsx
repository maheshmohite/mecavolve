import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { MapPin, Briefcase, ArrowRight } from 'lucide-react'
import SEO from '../components/ui/SEO'
import PageHero from '../components/ui/PageHero'
import CTABanner from '../components/home/CTABanner'

const openings = [
  {
    title: 'Senior Mechanical Design Engineer',
    desc: 'Lead complex mechanical design projects from concept to production, including 3D CAD modeling, tolerance analysis, and manufacturing documentation.',
    location: 'Remote / US-East',
    type: 'Full-time',
  },
  {
    title: 'CAD Engineer',
    desc: 'Create parametric CAD models and assemblies, manage revision control, and produce manufacturing drawing packages to ASME Y14.5 standards.',
    location: 'Remote / UK',
    type: 'Full-time',
  },
  {
    title: 'Reverse Engineering Specialist',
    desc: 'Perform 3D scanning, point cloud processing, and parametric model reconstruction for legacy and obsolete components.',
    location: 'Remote / US',
    type: 'Contract',
  },
  {
    title: 'Design Documentation Lead',
    desc: 'Own the creation and management of assembly drawings, BOMs, and controlled documentation packages for multi-component systems.',
    location: 'Remote / Hybrid UK',
    type: 'Full-time',
  },
]

const culture = [
  { title: 'Engineering-First', desc: 'Technical excellence is our north star. We invest in the tools, training, and time needed to do precision work.' },
  { title: 'Work-Life Balance', desc: 'Remote-first, flexible schedules, and respect for personal time. Great engineering happens when engineers are rested.' },
  { title: 'Continuous Learning', desc: 'Annual training budget, certification support, and dedicated time for professional development.' },
  { title: 'Collaborative Culture', desc: 'No silos. Design reviews, knowledge sharing, and peer mentorship are built into how we work every day.' },
]

export default function CareersPage() {
  return (
    <>
      <SEO
        title="Careers | Mecavolve Engineering"
        description="Join the Mecavolve Engineering team — open positions in mechanical design, CAD engineering, and reverse engineering."
      />
      <PageHero
        eyebrow="Careers"
        title="Build your career in precision engineering."
        subtitle="Join a team where technical excellence, manufacturing awareness, and clean documentation are the standard — not the exception."
      />

      <section className="bg-bg py-20">
        <div className="max-w-[1280px] mx-auto px-6">
          {/* Open positions */}
          <div className="mb-20">
            <p className="section-eyebrow">Open Positions</p>
            <h2 className="section-title mb-8">Current openings.</h2>
            <div className="space-y-4">
              {openings.map((job, i) => (
                <motion.div key={job.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                  className="card p-6 flex flex-col sm:flex-row sm:items-center gap-4"
                >
                  <div className="flex-1">
                    <h3 className="text-[1rem] font-semibold text-white mb-1">{job.title}</h3>
                    <p className="text-[0.85rem] text-muted leading-relaxed mb-3">{job.desc}</p>
                    <div className="flex flex-wrap gap-3">
                      <span className="flex items-center gap-1.5 text-[0.78rem] text-muted">
                        <MapPin size={13} className="text-accent" /> {job.location}
                      </span>
                      <span className="flex items-center gap-1.5 text-[0.78rem] text-muted">
                        <Briefcase size={13} className="text-accent" /> {job.type}
                      </span>
                    </div>
                  </div>
                  <Link to="/contact"
                    className="btn btn-outline text-[0.85rem] px-5 py-2 flex-shrink-0 flex items-center gap-1.5">
                    Apply <ArrowRight size={14} />
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Culture */}
          <div className="border-t border-border pt-16">
            <p className="section-eyebrow">Our Culture</p>
            <h2 className="section-title mb-8">What it's like to work here.</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {culture.map((c, i) => (
                <motion.div key={c.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="card p-6"
                >
                  <h3 className="text-[0.97rem] font-semibold text-white mb-2">{c.title}</h3>
                  <p className="text-[0.84rem] text-muted leading-relaxed">{c.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        heading="Don't see your role?"
        sub="Send us your resume and tell us how you'd contribute. We're always looking for exceptional engineers."
      />
    </>
  )
}
