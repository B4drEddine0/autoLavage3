import Link from "next/link"
import { Droplets, Phone, Mail, MapPin, Facebook, Instagram, Youtube } from "lucide-react"

const navigation = {
  services: [
    { name: "Lavage Express", href: "/services/lavage-express" },
    { name: "Lavage Premium", href: "/services/lavage-premium" },
    { name: "Polissage & Lustrage", href: "/services/polissage-lustrage" },
    { name: "Traitement Céramique", href: "/services/traitement-ceramique" },
  ],
  company: [
    { name: "À Propos", href: "/a-propos" },
    { name: "Nos Centres", href: "/centres" },
    { name: "Contact", href: "/contact" },
    { name: "Réserver", href: "/reservation" },
  ],
  centers: [
    { name: "Casablanca - Maarif", href: "/centres/casablanca-maarif" },
    { name: "Rabat - Agdal", href: "/centres/rabat-agdal" },
    { name: "Marrakech - Guéliz", href: "/centres/marrakech-gueliz" },
    { name: "Tanger - Centre", href: "/centres/tanger-centre" },
  ],
  social: [
    { name: "Facebook", href: "#", icon: Facebook },
    { name: "Instagram", href: "#", icon: Instagram },
    { name: "YouTube", href: "#", icon: Youtube },
  ],
}

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <Droplets className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">
                Auto<span className="text-primary">Spa</span>
              </span>
            </Link>
            <p className="text-background/70 mb-6 max-w-sm">
              Le soin premium pour votre véhicule. Réservez en ligne votre lavage auto, detailing et traitements de protection dans nos centres au Maroc.
            </p>
            <div className="space-y-3">
              <a href="tel:+212522123456" className="flex items-center gap-3 text-background/70 hover:text-primary transition-colors">
                <Phone className="w-5 h-5" />
                +212 522 123 456
              </a>
              <a href="mailto:contact@autospa.ma" className="flex items-center gap-3 text-background/70 hover:text-primary transition-colors">
                <Mail className="w-5 h-5" />
                contact@autospa.ma
              </a>
              <div className="flex items-start gap-3 text-background/70">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>4 centres au Maroc : Casablanca, Rabat, Marrakech, Tanger</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Services</h3>
            <ul className="space-y-3">
              {navigation.services.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-background/70 hover:text-primary transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Entreprise</h3>
            <ul className="space-y-3">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-background/70 hover:text-primary transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Centers */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Nos Centres</h3>
            <ul className="space-y-3">
              {navigation.centers.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-background/70 hover:text-primary transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-background/50 text-sm">
            &copy; {new Date().getFullYear()} AutoSpa Maroc. Tous droits réservés.
          </p>
          <div className="flex items-center gap-4">
            {navigation.social.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
                aria-label={item.name}
              >
                <item.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
