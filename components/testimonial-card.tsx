import { Star, Quote } from 'lucide-react'
import { Testimonial } from '@/lib/types'

interface TestimonialCardProps {
  testimonial: Testimonial
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="relative bg-card rounded-2xl p-6 border border-border hover:border-primary/30 transition-all duration-300">
      <Quote className="absolute top-6 right-6 h-8 w-8 text-primary/20" />
      
      <div className="flex items-center gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${
              i < testimonial.rating
                ? 'text-yellow-500 fill-yellow-500'
                : 'text-muted-foreground'
            }`}
          />
        ))}
      </div>
      
      <p className="text-foreground mb-4 leading-relaxed">
        &ldquo;{testimonial.comment}&rdquo;
      </p>
      
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div>
          <p className="font-medium text-foreground">{testimonial.name}</p>
          <p className="text-sm text-muted-foreground">{testimonial.city}</p>
        </div>
        <span className="text-xs text-primary bg-primary/10 px-2 py-1 rounded-full">
          {testimonial.service}
        </span>
      </div>
    </div>
  )
}
