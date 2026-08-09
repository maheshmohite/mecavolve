import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SEO from '../components/ui/SEO'
import PageHero from '../components/ui/PageHero'
import CTABanner from '../components/home/CTABanner'

const serviceTypes = [
  { id: 'mechanical', label: 'Mechanical Design', baseMin: 8000, baseMax: 18000 },
  { id: 'cad', label: '3D CAD Modeling', baseMin: 5000, baseMax: 12000 },
  { id: 'product', label: 'Product Design', baseMin: 10000, baseMax: 22000 },
  { id: 'drawings', label: 'Manufacturing Drawings', baseMin: 2500, baseMax: 7000 },
  { id: 'reverse', label: 'Reverse Engineering', baseMin: 6000, baseMax: 15000 },
  { id: 'assembly', label: 'Assembly Documentation', baseMin: 3000, baseMax: 8000 },
  { id: 'custom', label: 'Custom Solution', baseMin: 8000, baseMax: 20000 },
]

const complexityMultipliers = { simple: 0.7, standard: 1.0, complex: 1.6 }
const timelineMultipliers = { rush: 1.35, standard: 1.0, flexible: 0.88 }
const timelineWeeks = { rush: { simple: 1, standard: 3, complex: 5 }, standard: { simple: 2, standard: 5, complex: 9 }, flexible: { simple: 3, standard: 7, complex: 12 } }

export default function ProjectEstimatorPage() {
  const [service, setService] = useState('mechanical')
  const [complexity, setComplexity] = useState('standard')
  const [parts, setParts] = useState(5)
  const [timeline, setTimeline] = useState('standard')

  const estimate = useMemo(() => {
    const svc = serviceTypes.find((s) => s.id === service)
    const cm = complexityMultipliers[complexity]
    const tm = timelineMultipliers[timeline]
    const partsFactor = 1 + (parts - 1) * 0.06
    const min = Math.round((svc.baseMin * cm * tm * partsFactor) / 100) * 100
    const max = Math.round((svc.baseMax * cm * tm * partsFactor) / 100) * 100
    const weeks = timelineWeeks[timeline][complexity]
    return { min, max, weeks }
  }, [service, complexity, parts, timeline])

  return (
    <>
      <SEO
        title="Project Estimator | Mecavolve Engineering"
        description="Get a preliminary cost and timeline estimate for your mechanical engineering project."
      />
      <PageHero
        eyebrow="Interactive Tool"
        title="Project estimator."
        subtitle="Get a preliminary cost and timeline estimate for your engineering project. Adjust the parameters below to see how scope affects investment."
      />

      <section className="bg-bg py-20">
        <div className="max-w-[860px] mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Controls */}
            <div className="card p-7 space-y-7">
              {/* Service type */}
              <div>
                <label className="text-[0.78rem] font-bold tracking-wider uppercase text-white/60 block mb-2">
                  Service type
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full bg-bg border border-border rounded px-3 py-2.5 text-[0.9rem]
                             text-white focus:outline-none focus:border-accent transition-colors"
                >
                  {serviceTypes.map((s) => (
                    <option key={s.id} value={s.id}>{s.label}</option>
                  ))}
                </select>
              </div>

              {/* Complexity */}
              <div>
                <label className="text-[0.78rem] font-bold tracking-wider uppercase text-white/60 block mb-3">
                  Complexity
                </label>
                <div className="flex gap-2">
                  {['simple', 'standard', 'complex'].map((c) => (
                    <button key={c}
                      onClick={() => setComplexity(c)}
                      className={`flex-1 py-2 rounded text-[0.82rem] font-medium border transition-colors capitalize
                        ${complexity === c
                          ? 'bg-accent text-bg border-accent'
                          : 'bg-bg border-border text-muted hover:border-accent/50'}`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {/* Parts */}
              <div>
                <label className="text-[0.78rem] font-bold tracking-wider uppercase text-white/60 block mb-2">
                  Number of parts / components: <span className="text-accent">{parts}</span>
                </label>
                <input
                  type="range" min={1} max={50} value={parts}
                  onChange={(e) => setParts(Number(e.target.value))}
                  className="w-full accent-accent"
                />
                <div className="flex justify-between text-[0.72rem] text-muted mt-1">
                  <span>1</span><span>50</span>
                </div>
              </div>

              {/* Timeline preference */}
              <div>
                <label className="text-[0.78rem] font-bold tracking-wider uppercase text-white/60 block mb-3">
                  Timeline preference
                </label>
                <div className="flex flex-col gap-2">
                  {[
                    { id: 'rush', label: 'Rush (expedited)' },
                    { id: 'standard', label: 'Standard' },
                    { id: 'flexible', label: 'Flexible (cost-optimized)' },
                  ].map((t) => (
                    <button key={t.id}
                      onClick={() => setTimeline(t.id)}
                      className={`py-2 px-3 rounded text-[0.85rem] text-left border transition-colors
                        ${timeline === t.id
                          ? 'bg-accent/10 border-accent text-white'
                          : 'border-border text-muted hover:border-accent/40'}`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Estimate output */}
            <div className="flex flex-col gap-4">
              <div className="card p-7 flex-1">
                <p className="text-[0.78rem] font-bold tracking-wider uppercase text-white/50 mb-6">
                  Preliminary Estimate
                </p>
                <div className="mb-6">
                  <p className="text-[0.82rem] text-muted mb-1">Estimated cost range</p>
                  <p className="text-[2rem] font-bold text-white leading-none">
                    ${estimate.min.toLocaleString()} – ${estimate.max.toLocaleString()}
                  </p>
                </div>
                <div className="border-t border-border pt-5">
                  <p className="text-[0.82rem] text-muted mb-1">Estimated timeline</p>
                  <p className="text-[1.6rem] font-bold text-white">{estimate.weeks} weeks</p>
                </div>
              </div>

              <div className="card p-5">
                <p className="text-[0.8rem] text-muted leading-relaxed mb-4">
                  This is a preliminary estimate based on typical project parameters. Actual cost and timeline are confirmed after a detailed scoping review. Rush projects may have limited availability.
                </p>
                <Link to="/contact"
                  className="btn btn-accent w-full text-center flex items-center justify-center gap-2 py-2.5 text-[0.9rem]">
                  Get a detailed quote <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
