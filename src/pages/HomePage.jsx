import SEO            from '../components/ui/SEO'
import Hero           from '../components/home/Hero'
import AboutIntro     from '../components/home/WhyChooseUs'
import CapabilitiesList from '../components/home/ServicesGrid'
import RecentProjects from '../components/home/HowItWorks'
import Testimonials   from '../components/home/Testimonials'
import CTABanner      from '../components/home/CTABanner'

export default function HomePage() {
  return (
    <>
      <SEO
        title="Mecavolve Engineering | Mechanical Design & CAD"
        description="Precision mechanical design, 3D CAD modeling, product development, and manufacturing documentation for engineering teams across the US and UK."
      />
      <Hero />
      <AboutIntro />
      <CapabilitiesList />
      <RecentProjects />
      <Testimonials />
      <CTABanner />
    </>
  )
}
