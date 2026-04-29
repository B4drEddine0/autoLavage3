import { SectionHeader } from '@/components/section-header'
import { User, Building2, Home, Car } from 'lucide-react'

const audiences = [
  {
    icon: User,
    title: 'Particuliers',
    description: 'Service flexible qui s\'adapte à votre emploi du temps. Idéal pour les personnes actives qui manquent de temps.'
  },
  {
    icon: Building2,
    title: 'Entreprises',
    description: 'Solutions sur mesure pour les flottes d\'entreprise avec tarifs dégressifs et facturation mensuelle.'
  },
  {
    icon: Home,
    title: 'Résidences',
    description: 'Service groupé pour les copropriétés et résidences avec des offres avantageuses pour les résidents.'
  },
  {
    icon: Car,
    title: 'Voitures de luxe',
    description: 'Un soin particulier pour vos véhicules haut de gamme avec des produits premium adaptés.'
  }
]

export function AudienceSection() {
  return (
    <section className="py-20 lg:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        <SectionHeader
          badge="Pour qui ?"
          title="Un service adapté à tous"
          description="Que vous soyez un particulier, une entreprise ou une résidence, nous avons une solution pour vous."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {audiences.map((audience) => (
            <div
              key={audience.title}
              className="group relative bg-card rounded-2xl p-6 lg:p-8 border border-border hover:border-primary/50 transition-all duration-300 text-center"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <audience.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {audience.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {audience.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
