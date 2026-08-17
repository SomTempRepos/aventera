import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { useScrollToSection } from '@/hooks/useScrollToSection'

export function Hero() {
  const scrollToSection = useScrollToSection()

  return (
    <section className="relative overflow-hidden pt-40 pb-24 md:pt-56 md:pb-32">
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[560px] w-[900px] -translate-x-1/2 rounded-full opacity-20 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, var(--color-crimson) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <Container className="relative text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <Badge>Editing · Motion &amp; Sound · Multi-Platform Publishing</Badge>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-8 max-w-[820px] text-[44px] font-semibold leading-[1.1] md:text-[76px]"
        >
          Edited for every platform. Published to all of them.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-6 max-w-[560px] text-lg text-warm-grey"
        >
          Aventera turns raw footage and recordings into polished long-form
          videos, shorts, and podcast episodes — then formats, schedules, and
          publishes them across YouTube, Instagram, Facebook, TikTok, and
          more.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Button onClick={() => scrollToSection('#contact')}>
            Start a project
            <ArrowRight size={16} />
          </Button>

          <Button
            variant="outline"
            onClick={() => scrollToSection('#services')}
          >
            Explore services
          </Button>
        </motion.div>
      </Container>
    </section>
  )
}