'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  CalendarIcon,
  UserIcon,
  CarIcon,
  PhoneIcon,
  ClockIcon,
  CheckIcon,
  MessageCircleIcon,
  TruckIcon,
  WrenchIcon,
} from '@/components/ui/icons'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

// Mock data
const stats = [
  { label: "Today's Bookings", value: '12', change: '+3', icon: CalendarIcon, color: 'bg-blue-500' },
  { label: 'Pending Callbacks', value: '5', change: '+2', icon: PhoneIcon, color: 'bg-orange-500' },
  { label: 'Active Services', value: '8', change: '0', icon: WrenchIcon, color: 'bg-green-500' },
  { label: 'Revenue Today', value: 'AED 24,500', change: '+15%', icon: TruckIcon, color: 'bg-purple-500' },
]

const recentBookings = [
  {
    id: 'BK001',
    customer: 'Ahmed Al Mansouri',
    phone: '+971 50 123 4567',
    car: '2023 Mercedes E350',
    service: 'Oil Change',
    time: '10:00 AM',
    status: 'confirmed',
  },
  {
    id: 'BK002',
    customer: 'Sarah Johnson',
    phone: '+971 55 987 6543',
    car: '2022 Porsche Cayenne',
    service: 'Ceramic Coating',
    time: '11:00 AM',
    status: 'in_progress',
  },
  {
    id: 'BK003',
    customer: 'Mohammed Hassan',
    phone: '+971 52 456 7890',
    car: '2021 BMW 740',
    service: 'PPF Installation',
    time: '2:00 PM',
    status: 'pending',
  },
  {
    id: 'BK004',
    customer: 'Emily Chen',
    phone: '+971 54 321 9876',
    car: '2023 Range Rover Sport',
    service: 'Full Detailing',
    time: '3:00 PM',
    status: 'pending',
  },
]

const aiCallbacks = [
  {
    id: 'CB001',
    name: 'Khalid Al Dhaheri',
    phone: '+971 50 111 2222',
    carInfo: 'Audi A6 2022',
    serviceRequested: 'Brake service',
    preferredTime: 'Tomorrow morning',
    status: 'pending',
    timestamp: '5 mins ago',
    transcript: 'Customer inquired about brake pad replacement. Mentioned hearing squeaking noise.',
  },
  {
    id: 'CB002',
    name: 'Fatima Al Ali',
    phone: '+971 55 333 4444',
    carInfo: 'Mercedes GLE 2023',
    serviceRequested: 'Window tinting',
    preferredTime: 'This weekend',
    status: 'contacted',
    timestamp: '15 mins ago',
    transcript: 'Looking for premium window tinting. Asked about UV protection levels.',
  },
  {
    id: 'CB003',
    name: 'John Smith',
    phone: '+971 52 555 6666',
    carInfo: 'BMW X5 2021',
    serviceRequested: 'Annual service',
    preferredTime: 'Next week',
    status: 'booked',
    timestamp: '30 mins ago',
    transcript: 'Due for 60,000km service. Requested courtesy car.',
  },
]

const workshopBoard = [
  {
    stage: 'Received',
    cars: [
      { plate: 'AD 12345', model: 'Mercedes E350', service: 'Oil Change' },
      { plate: 'DXB 98765', model: 'BMW 530', service: 'Brake Service' },
    ],
  },
  {
    stage: 'In Progress',
    cars: [
      { plate: 'AD 54321', model: 'Porsche 911', service: 'PPF Installation' },
      { plate: 'SHJ 11111', model: 'Audi Q7', service: 'Ceramic Coating' },
    ],
  },
  {
    stage: 'Quality Check',
    cars: [
      { plate: 'AD 99999', model: 'Range Rover', service: 'Detailing' },
    ],
  },
  {
    stage: 'Ready',
    cars: [
      { plate: 'DXB 22222', model: 'Mercedes S500', service: 'Tinting' },
      { plate: 'AD 33333', model: 'BMW M4', service: 'Paint Correction' },
    ],
  },
]

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  confirmed: 'bg-blue-100 text-blue-800',
  in_progress: 'bg-purple-100 text-purple-800',
  completed: 'bg-green-100 text-green-800',
  contacted: 'bg-blue-100 text-blue-800',
  booked: 'bg-green-100 text-green-800',
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'bookings' | 'callbacks' | 'workshop'>('bookings')

  return (
    <div className="min-h-screen bg-[#F7FAFC]">
      {/* Header */}
      <header className="bg-[#0A2540] text-white py-4 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">
              <span className="text-[#FF6B35]">SMART</span> MOTOR Admin
            </h1>
            <p className="text-white/60 text-sm">Dashboard Overview</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm">Welcome, Admin</span>
            <div className="w-10 h-10 bg-[#FF6B35] rounded-full flex items-center justify-center">
              <UserIcon size={20} />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card className="relative overflow-hidden">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-gray-500 text-sm">{stat.label}</p>
                        <p className="text-3xl font-bold text-[#0A2540] mt-1">{stat.value}</p>
                        <span className="text-green-500 text-sm font-medium">{stat.change} today</span>
                      </div>
                      <div className={cn('p-3 rounded-lg', stat.color)}>
                        <Icon size={24} className="text-white" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6">
          {(['bookings', 'callbacks', 'workshop'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                'px-6 py-3 rounded-lg font-semibold transition-all capitalize',
                activeTab === tab
                  ? 'bg-[#0A2540] text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              )}
            >
              {tab === 'callbacks' ? 'AI Callbacks' : tab}
            </button>
          ))}
        </div>

        {/* Bookings Tab */}
        {activeTab === 'bookings' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Today&apos;s Bookings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">ID</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Customer</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Vehicle</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Service</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Time</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Status</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentBookings.map((booking) => (
                        <tr key={booking.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-4 px-4 text-sm font-medium">{booking.id}</td>
                          <td className="py-4 px-4">
                            <div>
                              <p className="font-medium text-[#0A2540]">{booking.customer}</p>
                              <p className="text-sm text-gray-500">{booking.phone}</p>
                            </div>
                          </td>
                          <td className="py-4 px-4 text-sm">{booking.car}</td>
                          <td className="py-4 px-4 text-sm">{booking.service}</td>
                          <td className="py-4 px-4 text-sm">
                            <div className="flex items-center gap-1">
                              <ClockIcon size={14} className="text-gray-400" />
                              {booking.time}
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <span className={cn(
                              'px-3 py-1 rounded-full text-xs font-medium capitalize',
                              statusColors[booking.status]
                            )}>
                              {booking.status.replace('_', ' ')}
                            </span>
                          </td>
                          <td className="py-4 px-4">
                            <Button variant="ghost" size="sm">View</Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* AI Callbacks Tab */}
        {activeTab === 'callbacks' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircleIcon size={20} className="text-[#FF6B35]" />
                  AI Voice Agent Queue
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {aiCallbacks.map((callback) => (
                    <div
                      key={callback.id}
                      className="p-4 border border-gray-200 rounded-lg hover:border-[#FF6B35] transition-colors"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold text-[#0A2540]">{callback.name}</h4>
                          <p className="text-sm text-gray-500">{callback.phone}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={cn(
                            'px-3 py-1 rounded-full text-xs font-medium capitalize',
                            statusColors[callback.status]
                          )}>
                            {callback.status}
                          </span>
                          <span className="text-xs text-gray-400">{callback.timestamp}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3 text-sm">
                        <div>
                          <span className="text-gray-500">Vehicle:</span>
                          <p className="font-medium">{callback.carInfo}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Service:</span>
                          <p className="font-medium">{callback.serviceRequested}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Preferred Time:</span>
                          <p className="font-medium">{callback.preferredTime}</p>
                        </div>
                      </div>

                      <div className="bg-gray-50 p-3 rounded-lg mb-3">
                        <p className="text-sm text-gray-600 italic">
                          &quot;{callback.transcript}&quot;
                        </p>
                      </div>

                      <div className="flex gap-2">
                        <Button variant="primary" size="sm">
                          Confirm Booking
                        </Button>
                        <Button variant="outline" size="sm">
                          Call Back
                        </Button>
                        <Button variant="ghost" size="sm">
                          View Transcript
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Workshop Tab */}
        {activeTab === 'workshop' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Workshop Board</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {workshopBoard.map((column) => (
                    <div key={column.stage} className="bg-gray-50 rounded-lg p-4">
                      <h3 className="font-semibold text-[#0A2540] mb-4 pb-2 border-b border-gray-200">
                        {column.stage}
                        <span className="ml-2 text-sm text-gray-500">({column.cars.length})</span>
                      </h3>
                      <div className="space-y-3">
                        {column.cars.map((car, idx) => (
                          <div
                            key={idx}
                            className="bg-white p-3 rounded-lg shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow"
                          >
                            <div className="flex items-center gap-2 mb-2">
                              <CarIcon size={16} className="text-[#FF6B35]" />
                              <span className="font-medium text-sm">{car.plate}</span>
                            </div>
                            <p className="text-sm text-gray-600">{car.model}</p>
                            <p className="text-xs text-gray-400 mt-1">{car.service}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </main>
    </div>
  )
}
