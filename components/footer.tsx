import Link from 'next/link'
import Image from 'next/image'
import { Phone, Mail, Clock, Instagram } from 'lucide-react'

const footerLinks = {
  services: [
    { href: '/services/lavage-simple', label: 'Lavage Simple' },
    { href: '/services/lavage-complet', label: 'Lavage Complet' },
    { href: '/services', label: 'Tous les services' }
  ],
  company: [
    { href: '/contact', label: 'Contact' },
    { href: '/reservation', label: 'Réserver' }
  ],
  legal: []
}

const cities = ['Nador', 'Al Aroui', 'Zghanghan', 'Selouane']

export function Footer() {
  return (
    <footer className="bg-secondary border-t border-border">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Image
                src="/autolavage-mobile-logo.png"
                alt="AutoLavage Mobile"
                width={44}
                height={44}
                className="h-11 w-11 rounded-lg object-cover border border-border"
              />
              <div className="flex flex-col">
                <span className="text-xl font-bold text-foreground tracking-[0.08em] uppercase">AUTOLAVAGE</span>
                <span className="text-[10px] text-muted-foreground uppercase tracking-[0.22em] -mt-1">MOBILE</span>
              </div>
            </Link>
            <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
              Service de lavage automobile professionnel à domicile. Simple, rapide et écologique.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com/auto.lavage_mobile"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Nos Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Entreprise</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="font-semibold text-foreground mb-4 mt-6">Zones desservies</h3>
            <ul className="space-y-2">
              {cities.map((city) => (
                <li key={city} className="text-sm text-muted-foreground">
                  {city}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-primary mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground">Téléphone</p>
                  <a href="tel:0659391584" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    0659391584
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-primary mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground">Email</p>
                  <a href="mailto:autolavagemobile@gmail.com" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    autolavagemobile@gmail.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-4 w-4 text-primary mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground">Horaires</p>
                  <p className="text-sm text-muted-foreground">Lun-Sam: 08h00 - 20h00</p>
                  <p className="text-sm text-muted-foreground">Dim: 09h00 - 14h00</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-border">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} AutoLavage. Tous droits réservés.
            </p>
            <div className="flex items-center gap-6" />
          </div>
        </div>
      </div>
    </footer>
  )
}
