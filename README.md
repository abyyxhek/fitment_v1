# AI Resume Matcher

An AI-powered resume and job description matching application built with React, Express, and Anthropic Claude.

## Tech Stack

### Frontend
- React + Vite
- Tailwind CSS + PostCSS
- Theme toggle support

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT authentication
- Multer (file uploads), Mammoth (DOCX), pdf-parse (PDF)
- Anthropic Claude API for matching and suggestions
- Joi validation
- express-rate-limit

## Project Structure

```
├── client/           # React frontend
│   └── src/
│       ├── components/
│       ├── pages/
│       └── main.jsx
├── server/           # Express backend
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── validation/
│   └── server.js
├── .env.example      # Environment variables template
├── package.json      # Root scripts
└── README.md
```

## Setup

1. Clone the repository:
```bash
git clone https://github.com/abyyxhek/fitment_v1.git
cd fitment_v1
```

2. Install dependencies:
```bash
npm install --prefix server
npm install --prefix client
```

3. Copy environment variables:
```bash
cp .env.example .env
```

4. Update `.env` with your values:
- `MONGO_URI` — MongoDB connection string
- `JWT_SECRET` — secret for JWT signing
- `ANTHROPIC_API_KEY` — Anthropic Claude API key
- `CLIENT_ORIGIN` — frontend URL (e.g., `http://localhost:5173`)

5. Start development:
```bash
npm run dev
```

## Scripts

| Script | Description |
|---|---|
| `npm run install` | Install server dependencies |
| `npm run dev` | Start server in dev mode (nodemon) |
| `cd client && npm run dev` | Start frontend dev server |
| `cd server && npm start` | Start backend in production |

## Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Server port (default: `5000`) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | JWT signing secret |
| `JWT_EXPIRE` | Token expiry duration |
| `CLIENT_ORIGIN` | Allowed CORS origin |
| `ANTHROPIC_API_KEY` | Anthropic API key |
| `ANTHROPIC_MODEL` | Claude model name |
| `MATCH_RATE_LIMIT_WINDOW_MS` | Rate limit window |
| `MATCH_RATE_LIMIT_MAX` | Max match requests per window |
| `UPLOAD_DIR` | Upload storage directory |
| `S3_*` | Optional S3 storage settings |
