import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Clock, ArrowRight } from 'lucide-react'
import { Service } from '@/lib/types'
import { formatPrice, formatDuration } from '@/lib/data/booking'

interface ServiceCardProps {
  service: Service
  variant?: 'default' | 'compact'
}

export function ServiceCard({ service, variant = 'default' }: ServiceCardProps) {
  if (variant === 'compact') {
    return (
      <div className="group relative bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={service.image}
            alt={service.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
          {service.popular && (
            <Badge className="absolute top-3 right-3 bg-primary text-primary-foreground">
              Populaire
            </Badge>
          )}
        </div>
        <div className="p-5">
          <h3 className="font-semibold text-lg text-foreground mb-1">{service.name}</h3>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{service.shortDescription}</p>
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-primary">{formatPrice(service.price)}</span>
            <Link
              href={`/services/${service.slug}`}
              className="text-sm text-primary hover:underline flex items-center gap-1"
            >
              Détails
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="group relative bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={service.image}
          alt={service.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent" />
        {service.popular && (
          <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">
            Populaire
          </Badge>
        )}
        <Badge variant="secondary" className="absolute top-4 left-4 capitalize">
          {service.category}
        </Badge>
      </div>
      
      <div className="p-6">
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="font-semibold text-xl text-foreground group-hover:text-primary transition-colors">
            {service.name}
          </h3>
          <div className="flex items-center gap-1.5 text-muted-foreground shrink-0">
            <Clock className="h-4 w-4" />
            <span className="text-sm">{formatDuration(service.duration)}</span>
          </div>
        </div>
        
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {service.shortDescription}
        </p>
        
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div>
            <p className="text-xs text-muted-foreground">À partir de</p>
            <p className="text-2xl font-bold text-primary">{formatPrice(service.price)}</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" asChild size="sm" className="rounded-full">
              <Link href={`/services/${service.slug}`}>
                Voir détails
              </Link>
            </Button>
            <Button asChild size="sm" className="rounded-full">
              <Link href={`/reservation?service=${service.id}`}>
                Réserver
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
