import { Service } from '@/lib/types'

export const services: Service[] = [
  {
    id: '1',
    slug: 'lavage-simple',
    name: 'Lavage Simple',
    description: 'Nettoyage extérieur rapide et efficace pour garder votre voiture propre au quotidien. Idéal pour un entretien régulier sans perdre de temps. Notre équipe se déplace chez vous avec tout l\'équipement nécessaire.',
    shortDescription: 'Nettoyage extérieur rapide et efficace pour garder votre voiture propre au quotidien.',
    price: 99,
    duration: 20,
    category: 'lavage',
    features: [
      'Lavage extérieur complet',
      'Shampoing carrosserie',
      'Nettoyage des jantes',
      'Nettoyage des vitres extérieures',
      'Séchage manuel'
    ],
    image: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=800&h=600&fit=crop',
    popular: true
  },
  {
    id: '2',
    slug: 'lavage-complet',
    name: 'Lavage Complet',
    description: 'Nettoyage intérieur + extérieur avec finition professionnelle. Le service idéal pour redonner à votre véhicule son éclat d\'origine. Nous traitons chaque détail avec soin directement à votre domicile.',
    shortDescription: 'Nettoyage intérieur + extérieur avec finition professionnelle.',
    price: 179,
    duration: 45,
    category: 'lavage',
    features: [
      'Lavage extérieur complet',
      'Aspiration intérieur',
      'Nettoyage du tableau de bord',
      'Nettoyage des vitres intérieures et extérieures',
      'Nettoyage des plastiques',
      'Parfum d\'ambiance'
    ],
    image: 'https://images.unsplash.com/photo-1485291571150-772bcfc10da5?w=800&h=600&fit=crop',
    popular: true
  }
]

export const serviceCategories = [
  { id: 'all', name: 'Tous les services' },
  { id: 'lavage', name: 'Lavage' }
]

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find(s => s.slug === slug)
}

export function getServiceById(id: string): Service | undefined {
  return services.find(s => s.id === id)
}

export function getServicesByCategory(category: string): Service[] {
  if (category === 'all') return services
  return services.filter(s => s.category === category)
}
