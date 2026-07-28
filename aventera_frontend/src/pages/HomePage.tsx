import { Hero } from '@/components/sections/Hero'
import { Services } from '@/components/sections/Services'
import { Process } from '@/components/sections/Process'
import { WhyAventera } from '@/components/sections/WhyAventera'
import { About } from '@/components/sections/About'
import { Contact } from '@/components/sections/Contact'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Process />
      <WhyAventera />
      <About />
      <Contact />
    </>
  )
}
