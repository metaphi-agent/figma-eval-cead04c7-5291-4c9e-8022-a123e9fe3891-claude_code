import { clsx } from 'clsx'

interface AvatarProps {
  src: string
  alt: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
  border?: boolean
  borderColor?: 'white' | 'pink'
}

const sizeClasses = {
  sm: 'w-10 h-10',
  md: 'w-[53px] h-[53px]',
  lg: 'w-[72px] h-[72px]',
  xl: 'w-[104px] h-[104px]'
}

export default function Avatar({
  src,
  alt,
  size = 'md',
  className,
  border = false,
  borderColor = 'white'
}: AvatarProps) {
  return (
    <div className={clsx(
      'rounded-full overflow-hidden flex-shrink-0',
      sizeClasses[size],
      border && borderColor === 'white' && 'ring-4 ring-white',
      border && borderColor === 'pink' && 'ring-4 ring-pink-200',
      className
    )}>
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
        loading="lazy"
      />
    </div>
  )
}
