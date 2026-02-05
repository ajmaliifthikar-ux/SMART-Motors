'use client'

import dynamic from 'next/dynamic'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { WhatsAppButton } from '@/components/layout/whatsapp-button'
import { Hero } from '@/components/sections/hero'
import { Services } from '@/components/sections/services'
import { Testimonials } from '@/components/sections/testimonials'
import { FAQ } from '@/components/sections/faq'
import { BookingForm } from '@/components/sections/booking-form'
import { Chatbot } from '@/components/sections/chatbot'

// Dynamically import 3D component to avoid SSR issues
const CarSelector = dynamic(
  () => import('@/components/3d/car-selector').then((mod) => mod.CarSelector),
  {
    ssr: false,
    loading: () => (
      <section className="py-24 bg-gradient-to-b from-[#0A2540] to-[#1a3a5c]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="h-[500px] flex items-center justify-center">
            <div className="animate-spin w-12 h-12 border-4 border-[#FF6B35] border-t-transparent rounded-full" />
          </div>
        </div>
      </section>
    ),
  }
)

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* 3D Car Selector */}
      <CarSelector />

      {/* Services Section */}
      <Services />

      {/* Booking Form */}
      <BookingForm />

      {/* Testimonials */}
      <Testimonials />

      {/* FAQ Section */}
      <FAQ />

      {/* Footer */}
      <Footer />

      {/* Floating Elements */}
      <WhatsAppButton />
      <Chatbot />
    </main>
  )
}
