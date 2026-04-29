import { Metadata } from 'next'
import { Suspense } from 'react'
import { BookingFlow } from './booking-flow'

export const metadata: Metadata = {
  title: 'Réserver',
  description: 'Réservez votre lavage auto à domicile. Choisissez la date, l\'heure et le lieu, et nous nous occupons du reste.',
}

export default function BookingPage() {
  return (
    <Suspense fallback={<BookingLoading />}>
      <BookingFlow />
    </Suspense>
  )
}

function BookingLoading() {
  return (
    <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-muted rounded w-1/3 mx-auto mb-4" />
            <div className="h-4 bg-muted rounded w-2/3 mx-auto mb-12" />
            <div className="h-96 bg-muted rounded-2xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
