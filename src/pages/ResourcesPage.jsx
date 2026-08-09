import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FileText, CheckSquare, BookOpen, ArrowRight } from 'lucide-react'
import SEO from '../components/ui/SEO'
import PageHero from '../components/ui/PageHero'
import CTABanner from '../components/home/CTABanner'

const categories = [
  {
    group: 'Design Guides',
    icon: FileText,
    items: [
      { type: 'PDF Guide', title: 'GD&T Application Reference', desc: 'A practical guide to applying geometric dimensioning and tolerancing symbols correctly in production drawings.' },
      { type: 'Reference Sheet', title: 'Sheet Metal Bend Allowance Chart', desc: 'Quick-reference tables for bend allowances, K-factors, and deduction values across common materials.' },
      { type: 'White Paper', title: 'Tolerance Stack-Up Methodology', desc: 'Step-by-step methodology for performing worst-case and statistical tolerance stack-up analysis.' },
    ],
  },
  {
    group: 'Engineering Checklists',
    icon: CheckSquare,
    items: [
      { type: 'Checklist', title: 'Manufacturing Drawing Checklist', desc: 'A comprehensive pre-release checklist ensuring all critical dimensions, tolerances, and annotations are present.' },
      { type: 'Checklist', title: 'Design for Manufacturability Audit', desc: 'Evaluate your design against DFM best practices to reduce production cost and complexity.' },
      { type: 'Checklist', title: 'Assembly Documentation Review', desc: 'Verify your assembly drawings and BOMs are complete and production-ready before release.' },
    ],
  },
  {
    group: 'White Papers',
    icon: BookOpen,
    items: [
      { type: 'White Paper', title: 'When to Choose Reverse Engineering', desc: 'A decision framework for determining when reverse engineering is the right approach versus redesign.' },
      { type: 'White Paper', title: 'Material Selection for Washdown Environments', desc: 'Technical comparison of stainless steel grades, coatings, and polymers for food-grade and sanitary applications.' },
      { type: 'White Paper', title: 'Conveyor System Design Principles', desc: 'Engineering principles for sizing, selecting, and configuring conveyor systems for material handling.' },
    ],
  },
]

export default function ResourcesPage() {
  return (
    <>
      <SEO
        title="Resources | Mecavolve Engineering"
        description="Engineering guides, checklists, and white papers for mechanical design, manufacturing documentation, and GD&T."
      />
      <PageHero
        eyebrow="Resources"
        title="Knowledge for engineering teams."
        subtitle="Practical design guides, engineering checklists, and technical white papers to support your mechanical design and CAD workflows."
      />

      <section className="bg-bg py-20">
        <div className="max-w-[1280px] mx-auto px-6 space-y-16">
          {categories.map((cat, ci) => (
            <motion.div key={cat.group}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <cat.icon size={18} className="text-accent" strokeWidth={1.6} />
                <h2 className="text-[1.05rem] font-bold text-white">{cat.group}</h2>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {cat.items.map((item, i) => (
                  <motion.div key={item.title}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: i * 0.06 }}
                    className="card p-6 flex flex-col"
                  >
                    <span className="text-[0.68rem] font-bold tracking-wider uppercase text-accent/70 mb-2">
                      {item.type}
                    </span>
                    <h3 className="text-[0.93rem] font-semibold text-white mb-2">{item.title}</h3>
                    <p className="text-[0.83rem] text-muted leading-relaxed flex-1 mb-4">{item.desc}</p>
                    <Link to="/contact"
                      className="flex items-center gap-1.5 text-[0.82rem] text-accent hover:text-white
                                 transition-colors font-medium mt-auto">
                      Request access <ArrowRight size={13} />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <CTABanner
        heading="Need a resource we don't have?"
        sub="We're always expanding our library. Let us know what would help your team."
      />
    </>
  )
}
