"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { centers, services, bookingSlots } from "@/lib/data"
import { cn } from "@/lib/utils"
import {
  Check,
  MapPin,
  Sparkles,
  Calendar,
  User,
  ClipboardCheck,
  ArrowRight,
  ArrowLeft,
  Clock,
  Phone,
  Mail,
  Car,
} from "lucide-react"

const steps = [
  { id: 1, name: "Centre", icon: MapPin },
  { id: 2, name: "Service", icon: Sparkles },
  { id: 3, name: "Date & Heure", icon: Calendar },
  { id: 4, name: "Informations", icon: User },
  { id: 5, name: "Confirmation", icon: ClipboardCheck },
]

interface BookingData {
  centerId: string
  serviceId: string
  date: string
  time: string
  fullName: string
  phone: string
  email: string
  carType: string
  notes: string
}

export function BookingForm() {
  const searchParams = useSearchParams()
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [bookingData, setBookingData] = useState<BookingData>({
    centerId: "",
    serviceId: "",
    date: "",
    time: "",
    fullName: "",
    phone: "",
    email: "",
    carType: "",
    notes: "",
  })

  useEffect(() => {
    const centerId = searchParams.get("center")
    const serviceId = searchParams.get("service")
    
    if (centerId) {
      setBookingData((prev) => ({ ...prev, centerId }))
    }
    if (serviceId) {
      setBookingData((prev) => ({ ...prev, serviceId }))
      if (centerId) {
        setCurrentStep(3)
      } else {
        setCurrentStep(2)
      }
    }
  }, [searchParams])

  const selectedCenter = centers.find((c) => c.id === bookingData.centerId)
  const selectedService = services.find((s) => s.id === bookingData.serviceId)

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = () => {
    setIsSubmitted(true)
  }

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return !!bookingData.centerId
      case 2:
        return !!bookingData.serviceId
      case 3:
        return !!bookingData.date && !!bookingData.time
      case 4:
        return (
          !!bookingData.fullName &&
          !!bookingData.phone &&
          !!bookingData.email &&
          !!bookingData.carType
        )
      default:
        return true
    }
  }

  // Generate next 14 days
  const availableDates = Array.from({ length: 14 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() + i + 1)
    return date.toISOString().split("T")[0]
  })

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("fr-FR", {
      weekday: "long",
      day: "numeric",
      month: "long",
    })
  }

  if (isSubmitted) {
    return (
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-8">
            <Check className="w-12 h-12 text-primary" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Réservation confirmée !
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            Merci {bookingData.fullName} ! Votre réservation a été enregistrée avec succès.
            Vous recevrez un email de confirmation à {bookingData.email}.
          </p>

          <Card className="border-border/50 text-left mb-8">
            <CardContent className="p-6 space-y-4">
              <h3 className="font-semibold text-foreground">Récapitulatif</h3>
              <div className="grid sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Centre</p>
                  <p className="font-medium text-foreground">{selectedCenter?.name}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Service</p>
                  <p className="font-medium text-foreground">{selectedService?.name}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Date</p>
                  <p className="font-medium text-foreground capitalize">{formatDate(bookingData.date)}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Heure</p>
                  <p className="font-medium text-foreground">{bookingData.time}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Véhicule</p>
                  <p className="font-medium text-foreground">{bookingData.carType}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Prix</p>
                  <p className="font-medium text-primary">{selectedService?.price} Dhs</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Button asChild size="lg">
            <a href="/">Retour à l&apos;accueil</a>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 lg:px-8 py-16">
      {/* Progress Steps */}
      <div className="max-w-4xl mx-auto mb-12">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center transition-all",
                    currentStep >= step.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {currentStep > step.id ? (
                    <Check className="w-6 h-6" />
                  ) : (
                    <step.icon className="w-6 h-6" />
                  )}
                </div>
                <span
                  className={cn(
                    "mt-2 text-sm font-medium hidden sm:block",
                    currentStep >= step.id ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  {step.name}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    "flex-1 h-1 mx-2 sm:mx-4 rounded-full transition-all",
                    currentStep > step.id ? "bg-primary" : "bg-muted"
                  )}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {/* Main Form */}
        <div className="lg:col-span-2">
          <Card className="border-border/50">
            <CardContent className="p-6 md:p-8">
              {/* Step 1: Center Selection */}
              {currentStep === 1 && (
                <div>
                  <h2 className="text-2xl font-semibold text-foreground mb-2">
                    Choisissez votre centre
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Sélectionnez le centre AutoSpa le plus proche de chez vous
                  </p>
                  <div className="grid gap-4">
                    {centers.map((center) => (
                      <button
                        key={center.id}
                        onClick={() =>
                          setBookingData({ ...bookingData, centerId: center.id })
                        }
                        className={cn(
                          "p-4 rounded-xl border-2 text-left transition-all",
                          bookingData.centerId === center.id
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        )}
                      >
                        <div className="flex items-start gap-4">
                          <div
                            className={cn(
                              "w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0",
                              bookingData.centerId === center.id
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted text-muted-foreground"
                            )}
                          >
                            <MapPin className="w-5 h-5" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-semibold text-foreground">
                                {center.name}
                              </h3>
                              <Badge variant="secondary">{center.city}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {center.address}
                            </p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Service Selection */}
              {currentStep === 2 && (
                <div>
                  <h2 className="text-2xl font-semibold text-foreground mb-2">
                    Choisissez votre service
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Sélectionnez le service qui correspond à vos besoins
                  </p>
                  <div className="grid gap-4">
                    {services
                      .filter(
                        (service) =>
                          !selectedCenter ||
                          selectedCenter.services.includes(service.id)
                      )
                      .map((service) => (
                        <button
                          key={service.id}
                          onClick={() =>
                            setBookingData({ ...bookingData, serviceId: service.id })
                          }
                          className={cn(
                            "p-4 rounded-xl border-2 text-left transition-all",
                            bookingData.serviceId === service.id
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-primary/50"
                          )}
                        >
                          <div className="flex items-start gap-4">
                            <div
                              className={cn(
                                "w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0",
                                bookingData.serviceId === service.id
                                  ? "bg-primary text-primary-foreground"
                                  : "bg-muted text-muted-foreground"
                              )}
                            >
                              <Sparkles className="w-5 h-5" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between gap-2 mb-1">
                                <h3 className="font-semibold text-foreground">
                                  {service.name}
                                </h3>
                                <span className="font-bold text-primary">
                                  {service.price} Dhs
                                </span>
                              </div>
                              <p className="text-sm text-muted-foreground mb-2">
                                {service.shortDescription}
                              </p>
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Clock className="w-4 h-4" />
                                <span>{service.duration}</span>
                              </div>
                            </div>
                          </div>
                        </button>
                      ))}
                  </div>
                </div>
              )}

              {/* Step 3: Date & Time Selection */}
              {currentStep === 3 && (
                <div>
                  <h2 className="text-2xl font-semibold text-foreground mb-2">
                    Choisissez la date et l&apos;heure
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Sélectionnez le créneau qui vous convient
                  </p>

                  <div className="space-y-8">
                    {/* Date Selection */}
                    <div>
                      <Label className="text-base font-medium mb-4 block">Date</Label>
                      <div className="flex gap-2 overflow-x-auto pb-2">
                        {availableDates.map((date) => {
                          const d = new Date(date)
                          const dayName = d.toLocaleDateString("fr-FR", { weekday: "short" })
                          const dayNum = d.getDate()
                          const month = d.toLocaleDateString("fr-FR", { month: "short" })

                          return (
                            <button
                              key={date}
                              onClick={() =>
                                setBookingData({ ...bookingData, date })
                              }
                              className={cn(
                                "flex flex-col items-center p-3 rounded-xl border-2 min-w-[70px] transition-all",
                                bookingData.date === date
                                  ? "border-primary bg-primary text-primary-foreground"
                                  : "border-border hover:border-primary/50"
                              )}
                            >
                              <span className="text-xs uppercase">{dayName}</span>
                              <span className="text-lg font-bold">{dayNum}</span>
                              <span className="text-xs">{month}</span>
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    {/* Time Selection */}
                    {bookingData.date && (
                      <div>
                        <Label className="text-base font-medium mb-4 block">Heure</Label>
                        <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-2">
                          {bookingSlots.map((slot) => (
                            <button
                              key={slot.time}
                              onClick={() =>
                                slot.available &&
                                setBookingData({ ...bookingData, time: slot.time })
                              }
                              disabled={!slot.available}
                              className={cn(
                                "p-3 rounded-xl border-2 text-center transition-all",
                                bookingData.time === slot.time
                                  ? "border-primary bg-primary text-primary-foreground"
                                  : slot.available
                                  ? "border-border hover:border-primary/50"
                                  : "border-border bg-muted text-muted-foreground cursor-not-allowed"
                              )}
                            >
                              {slot.time}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Step 4: Customer Information */}
              {currentStep === 4 && (
                <div>
                  <h2 className="text-2xl font-semibold text-foreground mb-2">
                    Vos informations
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Renseignez vos coordonnées pour finaliser la réservation
                  </p>

                  <div className="grid gap-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="fullName">Nom complet *</Label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                          <Input
                            id="fullName"
                            placeholder="Votre nom complet"
                            className="pl-10"
                            value={bookingData.fullName}
                            onChange={(e) =>
                              setBookingData({ ...bookingData, fullName: e.target.value })
                            }
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Téléphone *</Label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                          <Input
                            id="phone"
                            type="tel"
                            placeholder="+212 6XX XXX XXX"
                            className="pl-10"
                            value={bookingData.phone}
                            onChange={(e) =>
                              setBookingData({ ...bookingData, phone: e.target.value })
                            }
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                          <Input
                            id="email"
                            type="email"
                            placeholder="votre@email.com"
                            className="pl-10"
                            value={bookingData.email}
                            onChange={(e) =>
                              setBookingData({ ...bookingData, email: e.target.value })
                            }
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="carType">Type de véhicule *</Label>
                        <div className="relative">
                          <Car className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                          <Input
                            id="carType"
                            placeholder="Ex: BMW Série 3"
                            className="pl-10"
                            value={bookingData.carType}
                            onChange={(e) =>
                              setBookingData({ ...bookingData, carType: e.target.value })
                            }
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="notes">Notes (optionnel)</Label>
                      <Textarea
                        id="notes"
                        placeholder="Informations complémentaires sur votre véhicule ou demandes spéciales..."
                        rows={3}
                        value={bookingData.notes}
                        onChange={(e) =>
                          setBookingData({ ...bookingData, notes: e.target.value })
                        }
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 5: Confirmation */}
              {currentStep === 5 && (
                <div>
                  <h2 className="text-2xl font-semibold text-foreground mb-2">
                    Confirmez votre réservation
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Vérifiez les informations avant de confirmer
                  </p>

                  <div className="space-y-6">
                    <div className="p-4 rounded-xl bg-muted/50 space-y-4">
                      <div className="flex items-center gap-3">
                        <MapPin className="w-5 h-5 text-primary" />
                        <div>
                          <p className="text-sm text-muted-foreground">Centre</p>
                          <p className="font-medium text-foreground">{selectedCenter?.name}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Sparkles className="w-5 h-5 text-primary" />
                        <div>
                          <p className="text-sm text-muted-foreground">Service</p>
                          <p className="font-medium text-foreground">{selectedService?.name}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Calendar className="w-5 h-5 text-primary" />
                        <div>
                          <p className="text-sm text-muted-foreground">Date et heure</p>
                          <p className="font-medium text-foreground capitalize">
                            {formatDate(bookingData.date)} à {bookingData.time}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <User className="w-5 h-5 text-primary" />
                        <div>
                          <p className="text-sm text-muted-foreground">Client</p>
                          <p className="font-medium text-foreground">{bookingData.fullName}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Car className="w-5 h-5 text-primary" />
                        <div>
                          <p className="text-sm text-muted-foreground">Véhicule</p>
                          <p className="font-medium text-foreground">{bookingData.carType}</p>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl border-2 border-primary bg-primary/5">
                      <div className="flex items-center justify-between">
                        <span className="text-foreground">Total à payer sur place</span>
                        <span className="text-2xl font-bold text-primary">
                          {selectedService?.price} Dhs
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
                <Button
                  variant="outline"
                  onClick={handleBack}
                  disabled={currentStep === 1}
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Retour
                </Button>
                {currentStep < 5 ? (
                  <Button onClick={handleNext} disabled={!isStepValid()}>
                    Continuer
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                ) : (
                  <Button onClick={handleSubmit}>
                    Confirmer la réservation
                    <Check className="w-4 h-4 ml-2" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Summary Sidebar */}
        <div className="lg:col-span-1">
          <Card className="sticky top-24 border-border/50">
            <CardContent className="p-6">
              <h3 className="font-semibold text-foreground mb-4">Récapitulatif</h3>
              <div className="space-y-4 text-sm">
                {selectedCenter && (
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-muted-foreground">Centre</p>
                      <p className="font-medium text-foreground">{selectedCenter.name}</p>
                    </div>
                  </div>
                )}
                {selectedService && (
                  <div className="flex items-start gap-3">
                    <Sparkles className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-muted-foreground">Service</p>
                      <p className="font-medium text-foreground">{selectedService.name}</p>
                      <p className="text-muted-foreground">{selectedService.duration}</p>
                    </div>
                  </div>
                )}
                {bookingData.date && bookingData.time && (
                  <div className="flex items-start gap-3">
                    <Calendar className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-muted-foreground">Date & Heure</p>
                      <p className="font-medium text-foreground capitalize">
                        {formatDate(bookingData.date)}
                      </p>
                      <p className="font-medium text-foreground">{bookingData.time}</p>
                    </div>
                  </div>
                )}
                {selectedService && (
                  <div className="pt-4 border-t border-border">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Total</span>
                      <span className="text-xl font-bold text-primary">
                        {selectedService.price} Dhs
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Paiement sur place
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
