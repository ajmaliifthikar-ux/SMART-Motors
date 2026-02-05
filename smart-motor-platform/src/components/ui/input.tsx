'use client'

import { forwardRef, InputHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, helperText, id, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={id}
            className="block text-sm font-medium text-[#2D3748] mb-1"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={id}
          className={cn(
            'w-full px-4 py-3 rounded-lg border border-[#E2E8F0] bg-white text-[#2D3748] placeholder-[#718096]',
            'focus:outline-none focus:ring-2 focus:ring-[#0A2540] focus:border-transparent',
            'transition-all duration-200',
            error && 'border-[#E53E3E] focus:ring-[#E53E3E]',
            className
          )}
          {...props}
        />
        {error && (
          <p className="mt-1 text-sm text-[#E53E3E]">{error}</p>
        )}
        {helperText && !error && (
          <p className="mt-1 text-sm text-[#718096]">{helperText}</p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'

export { Input }
