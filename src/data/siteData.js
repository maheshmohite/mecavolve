export const companyInfo = {
  name:    'Mecavolve Engineering',
  tagline: 'Precision engineering, from concept to production.',
  sub:     'Mechanical design, 3D CAD modeling, product development, and manufacturing documentation for engineering teams across the United States and United Kingdom.',
  website: 'www.mecavolve.com',
  phone:   '+1 432 293 7220',
  email:   'services@mecavolve.com',
  address: 'Ganga Trueno Business Park, 2nd Floor, New Airport Road, Viman Nagar, Pune 411014, India',
  markets: ['USA', 'UK'],
  founded: '2020',
  social: {
    linkedin:  '#',
    twitter:   '#',
    instagram: '#',
  },
}

export const stats = [
  { value: '2020',  label: 'Founded' },
  { value: 'US + UK', label: 'Markets served' },
  { value: '12+',   label: 'Core capabilities' },
  { value: '100%',  label: 'Production-focused' },
]

export const capabilities = [
  {
    number: '01',
    title: 'Mechanical Design Engineering',
    description:
      'Concept-to-production mechanical systems engineered for function and manufacturability.',
    link: '/services',
  },
  {
    number: '02',
    title: '3D CAD Modeling & Machine Design',
    description:
      'Parametric models and assemblies built for revision control and downstream use.',
    link: '/services',
  },
  {
    number: '03',
    title: 'Product Design & Development',
    description:
      'Full development cycle support from concept exploration to production-ready design.',
    link: '/services',
  },
  {
    number: '04',
    title: 'Manufacturing Drawings',
    description:
      'Clear, standards-aligned drawings that remove ambiguity from production.',
    link: '/services',
  },
]

export const testimonials = [
  {
    quote:
      'Mecavolve turned our rough concept into a fully manufacturable assembly with tight tolerances. The CAD package they delivered was production-ready with zero revision cycles from our fabricator. Exceptional quality.',
    name: 'James Harrington',
    role: 'Senior Mechanical Engineer',
    company: 'Precision Systems Inc.',
    country: 'USA',
    flag: '🇺🇸',
    initials: 'JH',
    rating: 5,
  },
  {
    quote:
      'We engaged Mecavolve for a complex sheet metal assembly project. Their understanding of GD&T and manufacturing constraints meant the drawings were right first time. Outstanding technical capability and great communication throughout.',
    name: 'Sarah Mitchell',
    role: 'Engineering Director',
    company: 'ProForm Engineering',
    country: 'UK',
    flag: '🇬🇧',
    initials: 'SM',
    rating: 5,
  },
  {
    quote:
      'Mecavolve acted as a true extension of our team. They picked up our existing CAD library, understood our design standards, and delivered a full product development cycle on time. I would not hesitate to use them again.',
    name: 'Robert Sullivan',
    role: 'Product Manager',
    company: 'Nexus Industrial',
    country: 'USA',
    flag: '🇺🇸',
    initials: 'RS',
    rating: 5,
  },
]

export const howItWorks = [
  {
    step: '01',
    title: 'Share Requirements',
    description:
      'Send us your project brief, reference files, or design specifications. We review scope and confirm deliverables.',
  },
  {
    step: '02',
    title: 'Review & Quote',
    description:
      'Receive a clear project plan with milestones and a transparent fixed-price quote within 24 hours.',
  },
  {
    step: '03',
    title: 'Design & Review',
    description:
      'Our engineers execute the work with staged reviews and real-time collaboration via your preferred tools.',
  },
  {
    step: '04',
    title: 'Deliver & Revise',
    description:
      'Final deliverables in your formats. Revisions within scope until you are fully satisfied.',
  },
]

export const industries = [
  { slug: 'industrial-machinery',   title: 'Industrial Machinery',     description: 'Custom machine design and documentation for manufacturers.' },
  { slug: 'aerospace-defence',      title: 'Aerospace & Defence',      description: 'High-tolerance CAD and manufacturing documentation.' },
  { slug: 'oil-gas',                title: 'Oil & Gas',                description: 'Plant equipment, piping, and P&ID drafting.' },
  { slug: 'food-beverage',          title: 'Food & Beverage',          description: 'Hygienic design and processing equipment CAD.' },
  { slug: 'automation-robotics',    title: 'Automation & Robotics',    description: 'Handling systems, conveyors, and robotic cell design.' },
  { slug: 'medical-devices',        title: 'Medical Devices',          description: 'Precision mechanical design for regulated industries.' },
  { slug: 'consumer-products',      title: 'Consumer Products',        description: 'Product design from concept to production-ready drawings.' },
  { slug: 'energy-renewables',      title: 'Energy & Renewables',      description: 'Structural and mechanical design for energy infrastructure.' },
]

export const navServices = [
  {
    group: 'Design & Modeling',
    items: [
      { label: 'Mechanical Design',        slug: 'mechanical-design' },
      { label: '3D CAD & Machine Design',  slug: '3d-cad-machine-design' },
      { label: 'Product Design',           slug: 'product-design' },
    ],
  },
  {
    group: 'Specialist',
    items: [
      { label: 'Sheet Metal & Structural', slug: 'sheet-metal-structural' },
      { label: 'Reverse Engineering',      slug: 'reverse-engineering' },
      { label: 'GD&T Implementation',      slug: 'gdt-implementation' },
      { label: 'Prototyping',              slug: 'prototyping' },
    ],
  },
  {
    group: 'Documentation',
    items: [
      { label: 'Manufacturing Drawings',   slug: 'manufacturing-drawings' },
      { label: 'Assembly Docs',            slug: 'assembly-docs' },
      { label: 'Plant Equipment',          slug: 'plant-equipment' },
      { label: 'Conveyor Systems',         slug: 'conveyor-systems' },
      { label: 'Custom Solutions',         slug: 'custom-solutions' },
    ],
  },
]
