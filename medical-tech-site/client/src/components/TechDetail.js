import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function TechDetail() {
  const { id } = useParams();
  const [tech, setTech] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:5000/api/technologies/${id}`)
      .then(res => {
        setTech(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!tech) return <p>Technology not found.</p>;

  const handleDelete = () => {
    axios.delete(`http://localhost:5000/api/technologies/${id}`)
      .then(() => navigate('/technologies'))
      .catch(err => console.error(err));
  };

  return (
    <div>
      <h2>{tech.name}</h2>
      <p>{tech.description}</p>
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}