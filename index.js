const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

// Logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Serve static files
app.use(express.static('public'));

// GET - Hello World
app.get('/hello', (req, res) => {
  res.send('Hello, World!');
});

// GET - About
app.get('/about', (req, res) => {
  res.send('About Us');
});

// GET - Items
let items = [];
app.get('/items', (req, res) => {
  res.json(items);
});

// POST - Add item
app.post('/items', (req, res) => {
  const { item } = req.body;
  items.push(item);
  res.json({ message: 'Item added!', items });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});