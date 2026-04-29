import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { SectionHeader } from '@/components/section-header'
import { MapPin, Calendar, Clock, CheckCircle, ArrowRight } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Calendar,
    title: 'Choisir service',
    description: 'Sélectionnez le type de lavage qui correspond à vos besoins : simple ou complet.'
  },
  {
    number: '02',
    icon: Clock,
    title: 'Sélectionner date et heure',
    description: 'Choisissez la date et l\'heure qui vous conviennent selon votre emploi du temps.'
  },
  {
    number: '03',
    icon: MapPin,
    title: 'Entrer adresse',
    description: 'Indiquez votre adresse : domicile, bureau ou tout autre lieu de votre choix.'
  },
  {
    number: '04',
    icon: CheckCircle,
    title: 'Confirmer réservation',
    description: 'Validez votre réservation et nous nous occupons du reste. Notre équipe arrive à l\'heure convenue.'
  }
]

export function HowItWorks() {
  return (
    <section className="py-20 lg:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        <SectionHeader
          badge="Comment ça marche"
          title="Réservez votre lavage maintenant"
          description="Choisissez la date, l'heure et le lieu, et nous nous occupons du reste. Notre service est flexible et s'adapte à votre emploi du temps."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-12">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[calc(50%+40px)] w-[calc(100%-80px)] h-[2px] bg-border">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary" />
                </div>
              )}
              
              <div className="relative bg-card rounded-2xl p-6 lg:p-8 border border-border text-center h-full">
                <div className="relative w-20 h-20 mx-auto mb-4">
                  <div className="absolute inset-0 rounded-full bg-primary/10" />
                  <div className="absolute inset-2 rounded-full bg-primary/20 flex items-center justify-center">
                    <step.icon className="h-8 w-8 text-primary" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button asChild size="lg" className="rounded-full px-8">
            <Link href="/reservation">
              Commencer la réservation
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
