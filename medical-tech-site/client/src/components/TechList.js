import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function TechList() {
  const [techs, setTechs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:5000/api/technologies')
      .then(res => {
        setTechs(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;
  if (techs.length === 0) return <p>No technologies found.</p>;

  return (
    <ul>
      {techs.map(t => (
        <li key={t.id}>
          <Link to={`/technologies/${t.id}`}>{t.name}</Link>
        </li>
      ))}
    </ul>
  );
}