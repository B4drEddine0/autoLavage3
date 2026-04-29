import Link from "next/link"
import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/section-header"
import { ServiceCard } from "@/components/service-card"
import { services } from "@/lib/data"
import { ArrowRight } from "lucide-react"

export function ServicesPreview() {
  const popularServices = services.filter((s) => s.popular).slice(0, 3)

  return (
    <section className="py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeader
          badge="Nos Services"
          title="Des services adaptés à vos besoins"
          description="Du lavage express au traitement céramique, découvrez notre gamme complète de services pour prendre soin de votre véhicule"
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {popularServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button asChild variant="outline" size="lg">
            <Link href="/services">
              Voir tous nos services
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
