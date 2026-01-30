import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { StatusBar, Header, ProfileCard, MenuItem, TabBar } from '../components/blocks'

export default function Profile() {
  const navigate = useNavigate()
  const [faceIdEnabled, setFaceIdEnabled] = useState(false)

  return (
    <div className="min-h-screen bg-[#F9F9F9] pb-20">
      {/* Status Bar */}
      <StatusBar />

      {/* Header */}
      <Header title="Profile" />

      {/* Main Content */}
      <div className="px-4 space-y-6">
        {/* Profile Card */}
        <ProfileCard
          name="Itunuoluwa Abidoye"
          username="@Itunuoluwa"
          avatarUrl="./assets/images/user-avatar.png"
          onEdit={() => navigate('/bio-data')}
        />

        {/* Account Settings Card */}
        <div className="bg-white rounded-[5px] shadow-card p-4 space-y-4">
          <MenuItem
            icon="profile"
            title="My Account"
            subtitle="Make changes to your account"
            showWarning={true}
            onClick={() => {}}
          />

          <MenuItem
            icon="profile"
            title="Saved Beneficiary"
            subtitle="Manage your saved account"
            onClick={() => {}}
          />

          <MenuItem
            icon="lock"
            title="Face ID / Touch ID"
            subtitle="Manage your device security"
            showArrow={false}
            showToggle={true}
            toggleValue={faceIdEnabled}
            onToggleChange={setFaceIdEnabled}
          />

          <MenuItem
            icon="shield"
            title="Two-Factor Authentication"
            subtitle="Further secure your account for safety"
            onClick={() => {}}
          />

          <MenuItem
            icon="logout"
            title="Log out"
            subtitle="Further secure your account for safety"
            iconBgColor="gray"
            onClick={() => {}}
          />
        </div>

        {/* More Section */}
        <div>
          <h2 className="text-lg font-bold text-[#181D27] mb-3">More</h2>

          <div className="bg-white rounded-[5px] shadow-card p-4 space-y-4">
            <MenuItem
              icon="notification"
              title="Help & Support"
              onClick={() => {}}
            />

            <MenuItem
              icon="heart"
              title="About App"
              onClick={() => {}}
            />
          </div>
        </div>
      </div>

      {/* Tab Bar */}
      <TabBar />
    </div>
  )
}
