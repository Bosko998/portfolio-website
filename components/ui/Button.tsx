import React from 'react'
import { cn } from '@/lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline'
  children: React.ReactNode
}

export default function Button({
  variant = 'primary',
  className,
  children,
  ...props
}: ButtonProps) {
  const baseStyles =
    'px-6 py-3 rounded-lg font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-900'

  const variants = {
    primary:
      'bg-gradient-to-r from-neon-cyan to-electric-blue text-dark-900 hover:from-electric-blue hover:to-purple hover:shadow-lg hover:shadow-neon-cyan/50 hover:scale-105',
    secondary:
      'bg-gradient-to-r from-purple to-magenta text-white hover:from-magenta hover:to-neon-cyan hover:shadow-lg hover:shadow-purple/50 hover:scale-105',
    outline:
      'border-2 border-neon-cyan text-neon-cyan bg-transparent hover:bg-neon-cyan hover:text-dark-900 hover:shadow-lg hover:shadow-neon-cyan/50',
  }

  return (
    <button
      className={cn(baseStyles, variants[variant], className)}
      {...props}
    >
      {children}
    </button>
  )
}