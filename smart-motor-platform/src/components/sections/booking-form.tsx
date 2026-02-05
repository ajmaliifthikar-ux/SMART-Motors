'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select } from '@/components/ui/select'
import { CalendarIcon, CheckIcon, CarIcon } from '@/components/ui/icons'
import { services, cars, availableTimeSlots } from '@/lib/data'

const bookingSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Valid phone number required'),
  carBrand: z.string().min(1, 'Please select your car brand'),
  carModel: z.string().min(1, 'Please enter your car model'),
  carYear: z.string().min(4, 'Please enter the year'),
  service: z.string().min(1, 'Please select a service'),
  preferredDate: z.string().min(1, 'Please select a date'),
  preferredTime: z.string().min(1, 'Please select a time'),
  notes: z.string().optional(),
})

type BookingFormData = z.infer<typeof bookingSchema>

export function BookingForm() {
  const [step, setStep] = useState(1)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
    trigger,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
  })

  const watchedFields = watch()

  const onSubmit = async (data: BookingFormData) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))
    console.log('Booking submitted:', data)
    setIsSubmitted(true)
  }

  const nextStep = async () => {
    let fieldsToValidate: (keyof BookingFormData)[] = []

    if (step === 1) {
      fieldsToValidate = ['name', 'email', 'phone']
    } else if (step === 2) {
      fieldsToValidate = ['carBrand', 'carModel', 'carYear', 'service']
    }

    const isValid = await trigger(fieldsToValidate)
    if (isValid) {
      setStep((prev) => prev + 1)
    }
  }

  const prevStep = () => {
    setStep((prev) => prev - 1)
  }

  const carBrandOptions = cars.map((car) => ({
    value: car.brand,
    label: car.brandName,
  }))

  const serviceOptions = services.map((service) => ({
    value: service.id,
    label: service.name,
  }))

  const timeSlotOptions = availableTimeSlots.map((time) => ({
    value: time,
    label: time,
  }))

  // Get tomorrow's date as minimum date
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  const minDate = tomorrow.toISOString().split('T')[0]

  if (isSubmitted) {
    return (
      <section id="booking" className="py-24 bg-[#F7FAFC]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="p-12 text-center">
              <div className="w-20 h-20 bg-[#38A169] rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckIcon size={40} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#0A2540] mb-4">
                Booking Confirmed!
              </h3>
              <p className="text-gray-600 mb-6">
                Thank you for your booking. We&apos;ll send you a confirmation email
                shortly with all the details.
              </p>
              <div className="bg-gray-50 rounded-lg p-6 text-left space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-500">Name:</span>
                  <span className="font-medium">{watchedFields.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Service:</span>
                  <span className="font-medium">
                    {services.find((s) => s.id === watchedFields.service)?.name}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Date:</span>
                  <span className="font-medium">{watchedFields.preferredDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Time:</span>
                  <span className="font-medium">{watchedFields.preferredTime}</span>
                </div>
              </div>
              <Button
                variant="primary"
                className="mt-8"
                onClick={() => {
                  setIsSubmitted(false)
                  setStep(1)
                }}
              >
                Book Another Service
              </Button>
            </Card>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section id="booking" className="py-24 bg-[#F7FAFC]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-[#FF6B35] font-semibold text-sm uppercase tracking-wider">
            Book Now
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0A2540] mt-2 mb-4">
            Schedule Your Service
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Book your appointment in minutes. We&apos;ll confirm your slot and send
            you all the details.
          </p>
        </motion.div>

        {/* Progress Steps */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center">
            {[1, 2, 3].map((stepNum) => (
              <div key={stepNum} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                    step >= stepNum
                      ? 'bg-[#FF6B35] text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {step > stepNum ? <CheckIcon size={20} /> : stepNum}
                </div>
                {stepNum < 3 && (
                  <div
                    className={`w-16 md:w-24 h-1 mx-2 transition-all ${
                      step > stepNum ? 'bg-[#FF6B35]' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Card */}
        <Card className="p-8 md:p-12">
          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Step 1: Personal Info */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h3 className="text-xl font-bold text-[#0A2540] mb-6">
                  Your Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input
                    label="Full Name"
                    placeholder="Enter your name"
                    error={errors.name?.message}
                    {...register('name')}
                  />
                  <Input
                    label="Email Address"
                    type="email"
                    placeholder="your@email.com"
                    error={errors.email?.message}
                    {...register('email')}
                  />
                </div>
                <Input
                  label="Phone Number"
                  type="tel"
                  placeholder="+971 XX XXX XXXX"
                  error={errors.phone?.message}
                  {...register('phone')}
                />
                <div className="flex justify-end">
                  <Button type="button" variant="accent" onClick={nextStep}>
                    Continue
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Step 2: Vehicle & Service */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h3 className="text-xl font-bold text-[#0A2540] mb-6">
                  Vehicle & Service Details
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Select
                    label="Car Brand"
                    options={carBrandOptions}
                    placeholder="Select brand"
                    error={errors.carBrand?.message}
                    {...register('carBrand')}
                  />
                  <Input
                    label="Car Model"
                    placeholder="e.g., E-Class"
                    error={errors.carModel?.message}
                    {...register('carModel')}
                  />
                  <Input
                    label="Year"
                    placeholder="e.g., 2023"
                    error={errors.carYear?.message}
                    {...register('carYear')}
                  />
                </div>
                <Select
                  label="Service Required"
                  options={serviceOptions}
                  placeholder="Select a service"
                  error={errors.service?.message}
                  {...register('service')}
                />
                <div className="flex justify-between">
                  <Button type="button" variant="ghost" onClick={prevStep}>
                    Back
                  </Button>
                  <Button type="button" variant="accent" onClick={nextStep}>
                    Continue
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Schedule */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h3 className="text-xl font-bold text-[#0A2540] mb-6">
                  Choose Your Time
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-[#2D3748] mb-1">
                      Preferred Date
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        min={minDate}
                        className="w-full px-4 py-3 rounded-lg border border-[#E2E8F0] bg-white text-[#2D3748] focus:outline-none focus:ring-2 focus:ring-[#0A2540] focus:border-transparent"
                        {...register('preferredDate')}
                      />
                      <CalendarIcon
                        size={20}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                      />
                    </div>
                    {errors.preferredDate && (
                      <p className="mt-1 text-sm text-[#E53E3E]">
                        {errors.preferredDate.message}
                      </p>
                    )}
                  </div>
                  <Select
                    label="Preferred Time"
                    options={timeSlotOptions}
                    placeholder="Select a time"
                    error={errors.preferredTime?.message}
                    {...register('preferredTime')}
                  />
                </div>
                <Textarea
                  label="Additional Notes (Optional)"
                  placeholder="Any specific concerns or requests?"
                  {...register('notes')}
                />
                <div className="flex justify-between">
                  <Button type="button" variant="ghost" onClick={prevStep}>
                    Back
                  </Button>
                  <Button
                    type="submit"
                    variant="accent"
                    isLoading={isSubmitting}
                  >
                    Confirm Booking
                  </Button>
                </div>
              </motion.div>
            )}
          </form>
        </Card>
      </div>
    </section>
  )
}
