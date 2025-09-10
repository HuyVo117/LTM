import React, { useState } from 'react';
import axios from 'axios';

export default function UserForm({ onSaved }){
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const save = async () => {
    await axios.post('http://localhost:3000/api/users', { name, email });
    setName(''); setEmail('');
    onSaved();
  };

  return (
    <div>
      <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <button onClick={save}>Save</button>
    </div>
  );
}
