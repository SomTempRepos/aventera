import { Hero } from '@/components/sections/Hero'
import { LogoMarquee } from '@/components/sections/LogoMarquee'
import { Services } from '@/components/sections/Services'
import { WhyAventera } from '@/components/sections/WhyAventera'
import { Team } from '@/components/sections/Team'
import { Testimonials } from '@/components/sections/Testimonials'
import { Process } from '@/components/sections/Process'
import { About } from '@/components/sections/About'
import { Contact } from '@/components/sections/Contact'

export default function HomePage() {
  return (
    <>
      <Hero />
      <LogoMarquee />
      <Services />
      <WhyAventera />
      <Team />
      <Testimonials />
      <Process />
      <About />
      <Contact />
    </>
  )
}
