
require('dotenv').config();

const express = require('express');
const app = express();
const PORT = process.env.PORT || 3003;

app.use(express.json());

// Log every request
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

let notes = [
  { id: 1, title: "Note 1", content: "Test note" }
];
let nextId = 2;

// GET all notes
app.get('/notes', (req, res) => {
  res.json(notes);
});

// GET one note
app.get('/notes/:id', (req, res) => {
  const note = notes.find(n => n.id === parseInt(req.params.id));
  if (!note) return res.status(404).json({ error: "Note not found" });
  res.json(note);
});

// POST create note
app.post('/notes', (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ error: "Title and content are required" });
  }
  const newNote = { id: nextId++, title, content };
  notes.push(newNote);
  res.status(201).json(newNote);
});

// PATCH edit note
app.patch('/notes/:id', (req, res) => {
  const note = notes.find(n => n.id === parseInt(req.params.id));
  if (!note) return res.status(404).json({ error: "Note not found" });
  const { title, content } = req.body;
  if (title) note.title = title;
  if (content) note.content = content;
  res.json(note);
});

// DELETE note
app.delete('/notes/:id', (req, res) => {
  const index = notes.findIndex(n => n.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Note not found" });
  const deleted = notes.splice(index, 1);
  res.json({ message: "Note deleted", note: deleted[0] });
});

app.get('/', (req, res) => {
  res.send("Group 4.C Note-Taking API is running! Go to /notes");
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong!" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
