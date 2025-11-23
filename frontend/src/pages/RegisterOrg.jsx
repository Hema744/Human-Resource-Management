import React, { useState } from 'react';
import api, { setAuthToken } from '../api';

export default function RegisterOrg({ onRegister }) {
  const [orgName, setOrgName] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState(null);

  async function submit(e) {
    e.preventDefault();
    try {
      const res = await api.post('/auth/register', { orgName, adminName: name, email, password });
      const { token, user } = res.data;
      setAuthToken(token);
      onRegister(token, user);
    } catch (err) {
      setErr(err.response?.data?.error || 'Error');
    }
  }

  return (
    <form onSubmit={submit}>
      <h3>Register Organisation</h3>
      <div><input placeholder="Organisation Name" value={orgName} onChange={e => setOrgName(e.target.value)} /></div>
      <div><input placeholder="Admin Name" value={name} onChange={e => setName(e.target.value)} /></div>
      <div><input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} /></div>
      <div><input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} /></div>
      <div><button type="submit">Register</button></div>
      {err && <div style={{ color: 'red' }}>{err}</div>}
    </form>
  );
}