import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Avatar from '../components/ui/Avatar';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Icon from '../components/ui/Icon';

export default function BioData() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    gender: '',
    dateOfBirth: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    const newErrors: Record<string, string> = {};
    if (!formData.firstName) newErrors.firstName = 'First name is required';
    if (!formData.lastName) newErrors.lastName = 'Last name is required';
    if (!formData.phone) newErrors.phone = 'Phone number is required';
    if (!formData.gender) newErrors.gender = 'Please select your gender';
    if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Success - navigate back or show success message
    console.log('Profile updated:', formData);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Icon name="arrowLeft" size={24} className="text-gray-900" />
          </button>
          <h1 className="text-lg font-medium text-gray-900">Bio-data</h1>
          <div className="w-10" /> {/* Spacer for center alignment */}
        </div>
      </div>

      {/* Profile Picture */}
      <div className="flex flex-col items-center pt-8 pb-6">
        <div className="relative">
          <Avatar size="xl" />
          <div className="absolute bottom-0 right-0 w-8 h-8 bg-white rounded-full border-4 border-white shadow-md" />
        </div>
        <h2 className="text-xl font-semibold text-gray-900 mt-4">
          Itunuoluwa Abidoye
        </h2>
        <p className="text-gray-500 text-sm mt-1">Itunuoluwa@petra.africa</p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="px-6 pb-8 space-y-6">
        <Input
          placeholder="What's your first name?"
          value={formData.firstName}
          onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
          error={errors.firstName}
        />

        <Input
          placeholder="And your last name?"
          value={formData.lastName}
          onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
          error={errors.lastName}
        />

        <div className="relative">
          <Input
            placeholder="Phone number"
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            error={errors.phone}
            icon={
              <div className="flex items-center gap-1">
                <span className="text-xl">🇳🇬</span>
              </div>
            }
          />
        </div>

        <div className="relative">
          <select
            value={formData.gender}
            onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
            className={`w-full px-4 py-3 bg-white border rounded-lg text-gray-900 appearance-none focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-all ${
              errors.gender ? 'border-primary-red' : 'border-gray-200'
            } ${!formData.gender ? 'text-gray-400' : ''}`}
          >
            <option value="">Select your gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
          <Icon
            name="chevronRight"
            size={20}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 rotate-90 pointer-events-none"
          />
          {errors.gender && (
            <p className="mt-1 text-sm text-primary-red">{errors.gender}</p>
          )}
        </div>

        <div className="relative">
          <Input
            placeholder="What is your date of birth?"
            type="date"
            value={formData.dateOfBirth}
            onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
            error={errors.dateOfBirth}
          />
          <Icon
            name="calendar"
            size={20}
            className="absolute right-4 top-3 text-primary-blue pointer-events-none"
          />
        </div>

        <Button
          type="submit"
          variant="primary"
          className="w-full mt-8"
          size="lg"
        >
          Update Profile
        </Button>
      </form>
    </div>
  );
}
