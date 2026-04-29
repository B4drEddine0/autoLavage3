'use client'

import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Clock, Check } from 'lucide-react'
import { services } from '@/lib/data/services'
import { formatPrice, formatDuration } from '@/lib/data/booking'
import { cn } from '@/lib/utils'

interface StepServiceProps {
  selectedServiceId: string
  onSelect: (serviceId: string) => void
  onNext: () => void
}

export function StepService({ selectedServiceId, onSelect, onNext }: StepServiceProps) {
  const availableServices = services

  const handleContinue = () => {
    if (selectedServiceId) {
      onNext()
    }
  }

  return (
    <div>
      <h2 className="text-xl font-semibold text-foreground mb-2">
        Choisissez un service
      </h2>
      <p className="text-muted-foreground mb-6">
        Sélectionnez le service que vous souhaitez réserver.
      </p>

      <div className="grid grid-cols-1 gap-4 mb-8">
        {availableServices.map((service) => {
          const isSelected = selectedServiceId === service.id
          return (
            <button
              key={service.id}
              onClick={() => onSelect(service.id)}
              className={cn(
                'relative flex flex-col sm:flex-row gap-4 p-4 rounded-xl border text-left transition-all',
                isSelected
                  ? 'border-primary bg-primary/5 ring-2 ring-primary/20'
                  : 'border-border bg-card hover:border-primary/50'
              )}
            >
              {/* Image */}
              <div className="relative w-full sm:w-32 h-24 rounded-lg overflow-hidden shrink-0">
                <Image
                  src={service.image}
                  alt={service.name}
                  fill
                  className="object-cover"
                />
                {service.popular && (
                  <Badge className="absolute top-2 left-2 bg-primary text-primary-foreground text-[10px]">
                    Populaire
                  </Badge>
                )}
              </div>

              {/* Info */}
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <h3 className="font-semibold text-foreground">{service.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-lg font-bold text-primary">{formatPrice(service.price)}</span>
                      <span className="text-muted-foreground">·</span>
                      <span className="text-sm text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {formatDuration(service.duration)}
                      </span>
                    </div>
                  </div>
                  {isSelected && (
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center shrink-0">
                      <Check className="h-4 w-4 text-primary-foreground" />
                    </div>
                  )}
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {service.shortDescription}
                </p>
              </div>
            </button>
          )
        })}
      </div>

      <div className="flex items-center justify-end">
        <Button
          onClick={handleContinue}
          disabled={!selectedServiceId}
          size="lg"
          className="rounded-full px-8"
        >
          Continuer
        </Button>
      </div>
    </div>
  )
}
