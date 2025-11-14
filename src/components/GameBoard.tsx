import React, { useState, useEffect, useRef } from 'react';
import { Card } from './Card';
import type { CardType } from '../types/game';
import { initializeCards } from '../utils/gameLogic';

interface GameBoardProps {
  onMovesChange: (moves: number) => void;
  onMatchFound: () => void;
  onWin: () => void;
  resetTrigger: number;
}

export const GameBoard: React.FC<GameBoardProps> = ({ onMovesChange, onMatchFound, onWin, resetTrigger }) => {
  const [cards, setCards] = useState<CardType[]>(initializeCards());
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matchedCards, setMatchedCards] = useState<number[]>([]);
  const [isChecking, setIsChecking] = useState(false);
  const checkTimeoutRef = useRef<number | null>(null);
  const movesRef = useRef(0);
  const onMovesChangeRef = useRef(onMovesChange);
  const onMatchFoundRef = useRef(onMatchFound);
  const onWinRef = useRef(onWin);

  // Keep refs up to date
  useEffect(() => {
    onMovesChangeRef.current = onMovesChange;
    onMatchFoundRef.current = onMatchFound;
    onWinRef.current = onWin;
  }, [onMovesChange, onMatchFound, onWin]);

  // Reset game when resetTrigger changes
  useEffect(() => {
    const newCards = initializeCards();
    setCards(newCards);
    setFlippedCards([]);
    setMatchedCards([]);
    setIsChecking(false);
    movesRef.current = 0;
    onMovesChangeRef.current(0);
    if (checkTimeoutRef.current) {
      clearTimeout(checkTimeoutRef.current);
      checkTimeoutRef.current = null;
    }
  }, [resetTrigger]);

  // Check for win condition
  useEffect(() => {
    if (cards.length > 0 && matchedCards.length === cards.length) {
      onWinRef.current();
    }
  }, [matchedCards, cards.length]);

  // Check for matches when two cards are flipped
  useEffect(() => {
    // Only check when exactly 2 cards are flipped and we're not already checking
    if (flippedCards.length !== 2 || isChecking) {
      return;
    }

    setIsChecking(true);

    const [firstId, secondId] = flippedCards;
    const firstCard = cards.find((c) => c.id === firstId);
    const secondCard = cards.find((c) => c.id === secondId);

    if (!firstCard || !secondCard) {
      setIsChecking(false);
      return;
    }

    // Increment moves EVERY time 2 cards are flipped
    movesRef.current += 1;
    onMovesChangeRef.current(movesRef.current);

    // Check if cards match
    if (firstCard.fruit === secondCard.fruit) {
      // MATCH! Add to matched cards and clear flipped
      setMatchedCards((prev) => [...prev, firstId, secondId]);
      setFlippedCards([]);
      setIsChecking(false);
      // Notify parent that a match was found
      onMatchFoundRef.current();
    } else {
      // NO MATCH - Keep cards visible for 1 second, then flip back
      checkTimeoutRef.current = setTimeout(() => {
        setFlippedCards([]);
        setIsChecking(false);
        checkTimeoutRef.current = null;
      }, 1000) as unknown as number;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flippedCards]);

  const handleCardClick = (id: number) => {
    // Prevent any clicks while checking
    if (isChecking) return;

    // Prevent clicking if already 2 cards are flipped
    if (flippedCards.length >= 2) return;

    // Prevent clicking on already matched cards
    if (matchedCards.includes(id)) return;

    // Prevent clicking on already flipped cards
    if (flippedCards.includes(id)) return;

    // Flip the card
    setFlippedCards((prev) => [...prev, id]);
  };

  // Update cards based on flipped and matched states
  const displayCards = cards.map((card) => ({
    ...card,
    isFlipped: flippedCards.includes(card.id),
    isMatched: matchedCards.includes(card.id),
  }));

  return (
    <div className="w-full">
      <div className="grid grid-cols-4 gap-5">
        {displayCards.map((card) => (
          <Card
            key={card.id}
            card={card}
            onClick={handleCardClick}
            isDisabled={isChecking}
            isSelected={flippedCards.includes(card.id)}
          />
        ))}
      </div>
    </div>
  );
};
