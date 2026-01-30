import { useState } from 'react';

interface ToggleProps {
  enabled?: boolean;
  onChange?: (enabled: boolean) => void;
}

export default function Toggle({ enabled = false, onChange }: ToggleProps) {
  const [isEnabled, setIsEnabled] = useState(enabled);

  const handleToggle = () => {
    const newValue = !isEnabled;
    setIsEnabled(newValue);
    onChange?.(newValue);
  };

  return (
    <button
      onClick={handleToggle}
      className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 ${
        isEnabled ? 'bg-gray-300' : 'bg-gray-300'
      }`}
      role="switch"
      aria-checked={isEnabled}
    >
      <span
        className={`inline-block h-6 w-6 transform rounded-full bg-gray-500 transition-transform duration-200 ${
          isEnabled ? 'translate-x-7' : 'translate-x-1'
        }`}
      />
    </button>
  );
}
