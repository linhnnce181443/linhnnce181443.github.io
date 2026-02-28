import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav style={{ padding: '1rem', background: '#0077cc', color: '#fff' }}>
      <Link to="/" style={{ color: '#fff', marginRight: '1rem' }}>Home</Link>
      <Link to="/technologies" style={{ color: '#fff', marginRight: '1rem' }}>Technologies</Link>
      <Link to="/add" style={{ color: '#fff' }}>Add Tech</Link>
    </nav>
  );
}