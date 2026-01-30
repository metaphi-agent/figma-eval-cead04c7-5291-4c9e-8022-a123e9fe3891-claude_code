import { clsx } from 'clsx'
import { ReactNode } from 'react'
import { Icon, Toggle } from '../ui'

interface MenuItemProps {
  icon: string
  title: string
  subtitle?: string
  onClick?: () => void
  showArrow?: boolean
  showToggle?: boolean
  toggleValue?: boolean
  onToggleChange?: (value: boolean) => void
  showWarning?: boolean
  iconBgColor?: 'blue' | 'gray'
  className?: string
  rightContent?: ReactNode
}

export default function MenuItem({
  icon,
  title,
  subtitle,
  onClick,
  showArrow = true,
  showToggle = false,
  toggleValue = false,
  onToggleChange,
  showWarning = false,
  iconBgColor = 'blue',
  className,
  rightContent
}: MenuItemProps) {
  const handleClick = () => {
    if (onClick && !showToggle) {
      onClick()
    }
  }

  return (
    <div
      onClick={handleClick}
      className={clsx(
        'flex items-center gap-4 py-2 cursor-pointer transition-colors',
        className
      )}
    >
      {/* Icon with background */}
      <div
        className={clsx(
          'w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0',
          iconBgColor === 'blue' ? 'bg-[#0601B4]/5' : 'bg-gray-500/5'
        )}
      >
        <Icon name={icon} size={20} />
      </div>

      {/* Text content */}
      <div className="flex-1 min-w-0">
        <p className={clsx(
          'text-[13px] font-medium',
          iconBgColor === 'gray' ? 'text-gray-500' : 'text-[#181D27]'
        )}>
          {title}
        </p>
        {subtitle && (
          <p className="text-[11px] text-gray-400 mt-0.5">{subtitle}</p>
        )}
      </div>

      {/* Right side content */}
      <div className="flex items-center gap-3">
        {showWarning && (
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M10 18C14.4183 18 18 14.4183 18 10C18 5.58172 14.4183 2 10 2C5.58172 2 2 5.58172 2 10C2 14.4183 5.58172 18 10 18Z" stroke="#F45B5B" strokeWidth="1.5"/>
            <path d="M10 6V11" stroke="#F45B5B" strokeWidth="1.5" strokeLinecap="round"/>
            <circle cx="10" cy="14" r="0.5" fill="#F45B5B" stroke="#F45B5B"/>
          </svg>
        )}

        {showToggle && onToggleChange ? (
          <Toggle enabled={toggleValue} onChange={onToggleChange} />
        ) : rightContent ? (
          rightContent
        ) : showArrow ? (
          <Icon name="chevron-right" size={12} />
        ) : null}
      </div>
    </div>
  )
}
