import React from 'react';
import axios from 'axios';

export default function UserList({ users, onDeleted }){
  const remove = async (id) => {
    await axios.delete(`http://localhost:3000/api/users/${id}`);
    onDeleted();
  };

  return (
    <ul>
      {users.map(u => (
        <li key={u._id}>{u.name} - {u.email} <button onClick={()=>remove(u._id)}>Delete</button></li>
      ))}
    </ul>
  );
}
