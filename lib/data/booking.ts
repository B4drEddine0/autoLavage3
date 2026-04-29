import { BookingSlot } from '@/lib/types'

// Generate booking slots for the next 14 days
export function generateBookingSlots(): BookingSlot[] {
  const slots: BookingSlot[] = []
  const today = new Date()
  
  for (let i = 1; i <= 14; i++) {
    const date = new Date(today)
    date.setDate(today.getDate() + i)
    
    const dayOfWeek = date.getDay()
    let times: string[] = []
    
    if (dayOfWeek === 0) {
      // Sunday - limited hours
      times = ['09:00', '10:00', '11:00', '12:00', '13:00']
    } else if (dayOfWeek === 6) {
      // Saturday
      times = ['08:00', '09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00']
    } else {
      // Weekdays
      times = ['08:00', '09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00']
    }
    
    // Randomly remove some slots to simulate availability
    times = times.filter(() => Math.random() > 0.2)
    
    slots.push({
      date: date.toISOString().split('T')[0],
      times
    })
  }
  
  return slots
}

export const carTypes = [
  'Toutes les marques / toutes les societes',
  'Citadine',
  'Berline',
  'SUV / 4x4',
  'Monospace',
  'Utilitaire',
  'Taxi',
  'Bus / Autocar',
  'Moto / Scooter',
  'Coupé / Sport',
  'Véhicule de luxe'
]

export function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  })
}

export function formatPrice(price: number): string {
  return `${price} Dhs`
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} min`
  }
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  if (mins === 0) {
    return `${hours}h`
  }
  return `${hours}h${mins}`
}
