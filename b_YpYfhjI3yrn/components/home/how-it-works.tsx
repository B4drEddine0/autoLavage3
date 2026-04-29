import Link from "next/link"
import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/section-header"
import { MapPin, Sparkles, Calendar, Car } from "lucide-react"

const steps = [
  {
    icon: MapPin,
    step: "01",
    title: "Choisissez votre centre",
    description: "Sélectionnez le centre AutoSpa le plus proche de chez vous parmi nos 4 emplacements au Maroc.",
  },
  {
    icon: Sparkles,
    step: "02",
    title: "Sélectionnez votre service",
    description: "Parcourez notre gamme de services et choisissez celui qui correspond à vos besoins.",
  },
  {
    icon: Calendar,
    step: "03",
    title: "Réservez votre créneau",
    description: "Choisissez la date et l'heure qui vous conviennent. Confirmation instantanée par email et SMS.",
  },
  {
    icon: Car,
    step: "04",
    title: "Profitez du résultat",
    description: "Déposez votre véhicule et laissez nos experts prendre soin de lui. Récupérez-le comme neuf !",
  },
]

export function HowItWorks() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeader
          badge="Comment ça marche"
          title="Réservez en 4 étapes simples"
          description="Un processus de réservation simple et rapide pour un service premium"
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.step} className="relative">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-full h-0.5 bg-border" />
              )}
              
              <div className="relative z-10 text-center">
                <div className="w-24 h-24 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6 relative">
                  <step.icon className="w-10 h-10 text-primary" />
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center">
                    {step.step}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button asChild size="lg">
            <Link href="/reservation">
              Réserver maintenant
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
