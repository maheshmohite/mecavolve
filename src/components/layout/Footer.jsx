import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Linkedin, Instagram, Twitter } from 'lucide-react'
import { companyInfo } from '../../data/siteData'

const solutionsLinks = [
  { label: 'Case Studies',      to: '/case-studies' },
  { label: 'Project Estimator', to: '/project-estimator' },
  { label: 'Client Portal',     to: '/client-portal' },
  { label: 'Client Onboarding', to: '/onboarding' },
]

const companyLinks = [
  { label: 'About Us',          to: '/about' },
  { label: 'Team',              to: '/team' },
  { label: 'Careers',           to: '/careers' },
  { label: 'Design Philosophy', to: '/philosophy' },
]

const resourcesLinks = [
  { label: 'Guides & White Papers',  to: '/resources' },
  { label: 'Testimonials',           to: '/testimonials' },
  { label: 'Engineering Standards',  to: '/standards' },
  { label: 'Privacy Center',         to: '/privacy-center' },
]

const legalLinks = [
  { label: 'Privacy Policy',     to: '/privacy-policy' },
  { label: 'Terms & Conditions', to: '/terms-and-conditions' },
  { label: 'Disclaimer',         to: '/disclaimer' },
  { label: 'Cookie Policy',      to: '/cookie-policy' },
]

const socials = [
  { Icon: Linkedin,  href: companyInfo.social.linkedin,  label: 'LinkedIn' },
  { Icon: Twitter,   href: companyInfo.social.twitter,   label: 'Twitter' },
  { Icon: Instagram, href: companyInfo.social.instagram, label: 'Instagram' },
]

function FooterCol({ heading, links }) {
  return (
    <div>
      <h5 className="text-[0.7rem] font-bold tracking-[2px] uppercase text-white mb-4">
        {heading}
      </h5>
      <ul className="space-y-2.5">
        {links.map(({ label, to }) => (
          <li key={to}>
            <Link to={to}
              className="text-[0.83rem] text-muted hover:text-accent transition-colors">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="bg-bg-deep border-t border-border text-muted">
      <div className="max-w-[1280px] mx-auto px-6 py-14 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Col 1 — Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-block mb-4">
              <span className="text-[1.25rem] font-bold text-white tracking-tight">
                Meca<span className="text-accent">volve.</span>
              </span>
            </Link>
            <p className="text-[0.84rem] leading-relaxed text-muted mb-2 max-w-[280px]">
              Precision engineering, innovative design, and production-ready solutions for industrial
              teams across the United States and United Kingdom.
            </p>
            <p className="text-[0.8rem] text-muted/70 mb-5">www.mecavolve.com</p>
            <div className="flex gap-2.5">
              {socials.map(({ Icon, href, label }) => (
                <a key={label} href={href} aria-label={label}
                  className="w-8 h-8 rounded bg-bg-surface border border-border flex items-center
                             justify-center hover:border-accent hover:text-accent transition-colors">
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 — Solutions */}
          <FooterCol heading="Solutions" links={solutionsLinks} />

          {/* Col 3 — Company */}
          <FooterCol heading="Company"   links={companyLinks} />

          {/* Col 4 — Resources + Contact */}
          <div>
            <h5 className="text-[0.7rem] font-bold tracking-[2px] uppercase text-white mb-4">
              Resources
            </h5>
            <ul className="space-y-2.5 mb-7">
              {resourcesLinks.map(({ label, to }) => (
                <li key={to}>
                  <Link to={to}
                    className="text-[0.83rem] text-muted hover:text-accent transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            <h5 className="text-[0.7rem] font-bold tracking-[2px] uppercase text-white mb-4">
              Contact
            </h5>
            <div className="space-y-3">
              <div className="flex gap-2.5 items-start">
                <Phone size={13} className="text-accent mt-0.5 flex-shrink-0" strokeWidth={1.8} />
                <a href={`tel:${companyInfo.phone}`}
                  className="text-[0.82rem] hover:text-accent transition-colors">
                  {companyInfo.phone}
                </a>
              </div>
              <div className="flex gap-2.5 items-start">
                <Mail size={13} className="text-accent mt-0.5 flex-shrink-0" strokeWidth={1.8} />
                <a href={`mailto:${companyInfo.email}`}
                  className="text-[0.82rem] hover:text-accent transition-colors break-all">
                  {companyInfo.email}
                </a>
              </div>
              <div className="flex gap-2.5 items-start">
                <MapPin size={13} className="text-accent mt-0.5 flex-shrink-0" strokeWidth={1.8} />
                <span className="text-[0.82rem] leading-relaxed">
                  {companyInfo.address}
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="max-w-[1280px] mx-auto px-6 py-4 flex flex-col sm:flex-row
                        items-center justify-between gap-3 flex-wrap">
          <p className="text-[0.78rem] text-muted/60">
            © {new Date().getFullYear()} Mecavolve Engineering · Founded {companyInfo.founded} · US &amp; UK
          </p>
          <div className="flex gap-4 flex-wrap justify-center">
            {legalLinks.map(({ label, to }) => (
              <Link key={to} to={to}
                className="text-[0.76rem] text-muted/60 hover:text-accent transition-colors">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
