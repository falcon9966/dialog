# English Lab

Tactile English learning application featuring interactive scenario lessons, sentence builder testing zone, spaced repetition (SRS) flashcards, and progress analytics with a Warm Academic aesthetic.

## Tech Stack

- **Frontend:** React 19 + Vite + Tailwind CSS 4
- **Database:** Neon (Postgres) via serverless `@neondatabase/serverless`
- **Deployment:** Vercel (static frontend + serverless functions)

## Data Persistence

All app data (user profile, scenarios, sentences, quiz questions, flashcards) is stored in
a Neon Postgres database. The Vercel serverless function at `api/state.ts` handles
`GET`/`PUT` requests to read and write the application state.

### Local Development

1. Install dependencies:
   ```
   npm install
   ```
2. Create a `.env.local` file with your Neon connection string:
   ```
   DATABASE_URL="postgresql://user:password@ep-xxx.region.aws.neon.tech/dbname?sslmode=require"
   ```
3. Run the Vite dev server:
   ```
   npm run dev
   ```
4. Run the serverless API locally (optional):
   ```
   npx vercel dev
   ```

### Database Schema

The schema is created automatically on first request by `api/state.ts`:

- Table `app_state` stores the entire application state as JSONB columns keyed by a single row (`id = 1`).

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the repo into Vercel.
3. Add the `DATABASE_URL` environment variable (from Neon console) to the project.
4. Deploy.