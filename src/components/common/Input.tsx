import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react'
import { forwardRef } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', ...props }, ref) => (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-text-secondary mb-1.5">
          {label}
        </label>
      )}
      <input
        ref={ref}
        className={`
          w-full px-4 py-2.5 bg-bg-input border rounded-lg
          text-text-primary placeholder-text-muted
          transition-all duration-200
          focus:outline-none focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan/30
          ${error ? 'border-accent-red' : 'border-border-primary'}
          ${className}
        `}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-accent-red">{error}</p>}
    </div>
  )
)

Input.displayName = 'Input'

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className = '', ...props }, ref) => (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-text-secondary mb-1.5">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        className={`
          w-full px-4 py-2.5 bg-bg-input border rounded-lg
          text-text-primary placeholder-text-muted
          transition-all duration-200 resize-none
          focus:outline-none focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan/30
          ${error ? 'border-accent-red' : 'border-border-primary'}
          ${className}
        `}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-accent-red">{error}</p>}
    </div>
  )
)

Textarea.displayName = 'Textarea'
