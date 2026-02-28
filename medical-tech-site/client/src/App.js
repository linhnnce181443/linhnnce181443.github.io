import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import TechList from './components/TechList';
import TechDetail from './components/TechDetail';
import AddTech from './components/AddTech';

function App() {
  return (
    <Router>
      <Navbar />
      <div style={{ padding: '1rem' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/technologies" element={<TechList />} />
          <Route path="/technologies/:id" element={<TechDetail />} />
          <Route path="/add" element={<AddTech />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
