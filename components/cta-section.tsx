import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, Sparkles } from 'lucide-react'

interface CTASectionProps {
  title?: string
  description?: string
  primaryCTA?: {
    label: string
    href: string
  }
  secondaryCTA?: {
    label: string
    href: string
  }
}

export function CTASection({
  title = 'Prêt à redonner de l\'éclat à votre véhicule ?',
  description = 'Réservez dès maintenant et notre équipe se déplace chez vous pour un lavage professionnel sans que vous ayez à bouger.',
  primaryCTA = { label: 'Réserver maintenant', href: '/reservation' },
  secondaryCTA = { label: 'Découvrir nos services', href: '/services' }
}: CTASectionProps) {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-primary/10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] opacity-50" />
      
      <div className="container mx-auto px-4 relative">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 text-primary mb-6">
            <Sparkles className="h-5 w-5" />
            <span className="text-sm font-medium uppercase tracking-wider">Service Premium</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            {title}
          </h2>
          
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
            {description}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="rounded-full px-8 text-base">
              <Link href={primaryCTA.href}>
                {primaryCTA.label}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" asChild size="lg" className="rounded-full px-8 text-base">
              <Link href={secondaryCTA.href}>
                {secondaryCTA.label}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
