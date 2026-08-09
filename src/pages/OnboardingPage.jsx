import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import SEO from '../components/ui/SEO'
import PageHero from '../components/ui/PageHero'
import CTABanner from '../components/home/CTABanner'

const steps = [
  {
    num: '1',
    title: 'Submit Your Brief',
    when: 'Day 0',
    desc: 'Complete the project intake form on our contact page. Include your service needs, timeline, budget range, and project details. Your digital signature secures the submission.',
    note: 'Digital signature & NDA available',
  },
  {
    num: '2',
    title: 'We Review & Scope',
    when: '1–2 business days',
    desc: 'Our engineering team reviews your brief and assesses scope, complexity, and feasibility. We identify the right service and confirm deliverables.',
    note: 'Detailed scope confirmation',
  },
  {
    num: '3',
    title: 'Receive a Proposal',
    when: '2–3 business days',
    desc: 'You receive a written proposal with defined deliverables, timeline, and pricing. No surprises — everything is documented before work begins.',
    note: 'Transparent pricing & timeline',
  },
  {
    num: '4',
    title: 'Design Phase Begins',
    when: 'Project-dependent',
    desc: 'Our engineers begin CAD modeling and design work. You\'re invited to review progress at defined milestones and provide feedback that shapes the outcome.',
    note: 'Milestone-based reviews',
  },
  {
    num: '5',
    title: 'Documentation Delivery',
    when: 'Per project plan',
    desc: 'We produce the full documentation package — manufacturing drawings, assembly docs, BOMs — all organized and ready for production handoff.',
    note: 'Standards-compliant output',
  },
  {
    num: '6',
    title: 'Final Handoff',
    when: 'Project end',
    desc: 'You receive a complete, production-ready engineering package with all files, models, and documentation. Final review and acceptance closes the engagement.',
    note: 'Production-ready package',
  },
]

export default function OnboardingPage() {
  return (
    <>
      <SEO
        title="Client Onboarding | Mecavolve Engineering"
        description="A clear, structured onboarding process — from project brief submission to final delivery of your engineering package."
      />
      <PageHero
        eyebrow="Client Onboarding"
        title="Your journey from request to delivery."
        subtitle="A clear, structured onboarding process that keeps you informed at every stage — from the moment you submit a brief to final delivery of your engineering package."
      />

      <section className="bg-bg py-20">
        <div className="max-w-[860px] mx-auto px-6">
          <div className="space-y-0">
            {steps.map((step, i) => (
              <motion.div key={step.num}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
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
                  <div className="flex items-baseline gap-3 mb-1">
                    <h2 className="text-[1.05rem] font-bold text-white">{step.title}</h2>
                    <span className="text-[0.75rem] text-muted">{step.when}</span>
                  </div>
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
        heading="Ready to begin?"
        sub="The first step takes five minutes. Submit your brief today."
      />
    </>
  )
}
