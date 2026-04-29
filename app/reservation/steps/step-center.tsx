'use client'

import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { MapPin, Phone, Clock, Check } from 'lucide-react'
import { centers } from '@/lib/data/centers'
import { cn } from '@/lib/utils'

interface StepCenterProps {
  selectedCenterId: string
  onSelect: (centerId: string) => void
  onNext: () => void
}

export function StepCenter({ selectedCenterId, onSelect, onNext }: StepCenterProps) {
  const handleContinue = () => {
    if (selectedCenterId) {
      onNext()
    }
  }

  return (
    <div>
      <h2 className="text-xl font-semibold text-foreground mb-2">
        Choisissez un centre
      </h2>
      <p className="text-muted-foreground mb-6">
        Sélectionnez le centre AutoSpa où vous souhaitez effectuer votre réservation.
      </p>

      <div className="grid grid-cols-1 gap-4 mb-8">
        {centers.map((center) => {
          const isSelected = selectedCenterId === center.id
          return (
            <button
              key={center.id}
              onClick={() => onSelect(center.id)}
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
                  src={center.image}
                  alt={center.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Info */}
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <h3 className="font-semibold text-foreground">{center.name}</h3>
                    <span className="text-sm text-primary">{center.city}</span>
                  </div>
                  {isSelected && (
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center shrink-0">
                      <Check className="h-4 w-4 text-primary-foreground" />
                    </div>
                  )}
                </div>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span className="line-clamp-1">{center.address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 shrink-0" />
                    <span>{center.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 shrink-0" />
                    <span>Lun-Ven: {center.openingHours.weekdays}</span>
                  </div>
                </div>
              </div>
            </button>
          )
        })}
      </div>

      <div className="flex justify-end">
        <Button
          onClick={handleContinue}
          disabled={!selectedCenterId}
          size="lg"
          className="rounded-full px-8"
        >
          Continuer
        </Button>
      </div>
    </div>
  )
}
