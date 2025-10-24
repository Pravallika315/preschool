import React, { useState } from 'react';
import axios from 'axios';
import { getUserId } from '../utils/auth';
import '../styles/SectionGrid.css';

const items = [
  { name: 'Apple', image: '/images/apple1.png' },
  { name: 'Banana', image: '/images/banana1.png' },
  { name: 'Grapes', image: '/images/grapes1.png' },
  { name: 'Orange', image: '/images/orange1.png' },
  { name: 'Mango', image: '/images/mango1.png' },
  { name: 'Strawberry', image: '/images/strawberry1.png' },
  { name: 'Watermelon', image: '/images/watermelon1.png' },
  { name: 'Pomegranate', image: '/images/promogranate1.png' }
   
  
];

function Fruits() {
  const [badgeEarned, setBadgeEarned] = useState(false);

  const playAudio = (name) => {
    const fileName = name.toLowerCase().replace(/[^a-z\s]/g, '').replace(/\s+/g, '-');
    const audio = new Audio(`/audio/${fileName}.mp3`);
    audio.play();
  };

  const markComplete = async () => {
    const userId = getUserId();
    await axios.post(`http://localhost:5000/api/users/progress/fruits`, { userId });
    setBadgeEarned(true);
  };

  return (
    <div className="section-page">
      <h2>🍎 Fruits</h2>
      <div className="section-grid">
        {items.map((item, i) => (
          <div key={i} className="section-card" onClick={() => playAudio(item.name)}>
            <img src={item.image} alt={item.name} />
            <p>{item.name}</p>
          </div>
        ))}
      </div>
      <button className="complete-btn" onClick={markComplete}>Mark as Complete</button>
      {badgeEarned && <div className="badge">🏅 Fruits Badge Earned!</div>}
    </div>
  );
}

export default Fruits;
