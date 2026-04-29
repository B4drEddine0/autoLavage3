'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Calendar } from 'lucide-react'
import { cn } from '@/lib/utils'

export function MobileBookingCTA() {
  const [isVisible, setIsVisible] = useState(false)
  const pathname = usePathname()

  // Hide on booking page
  const isBookingPage = pathname === '/reservation'

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling 400px
      setIsVisible(window.scrollY > 400)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (isBookingPage) return null

  return (
    <div
      className={cn(
        'fixed bottom-0 left-0 right-0 z-40 lg:hidden transition-all duration-300 p-4',
        isVisible
          ? 'translate-y-0 opacity-100'
          : 'translate-y-full opacity-0 pointer-events-none'
      )}
    >
      <div className="bg-card/95 backdrop-blur-lg border border-border rounded-2xl p-4 shadow-xl">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-medium text-foreground">Besoin d&apos;un lavage ?</p>
            <p className="text-sm text-muted-foreground">Réservez en ligne</p>
          </div>
          <Button asChild size="lg" className="rounded-full px-6">
            <Link href="/reservation">
              <Calendar className="mr-2 h-4 w-4" />
              Réserver
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
