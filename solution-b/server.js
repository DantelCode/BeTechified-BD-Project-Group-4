require("dotenv").config();

const express = require("express");
const { randomUUID } = require("node:crypto");

const app = express();
const notes = new Map();

app.use(express.json());

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function validateNoteFields(body, { partial = false } = {}) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return "Request body must be a JSON object.";
  }

  const allowedFields = ["title", "content"];
  const fields = Object.keys(body);

  if (fields.some((field) => !allowedFields.includes(field))) {
    return "Only title and content fields are allowed.";
  }

  if (partial && fields.length === 0) {
    return "At least one of title or content must be provided.";
  }

  if (!partial && !isNonEmptyString(body.content)) {
    return "Content must be a non-empty string.";
  }

  if ("title" in body && typeof body.title !== "string") {
    return "Title must be a string.";
  }

  if ("content" in body && !isNonEmptyString(body.content)) {
    return "Content must be a non-empty string.";
  }

  return null;
}

app.get("/notes", (req, res) => {
  res.json(Array.from(notes.values()));
});

app.get('/', (req, res) => {
  res.send('Group 4B Notes API is running! Go to /notes');
 });

app.get("/notes/:id", (req, res) => {
  const note = notes.get(req.params.id);

  if (!note) {
    return res.status(404).json({ error: "Note not found." });
  }

  return res.json(note);
});

app.post("/notes", (req, res) => {
  const validationError = validateNoteFields(req.body);

  if (validationError) {
    return res.status(400).json({ error: validationError });
  }

  const now = new Date().toISOString();
  const note = {
    id: randomUUID(),
    title: req.body.title || "",
    content: req.body.content,
    createdAt: now,
    updatedAt: now,
  };

  notes.set(note.id, note);
  return res.status(201).json(note);
});

app.put("/notes/:id", (req, res) => {
  const existingNote = notes.get(req.params.id);

  if (!existingNote) {
    return res.status(404).json({ error: "Note not found." });
  }

  const validationError = validateNoteFields(req.body);

  if (validationError) {
    return res.status(400).json({ error: validationError });
  }

  const updatedNote = {
    ...existingNote,
    title: req.body.title || "",
    content: req.body.content,
    updatedAt: new Date().toISOString(),
  };

  notes.set(updatedNote.id, updatedNote);
  return res.json(updatedNote);
});

app.patch("/notes/:id", (req, res) => {
  const existingNote = notes.get(req.params.id);

  if (!existingNote) {
    return res.status(404).json({ error: "Note not found." });
  }

  const validationError = validateNoteFields(req.body, { partial: true });

  if (validationError) {
    return res.status(400).json({ error: validationError });
  }

  const updatedNote = {
    ...existingNote,
    ...req.body,
    updatedAt: new Date().toISOString(),
  };

  notes.set(updatedNote.id, updatedNote);
  return res.json(updatedNote);
});

app.delete("/notes/:id", (req, res) => {
  if (!notes.has(req.params.id)) {
    return res.status(404).json({ error: "Note not found." });
  }

  notes.delete(req.params.id);
  return res.status(204).end();
});

app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ error: "Request body must contain valid JSON." });
  }

  console.error(err);
  return res.status(500).json({ error: "Internal server error." });
});

if (require.main === module) {
  const port = Number(process.env.PORT);

  app.listen(port, () => {
    console.log(`Notes API listening on port ${port}`);
  });
}

module.exports = app;
