export const projects = [
  {
    slug: 'aerospace-lattice-component',
    number: 'SYS-01',
    title: 'Aerospace Lattice Component',
    category: 'Product Development',
    description:
      'A manufacturability-led redesign of a lightweight component using optimized lattice geometry. Reduced material use while preserving structural intent.',
    image: '/images/ef34693cd_generated_image.png',
    tags: ['SolidWorks', 'DFM', 'Lightweight Design'],
    featured: true,
  },
  {
    slug: 'automated-handling-cell',
    number: 'SYS-02',
    title: 'Automated Handling Cell',
    category: 'Machine Design',
    description:
      'Integrated conveyor and robotic handling concept developed for reliable plant-floor throughput. Production-ready assembly documentation and clearer maintenance access.',
    image: '/images/05289687d_generated_image.png',
    tags: ['Machine Design', 'Conveyor Systems', 'Robotics'],
    featured: true,
  },
  {
    slug: 'precision-rotor-assembly',
    number: 'SYS-03',
    title: 'Precision Rotor Assembly',
    category: 'Mechanical Design',
    description:
      'Detailed CAD development and manufacturing drawing package for a high-tolerance rotating assembly. Improved drawing clarity and tolerance communication.',
    image: '/images/ec1ddae67_generated_image.png',
    tags: ['CAD Modelling', 'GD&T', 'Manufacturing Drawings'],
    featured: true,
  },
]

export const featuredProjects = projects.filter((p) => p.featured)
