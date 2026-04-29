import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { SectionHeader } from '@/components/section-header'
import { ArrowRight, Check } from 'lucide-react'

const pricingPlans = [
  {
    name: 'Lavage Simple',
    description: 'Nettoyage extérieur rapide et efficace',
    priceRange: '99 DH',
    features: [
      'Lavage extérieur complet',
      'Nettoyage des jantes',
      'Nettoyage des vitres',
      'Séchage manuel'
    ],
    popular: false
  },
  {
    name: 'Lavage Complet',
    description: 'Nettoyage intérieur + extérieur avec finition professionnelle',
    priceRange: '179 DH',
    features: [
      'Lavage extérieur complet',
      'Aspiration intérieur',
      'Nettoyage du tableau de bord',
      'Nettoyage des vitres int/ext',
      'Parfum d\'ambiance'
    ],
    popular: true
  }
]

export function PricingSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4">
        <SectionHeader
          badge="Tarifs"
          title="Prix transparents, sans frais cachés"
          description="Des tarifs clairs et accessibles pour un service de qualité professionnelle à domicile."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto mb-12">
          {pricingPlans.map((plan) => (
            <div
              key={plan.name}
              className={`relative bg-card rounded-2xl p-6 lg:p-8 border transition-all duration-300 ${
                plan.popular 
                  ? 'border-primary shadow-lg shadow-primary/10' 
                  : 'border-border hover:border-primary/50'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full">
                  Populaire
                </span>
              )}
              
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {plan.name}
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                {plan.description}
              </p>
              
              <div className="mb-6">
                <span className="text-3xl font-bold text-primary">{plan.priceRange}</span>
              </div>
              
              <ul className="space-y-3 mb-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-primary shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              
              <Button 
                asChild 
                variant={plan.popular ? 'default' : 'outline'} 
                className="w-full rounded-full"
              >
                <Link href="/reservation">
                  Réserver maintenant
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground">
          Les prix peuvent varier selon la taille du véhicule et son état.
        </p>
      </div>
    </section>
  )
}
