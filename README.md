# Globility

An interactive 3D globe where you can click any country to surface live regional news, and publish firsthand reports pinned to specific countries.

## Stack

- **Frontend**: React, Three.js, WebGL, Vite
- **Backend**: Node.js, Express, PostgreSQL
- **Data**: NewsAPI

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL
- NewsAPI key (free at [newsapi.org](https://newsapi.org))

### Setup

```bash
# Clone the repo
git clone https://github.com/yourusername/globility.git
cd globility

# Backend
cd backend
cp .env.example .env
# Fill in your .env values
npm install
npm run db:init
npm run dev

# Frontend (new terminal)
cd frontend
cp .env.example .env
# Fill in your .env values
npm install
npm run dev
```

### Environment Variables

**backend/.env**
```
PORT=3001
DATABASE_URL=postgresql://localhost:5432/globility
NEWS_API_KEY=your_newsapi_key
```

**frontend/.env**
```
VITE_API_URL=http://localhost:3001
```

## Features

- Rotating interactive 3D globe with country click detection
- Live news feed per country via NewsAPI
- Community blog posts pinned to countries
- Submit your own reports from anywhere in the world
