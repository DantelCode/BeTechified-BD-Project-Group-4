// ============================================================
// Note-Taking API - Express.js
// Starter file: project setup + POST /notes (Member 1)
// Teammates add their routes where marked below.
// ============================================================

const express = require("express");
const app = express();

// Middleware: parse JSON request bodies into req.body
app.use(express.json());

// In-memory "database" (resets when the server restarts)
let notes = [];
let nextId = 1;

// ------------------------------------------------------------
// ROOT  ->  GET /
// Simple welcome message listing the endpoints
// ------------------------------------------------------------
app.get("/", (req, res) => {
  res.json({
    message: "Note-Taking API is running",
    endpoints: [
      "POST /notes",
      "GET /notes",
      "GET /notes/:id",
      "PUT /notes/:id",
      "DELETE /notes/:id",
    ],
  });
});

// ------------------------------------------------------------
// CREATE  ->  POST /notes
// Body: { "title": "...", "content": "..." }
// ------------------------------------------------------------
app.post("/notes", (req, res) => {
  const { title, content } = req.body;

  // Validation: both fields are required
  if (!title || !content) {
    // 400 = Bad Request
    return res.status(400).json({ error: "title and content are required" });
  }

  // Build the new note
  const note = {
    id: nextId++,
    title,
    content,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  notes.push(note);

  // 201 = Created
  res.status(201).json(note);
});

// ============================================================
// TEAMMATES: add your routes BELOW this line and ABOVE the
// fallback 404 handler.
//   Member 2: GET /notes (with ?search=) and GET /notes/:id
//   Member 3: PUT /notes/:id
//   Member 4: DELETE /notes/:id
// ============================================================

// Fallback: any unmatched route returns a JSON 404 (keep this last)
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Notes API running at http://localhost:${PORT}`);
});