import React, { useState } from 'react';
import axios from 'axios';
import { getUserId } from '../utils/auth';
import '../styles/AnimalSoundGame.css';

const animals = [
  { name: 'Lion', sound: '/audio/lion1.mp3' },
  { name: 'Elephant', sound: '/audio/elephant1.mp3' },
  { name: 'Dog', sound: '/audio/dog1.mp3' },
  { name: 'Cat', sound: '/audio/cat1.mp3' }
];

function AnimalSoundGame() {
  const [current, setCurrent] = useState(null);
  const [guess, setGuess] = useState('');
  const [feedback, setFeedback] = useState('');
  const [badgeEarned, setBadgeEarned] = useState(false);

  const playSound = (sound) => {
    const audio = new Audio(sound);
    audio.play();
  };

  const startGame = () => {
    const random = animals[Math.floor(Math.random() * animals.length)];
    setCurrent(random);
    playSound(random.sound);
    setFeedback('');
    setGuess('');
  };

  const checkAnswer = async () => {
    if (guess.toLowerCase() === current.name.toLowerCase()) {
      setFeedback('✅ Correct!');
      const userId = getUserId();
      await axios.post(`http://localhost:5000/api/users/progress/animals`, { userId });
      setBadgeEarned(true);
    } else {
      setFeedback('❌ Try again!');
    }
  };

  return (
    <div className="sound-game">
      <h2>🐾 Guess the Animal Sound</h2>
      <button onClick={startGame}>🔊 Play Sound</button>
      {current && (
        <>
          <input
            type="text"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            placeholder="Type your guess"
          />
          <button onClick={checkAnswer}>Submit</button>
          <p className="feedback">{feedback}</p>
        </>
      )}
      {badgeEarned && <div className="badge">🏅 Animal Sound Badge Earned!</div>}
    </div>
  );
}

export default AnimalSoundGame;
