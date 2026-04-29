'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ArrowLeft, User, Phone, Mail, Car, MessageSquare, MapPinHouse } from 'lucide-react'
import { BookingFormData } from '@/lib/types'
import { carTypes } from '@/lib/data/booking'

interface StepInfoProps {
  formData: BookingFormData
  onUpdate: (data: Partial<BookingFormData>) => void
  onComplete: () => void
  onBack: () => void
}

export function StepInfo({ formData, onUpdate, onComplete, onBack }: StepInfoProps) {
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Le nom est requis'
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Le téléphone est requis'
    } else if (!/^(\+212|0)[5-7][0-9]{8}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Numéro de téléphone invalide'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'L\'email est requis'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email invalide'
    }

    if (!formData.carType) {
      newErrors.carType = 'Le type de véhicule est requis'
    }
    if (!formData.address.trim()) {
      newErrors.address = 'L\'adresse est requise'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = () => {
    if (validateForm()) {
      onComplete()
    }
  }

  return (
    <div>
      <h2 className="text-xl font-semibold text-foreground mb-2">
        Vos informations
      </h2>
      <p className="text-muted-foreground mb-6">
        Remplissez vos coordonnées pour finaliser la réservation.
      </p>

      <div className="space-y-6 mb-8">
        {/* Full Name */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-primary" />
              Nom complet *
            </div>
          </label>
          <Input
            type="text"
            value={formData.fullName}
            onChange={(e) => onUpdate({ fullName: e.target.value })}
            placeholder="Votre nom complet"
            className={errors.fullName ? 'border-destructive' : ''}
          />
          {errors.fullName && (
            <p className="text-sm text-destructive mt-1">{errors.fullName}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-primary" />
              Téléphone *
            </div>
          </label>
          <Input
            type="tel"
            value={formData.phone}
            onChange={(e) => onUpdate({ phone: e.target.value })}
            placeholder="+212 6XX XXX XXX"
            className={errors.phone ? 'border-destructive' : ''}
          />
          {errors.phone && (
            <p className="text-sm text-destructive mt-1">{errors.phone}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-primary" />
              Email *
            </div>
          </label>
          <Input
            type="email"
            value={formData.email}
            onChange={(e) => onUpdate({ email: e.target.value })}
            placeholder="votre@email.com"
            className={errors.email ? 'border-destructive' : ''}
          />
          {errors.email && (
            <p className="text-sm text-destructive mt-1">{errors.email}</p>
          )}
        </div>

        {/* Car Type */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            <div className="flex items-center gap-2">
              <Car className="h-4 w-4 text-primary" />
              Type de véhicule *
            </div>
          </label>
          <Select
            value={formData.carType}
            onValueChange={(value) => onUpdate({ carType: value })}
          >
            <SelectTrigger className={errors.carType ? 'border-destructive' : ''}>
              <SelectValue placeholder="Sélectionnez le type" />
            </SelectTrigger>
            <SelectContent>
              {carTypes.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.carType && (
            <p className="text-sm text-destructive mt-1">{errors.carType}</p>
          )}
        </div>

        {/* Address */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            <div className="flex items-center gap-2">
              <MapPinHouse className="h-4 w-4 text-primary" />
              Adresse complète *
            </div>
          </label>
          <Input
            type="text"
            value={formData.address}
            onChange={(e) => onUpdate({ address: e.target.value })}
            placeholder="Quartier, rue, repère..."
            className={errors.address ? 'border-destructive' : ''}
          />
          {errors.address && (
            <p className="text-sm text-destructive mt-1">{errors.address}</p>
          )}
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-primary" />
              Notes (optionnel)
            </div>
          </label>
          <Textarea
            value={formData.notes || ''}
            onChange={(e) => onUpdate({ notes: e.target.value })}
            placeholder="Informations supplémentaires, demandes spéciales..."
            rows={3}
          />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={onBack}
          size="lg"
          className="rounded-full px-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour
        </Button>
        <Button
          onClick={handleSubmit}
          size="lg"
          className="rounded-full px-8"
        >
          Confirmer la réservation
        </Button>
      </div>
    </div>
  )
}
