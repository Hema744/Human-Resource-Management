import React, { useState } from 'react';
import Nav from '../components/Nav';
import Employees from './Employees';
import Teams from './Teams';

export default function Dashboard({ user, onLogout }) {
  const [view, setView] = useState('employees');

  return (
    <div>
      <Nav user={user} onLogout={onLogout} />
      <div style={{ padding: 16 }}>
        <div style={{ marginBottom: 12 }}>
          <button onClick={() => setView('employees')}>Employees</button>
          <button onClick={() => setView('teams')} style={{ marginLeft: 8 }}>Teams</button>
        </div>
        {view === 'employees' && <Employees />}
        {view === 'teams' && <Teams />}
      </div>
    </div>
  );
}