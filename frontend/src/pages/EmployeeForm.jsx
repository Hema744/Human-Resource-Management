import React, { useEffect, useState } from 'react';
import api from '../api';

export default function EmployeeForm({ onSaved, edit }) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    if (edit) {
      setFirstName(edit.firstName || '');
      setLastName(edit.lastName || '');
      setEmail(edit.email || '');
      setPhone(edit.phone || '');
    }
  }, [edit]);

  async function submit(e) {
    e.preventDefault();
    const payload = { firstName, lastName, email, phone };
    if (edit) await api.put(`/employees/${edit.id}`, payload);
    else await api.post('/employees', payload);
    setFirstName(''); setLastName(''); setEmail(''); setPhone('');
    onSaved && onSaved();
  }

  return (
    <form onSubmit={submit} style={{ border: '1px solid #ccc', padding: 12 }}>
      <h4>{edit ? 'Edit' : 'Add'} Employee</h4>
      <div><input placeholder="First name" value={firstName} onChange={e => setFirstName(e.target.value)} /></div>
      <div><input placeholder="Last name" value={lastName} onChange={e => setLastName(e.target.value)} /></div>
      <div><input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} /></div>
      <div><input placeholder="Phone" value={phone} onChange={e => setPhone(e.target.value)} /></div>
      <div><button type="submit">Save</button></div>
    </form>
  );
}