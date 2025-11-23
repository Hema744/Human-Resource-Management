import React, { useState } from 'react';
import Login from './pages/Login';
import RegisterOrg from './pages/RegisterOrg';
import Dashboard from './pages/Dashboard';
import { setAuthToken } from './api';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || 'null'));

  function handleLogin(token, user) {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    setAuthToken(token);
    setToken(token);
    setUser(user);
  }
  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setAuthToken(null);
    setToken(null);
    setUser(null);
  }

  if (!token) {
    return (
      <div style={{ padding: 20 }}>
        <h2>HRMS - Login or Register Organisation</h2>
        <div style={{ display: 'flex', gap: 20 }}>
          <div style={{ flex: 1 }}><Login onLogin={handleLogin} /></div>
          <div style={{ flex: 1 }}><RegisterOrg onRegister={handleLogin} /></div>
        </div>
      </div>
    );
  }

  return <Dashboard user={user} onLogout={handleLogout} />;
}