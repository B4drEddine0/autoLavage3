'use client'

import { useState, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Calendar, Clock, ChevronLeft, ChevronRight } from 'lucide-react'
import { generateBookingSlots, formatDate } from '@/lib/data/booking'
import { cn } from '@/lib/utils'

interface StepDateTimeProps {
  selectedDate: string
  selectedTime: string
  onSelect: (date: string, time: string) => void
  onNext: () => void
  onBack: () => void
}

export function StepDateTime({ selectedDate, selectedTime, onSelect, onNext, onBack }: StepDateTimeProps) {
  const slots = useMemo(() => generateBookingSlots(), [])
  const [visibleStartIndex, setVisibleStartIndex] = useState(0)
  const visibleDays = 7

  const visibleSlots = slots.slice(visibleStartIndex, visibleStartIndex + visibleDays)
  const selectedSlot = slots.find(s => s.date === selectedDate)

  const handleDateSelect = (date: string) => {
    onSelect(date, '')
  }

  const handleTimeSelect = (time: string) => {
    onSelect(selectedDate, time)
  }

  const handleContinue = () => {
    if (selectedDate && selectedTime) {
      onNext()
    }
  }

  const canGoBack = visibleStartIndex > 0
  const canGoForward = visibleStartIndex + visibleDays < slots.length

  return (
    <div>
      <h2 className="text-xl font-semibold text-foreground mb-2">
        Choisissez une date et une heure
      </h2>
      <p className="text-muted-foreground mb-6">
        Sélectionnez le créneau qui vous convient le mieux.
      </p>

      {/* Date Selection */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            <h3 className="font-medium text-foreground">Date</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setVisibleStartIndex(Math.max(0, visibleStartIndex - visibleDays))}
              disabled={!canGoBack}
              className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center transition-colors',
                canGoBack
                  ? 'bg-card border border-border hover:bg-muted text-foreground'
                  : 'bg-muted text-muted-foreground cursor-not-allowed'
              )}
              aria-label="Semaine précédente"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => setVisibleStartIndex(Math.min(slots.length - visibleDays, visibleStartIndex + visibleDays))}
              disabled={!canGoForward}
              className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center transition-colors',
                canGoForward
                  ? 'bg-card border border-border hover:bg-muted text-foreground'
                  : 'bg-muted text-muted-foreground cursor-not-allowed'
              )}
              aria-label="Semaine suivante"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2">
          {visibleSlots.map((slot) => {
            const date = new Date(slot.date)
            const dayName = date.toLocaleDateString('fr-FR', { weekday: 'short' })
            const dayNumber = date.getDate()
            const isSelected = selectedDate === slot.date
            const hasSlots = slot.times.length > 0

            return (
              <button
                key={slot.date}
                onClick={() => hasSlots && handleDateSelect(slot.date)}
                disabled={!hasSlots}
                className={cn(
                  'flex flex-col items-center justify-center p-3 rounded-xl border transition-all',
                  isSelected
                    ? 'border-primary bg-primary/10 ring-2 ring-primary/20'
                    : hasSlots
                    ? 'border-border bg-card hover:border-primary/50'
                    : 'border-border bg-muted/50 cursor-not-allowed opacity-50'
                )}
              >
                <span className="text-xs text-muted-foreground uppercase">{dayName}</span>
                <span className={cn(
                  'text-lg font-semibold',
                  isSelected ? 'text-primary' : 'text-foreground'
                )}>
                  {dayNumber}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Time Selection */}
      {selectedDate && selectedSlot && (
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="h-5 w-5 text-primary" />
            <h3 className="font-medium text-foreground">
              Horaires disponibles - <span className="capitalize">{formatDate(selectedDate)}</span>
            </h3>
          </div>

          {selectedSlot.times.length > 0 ? (
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2">
              {selectedSlot.times.map((time) => {
                const isSelected = selectedTime === time
                return (
                  <button
                    key={time}
                    onClick={() => handleTimeSelect(time)}
                    className={cn(
                      'py-3 px-4 rounded-xl border font-medium transition-all',
                      isSelected
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border bg-card text-foreground hover:border-primary/50'
                    )}
                  >
                    {time}
                  </button>
                )
              })}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-8">
              Aucun créneau disponible pour cette date.
            </p>
          )}
        </div>
      )}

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
          onClick={handleContinue}
          disabled={!selectedDate || !selectedTime}
          size="lg"
          className="rounded-full px-8"
        >
          Continuer
        </Button>
      </div>
    </div>
  )
}
