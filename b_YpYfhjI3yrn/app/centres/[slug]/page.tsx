import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { ServiceCard } from "@/components/service-card"
import { centers, services } from "@/lib/data"
import { MapPin, Phone, Mail, Clock, ArrowRight, ArrowLeft, Navigation } from "lucide-react"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return centers.map((center) => ({
    slug: center.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const center = centers.find((c) => c.slug === slug)
  
  if (!center) {
    return { title: "Centre non trouvé" }
  }

  return {
    title: `${center.name} | AutoSpa Maroc`,
    description: `Centre de lavage auto premium à ${center.city}. ${center.address}. Réservez votre lavage en ligne.`,
  }
}

export default async function CenterDetailPage({ params }: Props) {
  const { slug } = await params
  const center = centers.find((c) => c.slug === slug)

  if (!center) {
    notFound()
  }

  const centerServices = services.filter((s) => center.services.includes(s.id))

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-20">
          <div className="absolute inset-0 h-[50vh] md:h-[60vh]">
            <Image
              src={center.image}
              alt={center.name}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/30" />
          </div>

          <div className="container mx-auto px-4 lg:px-8 relative z-10 pt-16 pb-24">
            <Link
              href="/centres"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour aux centres
            </Link>

            <div className="max-w-3xl">
              <Badge className="bg-primary text-primary-foreground mb-4">
                {center.city}
              </Badge>

              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                {center.name}
              </h1>

              <div className="flex items-start gap-3 text-lg text-muted-foreground">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-1" />
                <span>{center.address}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-16">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-12">
                {/* Map Placeholder */}
                <div>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">
                    Localisation
                  </h2>
                  <div className="aspect-video rounded-2xl bg-muted/50 border border-border/50 overflow-hidden relative">
                    <Image
                      src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&h=400&fit=crop"
                      alt="Carte"
                      fill
                      className="object-cover opacity-50"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Button variant="secondary" asChild>
                        <a
                          href={`https://www.google.com/maps/search/?api=1&query=${center.coordinates.lat},${center.coordinates.lng}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Navigation className="w-4 h-4 mr-2" />
                          Ouvrir dans Google Maps
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Services */}
                <div>
                  <h2 className="text-2xl font-semibold text-foreground mb-6">
                    Services disponibles
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-6">
                    {centerServices.map((service) => (
                      <ServiceCard key={service.id} service={service} />
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <Card className="sticky top-24 border-border/50">
                  <CardContent className="p-6 space-y-6">
                    <div>
                      <h3 className="font-semibold text-foreground mb-4">
                        Informations de contact
                      </h3>
                      <div className="space-y-4">
                        <a
                          href={`tel:${center.phone}`}
                          className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
                        >
                          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                            <Phone className="w-5 h-5 text-primary" />
                          </div>
                          <span>{center.phone}</span>
                        </a>
                        <a
                          href={`mailto:${center.email}`}
                          className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
                        >
                          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                            <Mail className="w-5 h-5 text-primary" />
                          </div>
                          <span>{center.email}</span>
                        </a>
                      </div>
                    </div>

                    <div className="border-t border-border pt-6">
                      <h3 className="font-semibold text-foreground mb-4">
                        Horaires d&apos;ouverture
                      </h3>
                      <div className="space-y-3 text-sm">
                        <div className="flex items-center gap-3">
                          <Clock className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <p className="text-foreground">Lundi - Vendredi</p>
                            <p className="text-muted-foreground">{center.openingHours.weekdays}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Clock className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <p className="text-foreground">Samedi</p>
                            <p className="text-muted-foreground">{center.openingHours.saturday}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Clock className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <p className="text-foreground">Dimanche</p>
                            <p className="text-muted-foreground">{center.openingHours.sunday}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <Button asChild className="w-full" size="lg">
                      <Link href={`/reservation?center=${center.id}`}>
                        Réserver dans ce centre
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
