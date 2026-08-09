import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { featuredProjects } from '../../data/projects'

export default function RecentProjects() {
  return (
    <section className="bg-bg-surface border-y border-border py-20 md:py-24">
      <div className="max-w-[1280px] mx-auto px-6">

        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <p className="section-eyebrow">Selected work</p>
            <h2 className="section-title mb-0">Recent projects.</h2>
          </div>
          <Link to="/portfolio"
            className="text-[0.87rem] text-accent hover:text-accent-dark transition-colors font-medium flex items-center gap-1.5">
            View all projects <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project, i) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="card group overflow-hidden"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <p className="text-[0.72rem] font-bold tracking-[1.8px] uppercase text-accent mb-2">
                  {project.category}
                </p>
                <h3 className="text-[1rem] font-semibold text-white mb-2 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-[0.84rem] text-muted leading-relaxed">
                  {project.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  )
}
