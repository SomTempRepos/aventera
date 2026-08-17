import { motion } from 'motion/react'
import { Container } from '@/components/layout/Container'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { site } from '@/data/site'

const stats = [
  { value: `${new Date().getFullYear() - site.founded}+`, label: 'Years editing creators' },
  { value: '2,400+', label: 'Videos delivered' },
  { value: '6', label: 'Platforms managed' },
]

export function About() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-border py-24 md:py-32">
      <Container className="grid gap-16 md:grid-cols-2 md:items-center">
        <div>
          <SectionHeader
            eyebrow="About"
            title="Founded on a simple idea: fewer channels, more attention"
          />
          <div className="mt-6 max-w-[560px] space-y-4 text-warm-grey">
            <p>
              Aventera started because too many creators were losing hours
              to editing and upload logistics instead of making content. We
              wanted to build a team deep enough that any style of channel —
              gaming, commentary, vlogs, podcasts — gets an editor who
              already knows the format, not a generalist learning on the job.
            </p>
            <p>
              Today we work with a deliberately limited roster of creators
              and podcasters at a time, with a dedicated editor per channel
              and a team that handles formatting and publishing across every
              platform you're on — so nothing sits finished on a hard drive.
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
              <p className="font-heading text-4xl text-crimson">{stat.value}</p>
              <p className="mt-2 text-sm text-warm-grey">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
