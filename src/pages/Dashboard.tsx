import Avatar from '../components/ui/Avatar';
import Card from '../components/ui/Card';
import Icon from '../components/ui/Icon';

interface Worker {
  id: string;
  name: string;
}

const workers: Worker[] = [
  { id: '1', name: 'Tobi Lateef' },
  { id: '2', name: 'Queen Needle' },
  { id: '3', name: 'Joan Blessing' }
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-pink-50">
      {/* Header */}
      <div className="bg-white px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-gray-900">Profile</h1>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Icon name="menu" size={24} className="text-primary-red" />
          </button>
        </div>
      </div>

      {/* User Info */}
      <div className="px-6 pt-6 pb-4">
        <div className="flex items-center gap-4">
          <Avatar size="lg" />
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              Adewale Taiwo
            </h2>
            <p className="text-primary-red text-sm mt-0.5">House Manager</p>
          </div>
        </div>
      </div>

      {/* Balance and Card */}
      <div className="px-6 py-6">
        <div className="grid grid-cols-2 gap-4">
          {/* Wallet Balance */}
          <Card className="bg-pink-100 p-6">
            <p className="text-gray-900 text-sm mb-2">Wallet Balance:</p>
            <p className="text-primary-red text-3xl font-bold mb-4">$5046.57</p>
            <p className="text-gray-900 text-sm mb-1">Total Service</p>
            <p className="text-primary-red text-2xl font-bold">24</p>
          </Card>

          {/* Master Card */}
          <Card className="bg-primary-red p-6 text-white">
            <p className="text-sm mb-2">Master Card</p>
            <p className="text-xl font-semibold mb-4">5999-XXXX</p>
            <p className="text-base font-medium">Adewale T.</p>
          </Card>
        </div>
      </div>

      {/* Houses Section */}
      <div className="px-6 py-4">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Houses</h3>

        <div className="bg-pink-100 rounded-2xl p-4">
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {/* Add Workers Button */}
            <Card className="min-w-[110px] p-6 flex flex-col items-center justify-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary-red flex items-center justify-center">
                <span className="text-white text-2xl font-light">+</span>
              </div>
              <p className="text-sm font-medium text-gray-900 text-center">
                Add Workers
              </p>
            </Card>

            {/* Worker Cards */}
            {workers.map((worker) => (
              <Card
                key={worker.id}
                className="min-w-[110px] p-6 flex flex-col items-center justify-center gap-3"
              >
                <Avatar size="md" />
                <p className="text-sm font-medium text-gray-900 text-center">
                  {worker.name}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="px-6 py-4 pb-24">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-gray-900">Services</h3>
          <button className="text-primary-red font-medium text-base">All</button>
        </div>

        <div className="space-y-4">
          {/* Electrical Service */}
          <Card className="p-6 flex items-center gap-4 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 flex items-center justify-center">
              <span className="text-3xl">⚡</span>
            </div>
            <h4 className="text-lg font-medium text-gray-900">Electrical</h4>
          </Card>

          {/* Others Service */}
          <Card className="p-6 flex items-center gap-4 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 flex items-center justify-center">
              <span className="text-3xl">🔧</span>
            </div>
            <h4 className="text-lg font-medium text-gray-900">Others</h4>
          </Card>
        </div>
      </div>
    </div>
  );
}
