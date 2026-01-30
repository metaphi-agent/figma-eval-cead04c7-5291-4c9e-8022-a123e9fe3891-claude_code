import { clsx } from 'clsx'
import { InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  icon?: React.ReactNode
  iconPosition?: 'left' | 'right'
}

export default function Input({
  label,
  error,
  icon,
  iconPosition = 'right',
  className,
  ...props
}: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && iconPosition === 'left' && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2">
            {icon}
          </div>
        )}
        <input
          className={clsx(
            'w-full px-4 py-4 bg-white border-b border-gray-200 text-[13px] text-gray-400 placeholder:text-gray-400 focus:outline-none focus:border-[#0601B4] transition-colors',
            icon && iconPosition === 'left' && 'pl-12',
            icon && iconPosition === 'right' && 'pr-12',
            error && 'border-red-500',
            className
          )}
          {...props}
        />
        {icon && iconPosition === 'right' && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2">
            {icon}
          </div>
        )}
      </div>
      {error && (
        <p className="mt-1 text-sm text-red-500">{error}</p>
      )}
    </div>
  )
}
