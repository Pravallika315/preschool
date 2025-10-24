import React, { useState } from 'react';
import axios from 'axios';
import { getUserId } from '../utils/auth';
import '../styles/SectionGrid.css';

const colors = [
  { name: 'Red', code: '#ff0000' },
  { name: 'Green', code: '#00ff00' },
  { name: 'Blue', code: '#0000ff' },
  { name: 'Yellow', code: '#ffff00' },
  { name: 'Black', code: '#000000' },
  { name: 'White', code: '#FDFEFE' },
  { name: 'Pink', code: '#FF00CC' },
  { name: 'Orange', code: '#FB8C00' },
  { name: 'Brown', code: '#6D4C41' },
  { name: 'Violet', code: '#8860CD' },

];

function Colors() {
  const [badgeEarned, setBadgeEarned] = useState(false);

  const playAudio = (name) => {
    const audio = new Audio(`/audio/${name.toLowerCase()}.mp3`);
    audio.play();
  };

  const markComplete = async () => {
    const userId = getUserId();
    await axios.post(`http://localhost:5000/api/users/progress/colors`, { userId });
    setBadgeEarned(true);
  };

  return (
    <div className="section-page">
      <h2>🌈 Colors</h2>
      <div className="section-grid">
        {colors.map((color, i) => (
          <div
            key={i}
            className="section-card"
            style={{ backgroundColor: color.code }}
            onClick={() => playAudio(color.name)}
          >
            <p>{color.name}</p>
          </div>
        ))}
      </div>
      <button className="complete-btn" onClick={markComplete}>Mark as Complete</button>
      {badgeEarned && <div className="badge">🏅 Colors Badge Earned!</div>}
    </div>
  );
}

export default Colors;
