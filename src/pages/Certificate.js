import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import Confetti from 'react-confetti';
import { getUserId, getAuthHeader } from '../utils/auth';
import '../styles/Certificate.css';

function Certificate() {
  const [earned, setEarned] = useState(false);
  const [name, setName] = useState('');
  const certificateRef = useRef();

  useEffect(() => {
    const checkProgress = async () => {
      const userId = getUserId();
      const res = await axios.get(`http://localhost:5000/api/users/${userId}`, {
        headers: getAuthHeader()
      });
      if (res.data.progress.certificateEarned) {
        setEarned(true);
        setName(res.data.name || 'Superstar Learner');
      }
    };
    checkProgress();
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="certificate-page">
      <h2>🎓 Certificate</h2>
      {earned ? (
        <>
          <Confetti />
          <div className="certificate-box" ref={certificateRef}>
            <h1>Preschool Learning Certificate</h1>
            <p className="subtitle">Awarded to</p>
            <h2 className="recipient">🌟 {name} 🌟</h2>
            <p className="message">For completing all learning sections with joy and curiosity!</p>
            <p className="seal">🏅 Preschool Excellence Badge</p>
            <p className="date">Date: {new Date().toLocaleDateString()}</p>
            <p className="signature">👩‍🏫 Teacher's Signature</p>
          </div>
          <button className="print-btn" onClick={handlePrint}>🖨️ Print Certificate</button>
        </>
      ) : (
        <p>Complete all sections to unlock your certificate!</p>
      )}
    </div>
  );
}

export default Certificate;
