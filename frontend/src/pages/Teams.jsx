import React, { useEffect, useState } from 'react';
import api from '../api';
import TeamForm from './TeamForm';

export default function Teams() {
  const [teams, setTeams] = useState([]);
  const [employees, setEmployees] = useState([]);

  async function load() {
    const [tRes, eRes] = await Promise.all([api.get('/teams'), api.get('/employees')]);
    setTeams(tRes.data);
    setEmployees(eRes.data);
  }

  useEffect(() => { load(); }, []);

  async function assign(teamId, employeeId) {
    await api.post(`/teams/${teamId}/assign`, { employeeId });
    load();
  }

  async function unassign(teamId, employeeId) {
    await api.post(`/teams/${teamId}/unassign`, { employeeId });
    load();
  }

  return (
    <div>
      <h3>Teams</h3>
      <TeamForm onSaved={load} />
      <div style={{ marginTop: 12 }}>
        {teams.map(team => (
          <div key={team.id} style={{ border: '1px solid #ddd', padding: 8, marginBottom: 8 }}>
            <b>{team.name}</b>
            <div>{team.description}</div>
            <div style={{ marginTop: 8 }}>
              <select id={`sel-${team.id}`}>
                <option value="">--select employee--</option>
                {employees.map(emp => <option key={emp.id} value={emp.id}>{emp.firstName} {emp.lastName}</option>)}
              </select>
              <button onClick={() => {
                const sel = document.getElementById(s`el-${team.id}`);
                const val = sel.value;
                if (val) assign(team.id, Number(val));
              }} style={{ marginLeft: 8 }}>Assign</button>
            </div>
            <div style={{ marginTop: 8 }}>
              <b>To unassign:</b>
              <div>Use API / view via GET employee detail (UI improvement idea)</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}