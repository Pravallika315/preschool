// src/pages/Dashboard.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { getUserId, getAuthHeader } from '../utils/auth';
import './Dashboard.css';

function Dashboard() {
  const [progress, setProgress] = useState({});
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const userId = getUserId();
        const res = await axios.get(`http://localhost:5000/api/users/${userId}`, {
          headers: getAuthHeader()
        });
        setProgress(res.data.progress);
      } catch (err) {
        setMessage('Failed to load progress');
      }
    };
    fetchProgress();
  }, []);

  return (
    <div className="dashboard">
      <h2>📊 Child Progress</h2>
      {message && <p>{message}</p>}
      <ul>
        {Object.entries(progress).map(([key, value]) => (
          <li key={key}>
            {key}: {value ? '✅ Completed' : '❌ Incomplete'}
          </li>
        ))}
      </ul>
      {progress.certificateEarned && (
        <button onClick={() => window.print()}>🎉 Download Certificate</button>
      )}
    </div>
  );
}

export default Dashboard;
