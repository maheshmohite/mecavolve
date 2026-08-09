import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import ScrollToTop from './components/ui/ScrollToTop'
import CookieConsent from './components/ui/CookieConsent'

// Pages
import HomePage             from './pages/HomePage'
import ServicesPage         from './pages/ServicesPage'
import PortfolioPage        from './pages/PortfolioPage'
import AboutPage            from './pages/AboutPage'
import TeamPage             from './pages/TeamPage'
import CareersPage          from './pages/CareersPage'
import IndustriesPage       from './pages/IndustriesPage'
import CaseStudiesPage      from './pages/CaseStudiesPage'
import ContactPage          from './pages/ContactPage'
import ProcessPage          from './pages/ProcessPage'
import PhilosophyPage       from './pages/PhilosophyPage'
import FAQPage              from './pages/FAQPage'
import TestimonialsPage     from './pages/TestimonialsPage'
import StandardsPage        from './pages/StandardsPage'
import TechStackPage        from './pages/TechStackPage'
import PrivacyCenterPage    from './pages/PrivacyCenterPage'
import ResourcesPage        from './pages/ResourcesPage'
import ProjectEstimatorPage from './pages/ProjectEstimatorPage'
import ClientPortalPage     from './pages/ClientPortalPage'
import OnboardingPage       from './pages/OnboardingPage'
import LegalPage            from './pages/legal/LegalPage'
import NotFoundPage         from './pages/NotFoundPage'

export default function App() {
  return (
    <>
      <ScrollToTop />
      <CookieConsent />
      <Routes>
        <Route element={<Layout />}>
          {/* Core */}
          <Route path="/"          element={<HomePage />} />
          <Route path="/services"  element={<ServicesPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />

          {/* Company */}
          <Route path="/about"      element={<AboutPage />} />
          <Route path="/process"    element={<ProcessPage />} />
          <Route path="/industries" element={<IndustriesPage />} />
          <Route path="/team"       element={<TeamPage />} />
          <Route path="/careers"    element={<CareersPage />} />
          <Route path="/philosophy" element={<PhilosophyPage />} />

          {/* Solutions */}
          <Route path="/case-studies"      element={<CaseStudiesPage />} />
          <Route path="/project-estimator" element={<ProjectEstimatorPage />} />
          <Route path="/client-portal"     element={<ClientPortalPage />} />
          <Route path="/onboarding"        element={<OnboardingPage />} />

          {/* Resources */}
          <Route path="/resources"      element={<ResourcesPage />} />
          <Route path="/testimonials"   element={<TestimonialsPage />} />
          <Route path="/standards"      element={<StandardsPage />} />
          <Route path="/tech-stack"     element={<TechStackPage />} />
          <Route path="/privacy-center" element={<PrivacyCenterPage />} />

          {/* Contact & FAQ */}
          <Route path="/faq"     element={<FAQPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Legal */}
          <Route path="/privacy-policy"       element={<LegalPage type="privacy" />} />
          <Route path="/terms-and-conditions" element={<LegalPage type="terms" />} />
          <Route path="/disclaimer"           element={<LegalPage type="disclaimer" />} />
          <Route path="/cookie-policy"        element={<LegalPage type="cookies" />} />

          {/* 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  )
}
