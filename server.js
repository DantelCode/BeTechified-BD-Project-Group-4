require("dotenv").config();
const express = require("express");

const app = express();
app.use(express.json());

// In-memory store: { id, topic, value }
let notes = [];
let nextId = 1;

function parseId(rawId) {
  if (!/^\d+$/.test(rawId)) return null;
  const id = Number(rawId);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

function isNonEmptyString(val) {
  return typeof val === "string" && val.trim().length > 0;
}

// Health check
app.get("/", (req, res) => {
  res.status(200).json({ status: "ok", service: "BeTechified Group 4.A Note-Taking API" });
});

// Fetch all notes
app.get("/notes", (req, res, next) => {
  try {
    res.status(200).json(notes);
  } catch (err) {
    next(err);
  }
});

// Fetch one note by ID
app.get("/notes/:id", (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: "Invalid note ID" });
    }

    const note = notes.find((n) => n.id === id);
    if (!note) {
      return res.status(404).json({ error: "Note not found" });
    }

    res.status(200).json(note);
  } catch (err) {
    next(err);
  }
});

// Create a new note
app.post("/notes", (req, res, next) => {
  try {
    const { topic, value } = req.body || {};
    if (!isNonEmptyString(topic) || !isNonEmptyString(value)) {
      return res.status(400).json({ error: "topic and value are required and must not be blank" });
    }

    const note = {
      id: nextId++,
      topic: topic.trim(),
      value: value.trim(),
    };

    notes.push(note);
    res.status(201).json(note);
  } catch (err) {
    next(err);
  }
});

// Update a note
app.patch("/notes/:id", (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: "Invalid note ID" });
    }

    const note = notes.find((n) => n.id === id);
    if (!note) {
      return res.status(404).json({ error: "Note not found" });
    }

    const { topic, value } = req.body || {};
    const hasTopic = topic !== undefined;
    const hasValue = value !== undefined;

    if (!hasTopic && !hasValue) {
      return res.status(400).json({ error: "Provide at least one of topic or value" });
    }

    if (hasTopic) {
      if (!isNonEmptyString(topic)) {
        return res.status(400).json({ error: "topic must not be blank" });
      }
      note.topic = topic.trim();
    }

    if (hasValue) {
      if (!isNonEmptyString(value)) {
        return res.status(400).json({ error: "value must not be blank" });
      }
      note.value = value.trim();
    }

    res.status(200).json(note);
  } catch (err) {
    next(err);
  }
});

// Delete a note by ID
app.delete("/notes/:id", (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: "Invalid note ID" });
    }

    const index = notes.findIndex((n) => n.id === id);
    if (index === -1) {
      return res.status(404).json({ error: "Note not found" });
    }

    const [deleted] = notes.splice(index, 1);
    res.status(200).json({ message: "Note deleted", note: deleted });
  } catch (err) {
    next(err);
  }
});

// Unmatched routes -> 404
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// JSON parse and unhandled error handler
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ error: "Invalid JSON body" });
  }
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Group 4.A Note-Taking API running on http://localhost:${PORT}`);
});