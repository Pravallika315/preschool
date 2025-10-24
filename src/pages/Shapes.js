import React, { useState } from 'react';
import axios from 'axios';
import { getUserId } from '../utils/auth';
import '../styles/SectionGrid.css';

const items = [
  { name: 'Circle', image: '/images/circle.png' },
  { name: 'Square', image: '/images/square.png' },
  { name: 'Triangle', image: '/images/triangle.png' },
  { name: 'Rectangle', image: '/images/rectangle.png' },
  { name: 'Heart', image: '/images/heart.png' },
  { name: 'Star', image: '/images/star.png' },
  { name: 'Oval', image: '/images/oval.png' },
];

function Shapes() {
  const [badgeEarned, setBadgeEarned] = useState(false);

  const playAudio = (name) => {
    const fileName = name.toLowerCase().replace(/[^a-z\s]/g, '').replace(/\s+/g, '-');
    const audio = new Audio(`/audio/${fileName}.mp3`);
    audio.play();
  };

  const markComplete = async () => {
    const userId = getUserId();
    await axios.post(`http://localhost:5000/api/users/progress/shapes`, { userId });
    setBadgeEarned(true);
  };

  return (
    <div className="section-page">
      <h2>🔺 Shapes</h2>
      <div className="section-grid">
        {items.map((item, i) => (
          <div key={i} className="section-card" onClick={() => playAudio(item.name)}>
            <img src={item.image} alt={item.name} />
            <p>{item.name}</p>
          </div>
        ))}
      </div>
      <button className="complete-btn" onClick={markComplete}>Mark as Complete</button>
      {badgeEarned && <div className="badge">🏅 Shapes Badge Earned!</div>}
    </div>
  );
}

export default Shapes;
