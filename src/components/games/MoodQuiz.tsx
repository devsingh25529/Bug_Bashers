import { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { RotateCcw } from 'lucide-react';

const questions = [
  {
    question: 'How do you usually start your day?',
    options: [
      { text: 'With excitement and energy', points: { optimist: 2 } },
      { text: 'Calm and peaceful', points: { calm: 2 } },
      { text: 'Planning and organizing', points: { organized: 2 } },
      { text: 'It depends on the day', points: { flexible: 2 } },
    ],
  },
  {
    question: 'When facing a challenge, you:',
    options: [
      { text: 'See it as an opportunity', points: { optimist: 2 } },
      { text: 'Take time to reflect', points: { calm: 2 } },
      { text: 'Make a detailed plan', points: { organized: 2 } },
      { text: 'Go with the flow', points: { flexible: 2 } },
    ],
  },
  {
    question: 'Your ideal weekend involves:',
    options: [
      { text: 'Adventures and new experiences', points: { optimist: 2 } },
      { text: 'Relaxation and self-care', points: { calm: 2 } },
      { text: 'Productive activities', points: { organized: 2 } },
      { text: 'Whatever feels right', points: { flexible: 2 } },
    ],
  },
];

const results = {
  optimist: {
    title: 'The Optimist 🌟',
    description: 'You have a positive outlook and see opportunities everywhere!',
  },
  calm: {
    title: 'The Peaceful Soul 🧘',
    description: 'You value tranquility and inner peace in all aspects of life.',
  },
  organized: {
    title: 'The Planner 📋',
    description: 'You thrive on structure and love having everything in order.',
  },
  flexible: {
    title: 'The Free Spirit 🦋',
    description: 'You adapt easily and enjoy going with the flow of life.',
  },
};

export function MoodQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<{ [key: string]: number }>({
    optimist: 0,
    calm: 0,
    organized: 0,
    flexible: 0,
  });
  const [result, setResult] = useState<string | null>(null);

  const handleAnswer = (points: { [key: string]: number }) => {
    const newScores = { ...scores };
    Object.entries(points).forEach(([key, value]) => {
      newScores[key] += value;
    });
    setScores(newScores);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const maxScore = Math.max(...Object.values(newScores));
      const winner = Object.entries(newScores).find(([, score]) => score === maxScore)?.[0];
      setResult(winner || 'flexible');
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScores({ optimist: 0, calm: 0, organized: 0, flexible: 0 });
    setResult(null);
  };

  if (result) {
    const resultData = results[result as keyof typeof results];
    return (
      <Card className="p-6">
        <div className="text-center mb-6">
          <h3 className="mb-4">Your Personality Type</h3>
          <div className="text-5xl mb-4">{resultData.title.split(' ')[2]}</div>
          <h4 className="mb-2">{resultData.title.split(' ').slice(0, 2).join(' ')}</h4>
          <p className="text-gray-600 mb-6">{resultData.description}</p>
        </div>
        <Button onClick={resetQuiz} variant="outline" className="w-full">
          <RotateCcw className="mr-2 h-4 w-4" /> Take Quiz Again
        </Button>
      </Card>
    );
  }

  const question = questions[currentQuestion];

  return (
    <Card className="p-6">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <h3>Personality Quiz</h3>
          <span className="text-sm text-gray-500">
            {currentQuestion + 1} / {questions.length}
          </span>
        </div>
        <p className="text-gray-700 mb-6">{question.question}</p>
        <div className="space-y-3">
          {question.options.map((option, index) => (
            <Button
              key={index}
              onClick={() => handleAnswer(option.points)}
              variant="outline"
              className="w-full justify-start text-left h-auto py-3"
            >
              {option.text}
            </Button>
          ))}
        </div>
      </div>
    </Card>
  );
}
