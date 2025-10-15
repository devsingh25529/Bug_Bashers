import { useEffect, useState } from 'react';
import { Card } from './ui/card';
import { X, Sparkles, Trophy, Star, Heart } from 'lucide-react';

type BravoTagProps = {
  message: string;
  icon?: 'trophy' | 'star' | 'heart' | 'sparkles';
  onClose?: () => void;
  duration?: number;
};

export function BravoTag({ message, icon = 'trophy', onClose, duration = 3000 }: BravoTagProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        if (onClose) {
          setTimeout(onClose, 300);
        }
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  if (!isVisible) return null;

  const icons = {
    trophy: Trophy,
    star: Star,
    heart: Heart,
    sparkles: Sparkles,
  };

  const IconComponent = icons[icon];

  return (
    <div className="fixed top-4 right-4 z-50 animate-slide-in-right">
      <Card className="p-4 bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-500 text-white shadow-2xl border-0 min-w-[300px] relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute animate-float-sparkle-1 text-2xl">✨</div>
            <div className="absolute right-4 top-2 animate-float-sparkle-2 text-xl">⭐</div>
            <div className="absolute left-8 bottom-2 animate-float-sparkle-3 text-xl">🎉</div>
            <div className="absolute right-8 bottom-4 animate-float-sparkle-1 text-lg" style={{ animationDelay: '0.5s' }}>💫</div>
          </div>
        </div>

        <div className="relative flex items-center gap-3">
          <div className="p-2 bg-white/20 backdrop-blur rounded-full animate-bounce-gentle">
            <IconComponent className="h-6 w-6 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-sm opacity-80">Bravo!</p>
            <p className="text-white">{message}</p>
          </div>
          <button
            onClick={() => {
              setIsVisible(false);
              if (onClose) setTimeout(onClose, 300);
            }}
            className="p-1 hover:bg-white/20 rounded-full transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Progress bar */}
        {duration > 0 && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/30 overflow-hidden">
            <div
              className="h-full bg-white animate-progress-bar"
              style={{ animationDuration: `${duration}ms` }}
            />
          </div>
        )}
      </Card>

      <style>{`
        @keyframes slide-in-right {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        @keyframes bounce-gentle {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
        }

        @keyframes float-sparkle-1 {
          0%, 100% {
            transform: translate(0, 0) rotate(0deg);
            opacity: 0.5;
          }
          50% {
            transform: translate(10px, -10px) rotate(180deg);
            opacity: 1;
          }
        }

        @keyframes float-sparkle-2 {
          0%, 100% {
            transform: translate(0, 0) rotate(0deg);
            opacity: 0.5;
          }
          50% {
            transform: translate(-10px, 10px) rotate(-180deg);
            opacity: 1;
          }
        }

        @keyframes float-sparkle-3 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.5;
          }
          50% {
            transform: translate(5px, -5px) scale(1.2);
            opacity: 1;
          }
        }

        @keyframes progress-bar {
          from {
            width: 100%;
          }
          to {
            width: 0%;
          }
        }

        .animate-slide-in-right {
          animation: slide-in-right 0.3s ease-out;
        }

        .animate-bounce-gentle {
          animation: bounce-gentle 2s ease-in-out infinite;
        }

        .animate-float-sparkle-1 {
          animation: float-sparkle-1 3s ease-in-out infinite;
        }

        .animate-float-sparkle-2 {
          animation: float-sparkle-2 2.5s ease-in-out infinite;
        }

        .animate-float-sparkle-3 {
          animation: float-sparkle-3 3.5s ease-in-out infinite;
        }

        .animate-progress-bar {
          animation: progress-bar linear;
        }
      `}</style>
    </div>
  );
}

// Hook for managing bravo tags
export function useBravoTag() {
  const [tags, setTags] = useState<Array<{ id: number; message: string; icon?: 'trophy' | 'star' | 'heart' | 'sparkles' }>>([]);

  const showBravo = (message: string, icon?: 'trophy' | 'star' | 'heart' | 'sparkles') => {
    const id = Date.now();
    setTags((prev) => [...prev, { id, message, icon }]);
  };

  const removeBravo = (id: number) => {
    setTags((prev) => prev.filter((tag) => tag.id !== id));
  };

  return { tags, showBravo, removeBravo };
}
