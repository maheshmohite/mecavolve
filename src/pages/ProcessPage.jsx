import { motion } from 'framer-motion'
import SEO from '../components/ui/SEO'
import PageHero from '../components/ui/PageHero'
import CTABanner from '../components/home/CTABanner'

const steps = [
  {
    num: '1',
    title: 'Discovery & Intake',
    desc: 'You submit a project brief through our contact form. We review your requirements, constraints, and objectives to understand the full scope.',
    note: 'NDA available on request',
  },
  {
    num: '2',
    title: 'Scoping & Proposal',
    desc: 'We recommend the right service, define deliverables, and provide a written proposal with timeline and pricing for your approval.',
    note: '1–2 business day response',
  },
  {
    num: '3',
    title: 'Design & Modeling',
    desc: 'Our engineers develop 3D CAD models, iterate on design concepts, and refine the solution based on your feedback at defined review stages.',
    note: 'Iterative review cycles',
  },
  {
    num: '4',
    title: 'Documentation',
    desc: 'We produce manufacturing drawings, assembly documentation, BOMs, and tolerance strategies — all organized for production handoff.',
    note: 'Standards-aligned output',
  },
  {
    num: '5',
    title: 'Delivery',
    desc: 'You receive a complete, production-ready engineering package with all models, drawings, and documentation ready for manufacturing.',
    note: 'Production-ready package',
  },
]

export default function ProcessPage() {
  return (
    <>
      <SEO
        title="Our Process | Mecavolve Engineering"
        description="A clear path from brief to production — how Mecavolve Engineering structures every engagement."
      />
      <PageHero
        eyebrow="How We Work"
        title="A clear path from brief to production."
        subtitle="Every engagement follows a structured process designed to keep you informed, aligned, and confident at every stage."
      />

      <section className="bg-bg py-20">
        <div className="max-w-[860px] mx-auto px-6">
          <div className="space-y-0">
            {steps.map((step, i) => (
              <motion.div key={step.num}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="relative flex gap-8 pb-12 last:pb-0"
              >
                {i < steps.length - 1 && (
                  <div className="absolute left-6 top-14 bottom-0 w-px bg-border" />
                )}
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/10 border border-accent/30
                               flex items-center justify-center text-[0.95rem] font-bold text-accent z-10">
                  {step.num}
                </div>
                <div className="pt-2 flex-1">
                  <h2 className="text-[1.1rem] font-bold text-white mb-2">{step.title}</h2>
                  <p className="text-[0.9rem] text-muted leading-relaxed mb-3">{step.desc}</p>
                  <span className="inline-block text-[0.72rem] font-semibold tracking-wider uppercase
                                   text-accent/70 bg-accent/5 border border-accent/10 px-3 py-1 rounded">
                    {step.note}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        heading="Ready to start the process?"
        sub="Submit your brief and we'll begin with discovery and scoping."
      />
    </>
  )
}
