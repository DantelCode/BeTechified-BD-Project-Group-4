require("dotenv").config();
const express = require("express");

const app = express();
app.use(express.json());

// The temporary in-memory storage for the notes
let notes = [
  { id: 1, subject: "Welcome Note", text: "Welcome! Capture and organize important thoughts." },
  { id: 2, subject: "Fun Ideas", text: "Brainstorm spontaneous adventures and bring plenty of snacks!" },
  { id: 3, subject: "Shopping List", text: "Buy groceries and other essentials." },
  { id: 4, subject: "Meeting Notes", text: "Review project goals and discuss next steps." },
  { id: 5, subject: "Reminder", text: "Call the dentist and schedule an appointment." }
];

const isValidNoteID = (value) => {
  const noteID = Number(value);
  return Number.isInteger(noteID) && noteID > 0 ? noteID : null;
};

// Root
app.get("/", (_req, res) => {
  res.status(200).send("Note-Api for Group-4B is running");
});

// Fetch all notes
app.get("/notes", (_req, res) => {
  res.status(200).json(notes);
});

// Fetch one note
app.get("/notes/:id", (req, res) => {
  const noteID = isValidNoteID(req.params.id);

  if (noteID === null) {
    return res.status(400).json({ message: "Invalid note ID" });
  }

  const matchingNote = notes.find((note) => note.id === noteID);
  if (!matchingNote) {
    return res.status(404).json({ message: "Note not found" });
  }

  return res.status(200).json(matchingNote);
});

// Create a new note
app.post("/notes", (req, res) => {
  const { subject, text } = req.body || {};

  if (subject === undefined || text === undefined) {
    return res.status(400).json({ message: "Both subject and text fields are required" });
  }

  if (typeof subject !== "string" || typeof text !== "string") {
    return res.status(400).json({ message: "Both subject and text fields must be strings" });
  }

  const trimmedSubject = subject.trim();
  const trimmedText = text.trim();

  if (!trimmedSubject || !trimmedText) {
    return res.status(400).json({ message: "Subject and text fields cannot be empty" });
  }

  const newNote = { id: notes.length + 1, subject: trimmedSubject, text: trimmedText };
  notes.push(newNote);

  return res.status(201).json(newNote);
});

// Update a note
app.patch("/notes/:id", (req, res) => {
  const { subject, text } = req.body || {};
  const noteID = isValidNoteID(req.params.id);

  if (noteID === null) {
    return res.status(400).json({ message: "Invalid note ID" });
  }

  const matchingNote = notes.find((note) => note.id === noteID);
  if (!matchingNote) {
    return res.status(404).json({ message: "Note not found" });
  }

  const hasSubject = subject !== undefined;
  const hasText = text !== undefined;

  if (!hasSubject && !hasText) {
    return res.status(400).json({ message: "Either subject or text field is required" });
  }

  if ((hasSubject && typeof subject !== "string") || (hasText && typeof text !== "string")) {
    return res.status(400).json({ message: "Provided field(s) must be strings" });
  }

  const trimmedSubject = hasSubject ? subject.trim() : undefined;
  const trimmedText = hasText ? text.trim() : undefined;

  if ((hasSubject && !trimmedSubject) || (hasText && !trimmedText)) {
    return res.status(400).json({ message: "Provided field(s) cannot be empty" });
  }

  if (hasSubject) matchingNote.subject = trimmedSubject;
  if (hasText) matchingNote.text = trimmedText;

  return res.status(200).json(matchingNote);
});

// Delete a note
app.delete("/notes/:id", (req, res) => {
  const noteID = isValidNoteID(req.params.id);

  if (noteID === null) {
    return res.status(400).json({ message: "Invalid note ID" });
  }

  const matchingNote = notes.find((note) => note.id === noteID);
  if (!matchingNote) {
    return res.status(404).json({ message: "Note not found" });
  }

  notes = notes.filter((note) => note.id !== noteID); // Remove the note with the matching ID

  // Reorganize the IDs of the remaining notes to ensure they are sequential after deletion
  notes.forEach((note, index) => {
    note.id = index + 1;
  });

  return res.status(200).json({ message: "Note deleted successfully" });
});

// Handle unexpected server errors
app.use((error, _req, res, _next) => {
  console.error(error);

  if (error instanceof SyntaxError && error.status === 400) {
    return res.status(400).json({ message: "Server error: Invalid JSON format" });
  }

  return res.status(500).json({ message: "Server error" });
});

const PORT = process.env.PORT || 3002;

app.listen(PORT, () => {
  if (!process.env.PORT) {
    console.log("No .env file found; Running Note-Taking API (Group 4.B) at fallback port > http://localhost:3002");
  } else {
    console.log(`Note-Taking API (Group 4.B) is running at http://localhost:${PORT}`);
  }
});