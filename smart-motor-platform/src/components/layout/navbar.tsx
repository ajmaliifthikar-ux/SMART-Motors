'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { MenuIcon, XIcon, PhoneIcon } from '@/components/ui/icons'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#cars', label: 'Our Expertise' },
  { href: '#testimonials', label: 'Reviews' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-2'
          : 'bg-transparent py-4'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className={cn(
              'font-bold text-2xl tracking-tight transition-colors',
              isScrolled ? 'text-[#0A2540]' : 'text-white'
            )}>
              <span className="text-[#FF6B35]">SMART</span> MOTOR
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'font-medium transition-colors hover:text-[#FF6B35]',
                  isScrolled ? 'text-[#2D3748]' : 'text-white'
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+97126666789"
              className={cn(
                'flex items-center gap-2 font-medium transition-colors',
                isScrolled ? 'text-[#2D3748]' : 'text-white'
              )}
            >
              <PhoneIcon size={18} />
              <span>+971 2 666 6789</span>
            </a>
            <Button variant="accent" size="sm">
              Book Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={cn(
              'lg:hidden p-2 rounded-lg transition-colors',
              isScrolled ? 'text-[#0A2540]' : 'text-white'
            )}
          >
            {isMobileMenuOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-[#E2E8F0]">
            <div className="flex flex-col gap-4 pt-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'font-medium py-2 transition-colors',
                    isScrolled ? 'text-[#2D3748]' : 'text-white'
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <hr className="border-[#E2E8F0]" />
              <a
                href="tel:+97126666789"
                className={cn(
                  'flex items-center gap-2 font-medium',
                  isScrolled ? 'text-[#2D3748]' : 'text-white'
                )}
              >
                <PhoneIcon size={18} />
                <span>+971 2 666 6789</span>
              </a>
              <Button variant="accent" className="w-full">
                Book Now
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
