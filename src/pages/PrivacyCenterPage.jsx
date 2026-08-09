import { motion } from 'framer-motion'
import { Shield } from 'lucide-react'
import SEO from '../components/ui/SEO'
import PageHero from '../components/ui/PageHero'
import CTABanner from '../components/home/CTABanner'

const protocols = [
  { title: 'NDA-First Engagement', desc: 'A mutual non-disclosure agreement is available at the point of project intake. Both parties agree to protect confidential information before any technical details are shared.' },
  { title: 'Access-Controlled Systems', desc: 'All project files, CAD models, and documentation are stored in access-controlled environments. Only authorized engineering team members can view or modify client deliverables.' },
  { title: 'Data Segregation', desc: 'Client data is logically segregated. Your designs, drawings, and project information are never shared with, or accessible to, other clients or external parties.' },
  { title: 'Controlled Document Handling', desc: 'Revision-controlled document management ensures full traceability. Every file version is logged, and outdated revisions are archived — never lost or overwritten.' },
  { title: 'Secure File Transfer', desc: 'File delivery uses encrypted channels. We never transmit proprietary engineering files through unsecured email or unencrypted cloud links.' },
  { title: 'Team Training', desc: 'Every team member is trained on data security protocols and confidentiality obligations as part of onboarding, with periodic refreshers.' },
]

const commitments = [
  'Client intellectual property is treated as confidential by default — no exceptions.',
  'Project files are retained per client agreement and securely deleted on request.',
  'No client designs, models, or data are used for marketing without explicit written consent.',
  'Subcontractor access requires signed confidentiality agreements before any data sharing.',
  'Security practices are reviewed and updated regularly to address emerging threats.',
]

export default function PrivacyCenterPage() {
  return (
    <>
      <SEO
        title="Privacy Center | Mecavolve Engineering"
        description="How Mecavolve Engineering protects your IP, project data, and confidential engineering information."
      />
      <PageHero
        eyebrow="Privacy & Security"
        title="Your IP is protected."
        subtitle="Proprietary engineering data is among your most valuable assets. Here's exactly how we protect it — from NDA integration to file handling and access control."
      />

      <section className="bg-bg py-20">
        <div className="max-w-[1280px] mx-auto px-6">
          {/* Security protocols */}
          <div className="mb-20">
            <p className="section-eyebrow">Security Protocols</p>
            <h2 className="section-title mb-10">How we protect your data.</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {protocols.map((p, i) => (
                <motion.div key={p.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                  className="card p-6"
                >
                  <Shield size={18} className="text-accent mb-3" strokeWidth={1.6} />
                  <h3 className="text-[0.97rem] font-semibold text-white mb-2">{p.title}</h3>
                  <p className="text-[0.84rem] text-muted leading-relaxed">{p.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Commitments */}
          <div className="border-t border-border pt-16">
            <h2 className="section-title mb-8">Our data handling commitments.</h2>
            <div className="max-w-[720px] space-y-4">
              {commitments.map((c, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.07 }}
                  className="flex items-start gap-4"
                >
                  <span className="flex-shrink-0 w-7 h-7 rounded bg-accent/10 border border-accent/20
                                   flex items-center justify-center text-[0.75rem] font-bold text-accent">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className="text-[0.9rem] text-muted leading-relaxed pt-0.5">{c}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        heading="Questions about data security?"
        sub="We're transparent about our practices. Reach out before sharing your project details."
      />
    </>
  )
}
