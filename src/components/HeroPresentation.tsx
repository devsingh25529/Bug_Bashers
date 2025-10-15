import { Card } from './ui/card';
import { Button } from './ui/button';
import { Heart, Users, Sparkles, TrendingUp } from 'lucide-react';

export function HeroPresentation() {
  return (
    <div className="relative overflow-hidden mb-12">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-20 h-20 bg-pink-200 rounded-full opacity-20 blur-xl"></div>
        <div className="absolute top-20 right-20 w-32 h-32 bg-purple-200 rounded-full opacity-20 blur-xl"></div>
        <div className="absolute bottom-10 left-1/2 w-24 h-24 bg-blue-200 rounded-full opacity-20 blur-xl"></div>
      </div>

      <Card className="relative bg-gradient-to-br from-white via-purple-50/30 to-pink-50/30 border-2 border-purple-100/50 shadow-xl">
        <div className="p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Left side - Text content */}
            <div className="text-center lg:text-left space-y-6">
              <div className="inline-block">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="h-5 w-5 text-purple-600" />
                  <span className="text-sm text-purple-600">Welcome to Your Wellness Journey</span>
                </div>
              </div>
              
              <h2 className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
                We're Here For You
              </h2>
              
              <p className="text-gray-600 text-lg max-w-xl">
                Take a deep breath. You've made it here, and that's already a step forward. 
                Our community is ready to support you on your journey to better mental and physical health.
              </p>

              <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 relative overflow-hidden group transition-all duration-300 hover:scale-105 hover:shadow-lg">
                  <span className="absolute inset-0 bg-gradient-to-r from-pink-400 to-purple-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
                  <Heart className="mr-2 h-4 w-4 group-hover:animate-pulse" />
                  Get Started
                </Button>
                <Button size="lg" variant="outline" className="relative overflow-hidden group transition-all duration-300 hover:scale-105 hover:shadow-md hover:border-purple-400">
                  <span className="absolute inset-0 bg-gradient-to-r from-purple-50 to-pink-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  <span className="relative">Learn More</span>
                </Button>
              </div>
            </div>

            {/* Right side - Animated hug illustration */}
            <div className="flex flex-col items-center justify-center">
              <div className="relative">
                {/* Main hug emoji with animation */}
                <div className="text-9xl animate-bounce-slow mb-6">
                  🤗
                </div>
                
                {/* Floating hearts */}
                <div className="absolute -top-4 -left-4 text-4xl animate-float-1">💝</div>
                <div className="absolute -top-2 -right-6 text-3xl animate-float-2">✨</div>
                <div className="absolute -bottom-2 left-0 text-3xl animate-float-3">💖</div>
                <div className="absolute -bottom-4 -right-2 text-4xl animate-float-1" style={{ animationDelay: '0.5s' }}>🌟</div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mt-8 w-full max-w-md">
                <div className="text-center p-4 bg-white/60 backdrop-blur rounded-xl">
                  <Users className="h-6 w-6 text-purple-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">1000+</p>
                  <p className="text-xs text-gray-500">Members</p>
                </div>
                <div className="text-center p-4 bg-white/60 backdrop-blur rounded-xl">
                  <Heart className="h-6 w-6 text-pink-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">5000+</p>
                  <p className="text-xs text-gray-500">Daily Check-ins</p>
                </div>
                <div className="text-center p-4 bg-white/60 backdrop-blur rounded-xl">
                  <TrendingUp className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">95%</p>
                  <p className="text-xs text-gray-500">Feel Better</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom banner */}
          <div className="mt-8 pt-6 border-t border-purple-100/50">
            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <span className="text-xl">🧘</span>
                <span>Guided Meditation</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xl">💪</span>
                <span>Daily Trackers</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xl">👥</span>
                <span>Community Support</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xl">🎮</span>
                <span>Wellness Games</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xl">👨‍⚕️</span>
                <span>Doctor Access</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      <style>{`
        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes float-1 {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-15px) rotate(5deg);
          }
        }

        @keyframes float-2 {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(-5deg);
          }
        }

        @keyframes float-3 {
          0%, 100% {
            transform: translateY(0px) scale(1);
          }
          50% {
            transform: translateY(-10px) scale(1.1);
          }
        }

        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }

        .animate-float-1 {
          animation: float-1 3s ease-in-out infinite;
        }

        .animate-float-2 {
          animation: float-2 4s ease-in-out infinite;
        }

        .animate-float-3 {
          animation: float-3 3.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
