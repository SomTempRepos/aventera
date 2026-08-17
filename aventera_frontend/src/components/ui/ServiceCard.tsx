import { Link } from 'react-router-dom'
import { ArrowUpRight, Check } from 'lucide-react'
import { motion } from 'motion/react'
import type { Service } from '@/data/services'
import { ServiceMedia } from './ServiceMedia'

interface ServiceCardProps {
  service: Service
  index: number
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="h-full"
    >
      {/* Media sits outside the <Link> so a video's play button stays a
          real, independently-clickable control rather than a button
          nested inside an anchor. The card as a whole still looks and
          behaves like one unit via the shared `group` + hover styles. */}
      <div className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface shadow-card transition-[border-color,box-shadow,transform] duration-250 hover:-translate-y-1 hover:border-border-crimson hover:shadow-hover">
        <div className="h-40 overflow-hidden border-b border-border bg-surface-2">
          <ServiceMedia service={service} />
        </div>

        <Link to={`/services/${service.slug}`} className="flex flex-1 flex-col p-7">
          <span className="text-xs font-medium uppercase tracking-[0.15em] text-crimson">
            {service.category}
          </span>

          <h3 className="mt-3 text-xl font-semibold">{service.title}</h3>
          <p className="mt-2 text-sm text-warm-grey">{service.summary}</p>

          <ul className="mt-5 space-y-2.5">
            {service.deliverables.slice(0, 3).map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-warm-grey">
                <Check size={15} className="mt-0.5 shrink-0 text-crimson" strokeWidth={2} />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-crimson">
            Learn more
            <ArrowUpRight
              size={16}
              className="transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </Link>
      </div>
    </motion.div>
  )
}
