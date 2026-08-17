import { motion } from 'motion/react'
import type { ProcessStepData } from '@/data/process'

interface ProcessStepProps {
  step: ProcessStepData
  index: number
  isLast: boolean
}

export function ProcessStep({ step, index, isLast }: ProcessStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex gap-6 pb-16 last:pb-0"
    >
      <div className="flex flex-col items-center">
        <span className="font-heading text-2xl text-crimson">{step.number}</span>
        {!isLast && <span className="mt-4 w-px flex-1 bg-border" aria-hidden="true" />}
      </div>
      <div className="pb-2">
        <h3 className="text-2xl font-medium">{step.title}</h3>
        <p className="mt-3 max-w-[560px] text-warm-grey">{step.description}</p>
      </div>
    </motion.div>
  )
}
