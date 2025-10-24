import React, { useState } from 'react';
import axios from 'axios';
import { getUserId } from '../utils/auth';
import '../styles/SectionGrid.css';

const items = [
  { name: 'Lion', image: '/images/lion.png' },
  { name: 'Elephant', image: '/images/elephant.png' },
  { name: 'Dog', image: '/images/dog.png' },
  { name: 'Cat', image: '/images/cat.png' },
  { name: 'Tiger', image: '/images/tiger.png' },
  { name: 'Zebra', image: '/images/zebra.png' },
  { name: 'Giraffe', image: '/images/giraffe.png' },
  { name: 'Cow', image: '/images/cow.png' }
];

function Animals() {
  const [badgeEarned, setBadgeEarned] = useState(false);

  const playAudio = (name) => {
    const fileName = name.toLowerCase().replace(/[^a-z\s]/g, '').replace(/\s+/g, '-');
    const audio = new Audio(`/audio/${fileName}.mp3`);
    audio.play();
  };

  const markComplete = async () => {
    const userId = getUserId();
    await axios.post(`http://localhost:5000/api/users/progress/animals`, { userId });
    setBadgeEarned(true);
  };

  return (
    <div className="section-page">
      <h2>🐾 Animals</h2>
      <div className="section-grid">
        {items.map((item, i) => (
          <div key={i} className="section-card" onClick={() => playAudio(item.name)}>
            <img src={item.image} alt={item.name} />
            <p>{item.name}</p>
          </div>
        ))}
      </div>
      <button className="complete-btn" onClick={markComplete}>Mark as Complete</button>
      {badgeEarned && <div className="badge">🏅 Animals Badge Earned!</div>}
    </div>
  );
}

export default Animals;
