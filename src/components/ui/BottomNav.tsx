import { Link, useLocation } from 'react-router-dom';
import Icon from './Icon';

interface NavItem {
  label: string;
  icon: string;
  path: string;
}

const navItems: NavItem[] = [
  { label: 'Home', icon: 'home', path: '/dashboard' },
  { label: 'Card', icon: 'card', path: '/card' },
  { label: 'Transactions', icon: 'transaction', path: '/transactions' },
  { label: 'Requests', icon: 'document', path: '/requests' },
  { label: 'Profile', icon: 'user', path: '/' }
];

export default function BottomNav() {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 safe-bottom">
      <div className="max-w-md mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className="flex flex-col items-center justify-center flex-1 gap-1 transition-colors"
              >
                <Icon
                  name={item.icon}
                  size={24}
                  className={isActive ? 'text-primary-blue' : 'text-gray-500'}
                />
                <span
                  className={`text-xs ${
                    isActive ? 'text-primary-blue font-medium' : 'text-gray-500'
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
