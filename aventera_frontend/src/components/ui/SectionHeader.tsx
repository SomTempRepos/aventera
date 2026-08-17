import { cn } from '@/lib/utils'

interface SectionHeaderProps {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'max-w-[720px]',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      {eyebrow ? (
        <p className="mb-4 font-body text-xs font-medium uppercase tracking-[0.15em] text-crimson">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-[36px] leading-[1.15] font-medium md:text-[42px]">{title}</h2>
      {description ? (
        <p className="mt-5 text-lg leading-[1.7] text-warm-grey">{description}</p>
      ) : null}
    </div>
  )
}
