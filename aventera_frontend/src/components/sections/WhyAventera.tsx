import { motion } from 'motion/react'
import { ShieldCheck, Target, LineChart, Handshake } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { SectionHeader } from '@/components/ui/SectionHeader'

const reasons = [
  {
    icon: ShieldCheck,
    title: 'Senior only',
    description:
      'Every engagement is led by a partner with 10+ years operating experience — never handed off to a junior team.',
  },
  {
    icon: Target,
    title: 'Fixed scope',
    description:
      'Defined deliverables and timelines agreed up front. No open-ended retainers billing by the hour.',
  },
  {
    icon: LineChart,
    title: 'Evidence over opinion',
    description:
      'Recommendations are grounded in your numbers, not a generic playbook applied regardless of context.',
  },
  {
    icon: Handshake,
    title: 'Built to outlast us',
    description:
      'We measure success by what your team can run without us — documented, trained, and owned internally.',
  },
]

export function WhyAventera() {
  return (
    <section className="border-t border-border py-24 md:py-32">
      <Container>
        <SectionHeader
          eyebrow="Why Aventera"
          title="Consulting built around outcomes, not hours logged"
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
                <Icon size={22} strokeWidth={1.75} className="text-gold" />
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
