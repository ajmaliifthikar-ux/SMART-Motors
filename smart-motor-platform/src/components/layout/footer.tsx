'use client'

import Link from 'next/link'
import {
  PhoneIcon,
  MailIcon,
  MapPinIcon,
  ClockIcon,
  InstagramIcon,
  FacebookIcon,
  WhatsAppIcon
} from '@/components/ui/icons'

const services = [
  'Mechanical & Electrical',
  'Bodyshop & Accident Repair',
  'Paint Protection Film',
  'Ceramic Coating',
  'Window Tinting',
  'Detailing & Polishing',
  'Towing & Breakdown',
]

const quickLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'Our Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
  { label: 'Careers', href: '#careers' },
]

export function Footer() {
  return (
    <footer className="bg-[#0A2540] text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="font-bold text-2xl mb-4">
              <span className="text-[#FF6B35]">SMART</span> MOTOR
            </div>
            <p className="text-gray-300 mb-6">
              Premium European car service center in Abu Dhabi with 20+ years of excellence.
              Specialized in Mercedes, BMW, Audi, Porsche, Range Rover, and Bentley.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/smartmotor_autorepair"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 rounded-lg hover:bg-[#FF6B35] transition-colors"
              >
                <InstagramIcon size={20} />
              </a>
              <a
                href="https://facebook.com/smartmotorauto"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 rounded-lg hover:bg-[#FF6B35] transition-colors"
              >
                <FacebookIcon size={20} />
              </a>
              <a
                href="https://wa.me/97126666789"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 rounded-lg hover:bg-[#25D366] transition-colors"
              >
                <WhatsAppIcon size={20} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    href="#services"
                    className="text-gray-300 hover:text-[#FF6B35] transition-colors"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-[#FF6B35] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPinIcon size={20} className="text-[#FF6B35] flex-shrink-0 mt-1" />
                <span className="text-gray-300">
                  Musaffah Industrial Area,<br />
                  Abu Dhabi, UAE
                </span>
              </li>
              <li className="flex items-center gap-3">
                <PhoneIcon size={20} className="text-[#FF6B35] flex-shrink-0" />
                <a
                  href="tel:+97126666789"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  +971 2 666 6789
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MailIcon size={20} className="text-[#FF6B35] flex-shrink-0" />
                <a
                  href="mailto:info@smartmotor.ae"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  info@smartmotor.ae
                </a>
              </li>
              <li className="flex items-start gap-3">
                <ClockIcon size={20} className="text-[#FF6B35] flex-shrink-0 mt-1" />
                <span className="text-gray-300">
                  Sat - Thu: 8:00 AM - 6:00 PM<br />
                  Friday: Closed
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} Smart Motor Auto Repair. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
