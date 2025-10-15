import { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { RotateCcw } from 'lucide-react';

type Player = 'X' | 'O' | null;

export function TicTacToe() {
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winner, setWinner] = useState<Player | 'Draw' | null>(null);

  const calculateWinner = (squares: Player[]): Player | null => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (const [a, b, c] of lines) {
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const handleClick = (index: number) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = isXNext ? 'X' : 'O';
    setBoard(newBoard);

    const gameWinner = calculateWinner(newBoard);
    if (gameWinner) {
      setWinner(gameWinner);
    } else if (newBoard.every((square) => square !== null)) {
      setWinner('Draw');
    } else {
      setIsXNext(!isXNext);
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinner(null);
  };

  return (
    <Card className="p-6">
      <div className="text-center mb-6">
        <h3 className="mb-2">Tic Tac Toe</h3>
        {winner ? (
          <p className="text-lg">
            {winner === 'Draw' ? "It's a Draw!" : `Winner: ${winner}! 🎉`}
          </p>
        ) : (
          <p className="text-gray-600">Next Player: {isXNext ? 'X' : 'O'}</p>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2 max-w-[300px] mx-auto mb-6">
        {board.map((value, index) => (
          <button
            key={index}
            onClick={() => handleClick(index)}
            className="aspect-square bg-white border-2 border-gray-300 rounded-lg hover:bg-gradient-to-br hover:from-purple-50 hover:to-pink-50 hover:border-purple-300 transition-all duration-200 text-4xl disabled:cursor-not-allowed hover:scale-105 hover:shadow-md active:scale-95"
            disabled={!!winner || !!value}
          >
            {value && (
              <span className={`${value === 'X' ? 'text-blue-600' : 'text-pink-600'} animate-scale-in`}>
                {value}
              </span>
            )}
          </button>
        ))}
      </div>

      <Button onClick={resetGame} variant="outline" className="w-full group">
        <RotateCcw className="mr-2 h-4 w-4 group-hover:rotate-180 transition-transform duration-500" /> New Game
      </Button>

      <style>{`
        @keyframes scale-in {
          0% {
            transform: scale(0);
            opacity: 0;
          }
          50% {
            transform: scale(1.2);
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }

        .animate-scale-in {
          animation: scale-in 0.3s ease-out;
        }
      `}</style>
    </Card>
  );
}
