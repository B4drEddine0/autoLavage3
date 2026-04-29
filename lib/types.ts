export interface Service {
  id: string
  slug: string
  name: string
  description: string
  shortDescription: string
  price: number
  duration: number
  category: 'lavage' | 'detailing' | 'traitements' | 'premium'
  features: string[]
  image: string
  popular?: boolean
}

export interface Center {
  id: string
  slug: string
  name: string
  city: string
  address: string
  phone: string
  email: string
  openingHours: {
    weekdays: string
    saturday: string
    sunday: string
  }
  coordinates: {
    lat: number
    lng: number
  }
  image: string
  services: string[]
}

export interface Testimonial {
  id: string
  name: string
  city: string
  rating: number
  comment: string
  service: string
  avatar?: string
}

export interface FAQ {
  id: string
  question: string
  answer: string
  category?: string
}

export interface BookingSlot {
  date: string
  times: string[]
}

export interface BookingFormData {
  centerId?: string
  serviceId: string
  date: string
  time: string
  fullName: string
  phone: string
  email: string
  address: string
  carType: string
  notes?: string
}
