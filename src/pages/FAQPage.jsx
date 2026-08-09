import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import SEO from '../components/ui/SEO'
import PageHero from '../components/ui/PageHero'
import CTABanner from '../components/home/CTABanner'

const faqs = [
  {
    q: 'What engineering services does Mecavolve provide?',
    a: 'We deliver mechanical design engineering, 3D CAD modeling and machine design, product design and development, sheet metal and structural design, reverse engineering, manufacturing and assembly drawings, GD&T implementation, prototyping, plant equipment design, conveyor systems, and custom engineering solutions.',
  },
  {
    q: 'Which industries do you serve?',
    a: 'We serve clients across manufacturing & industrial, automotive, aerospace & defense, energy & power, consumer products, and industrial equipment sectors. If you don\'t see your industry listed, get in touch — we work across many sectors.',
  },
  {
    q: 'How do we start a project?',
    a: 'Submit a project brief through our contact form with your service needs, timeline, budget range, and project details. We\'ll review your requirements and respond within 1–2 business days with a scoping proposal. An NDA is available at the point of intake if required.',
  },
  {
    q: 'Do you sign NDAs?',
    a: 'Yes. A mutual non-disclosure agreement is available at the point of project intake. Both parties agree to protect confidential information before any technical details are shared. We treat all client IP as confidential by default.',
  },
  {
    q: 'What deliverables should we expect?',
    a: 'Depending on the service, deliverables include parametric 3D CAD models (STEP, IGES, native SolidWorks/Inventor), 2D manufacturing drawings (PDF, DXF), assembly drawings, bills of materials (BOM), tolerance analysis reports, and controlled documentation packages. All deliverables are organized for immediate production handoff.',
  },
  {
    q: 'What are typical project timelines?',
    a: 'Simple drawing packages typically take 1–2 weeks. Complex mechanical assemblies range from 4–8 weeks. Full product development engagements can span 8–16 weeks depending on scope. All timelines are confirmed in the written proposal before work begins.',
  },
  {
    q: 'What collaboration models are available?',
    a: 'We work on a project basis for defined-scope engagements, a retainer model for ongoing engineering support, and an embedded partnership model for clients needing long-term integration with their team and workflows.',
  },
  {
    q: 'What CAD platforms do you work with?',
    a: 'Our primary platforms are SolidWorks, Autodesk Inventor, and Fusion 360. We also work with AutoCAD for 2D drafting and legacy drawings. We can deliver files in your preferred format (STEP, IGES, DXF, PDF) and can work within client-specific CAD environments on request.',
  },
  {
    q: 'How is pricing structured?',
    a: 'Fixed-price engagements are standard for clearly defined scope — all deliverables, milestones, and costs are confirmed before work begins. Hourly or retainer pricing is available for open-ended or ongoing support. No hidden fees and no surprises.',
  },
  {
    q: 'How do you handle revisions and feedback?',
    a: 'Every project is structured around defined review gates where you review progress and provide feedback. A set number of revision rounds is included in the project scope. Revisions outside the agreed scope are handled transparently with a change request process.',
  },
]

function FAQItem({ faq, index }) {
  const [open, setOpen] = useState(index === 0)
  return (
    <div className="border-b border-border last:border-0">
      <button
        className="w-full flex items-center justify-between gap-4 py-5 text-left"
        onClick={() => setOpen(!open)}
      >
        <span className="text-[0.97rem] font-medium text-white">{faq.q}</span>
        <ChevronDown
          size={18}
          className={`flex-shrink-0 text-muted transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="text-[0.9rem] text-muted leading-relaxed pb-5">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQPage() {
  return (
    <>
      <SEO
        title="FAQ | Mecavolve Engineering"
        description="Answers to common questions about Mecavolve Engineering — services, timelines, pricing, and collaboration."
      />
      <PageHero
        eyebrow="FAQ / Support"
        title="Answers before you ask."
        subtitle="Common questions about our engineering process, timelines, and collaboration models."
      />

      <section className="bg-bg py-20">
        <div className="max-w-[860px] mx-auto px-6">
          <div className="card px-8">
            {faqs.map((faq, i) => (
              <FAQItem key={i} faq={faq} index={i} />
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
