import { useState, useEffect } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { RotateCcw } from 'lucide-react';

type CardType = {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
};

const emojis = ['😊', '🌟', '💖', '🌈', '🎨', '🎵', '🌺', '🦋'];

export function MemoryMatch() {
  const [cards, setCards] = useState<CardType[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [isWon, setIsWon] = useState(false);

  const initializeGame = () => {
    const shuffledCards = [...emojis, ...emojis]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({
        id: index,
        emoji,
        isFlipped: false,
        isMatched: false,
      }));
    setCards(shuffledCards);
    setFlippedIndices([]);
    setMoves(0);
    setIsWon(false);
  };

  useEffect(() => {
    initializeGame();
  }, []);

  useEffect(() => {
    if (flippedIndices.length === 2) {
      const [first, second] = flippedIndices;
      if (cards[first].emoji === cards[second].emoji) {
        setCards((prev) =>
          prev.map((card, idx) =>
            idx === first || idx === second ? { ...card, isMatched: true } : card
          )
        );
        setFlippedIndices([]);
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((card, idx) =>
              idx === first || idx === second ? { ...card, isFlipped: false } : card
            )
          );
          setFlippedIndices([]);
        }, 1000);
      }
      setMoves((prev) => prev + 1);
    }
  }, [flippedIndices, cards]);

  useEffect(() => {
    if (cards.length > 0 && cards.every((card) => card.isMatched)) {
      setIsWon(true);
    }
  }, [cards]);

  const handleCardClick = (index: number) => {
    if (
      flippedIndices.length === 2 ||
      cards[index].isFlipped ||
      cards[index].isMatched ||
      flippedIndices.includes(index)
    ) {
      return;
    }

    setCards((prev) =>
      prev.map((card, idx) => (idx === index ? { ...card, isFlipped: true } : card))
    );
    setFlippedIndices((prev) => [...prev, index]);
  };

  return (
    <Card className="p-6">
      <div className="text-center mb-6">
        <h3 className="mb-2">Memory Match</h3>
        <p className="text-gray-600">Moves: {moves}</p>
        {isWon && <p className="text-green-600">You Won! 🎉</p>}
      </div>

      <div className="grid grid-cols-4 gap-2 max-w-[320px] mx-auto mb-6">
        {cards.map((card, index) => (
          <button
            key={card.id}
            onClick={() => handleCardClick(index)}
            className={`aspect-square rounded-lg text-3xl transition-all duration-300 hover:scale-105 active:scale-95 ${
              card.isFlipped || card.isMatched
                ? 'bg-white border-2 border-purple-300 shadow-lg'
                : 'bg-gradient-to-br from-purple-400 to-pink-400 hover:from-purple-500 hover:to-pink-500 hover:shadow-xl'
            }`}
            disabled={card.isMatched}
          >
            {(card.isFlipped || card.isMatched) && card.emoji}
          </button>
        ))}
      </div>

      <Button onClick={initializeGame} variant="outline" className="w-full group">
        <RotateCcw className="mr-2 h-4 w-4 group-hover:rotate-180 transition-transform duration-500" /> New Game
      </Button>
    </Card>
  );
}
