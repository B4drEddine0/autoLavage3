import { SectionHeader } from '@/components/section-header'
import { TestimonialCard } from '@/components/testimonial-card'
import { testimonials } from '@/lib/data/testimonials'

export function Testimonials() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4">
        <SectionHeader
          badge="Témoignages"
          title="Ce que disent nos clients"
          description="La satisfaction de nos clients est notre priorité. Découvrez leurs avis sur nos services."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  )
}
