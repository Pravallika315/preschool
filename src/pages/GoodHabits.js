import React, { useState } from 'react';
import axios from 'axios';
import { getUserId } from '../utils/auth';
import '../styles/GoodHabits.css';

const dos = [
  { message: 'Brush your teeth', image: '/images/brush.png' },
  { message: 'Wash your hands', image: '/images/wash.png' },
  { message: 'Eat healthy food', image: '/images/eat.png' },
  { message: 'Sleep early', image: '/images/sleep.png' }
];

const donts = [
  { message: 'Don’t run on roads', image: '/images/run.png' },
  { message: 'Don’t talk to strangers', image: '/images/talk.png' },
  { message: 'Don’t waste food', image: '/images/food.png' },
  { message: 'Don't play with fire', image: '/images/.fire.png' }
];

function GoodHabits() {
  const [doComplete, setDoComplete] = useState(false);
  const [dontComplete, setDontComplete] = useState(false);
  const [badgeEarned, setBadgeEarned] = useState(false);

  const playAudio = (message) => {
    const fileName = message.toLowerCase().replace(/[^a-z\s]/g, '').replace(/\s+/g, '-');
    const audio = new Audio(`/audio/${fileName}.mp3`);
    audio.play();
  };

  const handleComplete = async (type) => {
    if (type === 'do') setDoComplete(true);
    if (type === 'dont') setDontComplete(true);

    const userId = getUserId();
    if (doComplete && dontComplete) {
      await axios.post(`http://localhost:5000/api/users/progress/habits`, { userId });
      setBadgeEarned(true);
    }
  };

  return (
    <div className="habits-page">
      <h2>🌟 Good Habits</h2>

      <div className="habits-section">
        <h3>✅ Do’s</h3>
        <div className="habits-grid">
          {dos.map((item, i) => (
            <div key={i} className="habit-card" onClick={() => playAudio(item.message)}>
              <img src={item.image} alt={item.message} />
              <p>{item.message}</p>
            </div>
          ))}
        </div>
        {!doComplete && (
          <button className="complete-btn" onClick={() => handleComplete('do')}>
            Mark Do’s as Complete
          </button>
        )}
      </div>

      <div className="habits-section">
        <h3>🚫 Don’ts</h3>
        <div className="habits-grid">
          {donts.map((item, i) => (
            <div key={i} className="habit-card" onClick={() => playAudio(item.message)}>
              <img src={item.image} alt={item.message} />
              <p>{item.message}</p>
            </div>
          ))}
        </div>
        {!dontComplete && (
          <button className="complete-btn" onClick={() => handleComplete('dont')}>
            Mark Don’ts as Complete
          </button>
        )}
      </div>

      {badgeEarned && <div className="badge">🏅 Good Habits Badge Earned!</div>}
    </div>
  );
}

export default GoodHabits;
