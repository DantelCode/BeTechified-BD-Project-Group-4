require('dotenv').config();

const express = require('express');
const app = express()
const port = process.env.PORT;

//JSON Middleware
app.use(express.json());

//Notes array
let notes = [
  {id:1, title:"New Note", content:"Welcome to note taking app. Create a new note and enter some notes, Enjoy!"},
];

//Home route
app.get('/', (req, res) => {
  return res.status(200).json({ message: 'Hello this is a note taking app!!' })
})

//Notes route
app.get('/notes', (req, res) => {
  return res.status(200).json({ message: 'This is the notes page' })
})

//Create a note route
app.post('/notes', (req, res) => {
  const { title, content } = req.body;
  if(!title || !content) {
    return res.status(400).json({ error: 'Title and content are required' });
  }
  return res.status(201).json({ message: 'Note created successfully' });
});

//Single note route
app.get('/notes/:id', (req, res) => {
  const noteId = req.params.id;
  if(!noteId) {
    return res.status(404).json({ error: 'Note id is required' });
  }
  return res.status(200).json({ message: `This is the note with id: ${noteId}` });
})

//Edit a note route
app.patch('/notes/:id', (req, res) => {
  const noteId = req.params.id;
  if(!noteId) {
    return res.status(404).json({ error: 'Note id is required' });
  }
  return res.status(200).json({ message: `This is the note with id: ${noteId} and it has been updated` });
})


//Delete a note route
app.delete('/notes/:id', (req, res) => {
  const noteId = req.params.id;
  if(!noteId) {
    return res.status(404).json({ error: 'Note id is required' });
  }
  return res.status(200).json({ message: `This is the note with id: ${noteId} and it has been deleted` });
})

//Errorhandler for none-existent routes
app.use((req, res, next) => {
  res.status(404).json({
    message: `Route not found: ${req.originalUrl}`
  });
});

//ErrorHandler for unexpected server errors
app.use((error, req, res, next)=>{
  console.error(`[ERROR] ${req.method} ${res.url}`, error.stack);

  res.status(500).json({
    message: "Something went wrong on the server!"
  })
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})