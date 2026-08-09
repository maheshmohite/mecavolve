import { motion } from 'framer-motion'
import SEO from '../components/ui/SEO'
import PageHero from '../components/ui/PageHero'
import CTABanner from '../components/home/CTABanner'

const principles = [
  {
    title: 'Design for Manufacturability',
    desc: 'Every design decision is evaluated against how it will be made. We optimize geometry, tolerances, and material choices to reduce cost and complexity without sacrificing function.',
  },
  {
    title: 'Tolerance with Intent',
    desc: 'Tolerances are applied functionally, not generically. Each tolerance has a purpose — fit, function, or assembly — and is specified at the loosest level that still meets requirements.',
  },
  {
    title: 'Clarity Over Cleverness',
    desc: 'Drawings and models should be unambiguous. We prioritize clear documentation that any manufacturer can interpret correctly on the first read, eliminating rework and questions.',
  },
  {
    title: 'Iterative Refinement',
    desc: 'Design is iterative by nature. We structure projects around review gates that allow feedback to shape the design without disrupting the timeline.',
  },
  {
    title: 'Standards as Default',
    desc: 'We work to recognized engineering standards — ASME, ISO, ANSI — as the default, not the exception. Compliance is built in from the first sketch.',
  },
  {
    title: 'Validate Before Release',
    desc: 'Simulation, analysis, and verification happen before drawings are released. We identify and resolve issues digitally, not on the shop floor.',
  },
]

const methodology = [
  {
    num: '01',
    title: 'Understand the Function',
    desc: 'Before modeling, we define what the design must do, the loads it carries, the environment it operates in, and the constraints it must satisfy.',
  },
  {
    num: '02',
    title: 'Model with Manufacturing in Mind',
    desc: 'CAD work proceeds with manufacturing processes already considered — draft angles, tool access, material flow, and assembly sequence.',
  },
  {
    num: '03',
    title: 'Apply Functional Tolerancing',
    desc: 'GD&T is applied to control fit and function precisely, with tolerance stack-up analysis verifying that assemblies will work as intended.',
  },
  {
    num: '04',
    title: 'Document for Production',
    desc: 'Drawings, BOMs, and assembly documentation are produced to a standard that leaves no room for interpretation errors on the shop floor.',
  },
]

export default function PhilosophyPage() {
  return (
    <>
      <SEO
        title="Design Philosophy | Mecavolve Engineering"
        description="Engineering with purpose and precision — the principles and methodology behind every Mecavolve project."
      />
      <PageHero
        eyebrow="Design Philosophy"
        title="Engineering with purpose and precision."
        subtitle="Our methodology is built on a simple belief: good engineering is manufacturable, well-documented, and designed to solve real problems efficiently."
      />

      <section className="bg-bg py-20">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="mb-20">
            <p className="section-eyebrow">Core Principles</p>
            <h2 className="section-title mb-10">Principles that guide our work.</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {principles.map((p, i) => (
                <motion.div key={p.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                  className="card p-6"
                >
                  <h3 className="text-[0.97rem] font-semibold text-white mb-2">{p.title}</h3>
                  <p className="text-[0.84rem] text-muted leading-relaxed">{p.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="border-t border-border pt-16">
            <p className="section-eyebrow">Our Methodology</p>
            <h2 className="section-title mb-10">How we approach every design.</h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {methodology.map((m, i) => (
                <motion.div key={m.num}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="card p-6 flex gap-5"
                >
                  <p className="text-[1.6rem] font-bold text-accent/30 leading-none flex-shrink-0 pt-1">
                    {m.num}
                  </p>
                  <div>
                    <h3 className="text-[0.97rem] font-semibold text-white mb-2">{m.title}</h3>
                    <p className="text-[0.84rem] text-muted leading-relaxed">{m.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        heading="Want to see our philosophy in action?"
        sub="Start a project and experience engineering done with intent."
      />
    </>
  )
}
