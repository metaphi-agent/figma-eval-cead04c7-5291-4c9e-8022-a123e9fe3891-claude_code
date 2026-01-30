import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Profile from './pages/Profile';
import BioData from './pages/BioData';
import WorkerProfile from './pages/WorkerProfile';
import Dashboard from './pages/Dashboard';

export default function App() {
  return (
    <Router>
      <div className="max-w-md mx-auto bg-white shadow-xl min-h-screen">
        <Routes>
          <Route path="/" element={<Profile />} />
          <Route path="/bio-data" element={<BioData />} />
          <Route path="/worker-profile" element={<WorkerProfile />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </div>
    </Router>
  );
}
