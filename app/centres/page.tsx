import { Metadata } from 'next'
import { SectionHeader } from '@/components/section-header'
import { CenterCard } from '@/components/center-card'
import { CTASection } from '@/components/cta-section'
import { centers, getAllCities } from '@/lib/data/centers'
import { MapPin } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Nos Centres',
  description: 'Trouvez votre zone AutoLavage a Nador et ses environs pour reserver un lavage auto a domicile.',
}

export default function CentersPage() {
  const cities = getAllCities()

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Nos Centres"
            title="Trouvez un centre près de chez vous"
            description="Nos equipes couvrent Nador, Al Aroui, Zghanghan et Selouane pour vous proposer un lavage a domicile rapide."
          />

          {/* Cities Overview */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {cities.map((city) => {
              const centersInCity = centers.filter(c => c.city === city).length
              return (
                <div
                  key={city}
                  className="flex items-center gap-2 bg-card border border-border rounded-full px-4 py-2"
                >
                  <MapPin className="h-4 w-4 text-primary" />
                  <span className="font-medium text-foreground">{city}</span>
                  <span className="text-sm text-muted-foreground">({centersInCity})</span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Centers Grid */}
      <section className="pb-20 lg:pb-28">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {centers.map((center) => (
              <CenterCard key={center.id} center={center} />
            ))}
          </div>
        </div>
      </section>

      {/* Map Section Placeholder */}
      <section className="py-16 lg:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
            Nos emplacements au Maroc
          </h2>
          <div className="relative aspect-[16/9] lg:aspect-[21/9] rounded-2xl overflow-hidden border border-border bg-card">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-12 w-12 text-primary mx-auto mb-4" />
                <p className="text-foreground font-medium mb-2">Carte interactive</p>
                <p className="text-sm text-muted-foreground">
                  Nador, Al Aroui, Zghanghan, Selouane
                </p>
              </div>
            </div>
            {/* This would be replaced with an actual map component */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10" />
          </div>
        </div>
      </section>

      <CTASection
        title="Prêt à nous rendre visite ?"
        description="Reservez votre creneau et notre equipe se deplace directement a votre adresse."
      />
    </>
  )
}
