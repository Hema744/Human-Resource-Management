import React, { useState } from 'react';
import api, { setAuthToken } from '../api';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState(null);

  async function submit(e) {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', { email, password });
      const { token, user } = res.data;
      setAuthToken(token);
      onLogin(token, user);
    } catch (err) {
      setErr(err.response?.data?.error || 'Error');
    }
  }

  return (
    <form onSubmit={submit}>
      <h3>Login</h3>
      <div><input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} /></div>
      <div><input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} /></div>
      <div><button type="submit">Login</button></div>
      {err && <div style={{ color: 'red' }}>{err}</div>}
    </form>
  );
}