const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 3001;

app.use(express.json());

const FILE_PATH = './notes.json';

// Helper functions to read and save notes
const readNotes = () => {
  if (!fs.existsSync(FILE_PATH)) {
    fs.writeFileSync(FILE_PATH, '[]');
  }
  const data = fs.readFileSync(FILE_PATH, 'utf8');
  return JSON.parse(data || '[]');
};

const writeNotes = (notes) => {
  fs.writeFileSync(FILE_PATH, JSON.stringify(notes, null, 2));
};

// 1. CREATE a new note
app.post('/notes', (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ error: 'Title and content are required' });
  }

  const notes = readNotes();
  const newNote = {
    id: Date.now().toString(),
    title,
    content
  };

  notes.push(newNote);
  writeNotes(notes);

  res.status(201).json(newNote);
});

// 2. READ all notes
app.get('/notes', (req, res) => {
  const notes = readNotes();
  res.json(notes);
});

// 3. READ a single note by ID
app.get('/notes/:id', (req, res) => {
  const notes = readNotes();
  const note = notes.find((n) => n.id === req.params.id);

  if (!note) {
    return res.status(404).json({ error: 'Note not found' });
  }

  res.json(note);
});

// 4. UPDATE a note by ID
app.put('/notes/:id', (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ error: 'Title are content are required' });
  }

  const notes = readNotes();
  const index = notes.findIndex((n) => n.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ error: 'Note not found' });
  }

  notes[index] = { ...notes[index], title, content };
  writeNotes(notes);

  res.json(notes[index]);
});

// 5. DELETE a note by ID
app.delete('/notes/:id', (req, res) => {
  const notes = readNotes();
  const filteredNotes = notes.filter((n) => n.id !== req.params.id);

  if (notes.length === filteredNotes.length) {
    return res.status(404).json({ error: 'Note not found' });
  }

  writeNotes(filteredNotes);
  res.json({ message: 'Note deleted successfully' });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});