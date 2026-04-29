import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { SectionHeader } from "@/components/section-header"
import { ServiceCard } from "@/components/service-card"
import { CTASection } from "@/components/home/cta-section"
import { services, categoryLabels, type Service } from "@/lib/data"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export const metadata: Metadata = {
  title: "Nos Services | AutoSpa Maroc",
  description: "Découvrez notre gamme complète de services de lavage auto, detailing et traitements de protection. Du lavage express au traitement céramique.",
}

const categories = ["all", "lavage", "detailing", "traitements", "premium"] as const

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-16 bg-muted/30">
          <div className="container mx-auto px-4 lg:px-8">
            <SectionHeader
              badge="Nos Services"
              title="Des services professionnels pour chaque besoin"
              description="Du lavage express au traitement céramique haut de gamme, découvrez notre gamme complète de services pour prendre soin de votre véhicule"
            />
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4 lg:px-8">
            <Tabs defaultValue="all" className="w-full">
              <div className="flex justify-center mb-12">
                <TabsList className="h-auto flex-wrap gap-2 bg-muted/50 p-2">
                  <TabsTrigger value="all" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                    Tous les services
                  </TabsTrigger>
                  {(Object.keys(categoryLabels) as Service["category"][]).map((category) => (
                    <TabsTrigger
                      key={category}
                      value={category}
                      className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                    >
                      {categoryLabels[category]}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              <TabsContent value="all">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {services.map((service) => (
                    <ServiceCard key={service.id} service={service} />
                  ))}
                </div>
              </TabsContent>

              {(Object.keys(categoryLabels) as Service["category"][]).map((category) => (
                <TabsContent key={category} value={category}>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services
                      .filter((s) => s.category === category)
                      .map((service) => (
                        <ServiceCard key={service.id} service={service} />
                      ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </>
  )
}
