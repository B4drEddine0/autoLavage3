import type { Metadata } from "next"
import { Suspense } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { BookingForm } from "@/components/booking/booking-form"

export const metadata: Metadata = {
  title: "Réserver | AutoSpa Maroc",
  description: "Réservez votre lavage auto en ligne. Choisissez votre centre, votre service et votre créneau horaire en quelques clics.",
}

export default function BookingPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-muted/30">
        <Suspense fallback={<div className="container mx-auto px-4 py-16">Chargement...</div>}>
          <BookingForm />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
