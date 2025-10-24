import React, { useState } from 'react';
import axios from 'axios';
import './AuthForm.css';

function SignupForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSignup = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/users/signup', { email, password });
      setMessage(res.data.message);
    } catch (err) {
      setMessage('Signup failed');
    }
  };

  return (
    <div className="auth-form">
      <h2>👨‍👩‍👧 Parent Signup</h2>
      <input type="email" placeholder="Parent Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Create Password" value={password} onChange={e => setPassword(e.target.value)} />
      <button onClick={handleSignup}>Signup</button>
      <p>{message}</p>
    </div>
  );
}

export default SignupForm;
