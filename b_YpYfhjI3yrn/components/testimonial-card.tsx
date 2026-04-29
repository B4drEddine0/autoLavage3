import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"
import type { Testimonial } from "@/lib/data"

interface TestimonialCardProps {
  testimonial: Testimonial
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <Card className="border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg h-full">
      <CardContent className="p-6 flex flex-col h-full">
        <div className="flex items-center gap-1 mb-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < testimonial.rating
                  ? "fill-primary text-primary"
                  : "fill-muted text-muted"
              }`}
            />
          ))}
        </div>
        <div className="relative flex-1">
          <Quote className="absolute -top-1 -left-1 w-8 h-8 text-primary/10" />
          <p className="text-muted-foreground relative z-10 pl-4">
            {testimonial.comment}
          </p>
        </div>
        <div className="mt-6 pt-6 border-t border-border flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-primary font-semibold">{testimonial.avatar}</span>
          </div>
          <div>
            <p className="font-semibold text-foreground">{testimonial.name}</p>
            <p className="text-sm text-muted-foreground">{testimonial.city} • {testimonial.service}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
