## BeTechified Group 4.A Capstone Project

### Note-Taking API
An Express.js CRUD API that allows users to create, retrieve, update, and delete text notes using an in-memory store.

> This is the solution folder for Group 4.A (Port `3001`, note format `{ id, topic, value }`).

### Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file in `solution-a/`:
   ```env
   PORT=3001
   ```
3. Start the server:
   ```bash
   npm run dev   # development (nodemon)
   npm start     # production
   ```

### Endpoints

| Method | Endpoint | Body | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | - | Health check route |
| `GET` | `/notes` | - | Fetch all notes |
| `GET` | `/notes/:id` | - | Fetch one note by ID (`404` if not found) |
| `POST` | `/notes` | `{ "topic": "...", "value": "..." }` | Create a new note (`400` if blank/missing) |
| `PATCH` | `/notes/:id` | `{ "topic": "...", "value": "..." }` | Update a note (`400` if blank, `404` if not found) |
| `DELETE` | `/notes/:id` | - | Delete a note by ID (`404` if not found) |
