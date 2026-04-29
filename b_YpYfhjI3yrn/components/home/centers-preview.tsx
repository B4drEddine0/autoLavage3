import Link from "next/link"
import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/section-header"
import { CenterCard } from "@/components/center-card"
import { centers } from "@/lib/data"
import { ArrowRight } from "lucide-react"

export function CentersPreview() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeader
          badge="Nos Centres"
          title="Trouvez le centre le plus proche"
          description="4 centres stratégiquement situés dans les principales villes du Maroc pour vous servir"
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {centers.slice(0, 4).map((center) => (
            <CenterCard key={center.id} center={center} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button asChild variant="outline" size="lg">
            <Link href="/centres">
              Voir tous nos centres
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
