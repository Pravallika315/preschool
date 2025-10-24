import React, { useEffect, useState } from 'react';
import '../styles/Reveal.css';

function Reveal() {
  const [letter, setLetter] = useState('');

  useEffect(() => {
    const random = String.fromCharCode(65 + Math.floor(Math.random() * 26));
    setLetter(random);
  }, []);

  return (
    <div className="reveal-page">
      <h2>🎉 Surprise Letter</h2>
      <div className="letter-box">{letter}</div>
    </div>
  );
}

export default Reveal;
