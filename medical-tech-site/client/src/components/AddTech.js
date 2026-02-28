import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function AddTech() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('http://localhost:5000/api/technologies', { name, description })
      .then(res => {
        navigate(`/technologies/${res.data.id}`);
      })
      .catch(err => console.error(err));
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '400px' }}>
      <div>
        <label>Name</label><br />
        <input value={name} onChange={e => setName(e.target.value)} required />
      </div>
      <div>
        <label>Description</label><br />
        <textarea value={description} onChange={e => setDescription(e.target.value)} />
      </div>
      <button type="submit">Add</button>
    </form>
  );
}