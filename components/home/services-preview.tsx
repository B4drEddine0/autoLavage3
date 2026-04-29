import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { SectionHeader } from '@/components/section-header'
import { ServiceCard } from '@/components/service-card'
import { ArrowRight } from 'lucide-react'
import { services } from '@/lib/data/services'

export function ServicesPreview() {
  // Show only popular services
  const popularServices = services.filter(s => s.popular).slice(0, 3)

  return (
    <section className="py-20 lg:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        <SectionHeader
          badge="Nos Services"
          title="Des prestations adaptées à vos besoins"
          description="Lavage simple ou lavage complet a domicile, selon vos besoins."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {popularServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        <div className="text-center">
          <Button asChild variant="outline" size="lg" className="rounded-full px-8">
            <Link href="/services">
              Voir tous nos services
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
