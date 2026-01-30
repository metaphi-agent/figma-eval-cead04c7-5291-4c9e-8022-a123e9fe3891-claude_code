import { clsx } from 'clsx'
import { Link, useLocation } from 'react-router-dom'
import { Icon } from '../ui'

interface TabItem {
  icon: string
  label: string
  path: string
}

const tabs: TabItem[] = [
  { icon: 'home', label: 'Home', path: '/' },
  { icon: 'wallet', label: 'Card', path: '/card' },
  { icon: 'transactions', label: 'Transactions', path: '/transactions' },
  { icon: 'paper', label: 'Requests', path: '/requests' },
  { icon: 'profile-tab', label: 'Profile', path: '/profile' }
]

export default function TabBar() {
  const location = useLocation()

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white shadow-tab">
      <div className="max-w-[375px] mx-auto flex items-center justify-around px-4 py-3">
        {tabs.map((tab) => {
          const isActive = location.pathname === tab.path ||
            (tab.path === '/profile' && location.pathname.startsWith('/profile'))

          return (
            <Link
              key={tab.path}
              to={tab.path}
              className={clsx(
                'flex flex-col items-center gap-1.5 min-w-[50px] transition-colors',
                isActive ? 'text-[#0601B4]' : 'text-gray-400'
              )}
            >
              <Icon name={tab.icon} size={20} className={isActive ? 'opacity-100' : 'opacity-50'} />
              <span className="text-[10px]">{tab.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
