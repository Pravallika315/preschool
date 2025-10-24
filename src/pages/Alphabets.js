import React, { useState } from 'react';
import axios from 'axios';
import { getUserId } from '../utils/auth';
import '../styles/SectionGrid.css';

const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

function Alphabets() {
  const [badgeEarned, setBadgeEarned] = useState(false);

  const playAudio = (letter) => {
    const audio = new Audio(`/audio/${letter.toLowerCase()}.mp3`);
    audio.play();
  };

  const markComplete = async () => {
    const userId = getUserId();
    await axios.post(`http://localhost:5000/api/users/progress/alphabets`, { userId });
    setBadgeEarned(true);
  };

  return (
    <div className="section-page">
      <h2>🔤 Alphabets</h2>
      <div className="section-grid">
        {letters.map((letter, i) => (
          <div key={i} className="section-card" onClick={() => playAudio(letter)}>
            <img src={`/images/${letter}.png`} alt={letter} />
            <p>{letter}</p>
          </div>
        ))}
      </div>
      <button className="complete-btn" onClick={markComplete}>Mark as Complete</button>
      {badgeEarned && <div className="badge">🏅 Alphabet Badge Earned!</div>}
    </div>
  );
}

export default Alphabets;
