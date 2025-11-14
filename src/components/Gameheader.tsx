import React from 'react';

interface GameheaderProps {
  moves: number;
  matches: number;
  score: number;
  isWon: boolean;
  onReset: () => void;
  children?: React.ReactNode;
}

export const Gameheader: React.FC<GameheaderProps> = ({ moves, matches, score, isWon, onReset, children }) => {
  return (
    <div className='w-full max-w-5xl'>
      <div className='flex flex-col gap-6'>
        {/* Header Section */}
        <div className='bg-white rounded-3xl shadow-lg p-8'>
          {/* Title */}
          <div className='text-center mb-8'>
            <h1 className='text-5xl font-bold text-gray-800 mb-2'>
              Memory Game
            </h1>
            <p className='text-gray-500 text-lg'>Find all matching pairs</p>
          </div>

          {/* Stats and Controls */}
          <div className='flex items-center justify-between gap-4'>
            {/* Stats */}
            <div className='flex gap-6'>
              {/* Moves */}
              <div className='flex flex-col items-center'>
                <div className='text-3xl font-bold text-[#6366f1]'>{moves}</div>
                <div className='text-sm text-gray-500 uppercase tracking-wider font-medium mt-1'>Moves</div>
              </div>

              {/* Matches */}
              <div className='flex flex-col items-center px-6 border-x border-gray-200'>
                <div className='text-3xl font-bold text-[#10b981]'>{matches}</div>
                <div className='text-sm text-gray-500 uppercase tracking-wider font-medium mt-1'>Matches</div>
              </div>

              {/* Score */}
              <div className='flex flex-col items-center'>
                <div className='text-3xl font-bold text-[#f59e0b]'>{score}</div>
                <div className='text-sm text-gray-500 uppercase tracking-wider font-medium mt-1'>Score</div>
              </div>
            </div>

            {/* Reset Button */}
            <button
              onClick={onReset}
              className='bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] hover:from-[#4f46e5] hover:to-[#7c3aed] text-white font-semibold px-8 py-4 rounded-2xl shadow-md transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0'
            >
              <div className='flex items-center gap-2'>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <span>New Game</span>
              </div>
            </button>
          </div>
        </div>

        {/* Win Message */}
        {isWon && (
          <div className='bg-gradient-to-r from-[#10b981] to-[#059669] rounded-3xl px-10 py-8 shadow-2xl animate-in slide-in-from-top duration-500'>
            <div className='text-center text-white'>
              <div className='text-6xl mb-4'>🎉</div>
              <h2 className='text-4xl font-bold mb-3'>Congratulations!</h2>
              <p className='text-xl opacity-95'>
                You completed the game with <span className='font-bold'>{score}</span> points in <span className='font-bold'>{moves}</span> moves!
              </p>
            </div>
          </div>
        )}

        {/* Game Content */}
        <div>
          {children}
        </div>
      </div>
    </div>
  );
};
