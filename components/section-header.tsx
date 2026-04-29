import { cn } from '@/lib/utils'

interface SectionHeaderProps {
  badge?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeader({
  badge,
  title,
  description,
  align = 'center',
  className
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'max-w-3xl mb-12',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      {badge && (
        <span className="inline-block text-xs font-medium text-primary uppercase tracking-wider mb-3 bg-primary/10 px-3 py-1 rounded-full">
          {badge}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
        {title}
      </h2>
      {description && (
        <p className="text-muted-foreground text-lg leading-relaxed text-pretty">
          {description}
        </p>
      )}
    </div>
  )
}
