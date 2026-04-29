'use client'

import Link from 'next/link'
import {
  Car,
  Droplets,
  Sparkles,
  Wind,
  SprayCan,
  ShieldCheck,
  Wrench,
  Gauge,
  MapPin,
  PhoneCall
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { SectionHeader } from '@/components/section-header'

type PackFeature = {
  label: string
  icon: LucideIcon
}

type ServicePack = {
  id: string
  name: string
  subtitle: string
  description: string
  priceLabel: string
  image: string
  popular?: boolean
  features: PackFeature[]
}

const servicePacks: ServicePack[] = [
  {
    id: 'basic',
    name: 'Pack Basic - Rapide',
    subtitle: 'Le choix express pour un véhicule propre rapidement.',
    description: 'Parfait pour un entretien rapide au quotidien.',
    priceLabel: 'à partir de 49 DHS',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=900&fit=crop',
    features: [
      { label: 'Lavage extérieur', icon: Car },
      { label: 'Aspirateur intérieur', icon: Wind },
      { label: 'Séchage', icon: Droplets }
    ]
  },
  {
    id: 'standard',
    name: 'Pack Standard - Confort',
    subtitle: 'Un nettoyage intérieur/extérieur complet et équilibré.',
    description: 'Le meilleur rapport confort et résultat.',
    priceLabel: 'à partir de 89 DHS',
    image: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=1200&h=900&fit=crop',
    popular: true,
    features: [
      { label: 'Lavage extérieur', icon: Car },
      { label: 'Nettoyage intérieur complet', icon: Sparkles },
      { label: 'Nettoyage des vitres', icon: ShieldCheck },
      { label: 'Parfum', icon: SprayCan }
    ]
  },
  {
    id: 'premium',
    name: 'Pack Premium - Pro Clean',
    subtitle: 'Une finition détaillée pour une voiture impeccable.',
    description: 'Idéal pour les clients qui veulent une qualité premium.',
    priceLabel: 'à partir de 139 DHS',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&h=900&fit=crop',
    features: [
      { label: 'Lavage extérieur détaillé', icon: Car },
      { label: 'Nettoyage intérieur profond', icon: Sparkles },
      { label: 'Shampooing des sièges', icon: Droplets },
      { label: 'Nettoyage tableau de bord', icon: ShieldCheck },
      { label: 'Finition cire (wax)', icon: SprayCan }
    ]
  },
  {
    id: 'full-service',
    name: 'Pack Full Service - Total Care',
    subtitle: 'Lavage + maintenance rapide pour rouler serein.',
    description: 'Une solution complète entretien et vérification.',
    priceLabel: 'à partir de 299 DHS',
    image: 'https://images.unsplash.com/photo-1493238792000-8113da705763?w=1200&h=900&fit=crop',
    features: [
      { label: 'Lavage Premium', icon: Sparkles },
      { label: 'Vidange (huile + filtre)', icon: Wrench },
      { label: 'Vérification rapide (pneus, eau...)', icon: Gauge }
    ]
  }
]

export function ServicesContent() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28 bg-background">
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl animate-pulse" />
      <div className="pointer-events-none absolute top-1/3 -right-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl animate-pulse [animation-delay:700ms]" />
      <div className="pointer-events-none absolute -bottom-28 left-1/3 h-80 w-80 rounded-full bg-primary/10 blur-3xl animate-pulse [animation-delay:1200ms]" />

      <div className="container mx-auto px-4">
        <div className="mx-auto mb-7 flex w-fit flex-wrap items-center justify-center gap-3 rounded-full border border-border bg-card/95 px-4 py-2 text-xs font-medium text-foreground shadow-sm backdrop-blur md:text-sm">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-primary" />
            Nador Oriental
          </span>
          <span className="hidden h-4 w-px bg-border md:block" />
          <a
            href="tel:+212659391584"
            className="inline-flex items-center gap-1.5 text-primary transition-colors hover:text-primary/80"
          >
            <PhoneCall className="h-4 w-4" />
            +212659391584
          </a>
        </div>

        <SectionHeader
          badge="Services"
          title="Nos Packs de Lavage"
          description="Choisissez le pack idéal pour votre véhicule. Nos équipes se déplacent à domicile partout au Maroc."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8 mt-12">
          {servicePacks.map((pack, index) => (
            <article
              key={pack.id}
            className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-md transition-all duration-500 hover:-translate-y-2 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/20"
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
              {pack.popular && (
                <span className="absolute right-3 top-3 z-10 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-md">
                  Populaire
                </span>
              )}

              <div className="relative h-44 overflow-hidden">
                <img
                  src={pack.image}
                  alt={pack.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/30 to-transparent" />
              </div>

              <div className="p-5 lg:p-6">
                <h3 className="text-lg font-bold tracking-tight text-foreground">{pack.name}</h3>
                <p className="mt-1 text-sm font-medium text-primary">{pack.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{pack.description}</p>

                <ul className="mt-5 space-y-2.5">
                  {pack.features.map((feature) => (
                    <li key={feature.label} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                      <feature.icon className="mt-0.5 h-4 w-4 shrink-0 text-primary transition-colors group-hover:text-primary/80" />
                      <span>{feature.label}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center justify-between gap-3">
                  <p className="rounded-md bg-primary/10 px-2.5 py-1 text-base font-extrabold tracking-tight text-primary">{pack.priceLabel}</p>
                  <Link
                    href="/reservation"
                    className="inline-flex items-center rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/30"
                  >
                    Réserver
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
