# WordSmart - IBA MBA Vocabulary Platform

A vocabulary learning platform for IBA MBA preparation. **No login required** — opens directly as a user app.

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure Database
Create a `.env` file (or edit the existing one):
```env
DATABASE_URL="your_postgresql_connection_string"
DIRECT_URL="your_postgresql_direct_connection_string"
```

The project is pre-configured for **Neon** (serverless Postgres). You can use any PostgreSQL database.

### 3. Run database migrations
```bash
npx prisma migrate deploy
```

### 4. Seed the database (creates guest user + loads all vocabulary words)
```bash
npx prisma db seed
```

### 5. Start the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — the app opens directly, no login needed.

## Production (Vercel)
```bash
npm run build
```

Set the `DATABASE_URL` and `DIRECT_URL` environment variables in your Vercel project settings.

## Features
- 📚 Learn vocabulary with definitions, examples, pronunciations
- 🃏 Flashcards for spaced repetition
- 🧠 Quiz mode
- 📝 Mock exam
- ⚡ Weak words tracker
- 🔖 Bookmarks
- 🔍 Search
- 📊 Progress dashboard

## Tech Stack
- Next.js 15 (App Router)
- Prisma ORM
- PostgreSQL (Neon)
- Tailwind CSS
- Framer Motion
