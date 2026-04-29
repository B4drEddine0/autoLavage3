'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { BookingFormData } from '@/lib/types'
import { StepIndicator } from './step-indicator'
import { StepService } from './steps/step-service'
import { StepDateTime } from './steps/step-datetime'
import { StepInfo } from './steps/step-info'
import { StepConfirmation } from './steps/step-confirmation'
import { BookingSummary } from './booking-summary'

const steps = [
  { id: 1, name: 'Service', description: 'Choisir un service' },
  { id: 2, name: 'Date', description: 'Choisir un créneau' },
  { id: 3, name: 'Informations', description: 'Vos coordonnées' },
  { id: 4, name: 'WhatsApp', description: 'Envoi direct' }
]

export function BookingFlow() {
  const searchParams = useSearchParams()
  const [currentStep, setCurrentStep] = useState(1)
  const [isComplete, setIsComplete] = useState(false)
  const [formData, setFormData] = useState<BookingFormData>({
    serviceId: '',
    date: '',
    time: '',
    fullName: '',
    phone: '',
    email: '',
    address: '',
    carType: '',
    notes: ''
  })

  // Pre-fill from URL params
  useEffect(() => {
    const serviceId = searchParams.get('service')
    
    if (serviceId) {
      setFormData(prev => ({
        ...prev,
        serviceId: serviceId || prev.serviceId
      }))
      setCurrentStep(2)
    }
  }, [searchParams])

  const updateFormData = (data: Partial<BookingFormData>) => {
    setFormData(prev => ({ ...prev, ...data }))
  }

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleComplete = () => {
    const whatsappMessage = [
      '*Nouvelle reservation AutoLavage*',
      `Nom: ${formData.fullName}`,
      `Telephone: ${formData.phone}`,
      `Email: ${formData.email}`,
      `Adresse: ${formData.address}`,
      `Type voiture: ${formData.carType}`,
      `Service ID: ${formData.serviceId}`,
      `Date: ${formData.date}`,
      `Heure: ${formData.time}`,
      `Notes: ${formData.notes?.trim() || 'Aucune'}`
    ].join('\n')
    const whatsappUrl = `https://wa.me/212659391584?text=${encodeURIComponent(whatsappMessage)}`
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    setIsComplete(true)
    setCurrentStep(4)
  }

  const handleReset = () => {
    setFormData({
      serviceId: '',
      date: '',
      time: '',
      fullName: '',
      phone: '',
      email: '',
      address: '',
      carType: '',
      notes: ''
    })
    setCurrentStep(1)
    setIsComplete(false)
  }

  const renderStep = () => {
    if (isComplete) {
      return <StepConfirmation formData={formData} onReset={handleReset} />
    }

    switch (currentStep) {
      case 1:
        return (
          <StepService
            selectedServiceId={formData.serviceId}
            onSelect={(serviceId) => updateFormData({ serviceId })}
            onNext={nextStep}
          />
        )
      case 2:
        return (
          <StepDateTime
            selectedDate={formData.date}
            selectedTime={formData.time}
            onSelect={(date, time) => updateFormData({ date, time })}
            onNext={nextStep}
            onBack={prevStep}
          />
        )
      case 3:
        return (
          <StepInfo
            formData={formData}
            onUpdate={updateFormData}
            onComplete={handleComplete}
            onBack={prevStep}
          />
        )
      case 4:
        return <StepConfirmation formData={formData} onReset={handleReset} />
      default:
        return null
    }
  }

  return (
    <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 min-h-screen">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Réserver un service
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Choisissez votre service, horaire et envoyez votre demande directement sur WhatsApp.
          </p>
        </div>

        {/* Progress Indicator */}
        {!isComplete && (
          <StepIndicator steps={steps} currentStep={currentStep} />
        )}

        {/* Main Content */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Step Content */}
            <div className={isComplete ? 'lg:col-span-3' : 'lg:col-span-2'}>
              {renderStep()}
            </div>

            {/* Summary Sidebar (hidden on confirmation) */}
            {!isComplete && (
              <div className="lg:col-span-1">
                <BookingSummary formData={formData} currentStep={currentStep} />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
