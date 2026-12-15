require("dotenv").config();
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware to parse incoming JSON request bodies
app.use(express.json());

// In-memory notes store for Group 4.A (format: { id, topic, value })
let notes = [
  {
    id: 1,
    topic: "Note 1",
    value: "Test note",
  },
];
let nextId = 2;

// Helper to check that a field is a non-empty string (rejects whitespace-only values)
function isNonEmptyString(field) {
  return typeof field === "string" && field.trim().length > 0;
}

// Helper to find a note by numeric ID
function findNoteById(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }
  return notes.find((note) => note.id === id) || null;
}

// GET / - health check route
app.get("/", (req, res) => {
  res.status(200).send("Note-Taking API (Group 4.A) is running! Go to /notes");
});

// GET /notes - fetch all notes
app.get("/notes", (req, res) => {
  res.status(200).json(notes);
});

// GET /notes/:id - fetch a single note by id
app.get("/notes/:id", (req, res) => {
  const note = findNoteById(req.params.id);
  if (!note) {
    return res.status(404).json({ error: "Note not found" });
  }
  res.status(200).json(note);
});

// POST /notes - create a new note (requires non-empty topic and value)
app.post("/notes", (req, res) => {
  const { topic, value } = req.body || {};

  if (!isNonEmptyString(topic) || !isNonEmptyString(value)) {
    return res.status(400).json({
      error: "Both 'topic' and 'value' are required and cannot be blank.",
    });
  }

  const newNote = {
    id: nextId++,
    topic: topic.trim(),
    value: value.trim(),
  };

  notes.push(newNote);
  res.status(201).json(newNote);
});

// PATCH /notes/:id - update topic and/or value of an existing note
app.patch("/notes/:id", (req, res) => {
  const note = findNoteById(req.params.id);
  if (!note) {
    return res.status(404).json({ error: "Note not found" });
  }

  const { topic, value } = req.body || {};

  if (topic === undefined && value === undefined) {
    return res.status(400).json({
      error: "Provide at least 'topic' or 'value' to update.",
    });
  }

  if (topic !== undefined && !isNonEmptyString(topic)) {
    return res.status(400).json({
      error: "'topic' must be a non-empty string.",
    });
  }

  if (value !== undefined && !isNonEmptyString(value)) {
    return res.status(400).json({
      error: "'value' must be a non-empty string.",
    });
  }

  if (topic !== undefined) {
    note.topic = topic.trim();
  }
  if (value !== undefined) {
    note.value = value.trim();
  }

  res.status(200).json(note);
});

// DELETE /notes/:id - delete a note by id
app.delete("/notes/:id", (req, res) => {
  const note = findNoteById(req.params.id);
  if (!note) {
    return res.status(404).json({ error: "Note not found" });
  }

  notes = notes.filter((item) => item.id !== note.id);
  res.status(200).json({
    message: "Note deleted successfully",
    note,
  });
});

// Handle unknown routes with 404
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Error-handling middleware (catches malformed JSON and unexpected errors)
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ error: "Invalid JSON payload" });
  }
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Note-Taking API (Group 4.A) running on http://localhost:${PORT}`);
});
