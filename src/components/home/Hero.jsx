import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="relative bg-bg overflow-hidden min-h-[88vh] flex items-center">
      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid-overlay pointer-events-none" />

      {/* Subtle radial glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 70% 50%, rgba(0,245,255,0.05) 0%, transparent 70%)' }} />

      <div className="max-w-[1280px] mx-auto px-6 py-20 md:py-28 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <p className="section-eyebrow">Engineering Design &amp; CAD Solutions</p>

            <h1 className="text-[2.4rem] sm:text-[3rem] lg:text-[3.4rem] font-bold text-white
                           leading-[1.1] tracking-tight mb-6">
              Precision engineering,{' '}
              <span className="text-gradient">
                from concept<br className="hidden sm:block" /> to production.
              </span>
            </h1>

            <p className="text-[1.05rem] text-muted leading-relaxed mb-10 max-w-[520px]">
              Mechanical design, 3D CAD modeling, product development, and manufacturing
              documentation for engineering teams across the{' '}
              <span className="text-white/80">United States</span> and{' '}
              <span className="text-white/80">United Kingdom.</span>
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="btn btn-accent text-[0.95rem] px-7 py-3 gap-2">
                Start a project <ArrowRight size={16} />
              </Link>
              <Link to="/services" className="btn btn-outline text-[0.95rem] px-7 py-3">
                Explore services
              </Link>
            </div>
          </motion.div>

          {/* Right image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
            className="relative hidden lg:block"
          >
            <div className="rounded-card overflow-hidden border border-border max-w-[500px] ml-auto aspect-square">
              <img
                src="https://media.base44.com/images/public/6a625b181f7efe337d59c866/ec1ddae67_generated_image.png/v1/fill/w_1024,h_1024,al_c,q_90,usm_0.66_1.00_0.01,enc_webp,quality_auto/ec1ddae67_generated_image.webp"
                alt="Precision-engineered mechanical assembly"
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
            <div className="absolute -bottom-3 -right-3 w-24 h-24 border-r-2 border-b-2 border-accent/30 rounded-br-card pointer-events-none" />
            <div className="absolute -top-3 -left-3 w-16 h-16 border-l-2 border-t-2 border-accent/20 rounded-tl-card pointer-events-none" />
          </motion.div>

        </div>
      </div>
    </section>
  )
}
