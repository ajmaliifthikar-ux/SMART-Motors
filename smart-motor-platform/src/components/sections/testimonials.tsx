'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { StarIcon, ChevronLeftIcon, ChevronRightIcon } from '@/components/ui/icons'
import { testimonials } from '@/lib/data'

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="testimonials" className="py-24 bg-[#F7FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#FF6B35] font-semibold text-sm uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0A2540] mt-2 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Don&apos;t just take our word for it. Here&apos;s what luxury car owners in Abu Dhabi
            have to say about their experience with Smart Motor.
          </p>
        </motion.div>

        {/* Featured Testimonial (Carousel) */}
        <div className="relative max-w-4xl mx-auto mb-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="p-8 md:p-12 text-center relative">
                {/* Quote icon */}
                <div className="absolute top-6 left-6 text-6xl text-[#FF6B35]/20 font-serif">
                  &ldquo;
                </div>

                {/* Stars */}
                <div className="flex justify-center gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon
                      key={i}
                      size={24}
                      filled={i < testimonials[currentIndex].rating}
                      className={i < testimonials[currentIndex].rating ? 'text-[#ECC94B]' : 'text-gray-300'}
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-xl md:text-2xl text-[#2D3748] mb-8 italic leading-relaxed">
                  &ldquo;{testimonials[currentIndex].comment}&rdquo;
                </p>

                {/* Author */}
                <div>
                  <div className="w-16 h-16 bg-[#0A2540] rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-xl font-bold">
                      {testimonials[currentIndex].name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h4 className="font-bold text-[#0A2540] text-lg">
                    {testimonials[currentIndex].name}
                  </h4>
                  <p className="text-gray-500 capitalize">
                    {testimonials[currentIndex].carBrand.replace('-', ' ')} Owner
                  </p>
                </div>
              </Card>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <button
            onClick={goToPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 md:-translate-x-full p-3 bg-white shadow-lg rounded-full hover:bg-gray-50 transition-colors"
            aria-label="Previous testimonial"
          >
            <ChevronLeftIcon size={24} className="text-[#0A2540]" />
          </button>

          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 md:translate-x-full p-3 bg-white shadow-lg rounded-full hover:bg-gray-50 transition-colors"
            aria-label="Next testimonial"
          >
            <ChevronRightIcon size={24} className="text-[#0A2540]" />
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex
                    ? 'bg-[#FF6B35] w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* All Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-6 h-full flex flex-col">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon
                      key={i}
                      size={18}
                      filled={i < testimonial.rating}
                      className={i < testimonial.rating ? 'text-[#ECC94B]' : 'text-gray-300'}
                    />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-gray-600 flex-grow mb-4">
                  &ldquo;{testimonial.comment}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <div className="w-10 h-10 bg-[#0A2540] rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#0A2540] text-sm">
                      {testimonial.name}
                    </h4>
                    <p className="text-gray-500 text-xs capitalize">
                      {testimonial.carBrand.replace('-', ' ')} Owner
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
