import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Phone, Clock, ArrowRight } from "lucide-react"
import type { Center } from "@/lib/data"

interface CenterCardProps {
  center: Center
}

export function CenterCard({ center }: CenterCardProps) {
  return (
    <Card className="group overflow-hidden border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={center.image}
          alt={center.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
        <div className="absolute top-4 left-4">
          <Badge className="bg-primary text-primary-foreground">
            {center.city}
          </Badge>
        </div>
      </div>
      <CardContent className="p-6">
        <h3 className="text-xl font-semibold text-foreground mb-4 group-hover:text-primary transition-colors">
          {center.name}
        </h3>
        <div className="space-y-3 text-sm">
          <div className="flex items-start gap-3 text-muted-foreground">
            <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>{center.address}</span>
          </div>
          <div className="flex items-center gap-3 text-muted-foreground">
            <Phone className="w-4 h-4 flex-shrink-0" />
            <a href={`tel:${center.phone}`} className="hover:text-primary transition-colors">
              {center.phone}
            </a>
          </div>
          <div className="flex items-start gap-3 text-muted-foreground">
            <Clock className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <div>
              <p>Lun-Ven: {center.openingHours.weekdays}</p>
              <p>Sam: {center.openingHours.saturday}</p>
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-6 pt-0 flex gap-3">
        <Button asChild variant="outline" className="flex-1">
          <Link href={`/centres/${center.slug}`}>
            Voir détails
          </Link>
        </Button>
        <Button asChild className="flex-1">
          <Link href={`/reservation?center=${center.id}`}>
            Réserver
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
