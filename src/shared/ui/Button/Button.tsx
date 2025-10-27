'use client'
import { ButtonHTMLAttributes, forwardRef } from 'react'

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'ghost' }

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(({ variant = 'primary', ...props }, ref) => {
  const className = variant === 'primary'
    ? 'px-3 py-2 rounded bg-blue-600 text-white hover:bg-blue-700'
    : 'px-3 py-2 rounded border border-gray-300 hover:bg-gray-50'

  return <button ref={ref} className={className} {...props} />
})
Button.displayName = 'Button'
