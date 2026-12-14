require('dotenv').config();

const express = require('express');
const app = express()
const port = process.env.PORT;

app.use(express.json());

app.get('/', (req, res) => {
  return res.status(200).json({ message: 'Hello this is a note taking app!!' })
})

app.get('/notes', (req, res) => {
  return res.status(200).json({ message: 'This is the notes page' })
})

app.post('/notes', (req, res) => {
  const { title, content } = req.body;
  if(!title || !content) {
    return res.status(400).json({ error: 'Title and content are required' });
  }
  return res.status(201).json({ message: 'Note created successfully' });
});

app.get('/notes/:id', (req, res) => {
  const noteId = req.params.id;
  if(!noteId) {
    return res.status(404).json({ error: 'Note id is required' });
  }
  return res.status(200).json({ message: `This is the note with id: ${noteId}` });
})

app.patch('/notes/:id', (req, res) => {
  const noteId = req.params.id;
  if(!noteId) {
    return res.status(404).json({ error: 'Note id is required' });
  }
  return res.status(200).json({ message: `This is the note with id: ${noteId} and it has been updated` });
})

app.delete('/notes/:id', (req, res) => {
  const noteId = req.params.id;
  if(!noteId) {
    return res.status(404).json({ error: 'Note id is required' });
  }
  return res.status(200).json({ message: `This is the note with id: ${noteId} and it has been deleted` });
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})