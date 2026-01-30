import { clsx } from 'clsx'

interface ToggleProps {
  enabled: boolean
  onChange: (enabled: boolean) => void
  className?: string
}

export default function Toggle({ enabled, onChange, className }: ToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      onClick={() => onChange(!enabled)}
      className={clsx(
        'relative inline-flex h-[30px] w-[51px] flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none',
        enabled ? 'bg-[#0601B4]' : 'bg-gray-200',
        className
      )}
    >
      <span
        className={clsx(
          'pointer-events-none inline-block h-[26px] w-[26px] transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out',
          enabled ? 'translate-x-[21px]' : 'translate-x-0'
        )}
      />
    </button>
  )
}
