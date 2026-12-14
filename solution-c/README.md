## BeTechified Group 4.C Capstone Project

### Note-Taking API
An API that allows users to create, retrieve, update, and delete text notes.

> This is solution folder for Group 4.C

### Run locally

```powershell
npm install
npm start
```

The API runs at `http://localhost:3003`.

### Test endpoints

Import `Note-Taking-API.postman_collection.json` in Postman or Thunder Client.

Available endpoints:

- `GET /` - API status
- `GET /notes` - Get all notes
- `GET /notes/:id` - Get one note
- `POST /notes` - Create a note
- `PATCH /notes/:id` - Update a note
- `DELETE /notes/:id` - Delete a note