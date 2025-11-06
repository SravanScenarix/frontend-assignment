# StudioStream - Video Streaming Platform

A Netflix-style video streaming platform built with React, TypeScript, and Tailwind CSS.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Get a free API key from [The Movie Database (TMDB)](https://www.themoviedb.org/settings/api)

3. Create a `.env` file in the root directory:
```bash
cp .env.example .env
```

4. Add your TMDB API key to `.env`:
```
VITE_TMDB_API_KEY=your_api_key_here
```

5. Start the development server:
```bash
npm run dev
```

## Features

- Browse movies by category (Trending, Top Rated, Coming Soon, Now Playing)
- Watch movie trailers
- Netflix-style UI with hero banner
- Horizontal scrolling movie rows

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- TMDB API

## Project Structure

```
src/
├── components/
│   ├── MovieRow.tsx      # Movie thumbnail carousel
│   └── VideoPlayer.tsx   # Video player modal
├── api.ts                # API calls to TMDB
├── types.ts              # TypeScript type definitions
├── App.tsx               # Main application component
└── index.css             # Global styles
```
