import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import type { Service } from '@/data/services'

interface ServiceCardProps {
  service: Service
  index: number
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  const Icon = service.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link
        to={`/services/${service.slug}`}
        className="group flex h-full flex-col rounded-lg border border-border bg-surface p-8 shadow-card transition-[border-color,box-shadow] duration-250 hover:border-border-gold hover:shadow-hover"
      >
        <div className="flex items-start justify-between">
          <span className="flex h-12 w-12 items-center justify-center rounded-md border border-border-gold bg-gold-muted text-gold">
            <Icon size={22} strokeWidth={1.75} />
          </span>
          <ArrowUpRight
            size={20}
            className="text-warm-grey opacity-0 transition-[opacity,transform] duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold group-hover:opacity-100"
          />
        </div>

        <h3 className="mt-6 text-2xl font-medium">{service.title}</h3>
        <p className="mt-3 flex-1 text-warm-grey">{service.summary}</p>

        <span className="mt-6 text-sm font-medium text-gold">Learn more</span>
      </Link>
    </motion.div>
  )
}
