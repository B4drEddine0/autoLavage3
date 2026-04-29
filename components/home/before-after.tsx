'use client'

import { useState } from 'react'
import Image from 'next/image'
import { SectionHeader } from '@/components/section-header'
import { cn } from '@/lib/utils'

const beforeAfterImages = [
  {
    id: '1',
    title: 'Polissage Carrosserie',
    before: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&h=400&fit=crop&q=60',
    after: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&h=400&fit=crop'
  },
  {
    id: '2',
    title: 'Nettoyage Intérieur',
    before: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=400&fit=crop&q=60',
    after: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&h=400&fit=crop'
  },
  {
    id: '3',
    title: 'Traitement Céramique',
    before: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&h=400&fit=crop&q=60',
    after: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=600&h=400&fit=crop'
  }
]

export function BeforeAfter() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [sliderPosition, setSliderPosition] = useState(50)

  const activeItem = beforeAfterImages[activeIndex]

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value))
  }

  return (
    <section className="py-20 lg:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        <SectionHeader
          badge="Résultats"
          title="Avant / Après"
          description="Découvrez la transformation de nos véhicules traités. Des résultats visibles et durables."
        />

        {/* Tabs */}
        <div className="flex justify-center gap-2 mb-8">
          {beforeAfterImages.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setActiveIndex(index)}
              className={cn(
                'px-4 py-2 rounded-full text-sm font-medium transition-all',
                activeIndex === index
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card text-muted-foreground hover:text-foreground border border-border'
              )}
            >
              {item.title}
            </button>
          ))}
        </div>

        {/* Before/After Slider */}
        <div className="max-w-4xl mx-auto">
          <div className="relative aspect-[3/2] rounded-2xl overflow-hidden border border-border">
            {/* After Image (background) */}
            <Image
              src={activeItem.after}
              alt={`${activeItem.title} - Après`}
              fill
              className="object-cover"
            />

            {/* Before Image (foreground with clip) */}
            <div
              className="absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <Image
                src={activeItem.before}
                alt={`${activeItem.title} - Avant`}
                fill
                className="object-cover"
              />
            </div>

            {/* Slider Line */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-white shadow-lg z-10"
              style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
                </svg>
              </div>
            </div>

            {/* Labels */}
            <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-foreground">
              Avant
            </div>
            <div className="absolute top-4 right-4 bg-primary/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-primary-foreground">
              Après
            </div>

            {/* Range Input */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPosition}
              onChange={handleSliderChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
              aria-label="Slider pour comparer avant et après"
            />
          </div>

          <p className="text-center text-sm text-muted-foreground mt-4">
            Faites glisser le curseur pour comparer avant et après le traitement
          </p>
        </div>
      </div>
    </section>
  )
}
