import type { CardType } from '../types/game';
import { FRUITS } from '../data/fruits';

/**
 * Shuffles an array using Fisher-Yates algorithm
 */
export const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

/**
 * Initializes the game with shuffled card pairs
 */
export const initializeCards = (): CardType[] => {
  // Create pairs of cards
  const cards: CardType[] = [];

  FRUITS.forEach((fruit, index) => {
    // First card of the pair
    cards.push({
      id: index * 2,
      fruit,
      isFlipped: false,
      isMatched: false,
    });

    // Second card of the pair
    cards.push({
      id: index * 2 + 1,
      fruit,
      isFlipped: false,
      isMatched: false,
    });
  });

  // Shuffle and return
  return shuffleArray(cards);
};
