import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Avatar from '../components/ui/Avatar';
import Card from '../components/ui/Card';
import Icon from '../components/ui/Icon';

interface Job {
  id: string;
  title: string;
}

const jobs: Job[] = [
  { id: '1', title: 'Product Design' },
  { id: '2', title: 'Front end' },
  { id: '3', title: 'Visual Designer' },
  { id: '4', title: 'Voyager' }
];

export default function WorkerProfile() {
  const navigate = useNavigate();
  const [currentJobIndex, setCurrentJobIndex] = useState(0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-100 to-white">
      {/* Header */}
      <div className="px-6 pt-8 pb-4 flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="p-2 -ml-2 hover:bg-white/50 rounded-lg transition-colors"
        >
          <Icon name="arrowLeft" size={24} className="text-primary-red" />
        </button>
        <h1 className="text-lg font-medium text-gray-900">Profile</h1>
        <div className="w-10" />
      </div>

      {/* Profile Section */}
      <div className="px-6 pt-4">
        <div className="flex items-start justify-between">
          {/* Left: Avatar and Name */}
          <div className="flex flex-col items-center flex-1">
            <Avatar size="xl" />
            <h2 className="text-2xl font-semibold text-gray-900 mt-6">
              Tobi Lateef
            </h2>
          </div>

          {/* Right: Info Cards */}
          <div className="flex-1 space-y-3 ml-4">
            <div>
              <p className="text-sm font-medium text-gray-900">Profession</p>
              <p className="text-primary-red text-base">Contractor</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">Contact</p>
              <p className="text-primary-red text-base">+234 808 2344 4675</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">Location</p>
              <p className="text-primary-red text-base">Lagos</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">Position</p>
              <div className="flex items-center gap-2 mt-1">
                <div className="relative w-10 h-5 bg-gray-800 rounded-full">
                  <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-primary-red rounded-full" />
                </div>
                <span className="text-primary-red text-base">open</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Jobs Done Section */}
      <div className="px-6 pt-12 pb-6">
        <h3 className="text-lg font-medium text-gray-900 mb-6">Jobs done</h3>

        {/* Job Cards Carousel */}
        <div className="relative">
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {jobs.map((job) => (
              <Card
                key={job.id}
                className="min-w-[140px] p-6 text-center bg-white hover:shadow-lg transition-shadow"
              >
                <p className="text-primary-red font-medium">{job.title}</p>
              </Card>
            ))}
          </div>

          {/* Pagination Dots */}
          <div className="flex items-center justify-center gap-2 mt-4">
            {[0, 1, 2].map((index) => (
              <button
                key={index}
                onClick={() => setCurrentJobIndex(index)}
                className={`w-2.5 h-2.5 rounded-full transition-colors ${
                  index === 0 ? 'bg-primary-red' : 'bg-gray-300'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-primary-red mt-8 pt-12 pb-16 px-6">
        <div className="grid grid-cols-2 gap-6 mb-12">
          <div>
            <p className="text-7xl font-bold text-white">4.3</p>
            <p className="text-white text-base mt-2">Average Rating</p>
          </div>
          <div>
            <p className="text-7xl font-bold text-white">37</p>
            <p className="text-white text-base mt-2">Jobs Completed</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-baseline gap-2">
            <p className="text-white text-base">pay range</p>
          </div>
          <div>
            <p className="text-5xl font-bold text-white">150k - 200k</p>
            <p className="text-white/80 text-sm mt-2">(negotiable)</p>
          </div>
        </div>

        <div className="mt-12">
          <p className="text-7xl font-bold text-white">02</p>
          <p className="text-white text-base mt-2">ongoing</p>
        </div>

        {/* Rating Details */}
        <div className="grid grid-cols-3 gap-6 mt-16 pt-8 border-t border-white/20">
          <div>
            <p className="text-white/80 text-sm mb-1">Availability</p>
            <p className="text-white font-medium text-lg">Excellent</p>
          </div>
          <div>
            <p className="text-white/80 text-sm mb-1">Service</p>
            <p className="text-white font-medium text-lg">Good</p>
          </div>
          <div>
            <p className="text-white/80 text-sm mb-1">Quality</p>
            <p className="text-white font-medium text-lg">Good</p>
          </div>
        </div>
      </div>
    </div>
  );
}
