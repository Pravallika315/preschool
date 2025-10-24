import React, { useState } from 'react';
import axios from 'axios';
import { getUserId } from '../utils/auth';
import '../styles/SectionGrid.css';

const items = [
  { name: 'Be Kind', image: '/images/kind.png' },
  { name: 'Share with Others', image: '/images/share.png' },
  { name: 'Be Honest', image: '/images/honest.png' },
  { name: 'Help People', image: '/images/help.png' }
];

function Morals() {
  const [badgeEarned, setBadgeEarned] = useState(false);

  const playAudio = (name) => {
    const fileName = name.toLowerCase().replace(/[^a-z\s]/g, '').replace(/\s+/g, '-');
    const audio = new Audio(`/audio/${fileName}.mp3`);
    audio.play();
  };

  const markComplete = async () => {
    const userId = getUserId();
    await axios.post(`http://localhost:5000/api/users/progress/ethics`, { userId });
    setBadgeEarned(true);
  };

  return (
    <div className="section-page">
      <h2>💡 Morals</h2>
      <div className="section-grid">
        {items.map((item, i) => (
          <div key={i} className="section-card" onClick={() => playAudio(item.name)}>
            <img src={item.image} alt={item.name} />
            <p>{item.name}</p>
          </div>
        ))}
      </div>
      <button className="complete-btn" onClick={markComplete}>Mark as Complete</button>
      {badgeEarned && <div className="badge">🏅 Morals Badge Earned!</div>}
    </div>
  );
}

export default Morals;
