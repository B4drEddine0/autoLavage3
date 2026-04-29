import { SectionHeader } from '@/components/section-header'
import { Shield, Sparkles, Clock, Award, Users, Leaf } from 'lucide-react'

const features = [
  {
    icon: Users,
    title: 'Service à domicile',
    description: 'Pas besoin de vous déplacer, nous venons directement chez vous ou sur votre lieu de travail.'
  },
  {
    icon: Clock,
    title: 'Gain de temps',
    description: 'Optimisez votre emploi du temps grâce à notre service flexible qui s\'adapte à vos disponibilités.'
  },
  {
    icon: Leaf,
    title: 'Produits écologiques',
    description: 'Nous utilisons des produits respectueux de l\'environnement sans gaspillage d\'eau.'
  },
  {
    icon: Sparkles,
    title: 'Qualité professionnelle',
    description: 'Un résultat impeccable garanti grâce à notre équipe d\'experts et nos équipements professionnels.'
  },
  {
    icon: Shield,
    title: 'Réservation facile',
    description: 'Réservez votre lavage en quelques clics via notre plateforme simple et intuitive.'
  },
  {
    icon: Award,
    title: 'Prix transparents',
    description: 'Des tarifs clairs sans frais cachés. Vous savez exactement ce que vous payez.'
  }
]

export function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4">
        <SectionHeader
          badge="Nos Avantages"
          title="Pourquoi nous choisir ?"
          description="Service à domicile, gain de temps, produits écologiques et qualité professionnelle pour le meilleur soin de votre véhicule."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative bg-card rounded-2xl p-6 lg:p-8 border border-border hover:border-primary/50 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
