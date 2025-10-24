import React, { useState } from 'react';
import axios from 'axios';
import { getUserId } from '../utils/auth';
import '../styles/SectionGrid.css';

const numbers = Array.from({ length: 10 }, (_, i) => i + 1);

function Numbers() {
  const [badgeEarned, setBadgeEarned] = useState(false);

  const playAudio = (num) => {
    const audio = new Audio(`/audio/${num}.mp3`);
    audio.play();
  };

  const markComplete = async () => {
    const userId = getUserId();
    await axios.post(`http://localhost:5000/api/users/progress/numbers`, { userId });
    setBadgeEarned(true);
  };

  return (
    <div className="section-page">
      <h2>🔢 Numbers</h2>
      <div className="section-grid">
        {numbers.map((num, i) => (
          <div key={i} className="section-card" onClick={() => playAudio(num)}>
            <img src={`/images/${num}.png`} alt={num} />
            <p>{num}</p>
          </div>
        ))}
      </div>
      <button className="complete-btn" onClick={markComplete}>Mark as Complete</button>
      {badgeEarned && <div className="badge">🏅 Numbers Badge Earned!</div>}
    </div>
  );
}

export default Numbers;
