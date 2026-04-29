import { Metadata } from 'next'
import { ServicesContent } from './services-content'

export const metadata: Metadata = {
  title: 'Nos Services',
  description: 'Découvrez notre gamme complète de services de lavage auto, detailing et traitements de protection. Du lavage express au traitement céramique.',
}

export default function ServicesPage() {
  return <ServicesContent />
}
