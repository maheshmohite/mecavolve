import { motion } from 'framer-motion'
import SEO from '../components/ui/SEO'
import PageHero from '../components/ui/PageHero'
import CTABanner from '../components/home/CTABanner'

const standards = [
  { code: 'ISO 9001', title: 'Quality Management Systems', desc: 'Our engineering workflows follow the ISO 9001 framework for quality management, ensuring consistent, traceable, and auditable design processes across all projects.' },
  { code: 'ASME Y14.5', title: 'Geometric Dimensioning & Tolerancing', desc: 'All manufacturing drawings apply ASME Y14.5 GD&T standards, providing unambiguous tolerance definitions that eliminate interpretation errors on the shop floor.' },
  { code: 'ASME Y14.100', title: 'Engineering Drawing Practices', desc: 'Drawing creation follows ASME Y14.100 practices for layout, annotation, revision control, and documentation hierarchy.' },
  { code: 'ISO 8015', title: 'Independence Principle', desc: 'Tolerance analysis applies the ISO 8015 independence principle, separating size and geometric tolerances for precise functional specification.' },
  { code: 'ISO 2768', title: 'General Tolerances', desc: 'General linear and angular tolerances are specified per ISO 2768, with tighter tolerances applied only where functionally required to control cost.' },
  { code: 'ANSI B4.1', title: 'Preferred Limits and Fits', desc: 'Cylindrical fits are specified using ANSI B4.1 preferred limits, ensuring standardization and interchangeability of mating components.' },
]

const protocols = [
  { title: 'Design Review Gates', desc: 'Every project passes through mandatory design review gates before progression, with documented sign-off on functional requirements, DFM compliance, and tolerance analysis.' },
  { title: 'Revision Control', desc: 'All CAD models, drawings, and documentation are maintained under controlled revision management, ensuring full traceability from concept to production release.' },
  { title: 'Drawing Verification', desc: 'A pre-release verification checklist is applied to every drawing package, confirming completeness of views, dimensions, tolerances, and annotations.' },
  { title: 'Supplier Documentation', desc: 'Manufacturing documentation packages include clear specifications for materials, finishes, and inspection requirements, reducing supplier ambiguity and rework.' },
]

export default function StandardsPage() {
  return (
    <>
      <SEO
        title="Engineering Standards | Mecavolve Engineering"
        description="The recognized engineering standards and quality protocols Mecavolve Engineering works to — ISO, ASME, ANSI, and more."
      />
      <PageHero
        eyebrow="Quality & Compliance"
        title="Engineering to recognized standards."
        subtitle="Our design and documentation practices adhere to internationally recognized engineering standards, ensuring your deliverables are manufacturable, traceable, and audit-ready."
      />

      <section className="bg-bg py-20">
        <div className="max-w-[1280px] mx-auto px-6">
          {/* Standards */}
          <div className="mb-20">
            <p className="section-eyebrow">Standards We Follow</p>
            <h2 className="section-title mb-10">Recognized engineering standards.</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {standards.map((s, i) => (
                <motion.div key={s.code}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                  className="card p-6"
                >
                  <p className="text-[0.75rem] font-bold tracking-[2px] uppercase text-accent mb-2">{s.code}</p>
                  <h3 className="text-[0.97rem] font-semibold text-white mb-2">{s.title}</h3>
                  <p className="text-[0.84rem] text-muted leading-relaxed">{s.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Quality protocols */}
          <div className="border-t border-border pt-16">
            <p className="section-eyebrow">Quality Protocols</p>
            <h2 className="section-title mb-10">How we ensure quality on every project.</h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {protocols.map((p, i) => (
                <motion.div key={p.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="card p-6"
                >
                  <h3 className="text-[0.97rem] font-semibold text-white mb-2">{p.title}</h3>
                  <p className="text-[0.84rem] text-muted leading-relaxed">{p.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        heading="Need standards-compliant documentation?"
        sub="We deliver drawing packages that meet the standards your manufacturers and auditors expect."
      />
    </>
  )
}
