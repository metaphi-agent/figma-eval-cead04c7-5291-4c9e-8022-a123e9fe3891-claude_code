import { useState } from 'react'
import { StatusBar, Header } from '../components/blocks'
import { Avatar, Input, Select, Button } from '../components/ui'

export default function BioData() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    gender: '',
    dateOfBirth: ''
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
  }

  return (
    <div className="min-h-screen bg-[#F9F9F9]">
      {/* Status Bar */}
      <StatusBar />

      {/* Header */}
      <Header title="Bio-data" showBack />

      {/* Main Content */}
      <div className="px-4 pt-4">
        {/* Profile Info */}
        <div className="flex flex-col items-center mb-8">
          <div className="relative mb-4">
            <Avatar
              src="./assets/images/user-avatar.png"
              alt="Itunuoluwa Abidoye"
              size="lg"
              border
              borderColor="pink"
            />
          </div>
          <h2 className="text-lg font-bold text-[#181D27]">Itunuoluwa Abidoye</h2>
          <p className="text-[13px] text-gray-400">Itunuoluwa@petra.africa</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            placeholder="What's your first name?"
            value={formData.firstName}
            onChange={(e) => handleInputChange('firstName', e.target.value)}
          />

          <Input
            placeholder="And your last name?"
            value={formData.lastName}
            onChange={(e) => handleInputChange('lastName', e.target.value)}
          />

          {/* Phone input with country code */}
          <div className="flex items-center bg-white border-b border-gray-200">
            <div className="flex items-center gap-2 px-4 py-4 border-r border-gray-200">
              {/* Nigerian flag */}
              <div className="flex gap-0.5">
                <div className="w-2 h-4 bg-green-600" />
                <div className="w-2 h-4 bg-white" />
                <div className="w-2 h-4 bg-green-600" />
              </div>
            </div>
            <input
              type="tel"
              placeholder="Phone number"
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              className="flex-1 px-4 py-4 text-[13px] text-gray-400 placeholder:text-gray-400 focus:outline-none"
            />
          </div>

          <Select
            placeholder="Select your gender"
            value={formData.gender}
            onChange={(e) => handleInputChange('gender', e.target.value)}
            options={[
              { value: 'male', label: 'Male' },
              { value: 'female', label: 'Female' },
              { value: 'other', label: 'Other' }
            ]}
          />

          <Input
            placeholder="What is your date of birth?"
            value={formData.dateOfBirth}
            onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
            icon={
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <rect x="1" y="2" width="14" height="13" rx="2" stroke="#0601B4" strokeWidth="1.5"/>
                <path d="M1 6H15" stroke="#0601B4" strokeWidth="1.5"/>
                <path d="M5 1V3" stroke="#0601B4" strokeWidth="1.5" strokeLinecap="round"/>
                <path d="M11 1V3" stroke="#0601B4" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            }
          />

          {/* Submit Button */}
          <div className="pt-6 flex justify-center">
            <Button
              type="submit"
              className="w-48"
            >
              Update Profile
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
