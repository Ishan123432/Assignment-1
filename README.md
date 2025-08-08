# Link Saver + Auto-Summary (Minimal)

This is a minimal full-stack implementation for the TAKE-HOME assignment: Link Saver + Auto-Summary.

## Features
- Email/password signup & login (JWT)
- Save URLs and auto-generate a summary via Jina AI (`https://r.jina.ai/http://<URL>`)
- List and delete saved bookmarks

## Tech
- Backend: Node.js, Express, MongoDB
- Frontend: React + Vite
- Summary: Jina AI text summarizer (no API key)

## Run locally

### Backend
```
cd backend
cp .env.example .env
# edit .env to set MONGO_URI and JWT_SECRET
npm install
npm run dev
```

### Frontend
```
cd frontend
npm install
npm run dev
```

Visit frontend at http://localhost:5173 and backend at http://localhost:4000

## Notes
- Jina endpoint has rate limits (~60 calls/hour per IP) — handle errors gracefully.
- This is a minimal implementation to demo core functionality. Improvements: metadata scraping, better UI, tests, pagination.
