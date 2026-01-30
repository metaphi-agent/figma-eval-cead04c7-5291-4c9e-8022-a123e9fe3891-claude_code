import { Avatar, Icon } from '../ui'

interface ProfileCardProps {
  name: string
  username: string
  avatarUrl: string
  onEdit?: () => void
}

export default function ProfileCard({ name, username, avatarUrl, onEdit }: ProfileCardProps) {
  return (
    <div className="bg-[#0601B4] rounded-[5px] p-4 shadow-card">
      <div className="flex items-center gap-3">
        <Avatar src={avatarUrl} alt={name} size="md" />

        <div className="flex-1 min-w-0">
          <h3 className="text-white font-bold text-sm truncate">{name}</h3>
          <p className="text-gray-300 text-[11px] truncate">{username}</p>
        </div>

        {onEdit && (
          <button
            onClick={onEdit}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
            aria-label="Edit profile"
          >
            <Icon name="edit" size={24} className="brightness-0 invert" />
          </button>
        )}
      </div>
    </div>
  )
}
