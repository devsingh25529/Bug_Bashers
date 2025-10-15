import { Card } from './ui/card';
import { Button } from './ui/button';
import { Play, Pause } from 'lucide-react';
import { useState } from 'react';

const meditations = [
  {
    title: 'Morning Mindfulness',
    duration: '10 min',
    description: 'Start your day with clarity and focus',
    category: 'Beginner',
  },
  {
    title: 'Stress Relief',
    duration: '15 min',
    description: 'Release tension and find inner peace',
    category: 'Intermediate',
  },
  {
    title: 'Sleep Meditation',
    duration: '20 min',
    description: 'Calm your mind for restful sleep',
    category: 'All Levels',
  },
  {
    title: 'Breathing Exercise',
    duration: '5 min',
    description: 'Quick relaxation technique',
    category: 'Beginner',
  },
  {
    title: 'Body Scan',
    duration: '12 min',
    description: 'Connect with your physical sensations',
    category: 'Intermediate',
  },
  {
    title: 'Loving Kindness',
    duration: '18 min',
    description: 'Cultivate compassion and self-love',
    category: 'All Levels',
  },
];

export function MeditationTab() {
  const [playing, setPlaying] = useState<number | null>(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {meditations.map((meditation, index) => (
        <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs px-3 py-1 bg-purple-100 text-purple-700 rounded-full">
              {meditation.category}
            </span>
            <span className="text-sm text-gray-600">{meditation.duration}</span>
          </div>
          <h3 className="mb-2">{meditation.title}</h3>
          <p className="text-gray-600 text-sm mb-4">{meditation.description}</p>
          <Button
            onClick={() => setPlaying(playing === index ? null : index)}
            variant={playing === index ? 'default' : 'outline'}
            className={`w-full transition-all duration-300 ${
              playing === index 
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700' 
                : ''
            }`}
          >
            {playing === index ? (
              <>
                <Pause className="mr-2 h-4 w-4 animate-pulse" /> Pause
              </>
            ) : (
              <>
                <Play className="mr-2 h-4 w-4" /> Start Session
              </>
            )}
          </Button>
        </Card>
      ))}
    </div>
  );
}
