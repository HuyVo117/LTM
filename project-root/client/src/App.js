import React, { useEffect, useState } from 'react';
import axios from 'axios';
import UserForm from './components/UserForm';
import UserList from './components/UserList';

const API = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';

function App(){
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    const res = await axios.get(`${API}/users`);
    setUsers(res.data);
  };

  useEffect(()=>{ fetchUsers(); }, []);

  return (
    <div style={{padding:20}}>
      <h1>User Manager</h1>
      <UserForm onSaved={fetchUsers} />
      <UserList users={users} onDeleted={fetchUsers} onEdit={fetchUsers}/>
    </div>
  );
}
export default App;
