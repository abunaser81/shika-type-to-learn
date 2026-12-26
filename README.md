# Shika Type to Learn

Free typing lessons in **English** and **বাংলা**, inspired by the lesson-path layout of typing.com but built from scratch.

**Live site:** https://shika-type.vercel.app

## Features

- 650 generated lessons in English and Bangla: Easy, Medium, Hard, Very Hard and Grammar (65 per level per language), all with proper sentences
- Guided lesson path grouped into units, like the reference site
- Keyboard practice with an on-screen keyboard that highlights the next key
- Live speed (WPM), accuracy, timer and completion progress
- Progress tracking with best scores, averages and a 15-minute daily goal
- Free sign-up / login; progress saved to the student's account
- Leaderboard of the fastest students
- Admin panel (admin key) to view students, scores and add custom lessons
- Footer credit: Abu Bin Naser

## Tech stack

- **Next.js** (App Router) + **React** for the website
- **Node.js** API route (`app/api/app/route.js`) for auth, progress, leaderboard and admin
- **MongoDB** (official driver) for users, scores and custom lessons
- Deployed on **Vercel**

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in your values
npm run dev
```

Open http://localhost:3000

## Environment variables

See `.env.example`:

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI` | MongoDB Atlas connection string. Without it, the app uses an in-memory demo store so it still works. |
| `MONGODB_DB` | Database name (default `shika_type_to_learn`) |
| `AUTH_SECRET` | Long random string for password hashing and sessions |
| `ADMIN_KEY` | Key for the Admin panel (demo default `shika-admin` — change it!) |
| `ADMIN_EMAIL` | Optional: this email receives the admin role on sign-up |

## Deploy on Vercel

1. Import this repository in Vercel and name the project `shika-type` to get `shika-type.vercel.app`.
2. Add the environment variables above in Project Settings → Environment Variables.
3. Deploy. Every push to `main` redeploys automatically.

## Project structure

```
app/page.js            Lessons, typing practice, progress, leaderboard, admin UI
app/layout.js          Page metadata
app/globals.css        Styling
app/api/app/route.js   Node.js API: signup, login, progress, leaderboard, admin
lib/lessons.js         English + Bangla lesson catalogue and keyboards
lib/db.js              MongoDB data layer with in-memory demo fallback
```

© Abu Bin Naser
