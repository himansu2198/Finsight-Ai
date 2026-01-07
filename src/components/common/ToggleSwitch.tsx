import React from 'react';

interface ToggleSwitchProps {
  enabled: boolean;
  onChange: () => void;
  label?: string;
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({ enabled, onChange, label }) => {
  return (
    <button
      onClick={onChange}
      className={`
        relative inline-flex h-7 w-12 flex-shrink-0 cursor-pointer rounded-full
        transition-all duration-300 ease-in-out
        ${enabled 
          ? 'bg-pink-600 border-2 border-pink-500' 
          : 'bg-slate-700 border-2 border-slate-600'
        }
        hover:shadow-lg
        focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2 focus:ring-offset-slate-950
      `}
      role="switch"
      aria-checked={enabled}
      aria-label={label || 'Toggle switch'}
    >
      <span
        className={`
          pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg
          transition-transform duration-300 ease-in-out
          ${enabled ? 'translate-x-6' : 'translate-x-0.5'}
        `}
        style={{ marginTop: '2px' }}
      />
    </button>
  );
};

export default ToggleSwitch;