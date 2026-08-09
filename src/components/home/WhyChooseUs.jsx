import { motion } from 'framer-motion'
import { stats } from '../../data/siteData'

export default function AboutIntro() {
  return (
    <section className="bg-bg-surface border-y border-border py-20 md:py-24">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-14 items-start">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <p className="section-eyebrow">About Mecavolve</p>
            <h2 className="section-title max-w-[420px]">
              An extension of your engineering team.
            </h2>
            <p className="text-muted text-[0.95rem] leading-relaxed mb-6 max-w-[480px]">
              We transform concepts into practical, manufacturable, and cost-effective engineering
              solutions through technical expertise, innovation, and precision.
            </p>
            <p className="text-muted text-[0.95rem] leading-relaxed max-w-[480px]">
              Whether supporting a single design project or acting as an extended engineering team,
              we deliver reliable, production-ready outcomes that let our clients focus on
              innovation and growth.
            </p>
          </motion.div>

          {/* Right — stats */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="card p-6"
              >
                <p className="text-[1.9rem] font-bold text-white leading-none mb-1">{s.value}</p>
                <p className="text-[0.82rem] text-muted">{s.label}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
