import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { SectionHeader } from '@/components/section-header'
import { CenterCard } from '@/components/center-card'
import { ArrowRight } from 'lucide-react'
import { centers } from '@/lib/data/centers'

export function CentersPreview() {
  // Show first 3 centers
  const previewCenters = centers.slice(0, 3)

  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4">
        <SectionHeader
          badge="Nos Centres"
          title="Nador et ses environs"
          description="Notre service couvre Nador, Al Aroui, Zghanghan et Selouane pour un lavage auto a domicile."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {previewCenters.map((center) => (
            <CenterCard key={center.id} center={center} />
          ))}
        </div>

        <div className="text-center">
          <Button asChild variant="outline" size="lg" className="rounded-full px-8">
            <Link href="/centres">
              Voir tous nos centres
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
