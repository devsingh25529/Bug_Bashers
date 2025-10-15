import { Card } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Progress } from './ui/progress';
import { Star, Plus, Minus } from 'lucide-react';
import { useState } from 'react';

const tips = [
  {
    title: 'Stay Hydrated',
    description: 'Drink at least 8 glasses of water daily to maintain optimal health.',
    icon: '💧',
  },
  {
    title: 'Regular Exercise',
    description: 'Aim for 30 minutes of physical activity most days of the week.',
    icon: '🏃',
  },
  {
    title: 'Quality Sleep',
    description: 'Get 7-9 hours of sleep each night to restore your body and mind.',
    icon: '😴',
  },
  {
    title: 'Healthy Diet',
    description: 'Eat a balanced diet rich in fruits, vegetables, and whole grains.',
    icon: '🥗',
  },
  {
    title: 'Social Connection',
    description: 'Maintain meaningful relationships with friends and family.',
    icon: '👥',
  },
  {
    title: 'Practice Gratitude',
    description: 'Take time each day to reflect on things you are grateful for.',
    icon: '🙏',
  },
];

type SelfCareTabProps = {
  onGoalAchieved?: (goalName: string) => void;
};

export function SelfCareTab({ onGoalAchieved }: SelfCareTabProps) {
  const [ratings, setRatings] = useState<{ [key: number]: number }>({});
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Tracker states
  const [waterIntake, setWaterIntake] = useState(0);
  const [exercise, setExercise] = useState(0);
  const [sleep, setSleep] = useState(0);
  const [diet, setDiet] = useState(0);

  const trackers = [
    {
      label: 'Water Intake',
      icon: '💧',
      value: waterIntake,
      goal: 8,
      unit: 'glasses',
      setValue: setWaterIntake,
      color: 'bg-blue-500',
    },
    {
      label: 'Exercise',
      icon: '🏃',
      value: exercise,
      goal: 30,
      unit: 'minutes',
      setValue: setExercise,
      color: 'bg-green-500',
    },
    {
      label: 'Sleep',
      icon: '😴',
      value: sleep,
      goal: 8,
      unit: 'hours',
      setValue: setSleep,
      color: 'bg-purple-500',
    },
    {
      label: 'Diet',
      icon: '🥗',
      value: diet,
      goal: 5,
      unit: 'servings',
      setValue: setDiet,
      color: 'bg-orange-500',
    },
  ];

  const handleRating = (tipIndex: number, rating: number) => {
    setRatings({ ...ratings, [tipIndex]: rating });
  };

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const incrementTracker = (setValue: (value: number) => void, currentValue: number, goal: number, trackerLabel: string) => {
    if (currentValue < goal * 2) {
      const newValue = currentValue + 1;
      setValue(newValue);
      
      // Trigger bravo tag when goal is achieved
      if (newValue === goal && onGoalAchieved) {
        onGoalAchieved(trackerLabel);
      }
    }
  };

  const decrementTracker = (setValue: (value: number) => void, currentValue: number) => {
    if (currentValue > 0) {
      setValue(currentValue - 1);
    }
  };

  return (
    <div className="space-y-6">
      {/* Daily Trackers Section */}
      <Card className="p-6 bg-gradient-to-br from-blue-50 to-purple-50">
        <h3 className="mb-6">Daily Health Tracker</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {trackers.map((tracker) => {
            const progress = Math.min((tracker.value / tracker.goal) * 100, 100);
            const isGoalMet = tracker.value >= tracker.goal;

            return (
              <div key={tracker.label} className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{tracker.icon}</span>
                    <div>
                      <p className="text-sm text-gray-700">{tracker.label}</p>
                      <p className="text-xs text-gray-500">
                        Goal: {tracker.goal} {tracker.unit}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => decrementTracker(tracker.setValue, tracker.value)}
                      disabled={tracker.value === 0}
                      className="h-8 w-8 p-0"
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className={`min-w-[80px] text-center ${isGoalMet ? 'text-green-600' : ''}`}>
                      {tracker.value} / {tracker.goal}
                    </span>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => incrementTracker(tracker.setValue, tracker.value, tracker.goal, tracker.label)}
                      className="h-8 w-8 p-0"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="space-y-1">
                  <Progress value={progress} className="h-2" />
                  {isGoalMet && (
                    <p className="text-xs text-green-600">✓ Goal achieved!</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Self Care Tips Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tips.map((tip, index) => (
          <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
            <div className="text-4xl mb-3">{tip.icon}</div>
            <h3 className="mb-2">{tip.title}</h3>
            <p className="text-gray-600 text-sm mb-4">{tip.description}</p>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => handleRating(index, star)}
                  className="transition-all duration-200 hover:scale-125 active:scale-95"
                >
                  <Star
                    className={`h-5 w-5 transition-all duration-200 ${
                      ratings[index] >= star
                        ? 'fill-yellow-400 text-yellow-400 drop-shadow-lg'
                        : 'text-gray-300 hover:text-yellow-200'
                    }`}
                  />
                </button>
              ))}
            </div>
          </Card>
        ))}
      </div>

      {/* Feedback Section */}
      <Card className="p-6">
        <h3 className="mb-4">Share Your Feedback</h3>
        <Textarea
          placeholder="Tell us about your self-care journey or suggest new tips..."
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          className="mb-4 min-h-[120px]"
        />
        <Button onClick={handleSubmit} className={`w-full md:w-auto transition-all duration-300 ${submitted ? 'bg-green-600 hover:bg-green-700' : ''}`}>
          {submitted ? '✓ Thank you for your feedback!' : 'Submit Feedback'}
        </Button>
      </Card>
    </div>
  );
}
