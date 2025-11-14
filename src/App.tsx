import { useState } from 'react';
import { Gameheader } from './components/Gameheader';
import { GameBoard } from './components/GameBoard';

function App() {
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);
  const [score, setScore] = useState(0);
  const [isWon, setIsWon] = useState(false);
  const [resetTrigger, setResetTrigger] = useState(0);

  const handleMovesChange = (newMoves: number) => {
    setMoves(newMoves);
  };

  const handleMatchFound = () => {
    const newMatches = matches + 1;
    setMatches(newMatches);
    // Score: 100 points per match, bonus for fewer moves
    const newScore = score + 100 + Math.max(0, 50 - moves * 2);
    setScore(newScore);
  };

  const handleWin = () => {
    setIsWon(true);
  };

  const handleReset = () => {
    setIsWon(false);
    setMoves(0);
    setMatches(0);
    setScore(0);
    setResetTrigger((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen w-screen bg-[#f5f7fa] flex items-center justify-center p-4 md:p-8">
      <Gameheader moves={moves} matches={matches} score={score} isWon={isWon} onReset={handleReset}>
        <GameBoard
          onMovesChange={handleMovesChange}
          onMatchFound={handleMatchFound}
          onWin={handleWin}
          resetTrigger={resetTrigger}
        />
      </Gameheader>
    </div>
  );
}

export default App;
