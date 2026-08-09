import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { capabilities } from '../../data/siteData'

export default function CapabilitiesList() {
  return (
    <section className="bg-bg py-20 md:py-24">
      <div className="max-w-[1280px] mx-auto px-6">

        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <p className="section-eyebrow">Capabilities</p>
            <h2 className="section-title mb-0">What we do.</h2>
          </div>
          <Link to="/services"
            className="text-[0.87rem] text-accent hover:text-accent-dark transition-colors font-medium flex items-center gap-1.5">
            View all services <ArrowRight size={14} />
          </Link>
        </div>

        <div className="divide-y divide-border border-y border-border">
          {capabilities.map((cap, i) => (
            <motion.div
              key={cap.number}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
            >
              <Link
                to={cap.link}
                className="flex items-start gap-6 md:gap-10 py-7 group
                           hover:bg-bg-surface/60 px-3 -mx-3 rounded transition-colors duration-200"
              >
                <span className="text-[0.78rem] font-bold text-accent/70 tracking-widest pt-1 flex-shrink-0 w-8">
                  {cap.number}
                </span>
                <div className="flex-1 min-w-0">
                  <h3 className="text-[1.1rem] font-semibold text-white mb-1.5 group-hover:text-accent transition-colors">
                    {cap.title}
                  </h3>
                  <p className="text-[0.88rem] text-muted leading-relaxed">
                    {cap.description}
                  </p>
                </div>
                <ArrowRight size={17} className="text-muted group-hover:text-accent group-hover:translate-x-1
                             transition-all duration-200 mt-1 flex-shrink-0" />
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link to="/services"
            className="text-[0.87rem] text-accent hover:text-accent-dark transition-colors font-medium flex items-center gap-1.5 justify-center">
            View all services <ArrowRight size={14} />
          </Link>
        </div>

      </div>
    </section>
  )
}
