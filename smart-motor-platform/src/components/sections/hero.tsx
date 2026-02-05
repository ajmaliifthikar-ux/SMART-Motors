'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { StarIcon, AwardIcon, CheckIcon } from '@/components/ui/icons'
import { CallbackModal } from '@/components/sections/callback-modal'

const trustBadges = [
  '20+ Years Experience',
  'Certified Technicians',
  'OEM Parts',
  'Premium Service',
]

export function Hero() {
  const [isCallbackModalOpen, setIsCallbackModalOpen] = useState(false)

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A2540] via-[#1a3a5c] to-[#0A2540]">
        {/* Overlay pattern */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          {/* Rating Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <StarIcon key={i} size={16} filled className="text-[#ECC94B]" />
              ))}
            </div>
            <span className="text-white font-medium">4.5 Rating</span>
            <span className="text-white/60">|</span>
            <span className="text-white/80">84+ Reviews</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
            Premium European Car
            <br />
            <span className="text-[#FF6B35]">Service Excellence</span>
          </h1>

          {/* Arabic Subtitle */}
          <p className="text-xl md:text-2xl text-white/80 font-light" dir="rtl">
            خدمة سيارات أوروبية فاخرة في أبوظبي
          </p>

          {/* Description */}
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto">
            Specialized care for Mercedes, BMW, Audi, Porsche, Range Rover, and Bentley.
            Factory-trained technicians. Premium facilities. Outstanding results.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <Button
              variant="accent"
              size="lg"
              className="text-lg px-8"
              onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Book Service
            </Button>
            <Button
              variant="secondary"
              size="lg"
              className="text-lg px-8 bg-white/10 border-white/30 text-white hover:bg-white/20"
              onClick={() => setIsCallbackModalOpen(true)}
            >
              Request Callback
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-6 pt-8">
            {trustBadges.map((badge) => (
              <div
                key={badge}
                className="flex items-center gap-2 text-white/80"
              >
                <CheckIcon size={18} className="text-[#38A169]" />
                <span>{badge}</span>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-white/10 mt-12">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-[#FF6B35]">20+</div>
              <div className="text-white/60 mt-1">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-[#FF6B35]">50,000+</div>
              <div className="text-white/60 mt-1">Cars Serviced</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-[#FF6B35]">4.5</div>
              <div className="text-white/60 mt-1">Star Rating</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-[#FF6B35]">98%</div>
              <div className="text-white/60 mt-1">Satisfaction</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-white/50 rounded-full animate-pulse" />
        </div>
      </div>

      {/* Callback Modal */}
      <CallbackModal
        isOpen={isCallbackModalOpen}
        onClose={() => setIsCallbackModalOpen(false)}
      />
    </section>
  )
}
