import type { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  variant?: 'default' | 'cyan' | 'magenta' | 'green' | 'purple' | 'orange' | 'red' | 'yellow'
  size?: 'sm' | 'md'
  className?: string
}

const variantStyles: Record<string, string> = {
  default: 'bg-bg-elevated text-text-secondary border-border-primary',
  cyan: 'bg-accent-cyan/10 text-accent-cyan border-accent-cyan/20',
  magenta: 'bg-accent-magenta/10 text-accent-magenta border-accent-magenta/20',
  green: 'bg-accent-green/10 text-accent-green border-accent-green/20',
  purple: 'bg-accent-purple/10 text-accent-purple border-accent-purple/20',
  orange: 'bg-accent-orange/10 text-accent-orange border-accent-orange/20',
  red: 'bg-accent-red/10 text-accent-red border-accent-red/20',
  yellow: 'bg-accent-yellow/10 text-accent-yellow border-accent-yellow/20',
}

const sizeStyles = {
  sm: 'px-2 py-0.5 text-[10px]',
  md: 'px-2.5 py-1 text-xs',
}

export function Badge({ children, variant = 'default', size = 'sm', className = '' }: BadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center gap-1 font-medium rounded-full border
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${className}
      `}
    >
      {children}
    </span>
  )
}
