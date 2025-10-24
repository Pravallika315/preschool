import React, { useState } from 'react';
import axios from 'axios';
import { getUserId } from '../utils/auth';
import '../styles/FlipCards.css';

const items = [
  {
    name: 'Carrot',
    image: '/images/carrot.png',
    fact: 'Carrots are good for your eyes!',
    audio: '/audio/carrot.mp3'
  },
  {
    name: 'Potato',
    image: '/images/potato.png',
    fact: 'Potatoes give you energy!',
    audio: '/audio/potato.mp3'
  },
  {
    name: 'Green Peas',
    image: '/images/green-peas.png',
    fact: 'Green peas help build strong muscles!',
    audio: '/audio/green-peas.mp3'
  },
  {
    name: 'Spinach',
    image: '/images/spinach.png',
    fact: 'Spinach makes you strong like Popeye!',
    audio: '/audio/spinach.mp3'
  },
  {
    name: 'Cabbage',
    image: '/images/cabbage.png',
    fact: 'Cabbage keeps your tummy happy!',
    audio: '/audio/cabbage.mp3'
  },
  {
    name: 'Tomato',
    image: '/images/tomato.png',
    fact: 'Tomatoes keep your heart healthy!',
    audio: '/audio/tomato.mp3'
  }
];

function Vegetables() {
  const [badgeEarned, setBadgeEarned] = useState(false);

  const playAudio = (src) => {
    const audio = new Audio(src);
    audio.play();
  };

  const markComplete = async () => {
    const userId = getUserId();
    await axios.post(`http://localhost:5000/api/users/progress/vegetables`, { userId });
    setBadgeEarned(true);
  };

  return (
    <div className="flip-page">
      <h2>🥕 Vegetables</h2>
      <div className="flip-grid">
        {items.map((item, i) => (
          <div key={i} className="flip-card">
            <div className="flip-inner">
              <div className="flip-front">
                <img src={item.image} alt={item.name} />
                <p>{item.name}</p>
              </div>
              <div className="flip-back" onClick={() => playAudio(item.audio)}>
                <p>{item.fact}</p>
                <button>🔊 Play</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <button className="complete-btn" onClick={markComplete}>Mark as Complete</button>
      {badgeEarned && <div className="badge">🏅 Vegetables Badge Earned!</div>}
    </div>
  );
}

export default Vegetables;
