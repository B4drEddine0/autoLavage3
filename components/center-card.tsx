import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { MapPin, Phone, Clock, ArrowRight } from 'lucide-react'
import { Center } from '@/lib/types'
import { services } from '@/lib/data/services'

interface CenterCardProps {
  center: Center
  variant?: 'default' | 'compact'
}

export function CenterCard({ center, variant = 'default' }: CenterCardProps) {
  const availableServices = center.services.length

  if (variant === 'compact') {
    return (
      <div className="group relative bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={center.image}
            alt={center.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
          <Badge className="absolute top-3 left-3 bg-primary/90 text-primary-foreground backdrop-blur-sm">
            {center.city}
          </Badge>
        </div>
        <div className="p-5">
          <h3 className="font-semibold text-lg text-foreground mb-2">{center.name}</h3>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            <span className="line-clamp-1">{center.address}</span>
          </div>
          <Link
            href={`/centres/${center.slug}`}
            className="text-sm text-primary hover:underline flex items-center gap-1"
          >
            Voir le centre
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="group relative bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={center.image}
          alt={center.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent" />
        <Badge className="absolute top-4 left-4 bg-primary/90 text-primary-foreground backdrop-blur-sm">
          {center.city}
        </Badge>
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="font-semibold text-xl text-foreground mb-1">{center.name}</h3>
        </div>
      </div>
      
      <div className="p-6">
        <div className="space-y-3 mb-4">
          <div className="flex items-start gap-3">
            <MapPin className="h-4 w-4 text-primary mt-0.5 shrink-0" />
            <span className="text-sm text-muted-foreground">{center.address}</span>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="h-4 w-4 text-primary shrink-0" />
            <a href={`tel:${center.phone}`} className="text-sm text-muted-foreground hover:text-primary transition-colors">
              {center.phone}
            </a>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="h-4 w-4 text-primary mt-0.5 shrink-0" />
            <div className="text-sm text-muted-foreground">
              <p>Lun-Ven: {center.openingHours.weekdays}</p>
              <p>Sam: {center.openingHours.saturday}</p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2 mb-4 flex-wrap">
          <span className="text-xs text-muted-foreground">{availableServices} services disponibles</span>
        </div>
        
        <div className="flex items-center gap-2 pt-4 border-t border-border">
          <Button variant="outline" asChild className="flex-1 rounded-full">
            <Link href={`/centres/${center.slug}`}>
              Voir détails
            </Link>
          </Button>
          <Button asChild className="flex-1 rounded-full">
            <Link href={`/reservation?center=${center.id}`}>
              Réserver
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
