export const serviceCategories = [
  {
    id: 'design-modeling',
    group: 'Design & Modeling',
    services: [
      {
        slug: 'mechanical-design',
        title: 'Mechanical Design',
        icon: 'Cog',
        description:
          'Concept-to-production mechanical systems engineered for function, durability, and manufacturability.',
        features: [
          'Component & assembly design',
          'Design for manufacturing (DFM)',
          'Tolerance & fit analysis',
          'Design modifications & improvements',
          'Mechanism design',
        ],
      },
      {
        slug: '3d-cad-machine-design',
        title: '3D CAD & Machine Design',
        icon: 'Box',
        description:
          'Parametric 3D models and full machine assemblies built for revision control, simulation, and downstream use.',
        features: [
          'Parametric 3D modelling (SolidWorks, CATIA, Inventor)',
          'Machine & equipment design',
          'Full assembly modelling',
          'BOM generation',
          'CAD file migration & translation',
        ],
      },
      {
        slug: 'product-design',
        title: 'Product Design',
        icon: 'Layers',
        description:
          'Full product development cycle support from concept exploration through to production-ready engineering.',
        features: [
          'Concept & industrial design',
          'Design refinement',
          'Design for assembly (DFA)',
          'Prototype-ready engineering',
          'Aesthetic & functional integration',
        ],
      },
    ],
  },
  {
    id: 'specialist',
    group: 'Specialist',
    services: [
      {
        slug: 'sheet-metal-structural',
        title: 'Sheet Metal & Structural',
        icon: 'LayoutTemplate',
        description:
          'Detailed sheet metal fabrication drawings and structural steel design for industrial applications.',
        features: [
          'Sheet metal part & assembly design',
          'Flat pattern & bend allowance',
          'Structural steel detailing',
          'Weld symbol documentation',
          'Fabrication-ready drawings',
        ],
      },
      {
        slug: 'reverse-engineering',
        title: 'Reverse Engineering',
        icon: 'RefreshCw',
        description:
          'Recreate legacy or physical parts as accurate parametric CAD models ready for modification or manufacture.',
        features: [
          'Physical part measurement & modelling',
          'Point cloud to CAD conversion',
          'Legacy drawing digitisation',
          'Scan-to-CAD processing',
          'Design intent reconstruction',
        ],
      },
      {
        slug: 'gdt-implementation',
        title: 'GD&T Implementation',
        icon: 'Target',
        description:
          'Apply Geometric Dimensioning & Tolerancing standards correctly to reduce manufacturing ambiguity.',
        features: [
          'GD&T per ASME Y14.5 & ISO 1101',
          'Datum reference frame setup',
          'Feature control frame application',
          'Drawing review & GD&T audit',
          'Training support',
        ],
      },
      {
        slug: 'prototyping',
        title: 'Prototyping Support',
        icon: 'FlaskConical',
        description:
          'Engineering documentation and design optimisation to take your design from concept to physical prototype.',
        features: [
          '3D print-ready models',
          'CNC machining drawings',
          'Prototype BOM & routing',
          'Design iteration support',
          'Fit & function validation drawings',
        ],
      },
    ],
  },
  {
    id: 'documentation',
    group: 'Documentation',
    services: [
      {
        slug: 'manufacturing-drawings',
        title: 'Manufacturing Drawings',
        icon: 'FileText',
        description:
          'Clear, standards-aligned 2D manufacturing drawings that remove ambiguity from the production floor.',
        features: [
          'Detailed part drawings',
          'Multi-view orthographic projections',
          'Machining & surface finish callouts',
          'Title block & standards compliance',
          'First article inspection support',
        ],
      },
      {
        slug: 'assembly-docs',
        title: 'Assembly Documentation',
        icon: 'GitMerge',
        description:
          'Complete assembly drawing packages including exploded views, BOM, and assembly instructions.',
        features: [
          'Assembly & sub-assembly drawings',
          'Exploded view drawings',
          'Bill of Materials (BOM)',
          'Assembly sequence documentation',
          'Torque & fastener callouts',
        ],
      },
      {
        slug: 'plant-equipment',
        title: 'Plant Equipment Design',
        icon: 'Factory',
        description:
          'Mechanical design and documentation for plant equipment, process machinery, and industrial systems.',
        features: [
          'Process equipment design',
          'Pressure vessel support drawings',
          'Skid & frame design',
          'Equipment layout drawings',
          'As-built documentation',
        ],
      },
      {
        slug: 'conveyor-systems',
        title: 'Conveyor Systems',
        icon: 'ArrowRightLeft',
        description:
          'Custom conveyor system design and engineering documentation for material handling applications.',
        features: [
          'Belt & roller conveyor design',
          'Drive system selection & layout',
          'Structural frame design',
          'Equipment interface drawings',
          'Installation & assembly packages',
        ],
      },
      {
        slug: 'custom-solutions',
        title: 'Custom Solutions',
        icon: 'Wrench',
        description:
          'Bespoke engineering design and documentation services tailored to your specific project requirements.',
        features: [
          'Project scoping & consultation',
          'Multi-discipline engineering support',
          'Standards compliance documentation',
          'Legacy drawing conversion',
          'Ongoing engineering partnership',
        ],
      },
    ],
  },
]

// Flat list for quick lookup
export const services = serviceCategories.flatMap((cat) => cat.services)
