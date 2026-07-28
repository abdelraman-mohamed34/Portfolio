import AboutSection from './components/about/about-section'
import HeroSection from './components/hero-section'
import InfiniteMarquee from './components/infinite-marquee'
import PricingSection from './components/pricing-section'
import RecentProjects from './components/recent-projects'
import Testimonials from './components/testimonials'

function Home() {
  return (
    <main className='w-full h-full flex flex-col items-center'>
      <HeroSection />
      <div className='max-w-5xl w-full'>
        <AboutSection />
        <InfiniteMarquee />
        <RecentProjects />
        <Testimonials />
        <PricingSection />
      </div>
    </main>
  )
}

export default Home