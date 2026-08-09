import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import SEO from '../components/ui/SEO'
import PageHero from '../components/ui/PageHero'
import CTABanner from '../components/home/CTABanner'

const caseStudies = [
  {
    sector: 'Manufacturing',
    title: 'Automated Conveyor Redesign for Food Processing Line',
    client: 'Food Processing Manufacturer',
    challenge:
      'A high-throughput food processing facility experienced frequent belt misalignment and product jams on a 40-meter conveyor system, causing 12+ hours of unplanned downtime per week. The existing design lacked proper tensioning controls and used food-grade materials that degraded under daily washdown cycles.',
    solution:
      'Our team reverse-engineered the existing conveyor assembly using 3D scans of critical components, then redesigned the drive and tensioning mechanism with stainless steel food-grade construction. We implemented an auto-tracking belt system with sealed bearings rated for IP69K washdown environments, and produced a complete manufacturing drawing package for the retrofit.',
    outcome:
      'Downtime reduced by 94% (to under 45 minutes per week). Belt replacement interval extended from 3 months to 14 months. The new drawing package enabled in-house maintenance teams to perform all future repairs without external support.',
    tags: ['Reverse Engineering', '3D CAD Modeling', 'Manufacturing Drawings', 'Material Selection'],
  },
  {
    sector: 'Automotive',
    title: 'Lightweight Robotic Arm Bracket for Automotive Assembly',
    client: 'Tier 1 Automotive Supplier',
    challenge:
      'An automotive assembly robot required a mounting bracket that could support 18kg of end-effector payload while fitting within a 120mm envelope. The existing steel bracket weighed 4.2kg and caused cycle-time limitations due to inertia. Weight reduction was critical without sacrificing stiffness or fatigue life.',
    solution:
      'We conducted a topology optimization study on the bracket geometry, transitioning from solid steel to an aluminum lattice structure with reinforced mounting bosses. GD&T was applied to ensure critical bore concentricity within 0.02mm. A full tolerance stack-up analysis was performed to verify assembly compatibility across the robot payload range.',
    outcome:
      'Bracket weight reduced by 58% to 1.8kg. Natural frequency increased by 35%, eliminating resonance issues at operating speed. Cycle time improved by 0.4 seconds per unit, translating to 2,400 additional units per year on a single cell.',
    tags: ['Mechanical Design', 'GD&T Implementation', 'Tolerance Analysis', 'Topology Optimization'],
  },
  {
    sector: 'Industrial Equipment',
    title: 'Reverse Engineering Legacy Pump Housing for Spares Production',
    client: 'Industrial Pump Operator',
    challenge:
      'A critical centrifugal pump had been in service for 22 years with the original manufacturer no longer supporting spare parts. Three pump housings needed replacement castings, but no drawings or CAD models existed. Downtime costs exceeded $8,000 per day per pump.',
    solution:
      'We performed 3D laser scanning of the existing pump housing, capturing internal flow passages and external mounting features to within 0.05mm accuracy. The scan data was converted to a parametric CAD model with proper draft angles and machining allowances for casting. We produced a complete manufacturing drawing set including CMM inspection requirements for the foundry.',
    outcome:
      'Three replacement housings cast and machined within 6 weeks. CMM inspection confirmed all critical dimensions within specification. The digital model now serves as a permanent record, enabling future spares to be produced on demand without re-scanning.',
    tags: ['Reverse Engineering', '3D Scanning', 'Manufacturing Drawings', 'CMM Inspection'],
  },
]

export default function CaseStudiesPage() {
  return (
    <>
      <SEO
        title="Case Studies | Mecavolve Engineering"
        description="Real engineering challenges solved — detailed technical case studies from Mecavolve Engineering across manufacturing, automotive, and industrial sectors."
      />
      <PageHero
        eyebrow="Case Studies"
        title="Real challenges. Engineered solutions."
        subtitle="Detailed technical breakdowns of how we've solved complex engineering problems for clients across manufacturing, automotive, and industrial sectors."
      />

      <section className="bg-bg py-20">
        <div className="max-w-[1280px] mx-auto px-6 space-y-10">
          {caseStudies.map((cs, i) => (
            <motion.div key={cs.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="card p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-[0.7rem] font-bold tracking-[2px] uppercase text-accent">
                  {cs.sector}
                </span>
                <span className="text-border">·</span>
                <span className="text-[0.78rem] text-muted">{cs.client}</span>
              </div>

              <h2 className="text-[1.2rem] font-bold text-white mb-8">{cs.title}</h2>

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div>
                  <p className="text-[0.7rem] font-bold tracking-wider uppercase text-white/50 mb-2">
                    The Challenge
                  </p>
                  <p className="text-[0.87rem] text-muted leading-relaxed">{cs.challenge}</p>
                </div>
                <div>
                  <p className="text-[0.7rem] font-bold tracking-wider uppercase text-white/50 mb-2">
                    Our Solution
                  </p>
                  <p className="text-[0.87rem] text-muted leading-relaxed">{cs.solution}</p>
                </div>
                <div>
                  <p className="text-[0.7rem] font-bold tracking-wider uppercase text-white/50 mb-2">
                    The Outcome
                  </p>
                  <p className="text-[0.87rem] text-muted leading-relaxed">{cs.outcome}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-5 border-t border-border">
                {cs.tags.map((tag) => (
                  <span key={tag}
                    className="text-[0.72rem] px-2.5 py-1 rounded bg-bg border border-border text-muted">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <CTABanner
        heading="Have a challenge of your own?"
        sub="Tell us about it and we'll propose an engineering solution."
      />
    </>
  )
}
