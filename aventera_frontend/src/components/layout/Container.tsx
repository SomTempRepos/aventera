import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface ContainerProps {
  children: ReactNode
  className?: string
  as?: 'div' | 'section'
}

export function Container({
  children,
  className,
  as = 'div',
}: ContainerProps) {
  const Tag = as

  return (
    <Tag className={cn('mx-auto w-full max-w-[1200px] px-4 md:px-8', className)}>
      {children}
    </Tag>
  )
}