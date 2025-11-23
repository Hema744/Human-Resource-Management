import React, { useEffect, useState } from 'react';
import api from '../api';
import EmployeeForm from './EmployeeForm';

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [editing, setEditing] = useState(null);

  async function load() {
    const res = await api.get('/employees');
    setEmployees(res.data);
  }

  useEffect(() => { load(); }, []);

  async function remove(id) {
    await api.delete(`/employees/${id}`);
    load();
  }

  return (
    <div>
      <h3>Employees</h3>
      <EmployeeForm onSaved={() => { setEditing(null); load(); }} edit={editing} />
      <table border="1" cellPadding="6" style={{ marginTop: 12 }}>
        <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Actions</th></tr></thead>
        <tbody>
          {employees.map(e => (
            <tr key={e.id}>
              <td>{e.id}</td>
              <td>{e.firstName} {e.lastName}</td>
              <td>{e.email}</td>
              <td>{e.phone}</td>
              <td>
                <button onClick={() => setEditing(e)}>Edit</button>
                <button onClick={() => remove(e.id)} style={{ marginLeft: 8 }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}