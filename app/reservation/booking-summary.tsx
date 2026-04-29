import { Sparkles, Calendar, User, MapPinHouse } from 'lucide-react'
import { BookingFormData } from '@/lib/types'
import { getServiceById } from '@/lib/data/services'
import { formatDate, formatPrice, formatDuration } from '@/lib/data/booking'

interface BookingSummaryProps {
  formData: BookingFormData
  currentStep: number
}

export function BookingSummary({ formData, currentStep }: BookingSummaryProps) {
  const service = formData.serviceId ? getServiceById(formData.serviceId) : null

  return (
    <div className="bg-card rounded-2xl border border-border p-6 sticky top-32">
      <h3 className="text-lg font-semibold text-foreground mb-6">
        Récapitulatif
      </h3>

      <div className="space-y-4">
        {/* Service */}
        {currentStep >= 1 && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
              <Sparkles className="h-4 w-4 text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-muted-foreground">Service</p>
              {service ? (
                <>
                  <p className="font-medium text-foreground">{service.name}</p>
                  <p className="text-xs text-muted-foreground">{formatDuration(service.duration)}</p>
                </>
              ) : (
                <p className="text-sm text-muted-foreground">Non sélectionné</p>
              )}
            </div>
          </div>
        )}

        {/* Date & Time */}
        {currentStep >= 2 && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
              <Calendar className="h-4 w-4 text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-muted-foreground">Date & Heure</p>
              {formData.date && formData.time ? (
                <>
                  <p className="font-medium text-foreground capitalize">{formatDate(formData.date)}</p>
                  <p className="text-xs text-muted-foreground">{formData.time}</p>
                </>
              ) : (
                <p className="text-sm text-muted-foreground">Non sélectionné</p>
              )}
            </div>
          </div>
        )}

        {/* Client Info */}
        {currentStep >= 3 && formData.fullName && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
              <User className="h-4 w-4 text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-muted-foreground">Client</p>
              <p className="font-medium text-foreground">{formData.fullName}</p>
              {formData.carType && (
                <p className="text-xs text-muted-foreground">{formData.carType}</p>
              )}
            </div>
          </div>
        )}
        {currentStep >= 3 && formData.address && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
              <MapPinHouse className="h-4 w-4 text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-muted-foreground">Adresse</p>
              <p className="font-medium text-foreground">{formData.address}</p>
            </div>
          </div>
        )}
      </div>

      {/* Price */}
      {service && (
        <div className="mt-6 pt-6 border-t border-border">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Total</span>
            <span className="text-2xl font-bold text-primary">{formatPrice(service.price)}</span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Paiement sur place après la prestation
          </p>
        </div>
      )}
    </div>
  )
}
