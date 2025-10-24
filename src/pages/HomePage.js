import React from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';

const sections = [
  { name: 'Fruits', path: '/fruits' },
  { name: 'Vegetables', path: '/vegetables' },
  { name: 'Animals', path: '/animals' },
  { name: 'Shapes', path: '/shapes' },
  { name: 'Morals', path: '/morals' },
  { name: 'Good Habits', path: '/habits' },
  { name: 'Colors', path: '/colors' },
  { name: 'Numbers', path: '/numbers' },
  { name: 'Alphabets', path: '/alphabets' },
  { name: 'Guess the Letter', path: '/game' },
  { name: 'Guess the Sound', path: '/guess-sound' },
  { name: 'Certificate', path: '/certificate' }
];

function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <h1>🎓 Preschool Learning</h1>
      <div className="section-buttons">
        {sections.map((sec, i) => (
          <button key={i} onClick={() => navigate(sec.path)}>
            {sec.name}
          </button>
        ))}
      </div>
    </div>
  );
}

export default HomePage;
