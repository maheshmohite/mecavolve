import { motion } from 'framer-motion'
import SEO from '../components/ui/SEO'
import PageHero from '../components/ui/PageHero'
import CTABanner from '../components/home/CTABanner'

const team = [
  {
    name: 'James Harrison',
    role: 'Founder & Principal Engineer',
    initials: 'JH',
    bio: '20+ years in mechanical engineering across automotive and industrial sectors. Founded Mecavolve to bring production-focused design expertise to growing engineering teams.',
    skills: ['Mechanical Design', 'GD&T', 'Manufacturing'],
    certs: 'ASME GD&T Certified · Six Sigma Black Belt',
  },
  {
    name: 'Elena Volkov',
    role: 'Senior CAD Engineer',
    initials: 'EV',
    bio: 'Specialist in complex assembly modeling and parametric design. Led CAD standardization initiatives across multiple manufacturing organizations.',
    skills: ['3D CAD Modeling', 'Assembly Design', 'Sheet Metal'],
    certs: 'SolidWorks Certified Professional · CSWE',
  },
  {
    name: 'Michael Okafor',
    role: 'Reverse Engineering Lead',
    initials: 'MO',
    bio: 'Expert in laser scanning, point cloud processing, and scan-to-CAD reconstruction. Has reverse-engineered over 500 legacy components for industrial clients.',
    skills: ['3D Scanning', 'Surface Modeling', 'CMM Inspection'],
    certs: 'Geomagic Certified · GOM Inspect Specialist',
  },
  {
    name: 'Priya Sharma',
    role: 'Design Documentation Manager',
    initials: 'PS',
    bio: 'Owns our drawing standards and documentation workflows. Ensures every deliverable meets ASME Y14.5 and Y14.100 compliance before release.',
    skills: ['Manufacturing Drawings', 'PLM', 'Revision Control'],
    certs: 'ASME Y14.5 Certified · Windchill PLM Certified',
  },
  {
    name: 'David Martinez',
    role: 'Simulation & Analysis Engineer',
    initials: 'DM',
    bio: 'Performs structural, thermal, and modal analysis to validate designs before production. Specializes in lightweighting and design optimization.',
    skills: ['FEA', 'Tolerance Analysis', 'Topology Optimization'],
    certs: 'ANSYS Certified · SolidWorks Simulation Expert',
  },
  {
    name: 'Sophie Chen',
    role: 'Product Design Engineer',
    initials: 'SC',
    bio: 'Leads full-cycle product development from concept exploration to production-ready design. Bridges the gap between industrial design and manufacturing engineering.',
    skills: ['Product Development', 'DFM', 'Prototyping'],
    certs: 'SolidWorks Certified Professional · DFM Specialist',
  },
]

const teamStats = [
  { value: '50+', label: 'Professional certifications' },
  { value: '80+', label: 'Combined years of experience' },
  { value: '500+', label: 'Projects delivered' },
]

export default function TeamPage() {
  return (
    <>
      <SEO
        title="Our Team | Mecavolve Engineering"
        description="Meet the Mecavolve Engineering team — senior mechanical engineers and CAD specialists serving clients across the US and UK."
      />
      <PageHero
        eyebrow="Team Spotlight"
        title="Meet the engineers."
        subtitle="Senior engineering professionals with deep technical expertise, industry certifications, and a shared commitment to precision design."
      />

      <section className="bg-bg py-20">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
            {team.map((member, i) => (
              <motion.div key={member.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="card p-6"
              >
                <div className="w-12 h-12 rounded-full bg-accent/10 border border-accent/30 flex items-center
                                justify-center text-[0.95rem] font-bold text-accent mb-4">
                  {member.initials}
                </div>
                <h3 className="text-[0.97rem] font-semibold text-white mb-0.5">{member.name}</h3>
                <p className="text-[0.78rem] text-accent mb-3">{member.role}</p>
                <p className="text-[0.84rem] text-muted leading-relaxed mb-4">{member.bio}</p>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {member.skills.map((s) => (
                    <span key={s} className="text-[0.7rem] px-2 py-0.5 rounded bg-bg border border-border text-muted">
                      {s}
                    </span>
                  ))}
                </div>
                <p className="text-[0.73rem] text-white/40">{member.certs}</p>
              </motion.div>
            ))}
          </div>

          {/* Stats */}
          <div className="border-t border-border pt-12 grid sm:grid-cols-3 gap-6 text-center">
            {teamStats.map((s, i) => (
              <motion.div key={s.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <p className="text-[2.2rem] font-bold text-white leading-none mb-1">{s.value}</p>
                <p className="text-[0.85rem] text-muted">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
