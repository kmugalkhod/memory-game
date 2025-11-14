export interface CardType {
  id: number;
  fruit: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export interface GameState {
  cards: CardType[];
  selectedCards: number[];
  moves: number;
  isWon: boolean;
}
