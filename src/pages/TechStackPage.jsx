import { motion } from 'framer-motion'
import SEO from '../components/ui/SEO'
import PageHero from '../components/ui/PageHero'
import CTABanner from '../components/home/CTABanner'

const categories = [
  {
    group: '3D CAD & Modeling',
    tools: [
      { initial: 'S', name: 'SolidWorks', desc: 'Primary parametric modeling platform for mechanical assemblies, sheet metal, and welded structures.' },
      { initial: 'A', name: 'Autodesk Inventor', desc: 'Used for complex assembly modeling and integration with Autodesk document workflows.' },
      { initial: 'F', name: 'Fusion 360', desc: 'Cloud-based CAD/CAM for rapid prototyping, generative design exploration, and collaboration.' },
    ],
  },
  {
    group: 'Simulation & Analysis',
    tools: [
      { initial: 'A', name: 'ANSYS Mechanical', desc: 'FEA for structural, thermal, and modal analysis on critical load-bearing components.' },
      { initial: 'S', name: 'SolidWorks Simulation', desc: 'Integrated stress, displacement, and fatigue analysis directly within the CAD environment.' },
      { initial: 'K', name: 'Keyshot', desc: 'Photorealistic rendering for design visualization, client review, and marketing assets.' },
    ],
  },
  {
    group: 'Reverse Engineering',
    tools: [
      { initial: '3', name: '3D Laser Scanning', desc: 'High-accuracy point cloud capture of physical components for digital reconstruction.' },
      { initial: 'G', name: 'Geomagic Design X', desc: 'Scan-to-CAD conversion with parametric feature extraction and surface modeling.' },
      { initial: 'G', name: 'GOM Inspect', desc: '3D inspection and CMM comparison for verifying manufactured parts against design intent.' },
    ],
  },
  {
    group: 'Documentation & Drawing',
    tools: [
      { initial: 'S', name: 'SolidWorks Drawings', desc: 'ASME Y14.5-compliant manufacturing drawings with full GD&T annotation and revision control.' },
      { initial: 'A', name: 'AutoCAD', desc: '2D drafting for legacy drawings, plant layouts, and conveyor system schematics.' },
      { initial: 'W', name: 'Windchill PLM', desc: 'Product lifecycle management for revision control, BOM management, and change tracking.' },
    ],
  },
]

export default function TechStackPage() {
  return (
    <>
      <SEO
        title="Technology Stack | Mecavolve Engineering"
        description="The CAD, simulation, reverse engineering, and documentation software used by Mecavolve Engineering."
      />
      <PageHero
        eyebrow="Technology Stack"
        title="Tools for precision work."
        subtitle="The CAD, simulation, reverse engineering, and documentation software our engineering team uses to deliver production-ready results."
      />

      <section className="bg-bg py-20">
        <div className="max-w-[1280px] mx-auto px-6 space-y-16">
          {categories.map((cat, ci) => (
            <motion.div key={cat.group}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
            >
              <h2 className="text-[1.05rem] font-bold text-white mb-5 pb-3 border-b border-border">
                {cat.group}
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {cat.tools.map((tool, i) => (
                  <motion.div key={tool.name}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: i * 0.06 }}
                    className="card p-5 flex gap-4 items-start"
                  >
                    <div className="flex-shrink-0 w-10 h-10 rounded bg-accent/10 border border-accent/20
                                    flex items-center justify-center text-[0.95rem] font-bold text-accent">
                      {tool.initial}
                    </div>
                    <div>
                      <h3 className="text-[0.92rem] font-semibold text-white mb-1">{tool.name}</h3>
                      <p className="text-[0.82rem] text-muted leading-relaxed">{tool.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <CTABanner
        heading="Need a specific tool or format?"
        sub="We work with client-specific CAD environments and can deliver in your preferred file format."
      />
    </>
  )
}
