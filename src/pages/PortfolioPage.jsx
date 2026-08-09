import { motion } from 'framer-motion'
import SEO from '../components/ui/SEO'
import PageHero from '../components/ui/PageHero'
import { projects } from '../data/projects'
import CTABanner from '../components/home/CTABanner'

export default function PortfolioPage() {
  return (
    <>
      <SEO
        title="Portfolio | Mecavolve Engineering"
        description="Selected mechanical design, CAD modeling, and product development projects delivered for clients in the US and UK."
      />
      <PageHero
        eyebrow="Selected Systems"
        title="Design decisions made visible."
        subtitle="A selection of engineering work delivered across mechanical design, CAD development, product design, and industrial systems."
      />

      <section className="bg-bg py-20">
        <div className="max-w-[1280px] mx-auto px-6 space-y-8">
          {projects.map((project, i) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="card group overflow-hidden grid md:grid-cols-2 gap-0"
            >
              <div className="relative aspect-[4/3] md:aspect-auto overflow-hidden bg-bg-surface">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                {project.number && (
                  <span className="absolute top-4 left-4 text-[0.7rem] font-bold tracking-[2px] uppercase
                                   bg-bg/80 backdrop-blur-sm border border-border px-2.5 py-1 rounded text-white/70">
                    {project.number}
                  </span>
                )}
              </div>

              <div className="p-8 flex flex-col justify-center">
                <p className="text-[0.7rem] font-bold tracking-[2px] uppercase text-accent mb-3">
                  {project.category}
                </p>
                <h2 className="text-[1.2rem] font-bold text-white mb-3 group-hover:text-accent transition-colors">
                  {project.title}
                </h2>
                <p className="text-[0.9rem] text-muted leading-relaxed mb-6">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span key={tag}
                      className="text-[0.72rem] px-2 py-0.5 rounded bg-bg border border-border text-muted">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <CTABanner />
    </>
  )
}
