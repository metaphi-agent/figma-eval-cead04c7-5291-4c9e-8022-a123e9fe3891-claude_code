import { Link } from 'react-router-dom';
import Avatar from '../components/ui/Avatar';
import Card from '../components/ui/Card';
import Icon from '../components/ui/Icon';
import Toggle from '../components/ui/Toggle';
import BottomNav from '../components/ui/BottomNav';

interface MenuItem {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  to?: string;
  hasAlert?: boolean;
  hasToggle?: boolean;
  hasChevron?: boolean;
}

const menuItems: MenuItem[] = [
  {
    id: 'account',
    icon: 'user',
    title: 'My Account',
    subtitle: 'Make changes to your account',
    to: '/bio-data',
    hasAlert: true,
    hasChevron: true
  },
  {
    id: 'beneficiary',
    icon: 'user',
    title: 'Saved Beneficiary',
    subtitle: 'Manage your saved account',
    to: '/beneficiary',
    hasChevron: true
  },
  {
    id: 'faceid',
    icon: 'lock',
    title: 'Face ID / Touch ID',
    subtitle: 'Manage your device security',
    hasToggle: true
  },
  {
    id: 'twofactor',
    icon: 'shield',
    title: 'Two-Factor Authentication',
    subtitle: 'Further secure your account for safety',
    to: '/two-factor',
    hasChevron: true
  },
  {
    id: 'logout',
    icon: 'logout',
    title: 'Log out',
    subtitle: 'Further secure your account for safety',
    to: '/logout',
    hasChevron: true
  }
];

const moreItems: MenuItem[] = [
  {
    id: 'help',
    icon: 'bell',
    title: 'Help & Support',
    subtitle: '',
    to: '/help',
    hasChevron: true
  },
  {
    id: 'about',
    icon: 'heart',
    title: 'About App',
    subtitle: '',
    to: '/about',
    hasChevron: true
  }
];

export default function Profile() {
  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="px-6 pt-12 pb-6">
        <h1 className="text-3xl font-semibold text-gray-900">Profile</h1>
      </div>

      {/* Profile Card */}
      <div className="px-6 mb-6">
        <Card className="bg-primary-blue p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Avatar size="lg" />
              <div>
                <h2 className="text-xl font-semibold text-white">
                  Itunuoluwa Abidoye
                </h2>
                <p className="text-white/80 text-sm mt-1">@Itunuoluwa</p>
              </div>
            </div>
            <button className="text-white hover:text-white/80 transition-colors">
              <Icon name="edit" size={20} />
            </button>
          </div>
        </Card>
      </div>

      {/* Menu Items */}
      <div className="px-6 mb-8">
        <Card className="p-4">
          {menuItems.map((item, index) => (
            <div key={item.id}>
              {item.to && !item.hasToggle ? (
                <Link
                  to={item.to}
                  className="flex items-center gap-4 py-4 hover:bg-gray-50 transition-colors rounded-lg"
                >
                  <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center flex-shrink-0">
                    <Icon name={item.icon} size={24} className="text-primary-blue" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-medium text-gray-900">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-500 mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.hasAlert && (
                      <Icon name="alert" size={20} className="text-primary-red" />
                    )}
                    {item.hasChevron && (
                      <Icon name="chevronRight" size={20} className="text-gray-400" />
                    )}
                  </div>
                </Link>
              ) : (
                <div className="flex items-center gap-4 py-4">
                  <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center flex-shrink-0">
                    <Icon name={item.icon} size={24} className="text-primary-blue" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-medium text-gray-900">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-500 mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                  {item.hasToggle && <Toggle />}
                </div>
              )}
              {index < menuItems.length - 1 && (
                <div className="border-t border-gray-100" />
              )}
            </div>
          ))}
        </Card>
      </div>

      {/* More Section */}
      <div className="px-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">More</h2>
        <Card className="p-4">
          {moreItems.map((item, index) => (
            <div key={item.id}>
              <Link
                to={item.to || '#'}
                className="flex items-center gap-4 py-4 hover:bg-gray-50 transition-colors rounded-lg"
              >
                <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center flex-shrink-0">
                  <Icon name={item.icon} size={24} className="text-primary-blue" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-medium text-gray-900">
                    {item.title}
                  </h3>
                </div>
                <Icon name="chevronRight" size={20} className="text-gray-400" />
              </Link>
              {index < moreItems.length - 1 && (
                <div className="border-t border-gray-100" />
              )}
            </div>
          ))}
        </Card>
      </div>

      <BottomNav />
    </div>
  );
}
