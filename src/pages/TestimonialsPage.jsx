import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import SEO from '../components/ui/SEO'
import PageHero from '../components/ui/PageHero'
import CTABanner from '../components/home/CTABanner'

const testimonials = [
  {
    quote: 'Mecavolve delivered a complete manufacturing drawing package for our conveyor retrofit in under three weeks. The level of detail in their GD&T annotation was exactly what our machine shop needed — zero ambiguity on the floor.',
    name: 'David Chen',
    title: 'Operations Manager, Midwest Food Systems',
    project: 'Conveyor System Redesign',
  },
  {
    quote: 'We needed to reverse-engineer a legacy pump housing with no original drawings. Their 3D scanning and modeling work was precise to within 50 microns. The replacement castings fit perfectly on the first try.',
    name: 'Sarah Mitchell',
    title: 'Maintenance Director, Apex Industrial Pumps',
    project: 'Reverse Engineering',
  },
  {
    quote: 'The topology optimization work on our robotic arm bracket reduced weight by over 50% while maintaining stiffness. That translated directly to improved cycle times on our assembly line.',
    name: 'Marcus Webb',
    title: 'Senior Manufacturing Engineer, Tier 1 Automotive Supplier',
    project: 'Product Design & Development',
  },
  {
    quote: 'What sets Mecavolve apart is their manufacturing awareness. Every design they deliver is actually buildable — they understand what happens on the shop floor, not just in the CAD environment.',
    name: 'Jennifer Park',
    title: 'Engineering Manager, Precision Components Ltd',
    project: 'Mechanical Design Engineering',
  },
  {
    quote: 'Their assembly documentation and BOM management transformed how we handle revisions. What used to take our team days now takes hours because the data is clean and organized.',
    name: 'Robert Hayes',
    title: 'Production Lead, Hayes Manufacturing Group',
    project: 'Assembly Documentation',
  },
  {
    quote: 'From the initial NDA through to final delivery, the process was transparent and professional. They communicated at every stage and delivered exactly what was scoped.',
    name: 'Aisha Rahman',
    title: 'R&D Director, Innovatech Products',
    project: 'Product Design & Development',
  },
]

export default function TestimonialsPage() {
  return (
    <>
      <SEO
        title="Testimonials | Mecavolve Engineering"
        description="What engineering teams across the US and UK say about working with Mecavolve Engineering."
      />
      <PageHero
        eyebrow="Testimonials"
        title="Trusted by engineering teams."
        subtitle="5.0 average rating across all client engagements."
      />

      <section className="bg-bg py-20">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <motion.div key={t.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="card p-7 flex flex-col"
              >
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} size={13} className="text-accent fill-accent" />
                  ))}
                </div>
                <p className="text-[0.88rem] text-muted leading-relaxed mb-6 flex-1">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="border-t border-border pt-4">
                  <p className="text-[0.9rem] font-semibold text-white">{t.name}</p>
                  <p className="text-[0.78rem] text-muted mb-1">{t.title}</p>
                  <span className="text-[0.68rem] font-bold tracking-wider uppercase text-accent/70">
                    {t.project}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        heading="Become our next success story."
        sub="Start a project and experience engineering done right."
      />
    </>
  )
}
