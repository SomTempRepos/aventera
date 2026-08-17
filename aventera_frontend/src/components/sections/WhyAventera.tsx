import { motion } from 'motion/react'
import { Users, Waypoints, Zap, Share2 } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { SectionHeader } from '@/components/ui/SectionHeader'

const reasons = [
  {
    icon: Users,
    title: 'Editors for every niche',
    description:
      'A deep bench across styles — gaming, commentary, vlogs, podcasts — so your channel gets a specialist, not a generalist afterthought.',
  },
  {
    icon: Waypoints,
    title: 'Platform-native cuts',
    description:
      'Pacing and framing built for how each platform is actually watched — not one generic edit resized and reused everywhere.',
  },
  {
    icon: Zap,
    title: 'Fast turnaround',
    description:
      '24–72 hour delivery windows with revisions included, so a stacked upload schedule never bottlenecks on editing.',
  },
  {
    icon: Share2,
    title: 'One team, every platform',
    description:
      'Edit once — we format, schedule, and publish across YouTube, Instagram, Facebook, TikTok, and LinkedIn from there.',
  },
]

export function WhyAventera() {
  return (
    <section className="border-t border-border py-24 md:py-32">
      <Container>
        <SectionHeader
          eyebrow="Why Aventera"
          title="Built for creators who publish everywhere, every week"
          align="center"
          className="mx-auto"
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, index) => {
            const Icon = reason.icon
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-lg border border-border bg-surface p-7"
              >
                <Icon size={22} strokeWidth={1.75} className="text-crimson" />
                <h3 className="mt-5 text-lg font-medium">{reason.title}</h3>
                <p className="mt-2 text-sm text-warm-grey">{reason.description}</p>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
