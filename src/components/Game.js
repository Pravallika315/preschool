import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Game.css';

function Game() {
  const navigate = useNavigate();

  const revealLetter = () => {
    navigate('/reveal');
  };

  return (
    <div className="game-page">
      <h2>🎁 Guess the Letter</h2>
      <button onClick={revealLetter}>Reveal Surprise Letter</button>
    </div>
  );
}

export default Game;
