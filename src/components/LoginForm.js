import React, { useState } from 'react';
import axios from 'axios';
import { setToken } from '../utils/auth'; // make sure this path matches your project
import { useNavigate } from 'react-router-dom';
import './AuthForm.css';

function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/users/login', { email, password });
      if (res.data.token) {
        setToken(res.data.token); // ✅ use your auth utility
        setMessage('Login successful!');
        navigate('/dashboard');  // ✅ redirect after login
      } else {
        setMessage('No token received');
      }
    } catch (err) {
      setMessage(err.response?.data?.error || 'Login failed');
    }
  };

  return (
    <div className="auth-form">
      <h2>🔐 Parent Login</h2>
      <input
        type="email"
        placeholder="Parent Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <button onClick={handleLogin}>Login</button>
      <p>{message}</p>
    </div>
  );
}

export default LoginForm;
