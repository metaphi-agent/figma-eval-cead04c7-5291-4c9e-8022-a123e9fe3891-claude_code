import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'

// Lazy load pages
const Profile = lazy(() => import('./pages/Profile'))
const BioData = lazy(() => import('./pages/BioData'))
const ContractorProfile = lazy(() => import('./pages/ContractorProfile'))
const Dashboard = lazy(() => import('./pages/Dashboard'))

// Loading component
function PageLoader() {
  return (
    <div className="min-h-screen bg-[#F9F9F9] flex items-center justify-center">
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-[#0601B4] border-t-transparent rounded-full animate-spin mx-auto mb-2" />
        <p className="text-sm text-gray-500">Loading...</p>
      </div>
    </div>
  )
}

// Mobile container wrapper
function MobileContainer({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-200 flex items-start justify-center py-4">
      <div className="w-full max-w-[375px] min-h-[812px] bg-[#F9F9F9] shadow-xl overflow-hidden relative">
        {children}
      </div>
    </div>
  )
}

export default function App() {
  return (
    <MobileContainer>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Default route redirects to profile */}
          <Route path="/" element={<Navigate to="/profile" replace />} />

          {/* Main profile page */}
          <Route path="/profile" element={<Profile />} />

          {/* Bio-data edit page */}
          <Route path="/bio-data" element={<BioData />} />

          {/* Contractor profile page */}
          <Route path="/contractor-profile" element={<ContractorProfile />} />

          {/* House Manager dashboard */}
          <Route path="/dashboard" element={<Dashboard />} />

          {/* Placeholder routes for tab bar */}
          <Route path="/card" element={<Profile />} />
          <Route path="/transactions" element={<Profile />} />
          <Route path="/requests" element={<Profile />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/profile" replace />} />
        </Routes>
      </Suspense>
    </MobileContainer>
  )
}
