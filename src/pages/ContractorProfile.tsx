import { Avatar } from '../components/ui'

const jobCategories = ['Product Design', 'Front end', 'Visual Designer', 'Voyager']

export default function ContractorProfile() {
  return (
    <div className="min-h-screen bg-white">
      {/* Top Section - Split layout */}
      <div className="flex h-[520px]">
        {/* Left Side - Pink with avatar */}
        <div className="w-1/2 bg-[#FAE8E8] relative flex flex-col items-center justify-center p-4">
          {/* Back arrow */}
          <button className="absolute top-4 left-4 p-1">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M15 19L8 12L15 5" stroke="#F45B5B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          {/* Avatar with white border */}
          <div className="relative mb-4">
            <div className="w-[117px] h-[117px] rounded-full bg-white p-1.5">
              <Avatar
                src="./assets/images/user-avatar.png"
                alt="Tobi Lateef"
                size="xl"
              />
            </div>
          </div>

          <h1 className="text-2xl font-bold text-[#181D27]">Tobi Lateef</h1>
        </div>

        {/* Right Side - Profile info */}
        <div className="w-1/2 p-4 pt-12">
          <h2 className="text-lg font-bold text-[#181D27] mb-6 text-right">Profile</h2>

          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium text-[#181D27]">Profession</p>
              <p className="text-sm text-[#F45B5B]">Contractor</p>
            </div>

            <div>
              <p className="text-sm font-medium text-[#181D27]">Contact</p>
              <p className="text-sm text-[#F45B5B]">+234 808 2344 4675</p>
            </div>

            <div>
              <p className="text-sm font-medium text-[#181D27]">Location</p>
              <p className="text-sm text-[#F45B5B]">Lagos</p>
            </div>

            <div>
              <p className="text-sm font-medium text-[#181D27]">Position</p>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex items-center gap-1">
                  <div className="w-6 h-3 bg-[#F45B5B] rounded-full flex items-center">
                    <div className="w-2 h-2 bg-[#8B2020] rounded-full ml-0.5" />
                  </div>
                </div>
                <span className="text-sm text-[#F45B5B]">open</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Jobs Done Section */}
      <div className="px-4 py-6">
        <h3 className="text-center font-bold text-[#181D27] mb-4">Jobs done</h3>

        {/* Job Categories */}
        <div className="flex gap-3 overflow-x-auto pb-4">
          {jobCategories.map((category, index) => (
            <div
              key={category}
              className="flex-shrink-0 w-[100px] h-[80px] bg-white rounded-lg shadow-card flex items-center justify-center p-3"
            >
              <span className={`text-xs text-center ${index === 0 || index === 2 ? 'text-[#F45B5B]' : 'text-[#181D27]'}`}>
                {category}
              </span>
            </div>
          ))}
        </div>

        {/* Pagination dots */}
        <div className="flex justify-center gap-2 mt-2">
          <div className="w-2 h-2 rounded-full bg-[#F45B5B]" />
          <div className="w-2 h-2 rounded-full bg-[#FAD4D4]" />
          <div className="w-2 h-2 rounded-full bg-[#FBE8E8]" />
        </div>
      </div>

      {/* Stats Section - Red background */}
      <div className="bg-[#F45B5B] text-white p-6">
        {/* Top row - Rating and Jobs */}
        <div className="flex justify-between mb-6">
          <div className="text-center">
            <p className="text-5xl font-bold">4.3</p>
            <p className="text-sm opacity-80">Average Rating</p>
          </div>
          <div className="text-center">
            <p className="text-5xl font-bold">37</p>
            <p className="text-sm opacity-80">Jobs Completed</p>
          </div>
        </div>

        {/* Middle row - Pay range and Ongoing */}
        <div className="flex justify-between mb-6">
          <div>
            <p className="text-xs opacity-80">pay range</p>
            <p className="text-2xl font-bold">150k - 200k</p>
            <p className="text-xs opacity-60">(negotiable)</p>
          </div>
          <div className="text-center">
            <p className="text-5xl font-bold">02</p>
            <p className="text-sm opacity-80">ongoing</p>
          </div>
        </div>

        {/* Bottom row - Qualities */}
        <div className="flex justify-between border-t border-white/20 pt-4">
          <div className="text-center">
            <p className="text-sm font-medium">Availability</p>
            <p className="text-sm opacity-80">Excellent</p>
          </div>
          <div className="text-center">
            <p className="text-sm font-medium">Service</p>
            <p className="text-sm opacity-80">Good</p>
          </div>
          <div className="text-center">
            <p className="text-sm font-medium">Quality</p>
            <p className="text-sm opacity-80">Good</p>
          </div>
        </div>
      </div>
    </div>
  )
}
