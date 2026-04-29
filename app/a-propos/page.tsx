import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { SectionHeader } from '@/components/section-header'
import { CTASection } from '@/components/cta-section'
import { Target, Eye, Heart, Shield, Award, Users, Sparkles, ArrowRight, CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'À Propos',
  description: 'Découvrez AutoSpa, le leader du lavage auto premium au Maroc. Notre histoire, notre mission et nos valeurs.',
}

const values = [
  {
    icon: Sparkles,
    title: 'Excellence',
    description: 'Nous visons l\'excellence dans chaque prestation, utilisant les meilleures techniques et produits du marché.'
  },
  {
    icon: Heart,
    title: 'Passion',
    description: 'Notre passion pour l\'automobile nous pousse à traiter chaque véhicule comme s\'il était le nôtre.'
  },
  {
    icon: Shield,
    title: 'Confiance',
    description: 'La confiance de nos clients est notre priorité. Transparence, honnêteté et respect guident nos actions.'
  },
  {
    icon: Users,
    title: 'Service Client',
    description: 'Nous plaçons la satisfaction client au cœur de notre activité avec un service personnalisé et attentionné.'
  }
]

const stats = [
  { value: '2015', label: 'Année de création' },
  { value: '50K+', label: 'Véhicules traités' },
  { value: '5', label: 'Centres au Maroc' },
  { value: '98%', label: 'Clients satisfaits' }
]

const milestones = [
  { year: '2015', title: 'Création', description: 'Ouverture du premier centre AutoSpa à Casablanca Maarif.' },
  { year: '2017', title: 'Expansion', description: 'Ouverture de notre deuxième centre à Rabat Agdal.' },
  { year: '2019', title: 'Innovation', description: 'Introduction des traitements céramique professionnels.' },
  { year: '2021', title: 'Croissance', description: 'Ouverture des centres de Marrakech et Tanger.' },
  { year: '2023', title: 'Digital', description: 'Lancement de la plateforme de réservation en ligne.' },
  { year: '2024', title: 'Aujourd\'hui', description: '5 centres, 50 000+ véhicules traités, leader du marché.' }
]

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1920&h=1080&fit=crop"
            alt="Équipe AutoSpa"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block text-xs font-medium text-primary uppercase tracking-wider mb-4 bg-primary/10 px-3 py-1 rounded-full">
              Notre Histoire
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
              Le soin premium pour votre véhicule depuis 2015
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed text-pretty">
              AutoSpa est né de la passion pour l&apos;automobile et de la volonté d&apos;offrir aux Marocains un service de lavage et de detailing à la hauteur de leurs exigences.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-primary mb-1">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="inline-block text-xs font-medium text-primary uppercase tracking-wider mb-4 bg-primary/10 px-3 py-1 rounded-full">
                Notre Histoire
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Une passion devenue référence
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Tout a commencé en 2015, lorsque notre fondateur, passionné d&apos;automobiles, a constaté le manque de services de lavage premium au Maroc. Avec l&apos;ambition de combler ce vide, AutoSpa a ouvert son premier centre à Casablanca.
                </p>
                <p>
                  Depuis, nous avons développé un réseau de 5 centres à travers le Royaume, formé des dizaines de professionnels aux techniques de detailing les plus avancées, et traité plus de 50 000 véhicules.
                </p>
                <p>
                  Notre engagement envers la qualité et la satisfaction client nous a permis de devenir la référence du lavage auto premium au Maroc.
                </p>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800&h=600&fit=crop"
                alt="Centre AutoSpa"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 lg:py-28 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mission */}
            <div className="bg-card rounded-2xl p-8 border border-border">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Notre Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                Offrir à chaque client une expérience de soin automobile exceptionnelle, en combinant expertise technique, produits premium et service client irréprochable. Nous nous engageons à redonner à chaque véhicule son éclat d&apos;origine.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-card rounded-2xl p-8 border border-border">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <Eye className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Notre Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                Devenir le leader incontesté du detailing automobile au Maroc et en Afrique du Nord, reconnu pour notre excellence, notre innovation et notre engagement envers la satisfaction client.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Nos Valeurs"
            title="Ce qui nous définit"
            description="Nos valeurs sont au cœur de chaque action que nous entreprenons et guident notre engagement envers nos clients."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-card rounded-2xl p-6 border border-border hover:border-primary/50 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 lg:py-28 bg-secondary/30">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Notre Parcours"
            title="Les étapes clés de notre histoire"
            description="Depuis 2015, nous avons construit pas à pas notre réputation d'excellence."
          />

          <div className="max-w-3xl mx-auto">
            <div className="relative">
              {/* Line */}
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-1/2" />

              {milestones.map((milestone, index) => (
                <div
                  key={milestone.year}
                  className={`relative flex items-start gap-6 mb-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-primary md:-translate-x-1/2 mt-2" />

                  {/* Content */}
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <span className="inline-block text-sm font-bold text-primary mb-1">{milestone.year}</span>
                    <h3 className="font-semibold text-foreground mb-1">{milestone.title}</h3>
                    <p className="text-sm text-muted-foreground">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Trust Us */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=800&h=600&fit=crop"
                alt="Équipe AutoSpa au travail"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <span className="inline-block text-xs font-medium text-primary uppercase tracking-wider mb-4 bg-primary/10 px-3 py-1 rounded-full">
                Pourquoi nous faire confiance
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                L&apos;excellence au service de votre véhicule
              </h2>
              <div className="space-y-4 mb-8">
                {[
                  'Équipes formées aux dernières techniques de detailing',
                  'Produits professionnels haut de gamme',
                  'Équipements modernes et performants',
                  'Garantie satisfaction sur toutes nos prestations',
                  'Devis transparent et sans surprise',
                  'Service client réactif et à l\'écoute'
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
              <Button asChild size="lg" className="rounded-full px-8">
                <Link href="/reservation">
                  Réserver maintenant
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
