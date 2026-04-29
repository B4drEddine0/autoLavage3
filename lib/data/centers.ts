import { Center } from '@/lib/types'

export const centers: Center[] = [
  {
    id: '1',
    slug: 'nador-centre',
    name: 'AutoLavage Nador Centre',
    city: 'Nador',
    address: 'Centre-ville, Nador',
    phone: '0659391584',
    email: 'autolavagemobile@gmail.com',
    openingHours: {
      weekdays: '08:00 - 20:00',
      saturday: '08:00 - 20:00',
      sunday: '09:00 - 14:00'
    },
    coordinates: {
      lat: 35.1688,
      lng: -2.9287
    },
    image: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=800&h=600&fit=crop',
    services: ['1', '2']
  },
  {
    id: '2',
    slug: 'nador-hay-matar',
    name: 'AutoLavage Hay Matar',
    city: 'Nador',
    address: 'Hay Matar, Nador',
    phone: '0659391584',
    email: 'autolavagemobile@gmail.com',
    openingHours: {
      weekdays: '08:00 - 20:00',
      saturday: '08:00 - 20:00',
      sunday: '09:00 - 15:00'
    },
    coordinates: {
      lat: 35.1770,
      lng: -2.9332
    },
    image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&h=600&fit=crop',
    services: ['1', '2']
  },
  {
    id: '3',
    slug: 'al-aroui',
    name: 'AutoLavage Al Aroui',
    city: 'Al Aroui',
    address: 'Al Aroui, Nador',
    phone: '0659391584',
    email: 'autolavagemobile@gmail.com',
    openingHours: {
      weekdays: '08:00 - 20:00',
      saturday: '08:00 - 20:00',
      sunday: '09:00 - 14:00'
    },
    coordinates: {
      lat: 35.0137,
      lng: -3.0061
    },
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=600&fit=crop',
    services: ['1', '2']
  },
  {
    id: '4',
    slug: 'zghanghan-selouane',
    name: 'AutoLavage Zghanghan & Selouane',
    city: 'Nador',
    address: 'Zones Zghanghan et Selouane',
    phone: '0659391584',
    email: 'autolavagemobile@gmail.com',
    openingHours: {
      weekdays: '08:00 - 20:00',
      saturday: '08:00 - 20:00',
      sunday: '09:00 - 14:00'
    },
    coordinates: {
      lat: 35.1402,
      lng: -2.9636
    },
    image: 'https://images.unsplash.com/photo-1592853625601-bb9d23da12fc?w=800&h=600&fit=crop',
    services: ['1', '2']
  }
]

export function getCenterBySlug(slug: string): Center | undefined {
  return centers.find(c => c.slug === slug)
}

export function getCenterById(id: string): Center | undefined {
  return centers.find(c => c.id === id)
}

export function getCentersByCity(city: string): Center[] {
  return centers.filter(c => c.city.toLowerCase() === city.toLowerCase())
}

export function getAllCities(): string[] {
  return [...new Set(centers.map(c => c.city))]
}
