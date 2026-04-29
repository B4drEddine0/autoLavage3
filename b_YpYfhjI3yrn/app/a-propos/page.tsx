import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/section-header"
import { StatCard } from "@/components/stat-card"
import { CTASection } from "@/components/home/cta-section"
import { stats } from "@/lib/data"
import {
  ArrowRight,
  Target,
  Eye,
  Heart,
  Car,
  Award,
  Users,
  Leaf,
} from "lucide-react"

export const metadata: Metadata = {
  title: "À Propos | AutoSpa Maroc",
  description: "Découvrez l'histoire d'AutoSpa, le leader du lavage auto premium au Maroc. Notre mission, nos valeurs et notre engagement envers l'excellence.",
}

const values = [
  {
    icon: Award,
    title: "Excellence",
    description: "Nous visons la perfection dans chaque détail. Chaque véhicule est traité avec le plus grand soin et professionnalisme.",
  },
  {
    icon: Heart,
    title: "Passion",
    description: "Notre équipe est animée par une véritable passion pour l'automobile et le soin des véhicules.",
  },
  {
    icon: Users,
    title: "Service Client",
    description: "La satisfaction de nos clients est notre priorité absolue. Nous sommes à l'écoute de vos besoins.",
  },
  {
    icon: Leaf,
    title: "Éco-responsabilité",
    description: "Nous utilisons des produits biodégradables et recyclons jusqu'à 80% de l'eau utilisée.",
  },
]

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-32 pb-24 overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=1920&h=1080&fit=crop"
              alt="L'équipe AutoSpa"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/60" />
          </div>

          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <div className="max-w-2xl">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                Notre Histoire
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Le soin premium pour votre{" "}
                <span className="text-primary">véhicule</span>
              </h1>
              <p className="mt-6 text-lg text-muted-foreground">
                Depuis 2016, AutoSpa révolutionne le lavage automobile au Maroc avec un engagement sans faille envers la qualité, l&apos;innovation et la satisfaction client.
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <StatCard
                value={stats.vehiclesServed}
                suffix="+"
                label="Véhicules traités"
                icon={<Car className="w-6 h-6 text-primary" />}
              />
              <StatCard
                value={stats.yearsExperience}
                label="Années d'expérience"
                icon={<Award className="w-6 h-6 text-primary" />}
              />
              <StatCard
                value={stats.satisfactionRate}
                suffix="%"
                label="Satisfaction client"
                icon={<Heart className="w-6 h-6 text-primary" />}
              />
              <StatCard
                value={stats.centers}
                label="Centres au Maroc"
                icon={<Users className="w-6 h-6 text-primary" />}
              />
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="py-24">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <SectionHeader
                  badge="Notre Histoire"
                  title="Une passion née de l'excellence"
                  description="AutoSpa est né d'une vision simple : offrir aux Marocains une expérience de lavage automobile digne des standards internationaux les plus élevés."
                  align="left"
                />
                <div className="mt-8 space-y-4 text-muted-foreground">
                  <p>
                    Fondé en 2016 à Casablanca, AutoSpa a rapidement su se démarquer par son approche innovante et son souci du détail. Notre fondateur, passionné d&apos;automobile, a identifié un manque crucial sur le marché marocain : l&apos;absence de services de lavage et de detailing véritablement professionnels.
                  </p>
                  <p>
                    Aujourd&apos;hui, avec 4 centres répartis dans les principales villes du Royaume et plus de 50 000 véhicules traités, AutoSpa est devenu la référence incontournable du soin automobile premium au Maroc.
                  </p>
                  <p>
                    Notre équipe de techniciens qualifiés, formés aux dernières techniques internationales, utilise exclusivement des produits haut de gamme et des équipements de pointe pour garantir des résultats exceptionnels.
                  </p>
                </div>
                <div className="mt-8">
                  <Button asChild>
                    <Link href="/centres">
                      Découvrir nos centres
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=800&h=600&fit=crop"
                    alt="Centre AutoSpa"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-8 -left-8 w-48 h-48 rounded-2xl overflow-hidden border-4 border-background shadow-xl hidden md:block">
                  <Image
                    src="https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=400&h=400&fit=crop"
                    alt="Détail lavage"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-24 bg-muted/30">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="p-8 rounded-2xl bg-background border border-border/50">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <Target className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-4">
                  Notre Mission
                </h3>
                <p className="text-muted-foreground">
                  Offrir à chaque client une expérience de soin automobile exceptionnelle, alliant qualité premium, technologie innovante et service personnalisé. Nous nous engageons à traiter chaque véhicule comme s&apos;il était le nôtre.
                </p>
              </div>
              <div className="p-8 rounded-2xl bg-background border border-border/50">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <Eye className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-4">
                  Notre Vision
                </h3>
                <p className="text-muted-foreground">
                  Devenir la référence absolue du lavage et du detailing automobile en Afrique du Nord, en établissant de nouveaux standards d&apos;excellence et en inspirant l&apos;industrie vers plus de qualité et d&apos;éco-responsabilité.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-24">
          <div className="container mx-auto px-4 lg:px-8">
            <SectionHeader
              badge="Nos Valeurs"
              title="Ce qui nous définit"
              description="Nos valeurs fondamentales guident chacune de nos actions et définissent l'expérience AutoSpa"
            />

            <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="text-center p-6 rounded-2xl bg-muted/30 hover:bg-muted/50 transition-colors"
                >
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <value.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </>
  )
}
