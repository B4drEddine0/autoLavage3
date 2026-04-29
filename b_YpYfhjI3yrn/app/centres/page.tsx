import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { SectionHeader } from "@/components/section-header"
import { CenterCard } from "@/components/center-card"
import { CTASection } from "@/components/home/cta-section"
import { centers } from "@/lib/data"

export const metadata: Metadata = {
  title: "Nos Centres | AutoSpa Maroc",
  description: "Trouvez le centre AutoSpa le plus proche de chez vous. 4 centres au Maroc : Casablanca, Rabat, Marrakech et Tanger.",
}

export default function CentersPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-16 bg-muted/30">
          <div className="container mx-auto px-4 lg:px-8">
            <SectionHeader
              badge="Nos Centres"
              title="Trouvez le centre le plus proche"
              description="4 centres stratégiquement situés dans les principales villes du Maroc pour vous servir avec le même niveau d'excellence"
            />
          </div>
        </section>

        {/* Centers Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {centers.map((center) => (
                <CenterCard key={center.id} center={center} />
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
