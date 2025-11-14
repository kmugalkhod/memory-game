import React from 'react';
import type { CardType } from '../types/game';

interface CardProps {
  card: CardType;
  onClick: (id: number) => void;
  isDisabled: boolean;
  isSelected: boolean;
}

export const Card: React.FC<CardProps> = ({ card, onClick, isDisabled }) => {
  const handleClick = () => {
    // Only check isDisabled and isMatched - GameBoard handles all flip logic
    if (!isDisabled && !card.isMatched) {
      onClick(card.id);
    }
  };

  return (
    <div
      onClick={handleClick}
      className={`relative w-full aspect-square cursor-pointer transition-all duration-300 ${
        card.isMatched
          ? 'opacity-60'
          : 'hover:-translate-y-2'
      } ${isDisabled ? 'cursor-not-allowed' : ''}`}
      style={{ perspective: '1000px' }}
    >
      <div
        className={`relative w-full h-full transition-transform duration-600 ease-out`}
        style={{
          transformStyle: 'preserve-3d',
          transform: card.isFlipped || card.isMatched ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        {/* Back of card (Question mark side) */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] rounded-2xl shadow-xl flex items-center justify-center"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="text-white text-6xl font-bold">?</div>
        </div>

        {/* Front of card (Fruit side) */}
        <div
          className={`absolute inset-0 rounded-2xl shadow-xl flex items-center justify-center transition-all ${
            card.isMatched
              ? 'bg-gradient-to-br from-[#d1fae5] to-[#a7f3d0] ring-4 ring-[#10b981]'
              : 'bg-white'
          }`}
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          <div className="text-7xl">
            {card.fruit}
          </div>

          {/* Matched indicator */}
          {card.isMatched && (
            <div className="absolute top-3 right-3 bg-[#10b981] text-white rounded-full w-8 h-8 flex items-center justify-center">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
