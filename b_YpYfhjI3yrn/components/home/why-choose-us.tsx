import { SectionHeader } from "@/components/section-header"
import { Sparkles, ShieldCheck, Clock, Users, Leaf, Award } from "lucide-react"

const features = [
  {
    icon: Sparkles,
    title: "Qualité Premium",
    description: "Des produits professionnels et des techniques de pointe pour un résultat impeccable à chaque prestation.",
  },
  {
    icon: ShieldCheck,
    title: "Garantie Satisfaction",
    description: "Si le résultat ne vous satisfait pas, nous recommençons gratuitement. Votre satisfaction est notre priorité.",
  },
  {
    icon: Clock,
    title: "Réservation Facile",
    description: "Réservez en ligne en quelques clics, choisissez votre créneau et recevez une confirmation instantanée.",
  },
  {
    icon: Users,
    title: "Équipe Experte",
    description: "Nos techniciens sont formés aux dernières techniques de detailing et passionnés par leur métier.",
  },
  {
    icon: Leaf,
    title: "Éco-Responsable",
    description: "Nous utilisons des produits biodégradables et un système de recyclage de l'eau pour protéger l'environnement.",
  },
  {
    icon: Award,
    title: "8 Ans d'Expérience",
    description: "Plus de 50 000 véhicules traités avec un taux de satisfaction de 98%. La confiance se mérite.",
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeader
          badge="Pourquoi Nous"
          title="Pourquoi choisir AutoSpa ?"
          description="Découvrez ce qui fait de nous le leader du lavage auto premium au Maroc"
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group p-8 rounded-2xl bg-background border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <feature.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
