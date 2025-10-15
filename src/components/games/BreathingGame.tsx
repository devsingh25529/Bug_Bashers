import { useState, useEffect } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Play, Pause } from 'lucide-react';

export function BreathingGame() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale' | 'rest'>('inhale');
  const [count, setCount] = useState(4);
  const [cycles, setCycles] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setCount((prev) => {
        if (prev > 1) return prev - 1;

        // Move to next phase
        switch (phase) {
          case 'inhale':
            setPhase('hold');
            return 4;
          case 'hold':
            setPhase('exhale');
            return 6;
          case 'exhale':
            setPhase('rest');
            return 2;
          case 'rest':
            setCycles((prev) => prev + 1);
            setPhase('inhale');
            return 4;
          default:
            return 4;
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPlaying, phase]);

  const togglePlay = () => {
    if (!isPlaying) {
      setPhase('inhale');
      setCount(4);
    }
    setIsPlaying(!isPlaying);
  };

  const reset = () => {
    setIsPlaying(false);
    setPhase('inhale');
    setCount(4);
    setCycles(0);
  };

  const getPhaseColor = () => {
    switch (phase) {
      case 'inhale':
        return 'from-blue-400 to-cyan-400';
      case 'hold':
        return 'from-purple-400 to-pink-400';
      case 'exhale':
        return 'from-green-400 to-emerald-400';
      case 'rest':
        return 'from-gray-300 to-gray-400';
    }
  };

  const getPhaseText = () => {
    switch (phase) {
      case 'inhale':
        return 'Breathe In';
      case 'hold':
        return 'Hold';
      case 'exhale':
        return 'Breathe Out';
      case 'rest':
        return 'Rest';
    }
  };

  return (
    <Card className="p-6">
      <div className="text-center mb-6">
        <h3 className="mb-2">Breathing Exercise</h3>
        <p className="text-sm text-gray-600">Completed Cycles: {cycles}</p>
      </div>

      <div className="flex flex-col items-center gap-6">
        <div
          className={`w-48 h-48 rounded-full bg-gradient-to-br ${getPhaseColor()} flex items-center justify-center transition-all duration-1000 ${
            isPlaying ? 'scale-110' : 'scale-100'
          }`}
        >
          <div className="text-center text-white">
            <p className="text-2xl mb-2">{getPhaseText()}</p>
            <p className="text-5xl">{count}</p>
          </div>
        </div>

        <div className="flex gap-3">
          <Button onClick={togglePlay} size="lg">
            {isPlaying ? (
              <>
                <Pause className="mr-2 h-4 w-4" /> Pause
              </>
            ) : (
              <>
                <Play className="mr-2 h-4 w-4" /> Start
              </>
            )}
          </Button>
          <Button onClick={reset} variant="outline" size="lg">
            Reset
          </Button>
        </div>

        <div className="text-center text-sm text-gray-600">
          <p>Follow the circle's rhythm:</p>
          <p>Inhale (4s) → Hold (4s) → Exhale (6s) → Rest (2s)</p>
        </div>
      </div>
    </Card>
  );
}
