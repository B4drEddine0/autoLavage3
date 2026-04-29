import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, ArrowRight } from "lucide-react"
import type { Service } from "@/lib/data"
import { categoryLabels } from "@/lib/data"

interface ServiceCardProps {
  service: Service
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Card className="group overflow-hidden border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={service.image}
          alt={service.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <Badge variant="secondary" className="bg-background/90 text-foreground">
            {categoryLabels[service.category]}
          </Badge>
          {service.popular && (
            <Badge className="bg-primary text-primary-foreground">
              Populaire
            </Badge>
          )}
        </div>
        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-2xl font-bold text-background">
            {service.price} <span className="text-lg font-normal">Dhs</span>
          </p>
        </div>
      </div>
      <CardContent className="p-6">
        <div className="flex items-center gap-2 text-muted-foreground text-sm mb-3">
          <Clock className="w-4 h-4" />
          <span>{service.duration}</span>
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
          {service.name}
        </h3>
        <p className="text-muted-foreground text-sm line-clamp-2">
          {service.shortDescription}
        </p>
      </CardContent>
      <CardFooter className="p-6 pt-0 flex gap-3">
        <Button asChild variant="outline" className="flex-1">
          <Link href={`/services/${service.slug}`}>
            Voir détails
          </Link>
        </Button>
        <Button asChild className="flex-1">
          <Link href={`/reservation?service=${service.id}`}>
            Réserver
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
