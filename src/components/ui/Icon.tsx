import { clsx } from 'clsx'

interface IconProps {
  name: string
  className?: string
  size?: number
}

export default function Icon({ name, className, size = 20 }: IconProps) {
  return (
    <img
      src={`./assets/icons/${name}.svg`}
      alt=""
      width={size}
      height={size}
      className={clsx('flex-shrink-0', className)}
    />
  )
}
