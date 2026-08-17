import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps {
  children: ReactNode
  className?: string
}

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-sm border border-border-crimson bg-crimson-muted px-3 py-1 font-body text-xs font-medium uppercase tracking-wider text-crimson',
        className
      )}
    >
      {children}
    </span>
  )
}
