const express = require('express');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Simple health check
app.get('/', (req, res) => {
  res.send({ message: 'Medical Tech API is running' });
});

// In-memory "database" for demo purposes
let technologies = [
  { id: 1, name: 'Telemedicine platform', description: 'Remote consultation system for patients and doctors.' },
  { id: 2, name: 'AI diagnostics', description: 'Machine learning models that assist in disease detection.' },
];
let nextId = 3;

// List all technologies
app.get('/api/technologies', (req, res) => {
  res.json(technologies);
});

// Get single technology
app.get('/api/technologies/:id', (req, res) => {
  const tech = technologies.find(t => t.id === parseInt(req.params.id, 10));
  if (!tech) return res.status(404).json({ error: 'Not found' });
  res.json(tech);
});

// Create new technology
app.post('/api/technologies', (req, res) => {
  const { name, description } = req.body;
  if (!name) return res.status(400).json({ error: 'Name required' });
  const newTech = { id: nextId++, name, description: description || '' };
  technologies.push(newTech);
  res.status(201).json(newTech);
});

// Update technology
app.put('/api/technologies/:id', (req, res) => {
  const tech = technologies.find(t => t.id === parseInt(req.params.id, 10));
  if (!tech) return res.status(404).json({ error: 'Not found' });
  const { name, description } = req.body;
  if (name) tech.name = name;
  if (description) tech.description = description;
  res.json(tech);
});

// Delete technology
app.delete('/api/technologies/:id', (req, res) => {
  const idx = technologies.findIndex(t => t.id === parseInt(req.params.id, 10));
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  technologies.splice(idx, 1);
  res.status(204).end();
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});