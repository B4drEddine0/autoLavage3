import { Metadata } from 'next'
import { ContactForm } from './contact-form'
import { SectionHeader } from '@/components/section-header'
import { Phone, Mail, Clock, Instagram } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contactez-nous pour toute question ou pour réserver votre lavage auto à domicile. Nous sommes à votre écoute.',
}

const contactInfo = [
  {
    icon: Phone,
    title: 'Téléphone',
    content: '0659391584',
    href: 'tel:0659391584',
    description: 'Disponible du lundi au samedi'
  },
  {
    icon: Mail,
    title: 'Email',
    content: 'autolavagemobile@gmail.com',
    href: 'mailto:autolavagemobile@gmail.com',
    description: 'Réponse sous 24h'
  },
  {
    icon: Clock,
    title: 'Horaires',
    content: 'Lun-Sam: 8h-20h',
    description: 'Dimanche: 9h-14h'
  }
]

const socialLinks = [
  { icon: Instagram, href: 'https://instagram.com/auto.lavage_mobile', label: 'Instagram' }
]

export default function ContactPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Contact"
            title="Une question ? Besoin d&apos;aide pour réserver ?"
            description="Contactez-nous via téléphone ou réseaux sociaux. Notre équipe est disponible pour vous accompagner."
          />
        </div>
      </section>

      {/* Contact Section */}
      <section className="pb-20 lg:pb-28">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-card rounded-2xl border border-border p-6 lg:p-8">
                <h2 className="text-xl font-semibold text-foreground mb-6">
                  Envoyez-nous un message
                </h2>
                <ContactForm />
              </div>
            </div>

            {/* Contact Info Sidebar */}
            <div className="space-y-6">
              {/* Contact Cards */}
              {contactInfo.map((item) => (
                <div
                  key={item.title}
                  className="bg-card rounded-2xl border border-border p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <item.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground mb-1">{item.title}</h3>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-primary hover:underline font-medium"
                        >
                          {item.content}
                        </a>
                      ) : (
                        <p className="font-medium text-foreground">{item.content}</p>
                      )}
                      <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Social Links */}
              <div className="bg-card rounded-2xl border border-border p-6">
                <h3 className="font-medium text-foreground mb-4">Suivez-nous</h3>
                <div className="flex items-center gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                      aria-label={social.label}
                    >
                      <social.icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </>
  )
}
