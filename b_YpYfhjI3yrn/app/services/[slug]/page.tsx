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
import { services, categoryLabels } from "@/lib/data"
import { Clock, Check, ArrowRight, ArrowLeft } from "lucide-react"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = services.find((s) => s.slug === slug)
  
  if (!service) {
    return { title: "Service non trouvé" }
  }

  return {
    title: `${service.name} | AutoSpa Maroc`,
    description: service.shortDescription,
  }
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params
  const service = services.find((s) => s.slug === slug)

  if (!service) {
    notFound()
  }

  const relatedServices = services
    .filter((s) => s.category === service.category && s.id !== service.id)
    .slice(0, 3)

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-20">
          <div className="absolute inset-0 h-[50vh] md:h-[60vh]">
            <Image
              src={service.image}
              alt={service.name}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/30" />
          </div>

          <div className="container mx-auto px-4 lg:px-8 relative z-10 pt-16 pb-24">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour aux services
            </Link>

            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-4">
                <Badge variant="secondary" className="bg-background/90">
                  {categoryLabels[service.category]}
                </Badge>
                {service.popular && (
                  <Badge className="bg-primary text-primary-foreground">
                    Populaire
                  </Badge>
                )}
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                {service.name}
              </h1>

              <div className="flex flex-wrap items-center gap-6 text-lg">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="w-5 h-5" />
                  <span>{service.duration}</span>
                </div>
                <div className="text-3xl font-bold text-primary">
                  {service.price} <span className="text-xl font-normal">Dhs</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-16">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-8">
                <div>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">
                    Description
                  </h2>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">
                    Ce qui est inclus
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {service.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-3 p-4 rounded-xl bg-muted/50 border border-border/50"
                      >
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Check className="w-4 h-4 text-primary" />
                        </div>
                        <span className="text-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <Card className="sticky top-24 border-border/50">
                  <CardContent className="p-6 space-y-6">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Prix</p>
                      <p className="text-4xl font-bold text-foreground">
                        {service.price} <span className="text-xl font-normal text-muted-foreground">Dhs</span>
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Durée estimée</p>
                      <p className="text-lg font-semibold text-foreground">{service.duration}</p>
                    </div>

                    <Button asChild className="w-full" size="lg">
                      <Link href={`/reservation?service=${service.id}`}>
                        Réserver ce service
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Link>
                    </Button>

                    <p className="text-sm text-muted-foreground text-center">
                      Paiement sur place après la prestation
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Related Services */}
        {relatedServices.length > 0 && (
          <section className="py-16 bg-muted/30">
            <div className="container mx-auto px-4 lg:px-8">
              <h2 className="text-2xl font-semibold text-foreground mb-8">
                Services similaires
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {relatedServices.map((s) => (
                  <ServiceCard key={s.id} service={s} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  )
}
