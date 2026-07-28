import { motion } from 'motion/react'
import { Container } from '@/components/layout/Container'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { site } from '@/data/site'

const stats = [
  { value: `${new Date().getFullYear() - site.founded}+`, label: 'Years in operation' },
  { value: '60+', label: 'Engagements delivered' },
  { value: '18', label: 'Industries served' },
]

export function About() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-border py-24 md:py-32">
      <Container className="grid gap-16 md:grid-cols-2 md:items-center">
        <div>
          <SectionHeader
            eyebrow="About"
            title="Founded on a simple idea: fewer clients, more attention"
          />
          <div className="mt-6 max-w-[560px] space-y-4 text-warm-grey">
            <p>
              Aventera started because too much strategy work stops at the
              recommendation. We wanted to build a firm that stays through
              execution — small enough that every client gets a partner,
              not a rotating account team.
            </p>
            <p>
              Today we work with a deliberately limited number of businesses
              at a time, across strategy, operations, and growth — bringing
              the same senior attention to a four-week engagement as to a
              year-long one.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 md:gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-lg border border-border bg-surface p-6 text-center"
            >
              <p className="font-heading text-4xl text-gold">{stat.value}</p>
              <p className="mt-2 text-sm text-warm-grey">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
