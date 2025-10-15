import { useState } from 'react';

const moods = [
  { emoji: '😊', label: 'Happy', color: 'bg-yellow-100 hover:bg-yellow-200' },
  { emoji: '😢', label: 'Sad', color: 'bg-blue-100 hover:bg-blue-200' },
  { emoji: '😰', label: 'Anxious', color: 'bg-purple-100 hover:bg-purple-200' },
  { emoji: '😌', label: 'Calm', color: 'bg-green-100 hover:bg-green-200' },
  { emoji: '😴', label: 'Tired', color: 'bg-indigo-100 hover:bg-indigo-200' },
  { emoji: '😡', label: 'Angry', color: 'bg-red-100 hover:bg-red-200' },
];

type MoodSelectorProps = {
  onMoodSelect?: () => void;
};

export function MoodSelector({ onMoodSelect }: MoodSelectorProps) {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  const handleMoodSelect = (label: string) => {
    setSelectedMood(label);
    if (onMoodSelect) {
      onMoodSelect();
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 mb-6">
      <div className="text-center mb-6">
        <h2 className="mb-2">How is your mood today?</h2>
        {selectedMood && (
          <p className="text-gray-600">
            You're feeling <span className="text-gray-900">{selectedMood}</span> today
          </p>
        )}
      </div>
      <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
        {moods.map((mood) => (
          <button
            key={mood.label}
            onClick={() => handleMoodSelect(mood.label)}
            className={`${mood.color} rounded-xl p-6 transition-all duration-300 hover:scale-110 hover:shadow-lg active:scale-95 ${
              selectedMood === mood.label ? 'ring-4 ring-offset-2 ring-gray-400 scale-105 shadow-xl' : ''
            } flex flex-col items-center gap-2 group`}
          >
            <span className="text-5xl transition-transform duration-300 group-hover:scale-110">{mood.emoji}</span>
            <span className="text-sm text-gray-700">{mood.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
