import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { navServices } from '../../data/siteData'

const solutionsLinks = [
  { label: 'Case Studies',      to: '/case-studies' },
  { label: 'Project Estimator', to: '/project-estimator' },
  { label: 'Client Portal',     to: '/client-portal' },
  { label: 'Client Onboarding', to: '/onboarding' },
]

const companyLinks = [
  { label: 'About Us',          to: '/about' },
  { label: 'Our Process',       to: '/process' },
  { label: 'Industries',        to: '/industries' },
  { label: 'Team',              to: '/team' },
  { label: 'Careers',           to: '/careers' },
  { label: 'Design Philosophy', to: '/philosophy' },
]

const resourcesLinks = [
  { label: 'Resources',             to: '/resources' },
  { label: 'Testimonials',          to: '/testimonials' },
  { label: 'Engineering Standards', to: '/standards' },
  { label: 'Technology Stack',      to: '/tech-stack' },
  { label: 'Privacy Center',        to: '/privacy-center' },
]

const dropdownCls =
  'absolute top-full left-0 mt-2 bg-bg-surface rounded-card ' +
  'border border-border shadow-hover py-2 min-w-[210px] z-[200]'

const dropLinkCls =
  'block px-5 py-2 text-[0.84rem] text-muted hover:text-accent ' +
  'hover:bg-white/[0.04] transition-colors'

export default function Navbar() {
  const [scrolled,      setScrolled]      = useState(false)
  const [megaOpen,      setMegaOpen]      = useState(false)
  const [solutionOpen,  setSolutionOpen]  = useState(false)
  const [companyOpen,   setCompanyOpen]   = useState(false)
  const [resourcesOpen, setResourcesOpen] = useState(false)
  const [mobileOpen,    setMobileOpen]    = useState(false)
  const [mobileSection, setMobileSection] = useState(null)
  const location = useLocation()

  const megaTRef      = useRef(null)
  const solutionTRef  = useRef(null)
  const companyTRef   = useRef(null)
  const resourcesTRef = useRef(null)

  useEffect(() => { setMobileOpen(false); setMobileSection(null) }, [location.pathname])

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const hover = (setter, ref) => ({
    onMouseEnter: () => { clearTimeout(ref.current); setter(true) },
    onMouseLeave: () => { ref.current = setTimeout(() => setter(false), 130) },
  })

  const dropAnim = {
    initial: { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    exit:    { opacity: 0, y: 8 },
    transition: { duration: 0.16, ease: 'easeOut' },
  }

  return (
    <>
      {/* DESKTOP NAVBAR */}
      <header
        className={`sticky top-0 z-[900] bg-bg border-b border-border/60 transition-shadow duration-300
          ${scrolled ? 'shadow-[0_4px_32px_rgba(0,0,0,0.6)]' : ''}`}
      >
        <div className="max-w-[1280px] mx-auto px-6 flex items-center justify-between h-[68px]">

          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <span className="text-[1.35rem] font-bold tracking-tight text-white">
              Meca<span className="text-accent">volve.</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-0.5 flex-1 justify-center">

            <Link to="/" className="nav-link">Home</Link>

            {/* Services mega-menu */}
            <div className="relative" {...hover(setMegaOpen, megaTRef)}>
              <span className="nav-link select-none">
                Services{' '}
                <ChevronDown size={11} strokeWidth={2.5}
                  className={`transition-transform duration-200 ${megaOpen ? 'rotate-180' : ''}`} />
              </span>
              <AnimatePresence>
                {megaOpen && (
                  <motion.div {...dropAnim}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2
                               bg-bg-surface rounded-card border border-border shadow-hover
                               p-7 grid grid-cols-3 gap-x-10 gap-y-4 z-[200] w-[700px]"
                  >
                    {navServices.map((cat) => (
                      <div key={cat.group}>
                        <p className="text-[0.67rem] font-bold tracking-[2px] uppercase
                                      text-accent mb-3 pb-2 border-b border-border">
                          {cat.group}
                        </p>
                        <ul className="space-y-0.5">
                          {cat.items.map((item) => (
                            <li key={item.slug}>
                              <Link
                                to={`/services#${item.slug}`}
                                onClick={() => setMegaOpen(false)}
                                className="block text-[0.83rem] text-muted py-1
                                           hover:text-white hover:pl-1 transition-all duration-150"
                              >
                                {item.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <div className="col-span-3 pt-3 border-t border-border">
                      <Link to="/services"
                        className="text-[0.82rem] font-medium text-accent hover:text-accent-dark transition-colors">
                        View all services →
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Solutions */}
            <div className="relative" {...hover(setSolutionOpen, solutionTRef)}>
              <span className="nav-link select-none">
                Solutions{' '}
                <ChevronDown size={11} strokeWidth={2.5}
                  className={`transition-transform duration-200 ${solutionOpen ? 'rotate-180' : ''}`} />
              </span>
              <AnimatePresence>
                {solutionOpen && (
                  <motion.ul {...dropAnim} className={dropdownCls}>
                    {solutionsLinks.map((l) => (
                      <li key={l.to}><Link to={l.to} className={dropLinkCls}>{l.label}</Link></li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>

            <Link to="/portfolio" className="nav-link">Portfolio</Link>

            {/* Company */}
            <div className="relative" {...hover(setCompanyOpen, companyTRef)}>
              <span className="nav-link select-none">
                Company{' '}
                <ChevronDown size={11} strokeWidth={2.5}
                  className={`transition-transform duration-200 ${companyOpen ? 'rotate-180' : ''}`} />
              </span>
              <AnimatePresence>
                {companyOpen && (
                  <motion.ul {...dropAnim} className={dropdownCls}>
                    {companyLinks.map((l) => (
                      <li key={l.to}><Link to={l.to} className={dropLinkCls}>{l.label}</Link></li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>

            {/* Resources */}
            <div className="relative" {...hover(setResourcesOpen, resourcesTRef)}>
              <span className="nav-link select-none">
                Resources{' '}
                <ChevronDown size={11} strokeWidth={2.5}
                  className={`transition-transform duration-200 ${resourcesOpen ? 'rotate-180' : ''}`} />
              </span>
              <AnimatePresence>
                {resourcesOpen && (
                  <motion.ul {...dropAnim} className={dropdownCls}>
                    {resourcesLinks.map((l) => (
                      <li key={l.to}><Link to={l.to} className={dropLinkCls}>{l.label}</Link></li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>

            <Link to="/faq"     className="nav-link">FAQ</Link>
            <Link to="/contact" className="nav-link">Contact</Link>
          </nav>

          {/* CTA */}
          <Link to="/contact"
            className="hidden lg:inline-flex btn btn-accent text-sm flex-shrink-0">
            Start a project
          </Link>

          {/* Hamburger */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-2 text-white/70 hover:text-white"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* MOBILE NAV */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.26 }}
            className="fixed inset-0 z-[800] bg-bg overflow-y-auto"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-border">
              <Link to="/" className="text-[1.2rem] font-bold text-white">
                Meca<span className="text-accent">volve.</span>
              </Link>
              <button onClick={() => setMobileOpen(false)} className="text-white/60 hover:text-white p-1">
                <X size={24} />
              </button>
            </div>

            <nav className="px-4 py-4 space-y-0.5">
              {[
                { label: 'Home',      to: '/' },
                { label: 'Portfolio', to: '/portfolio' },
                { label: 'FAQ',       to: '/faq' },
                { label: 'Contact',   to: '/contact' },
              ].map(({ label, to }) => (
                <Link key={to} to={to}
                  className="block px-4 py-3.5 text-white/80 text-[0.95rem] font-medium
                             rounded hover:bg-white/[0.05] hover:text-white transition-colors">
                  {label}
                </Link>
              ))}

              {[
                { key: 'services',  label: 'Services',  links: navServices.flatMap((c) => c.items.map((i) => ({ label: i.label, to: `/services#${i.slug}` }))) },
                { key: 'solutions', label: 'Solutions', links: solutionsLinks },
                { key: 'company',   label: 'Company',   links: companyLinks },
                { key: 'resources', label: 'Resources', links: resourcesLinks },
              ].map(({ key, label, links }) => (
                <div key={key}>
                  <button
                    onClick={() => setMobileSection(mobileSection === key ? null : key)}
                    className="w-full flex items-center justify-between px-4 py-3.5
                               text-white/80 text-[0.95rem] font-medium rounded
                               hover:bg-white/[0.05] transition-colors"
                  >
                    {label}
                    <ChevronDown size={15}
                      className={`transition-transform duration-200 ${mobileSection === key ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {mobileSection === key && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden pl-4"
                      >
                        {links.map((l) => (
                          <Link key={l.to} to={l.to}
                            className="block px-4 py-2.5 text-[0.84rem] text-muted
                                       hover:text-accent rounded transition-colors">
                            {l.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}

              <div className="pt-5 px-2">
                <Link to="/contact"
                  className="block w-full text-center btn btn-accent text-[0.95rem] py-3.5">
                  Start a project →
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
