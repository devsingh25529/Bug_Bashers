import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Progress } from './ui/progress';
import { RadioGroup } from './ui/radio-group';
import { Heart, User, Scale, Brain, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';

type LoginPageProps = {
  onLogin: (userData: UserData) => void;
};

type UserData = {
  name: string;
  height: number;
  weight: number;
  bmi: number;
  mentalHealthScore: number;
};

const mentalHealthQuestions = [
  'I have been feeling optimistic about the future',
  'I have been feeling useful',
  'I have been feeling relaxed',
  'I have been dealing with problems well',
  'I have been thinking clearly',
  'I have been feeling close to other people',
  'I have been able to make up my own mind about things',
  'I feel I have control over my life',
  'I have been sleeping well',
  'I have been eating a balanced diet',
  'I have been physically active',
  'I feel confident in myself',
];

const answerOptions = [
  { value: '1', label: 'Not at all', score: 1 },
  { value: '2', label: 'Rarely', score: 2 },
  { value: '3', label: 'Sometimes', score: 3 },
  { value: '4', label: 'Often', score: 4 },
  { value: '5', label: 'All the time', score: 5 },
];

export function LoginPage({ onLogin }: LoginPageProps) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [answers, setAnswers] = useState<{ [key: number]: number }>({});
  const [showResults, setShowResults] = useState(false);

  const calculateBMI = (weight: number, height: number) => {
    // height in cm, convert to meters
    const heightInMeters = height / 100;
    return Number((weight / (heightInMeters * heightInMeters)).toFixed(1));
  };

  const calculateMentalHealthScore = () => {
    const totalScore = Object.values(answers).reduce((sum, score) => sum + score, 0);
    const maxScore = mentalHealthQuestions.length * 5;
    return Math.round((totalScore / maxScore) * 100);
  };

  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return { category: 'Underweight', color: 'text-blue-600' };
    if (bmi < 25) return { category: 'Normal weight', color: 'text-green-600' };
    if (bmi < 30) return { category: 'Overweight', color: 'text-yellow-600' };
    return { category: 'Obese', color: 'text-red-600' };
  };

  const getMentalHealthCategory = (score: number) => {
    if (score >= 80) return { category: 'Excellent', color: 'text-green-600', emoji: '🌟' };
    if (score >= 60) return { category: 'Good', color: 'text-blue-600', emoji: '😊' };
    if (score >= 40) return { category: 'Fair', color: 'text-yellow-600', emoji: '😌' };
    return { category: 'Needs Attention', color: 'text-orange-600', emoji: '🤗' };
  };

  const handleNextStep = () => {
    if (step === 1 && name && height && weight) {
      setStep(2);
    }
  };

  const handleAnswer = (questionIndex: number, score: number) => {
    setAnswers({ ...answers, [questionIndex]: score });
  };

  const handleSubmit = () => {
    if (Object.keys(answers).length === mentalHealthQuestions.length) {
      setShowResults(true);
    }
  };

  const handleComplete = () => {
    const bmi = calculateBMI(Number(weight), Number(height));
    const mentalHealthScore = calculateMentalHealthScore();
    
    onLogin({
      name,
      height: Number(height),
      weight: Number(weight),
      bmi,
      mentalHealthScore,
    });
  };

  const progress = step === 1 ? 33 : step === 2 ? 66 : 100;
  const allQuestionsAnswered = Object.keys(answers).length === mentalHealthQuestions.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-pink-200 rounded-full opacity-20 blur-3xl animate-float-1"></div>
        <div className="absolute top-40 right-20 w-40 h-40 bg-purple-200 rounded-full opacity-20 blur-3xl animate-float-2"></div>
        <div className="absolute bottom-20 left-1/2 w-36 h-36 bg-blue-200 rounded-full opacity-20 blur-3xl animate-float-3"></div>
      </div>

      <div className="w-full max-w-3xl relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-4 bg-gradient-to-br from-pink-500 to-purple-500 rounded-3xl animate-bounce-slow">
              <Heart className="h-10 w-10 text-white" />
            </div>
          </div>
          <h1 className="bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
            Welcome to Health Awareness
          </h1>
          <p className="text-gray-600">Let's get to know you better</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2 text-sm text-gray-600">
            <span>Step {step} of 2</span>
            <span>{progress}% Complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <Card className="p-8 bg-white/80 backdrop-blur-xl shadow-2xl border-2 border-purple-100/50">
          {/* Step 1: Basic Information */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <div className="inline-block p-3 bg-purple-100 rounded-full mb-3">
                  <User className="h-6 w-6 text-purple-600" />
                </div>
                <h2 className="mb-2">Basic Information</h2>
                <p className="text-gray-600">Help us personalize your experience</p>
              </div>

              <div className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="transition-all duration-200 focus:ring-2 focus:ring-purple-400"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="height">Height (cm)</Label>
                    <div className="relative">
                      <Scale className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="height"
                        type="number"
                        placeholder="170"
                        value={height}
                        onChange={(e) => setHeight(e.target.value)}
                        className="pl-10 transition-all duration-200 focus:ring-2 focus:ring-purple-400"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="weight">Weight (kg)</Label>
                    <div className="relative">
                      <Scale className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="weight"
                        type="number"
                        placeholder="70"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        className="pl-10 transition-all duration-200 focus:ring-2 focus:ring-purple-400"
                        required
                      />
                    </div>
                  </div>
                </div>

                {height && weight && (
                  <Card className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Your BMI</p>
                        <p className="text-2xl text-gray-900">
                          {calculateBMI(Number(weight), Number(height))}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className={`${getBMICategory(calculateBMI(Number(weight), Number(height))).color}`}>
                          {getBMICategory(calculateBMI(Number(weight), Number(height))).category}
                        </p>
                      </div>
                    </div>
                  </Card>
                )}
              </div>

              <Button
                onClick={handleNextStep}
                disabled={!name || !height || !weight}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                size="lg"
              >
                Continue to Assessment
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          )}

          {/* Step 2: Mental Health Questions */}
          {step === 2 && !showResults && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <div className="inline-block p-3 bg-blue-100 rounded-full mb-3">
                  <Brain className="h-6 w-6 text-blue-600" />
                </div>
                <h2 className="mb-2">Mental Wellness Assessment</h2>
                <p className="text-gray-600">
                  Answer these questions based on how you've been feeling recently
                </p>
              </div>

              <div className="space-y-6 max-h-[500px] overflow-y-auto pr-2">
                {mentalHealthQuestions.map((question, index) => (
                  <Card key={index} className="p-5 bg-gradient-to-br from-white to-purple-50/30">
                    <Label className="mb-3 block text-gray-800">
                      {index + 1}. {question}
                    </Label>
                    <div className="grid grid-cols-5 gap-2">
                      {answerOptions.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => handleAnswer(index, option.score)}
                          className={`p-3 rounded-lg border-2 transition-all duration-200 hover:scale-105 text-xs md:text-sm ${
                            answers[index] === option.score
                              ? 'border-purple-600 bg-purple-100 text-purple-700 scale-105 shadow-md'
                              : 'border-gray-200 hover:border-purple-300 bg-white'
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </Card>
                ))}
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  onClick={() => setStep(1)}
                  variant="outline"
                  className="transition-all duration-300 hover:scale-105"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
                <Button
                  onClick={handleSubmit}
                  disabled={!allQuestionsAnswered}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                  size="lg"
                >
                  {allQuestionsAnswered ? 'View Results' : `${Object.keys(answers).length}/${mentalHealthQuestions.length} Answered`}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {/* Results Page */}
          {showResults && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <div className="inline-block p-4 bg-green-100 rounded-full mb-4 animate-bounce-gentle">
                  <CheckCircle2 className="h-10 w-10 text-green-600" />
                </div>
                <h2 className="mb-2">Your Health Profile</h2>
                <p className="text-gray-600">Here's what we learned about you, {name}!</p>
              </div>

              <div className="space-y-4">
                {/* BMI Results */}
                <Card className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
                  <div className="flex items-center gap-4 mb-3">
                    <Scale className="h-8 w-8 text-blue-600" />
                    <div>
                      <h3 className="text-gray-800">Body Mass Index</h3>
                      <p className="text-sm text-gray-600">Height: {height}cm | Weight: {weight}kg</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-4xl text-gray-900 mb-1">
                        {calculateBMI(Number(weight), Number(height))}
                      </p>
                      <p className={`text-lg ${getBMICategory(calculateBMI(Number(weight), Number(height))).color}`}>
                        {getBMICategory(calculateBMI(Number(weight), Number(height))).category}
                      </p>
                    </div>
                    <div className="text-5xl">⚖️</div>
                  </div>
                </Card>

                {/* Mental Health Score */}
                <Card className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
                  <div className="flex items-center gap-4 mb-3">
                    <Brain className="h-8 w-8 text-purple-600" />
                    <div>
                      <h3 className="text-gray-800">Mental Wellness Score</h3>
                      <p className="text-sm text-gray-600">Based on your assessment</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-4xl text-gray-900 mb-1">
                        {calculateMentalHealthScore()}%
                      </p>
                      <p className={`text-lg ${getMentalHealthCategory(calculateMentalHealthScore()).color}`}>
                        {getMentalHealthCategory(calculateMentalHealthScore()).category}
                      </p>
                    </div>
                    <div className="text-5xl">
                      {getMentalHealthCategory(calculateMentalHealthScore()).emoji}
                    </div>
                  </div>
                  <Progress value={calculateMentalHealthScore()} className="mt-4 h-3" />
                </Card>

                {/* Personalized Message */}
                <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
                  <p className="text-center text-gray-700">
                    <span className="text-2xl mb-2 block">🌟</span>
                    Great job completing your health profile! We're here to support you on your
                    wellness journey. Remember, every step counts!
                  </p>
                </Card>
              </div>

              <Button
                onClick={handleComplete}
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                size="lg"
              >
                Start Your Journey
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          )}
        </Card>
      </div>

      <style>{`
        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes bounce-gentle {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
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

        .animate-bounce-gentle {
          animation: bounce-gentle 2s ease-in-out infinite;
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
