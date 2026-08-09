import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { testimonials } from '../../data/siteData'

export default function Testimonials() {
  return (
    <section className="bg-bg py-20 md:py-24">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="text-center mb-12">
          <p className="section-eyebrow">Client feedback</p>
          <h2 className="section-title">What our clients say.</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="card p-7 flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={13} className="fill-accent text-accent" />
                ))}
              </div>

              <blockquote className="text-[0.88rem] text-muted leading-relaxed flex-1 mb-6">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-bg border border-border flex items-center
                                justify-center text-[0.75rem] font-bold text-accent flex-shrink-0">
                  {t.initials}
                </div>
                <div>
                  <p className="text-[0.87rem] font-semibold text-white">{t.name}</p>
                  <p className="text-[0.78rem] text-muted">{t.role} — {t.company} {t.flag}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
