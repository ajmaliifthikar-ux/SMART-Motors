'use client'

import { motion } from 'framer-motion'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  WrenchIcon,
  CarIcon,
  ShieldIcon,
  SparklesIcon,
  SunIcon,
  TruckIcon
} from '@/components/ui/icons'
import { services } from '@/lib/data'
import { formatPrice } from '@/lib/utils'
import type { ComponentType, SVGProps } from 'react'

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number
}

const iconMap: Record<string, ComponentType<IconProps>> = {
  wrench: WrenchIcon,
  car: CarIcon,
  shield: ShieldIcon,
  sparkles: SparklesIcon,
  sun: SunIcon,
  truck: TruckIcon,
}

export function Services() {
  return (
    <section id="services" className="py-24 bg-white">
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
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0A2540] mt-2 mb-4">
            Premium Auto Care Solutions
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Comprehensive services for your luxury European vehicle, from routine maintenance
            to complete restoration. All work backed by our satisfaction guarantee.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || WrenchIcon

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card hover className="h-full flex flex-col">
                  <CardHeader>
                    <div className="w-14 h-14 bg-[#FF6B35]/10 rounded-xl flex items-center justify-center mb-4">
                      <Icon size={28} className="text-[#FF6B35]" />
                    </div>
                    <CardTitle>{service.name}</CardTitle>
                    <CardDescription>{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Starting from</span>
                      <span className="font-bold text-[#0A2540] text-lg">
                        {formatPrice(service.basePrice)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm mt-2">
                      <span className="text-gray-500">Duration</span>
                      <span className="text-gray-700">{service.duration}</span>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" className="w-full">
                      Learn More
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-16"
        >
          <p className="text-gray-600 mb-6">
            Not sure which service you need? Our experts are here to help.
          </p>
          <Button variant="accent" size="lg">
            Get a Free Consultation
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
