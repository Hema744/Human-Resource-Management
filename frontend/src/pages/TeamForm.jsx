
import React, { useState } from 'react';
import api from '../api';

export default function TeamForm({ onSaved }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  async function submit(e) {
    e.preventDefault();
    await api.post('/teams', { name, description });
    setName(''); setDescription('');
    onSaved && onSaved();
  }

  return (
    <form onSubmit={submit} style={{ border: '1px solid #ccc', padding: 12 }}>
      <h4>Add Team</h4>
      <div><input placeholder="Team name" value={name} onChange={e => setName(e.target.value)} /></div>
      <div><input placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} /></div>
      <div><button type="submit">Create</button></div>
    </form>
  );
}