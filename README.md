# MiniJournal

A simple journaling web app built with React (Vite), Node.js, Express, and MongoDB Atlas.

## Features
- Add, edit, and delete journal entries
- Entries sorted by date
- Simple UI
- Ready for authentication and rich text editor add-ons

## Tech Stack
- **Frontend:** React (Vite)
- **Backend:** Node.js + Express
- **Database:** MongoDB Atlas

## Project Structure
```
mini-journal/
 ├── backend/
 └── frontend/
```

## Setup Instructions

### 1. Backend
```
cd mini-journal/backend
npm install
```

- Add your MongoDB Atlas URI to `.env`:
  ```
  MONGO_URI=your_mongodb_atlas_uri_here
  PORT=5000
  ```
- Start backend server:
  ```
  node server.js
  ```

### 2. Frontend
```
cd mini-journal/frontend
npm install
npm run dev
```

- Vite is configured to proxy `/entries` API requests to the backend.

## Usage
- Open browser at `http://localhost:5173`
- Add, edit, and delete journal entries

## Optional Add-ons
- JWT authentication
- Rich text editor (e.g., Quill.js)
- Deployment: Vercel (frontend), Render (backend), MongoDB Atlas (DB)

## License
MIT
