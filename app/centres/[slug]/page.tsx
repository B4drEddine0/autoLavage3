import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ServiceCard } from '@/components/service-card'
import { CTASection } from '@/components/cta-section'
import { MapPin, Phone, Mail, Clock, ArrowLeft, ArrowRight, Navigation } from 'lucide-react'
import { centers, getCenterBySlug } from '@/lib/data/centers'
import { services, getServiceById } from '@/lib/data/services'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const center = getCenterBySlug(slug)
  
  if (!center) {
    return { title: 'Centre non trouvé' }
  }

  return {
    title: `${center.name} - ${center.city}`,
    description: `Centre de lavage auto AutoSpa à ${center.city}. ${center.address}. Réservez votre lavage auto, detailing et traitements de protection.`,
  }
}

export function generateStaticParams() {
  return centers.map((center) => ({
    slug: center.slug,
  }))
}

export default async function CenterDetailPage({ params }: Props) {
  const { slug } = await params
  const center = getCenterBySlug(slug)

  if (!center) {
    notFound()
  }

  // Get available services for this center
  const availableServices = center.services
    .map(id => getServiceById(id))
    .filter((s): s is NonNullable<typeof s> => s !== undefined)

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="absolute inset-0 z-0">
          <Image
            src={center.image}
            alt={center.name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <Link
            href="/centres"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour aux centres
          </Link>

          <div className="max-w-3xl">
            <Badge className="bg-primary/90 text-primary-foreground mb-4">
              {center.city}
            </Badge>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              {center.name}
            </h1>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                <span className="text-lg text-muted-foreground">{center.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <a
                  href={`tel:${center.phone}`}
                  className="text-lg text-muted-foreground hover:text-primary transition-colors"
                >
                  {center.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <a
                  href={`mailto:${center.email}`}
                  className="text-lg text-muted-foreground hover:text-primary transition-colors"
                >
                  {center.email}
                </a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="rounded-full px-8">
                <Link href={`/reservation?center=${center.id}`}>
                  Réserver dans ce centre
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" asChild size="lg" className="rounded-full px-8">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(center.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Navigation className="mr-2 h-4 w-4" />
                  Itinéraire
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Opening Hours */}
            <div className="bg-card rounded-2xl p-6 border border-border">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">Horaires d&apos;ouverture</h2>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Lundi - Vendredi</span>
                  <span className="font-medium text-foreground">{center.openingHours.weekdays}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Samedi</span>
                  <span className="font-medium text-foreground">{center.openingHours.saturday}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Dimanche</span>
                  <span className="font-medium text-foreground">{center.openingHours.sunday}</span>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-card rounded-2xl p-6 border border-border">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">Contact</h2>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Téléphone</p>
                  <a
                    href={`tel:${center.phone}`}
                    className="text-foreground hover:text-primary transition-colors font-medium"
                  >
                    {center.phone}
                  </a>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Email</p>
                  <a
                    href={`mailto:${center.email}`}
                    className="text-foreground hover:text-primary transition-colors font-medium"
                  >
                    {center.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Services Count */}
            <div className="bg-card rounded-2xl p-6 border border-border">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <span className="text-primary font-bold">{availableServices.length}</span>
                </div>
                <h2 className="text-xl font-semibold text-foreground">Services disponibles</h2>
              </div>
              <p className="text-muted-foreground mb-4">
                Ce centre propose {availableServices.length} services différents pour l&apos;entretien de votre véhicule.
              </p>
              <Button variant="outline" asChild className="w-full rounded-full">
                <a href="#services">Voir les services</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="py-16 lg:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8">
            Localisation
          </h2>
          <div className="relative aspect-[16/9] lg:aspect-[21/9] rounded-2xl overflow-hidden border border-border bg-card">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-12 w-12 text-primary mx-auto mb-4" />
                <p className="text-foreground font-medium mb-2">{center.name}</p>
                <p className="text-sm text-muted-foreground mb-4">{center.address}</p>
                <Button variant="outline" asChild className="rounded-full">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(center.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Navigation className="mr-2 h-4 w-4" />
                    Ouvrir dans Google Maps
                  </a>
                </Button>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10" />
          </div>
        </div>
      </section>

      {/* Available Services */}
      <section id="services" className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            Services disponibles
          </h2>
          <p className="text-muted-foreground mb-8">
            Tous les services proposés dans ce centre
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableServices.map((service) => (
              <ServiceCard key={service.id} service={service} variant="compact" />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Prêt à réserver ?"
        description={`Réservez votre créneau au centre ${center.name} et profitez d'un service premium pour votre véhicule.`}
        primaryCTA={{ label: 'Réserver maintenant', href: `/reservation?center=${center.id}` }}
      />
    </>
  )
}
