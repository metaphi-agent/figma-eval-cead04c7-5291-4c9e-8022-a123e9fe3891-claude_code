import { Avatar } from '../components/ui'

const workers = [
  { name: 'Tobi Lateef', avatar: './assets/images/user-avatar.png' },
  { name: 'Queen Needle', avatar: './assets/images/user-avatar.png' },
  { name: 'Joan Blessing', avatar: './assets/images/user-avatar.png' }
]

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#F9F9F9]">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4">
        <h1 className="text-lg font-medium text-[#181D27]">Profile</h1>
        <button className="p-2">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <line x1="4" y1="6" x2="20" y2="6" stroke="#F45B5B" strokeWidth="2" strokeLinecap="round"/>
            <line x1="4" y1="12" x2="16" y2="12" stroke="#F45B5B" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      {/* Profile Section */}
      <div className="px-4">
        <div className="flex items-center gap-4 mb-6">
          <Avatar
            src="./assets/images/user-avatar.png"
            alt="Adewale Taiwo"
            size="lg"
            border
            borderColor="pink"
          />
          <div>
            <h2 className="text-xl font-bold text-[#181D27]">Adewale Taiwo</h2>
            <p className="text-[#F45B5B] text-sm">House Manager</p>
          </div>
        </div>

        {/* Cards Row */}
        <div className="flex gap-3 mb-6">
          {/* Wallet Balance Card */}
          <div className="flex-1 bg-[#FAE8E8] rounded-xl p-4">
            <p className="text-xs text-gray-600 mb-1">Wallet Balance:</p>
            <p className="text-xl font-bold text-[#F45B5B]">$5046.57</p>
            <div className="mt-4">
              <p className="text-xs text-gray-600">Total Service</p>
              <p className="text-lg font-bold text-[#F45B5B]">24</p>
            </div>
          </div>

          {/* Master Card */}
          <div className="flex-1 bg-[#F45B5B] rounded-xl p-4 text-white">
            <p className="text-xs opacity-80 mb-2">Master Card</p>
            <p className="text-lg font-bold mb-4">5999-XXXX</p>
            <p className="text-sm">Adewale T.</p>
          </div>
        </div>

        {/* Houses Section */}
        <div className="mb-6">
          <h3 className="text-lg font-bold text-[#181D27] mb-4">Houses</h3>

          <div className="flex gap-3 overflow-x-auto pb-2">
            {/* Add Workers Button */}
            <div className="flex-shrink-0 w-[100px] bg-white rounded-xl shadow-card p-4 flex flex-col items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-[#F45B5B] flex items-center justify-center mb-2">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 4V16M4 10H16" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              <p className="text-xs text-center text-gray-600">Add Workers</p>
            </div>

            {/* Worker Cards */}
            {workers.map((worker) => (
              <div
                key={worker.name}
                className="flex-shrink-0 w-[100px] bg-white rounded-xl shadow-card p-4 flex flex-col items-center"
              >
                <Avatar
                  src={worker.avatar}
                  alt={worker.name}
                  size="sm"
                  border
                  borderColor="pink"
                />
                <p className="text-xs text-center text-gray-600 mt-2">{worker.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Services Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-[#181D27]">Services</h3>
            <button className="text-[#F45B5B] text-sm font-medium">All</button>
          </div>

          <div className="space-y-3">
            {/* Electrical Service */}
            <div className="bg-white rounded-xl shadow-card p-4 flex items-center gap-4">
              <div className="w-12 h-12 flex items-center justify-center">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                  <circle cx="20" cy="15" r="8" fill="#F45B5B"/>
                  <path d="M12 30C12 26 15 24 20 24C25 24 28 26 28 30" stroke="#F45B5B" strokeWidth="2"/>
                  <circle cx="20" cy="12" r="3" fill="white"/>
                  <rect x="8" y="32" width="24" height="4" rx="2" fill="#F45B5B"/>
                </svg>
              </div>
              <p className="text-lg font-medium text-[#181D27]">Electrical</p>
            </div>

            {/* Others Service */}
            <div className="bg-white rounded-xl shadow-card p-4 flex items-center gap-4">
              <div className="w-12 h-12 flex items-center justify-center">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                  <circle cx="20" cy="15" r="8" fill="#F45B5B"/>
                  <path d="M12 30C12 26 15 24 20 24C25 24 28 26 28 30" stroke="#F45B5B" strokeWidth="2"/>
                  <circle cx="20" cy="12" r="3" fill="white"/>
                  <rect x="8" y="32" width="24" height="4" rx="2" fill="#F45B5B"/>
                </svg>
              </div>
              <p className="text-lg font-medium text-[#181D27]">Others</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
