import { Pool } from '@neondatabase/serverless';
import type { IncomingMessage, ServerResponse } from 'http';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';

const seed = JSON.parse(
  readFileSync(fileURLToPath(new URL('./seed.json', import.meta.url)), 'utf-8')
);

export const config = {
  runtime: 'nodejs',
};

const INITIAL_USER_PROFILE = seed.userProfile;
const INITIAL_SCENARIOS = seed.scenarios;
const INITIAL_SENTENCES = seed.sentences;
const INITIAL_QUIZ_QUESTIONS = seed.quiz;
const INITIAL_FLASHCARDS = seed.flashcards;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function query(text: string, params?: unknown[]) {
  return pool.query(text, params);
}

async function ensureSchema() {
  await query(`
    CREATE TABLE IF NOT EXISTS app_state (
      id SMALLINT PRIMARY KEY,
      user_profile JSONB NOT NULL,
      scenarios JSONB NOT NULL,
      sentences JSONB NOT NULL,
      quiz_questions JSONB NOT NULL,
      flashcards JSONB NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );
  `);
}

const STATE_ID = 1;

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
    });
    req.on('end', () => resolve(body));
    req.on('error', reject);
  });
}

function sendJSON(res: ServerResponse, status: number, data: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(data));
}

export default async function handler(
  req: IncomingMessage,
  res: ServerResponse
) {
  try {
    await ensureSchema();

    if (req.method === 'GET') {
      const result = await query('SELECT * FROM app_state WHERE id = $1', [
        STATE_ID,
      ]);
      if (result.rowCount === 0) {
        // Seed with initial data on first request
        await query(
          `INSERT INTO app_state (id, user_profile, scenarios, sentences, quiz_questions, flashcards)
           VALUES ($1, $2, $3, $4, $5, $6)`,
          [
            STATE_ID,
            JSON.stringify(INITIAL_USER_PROFILE),
            JSON.stringify(INITIAL_SCENARIOS),
            JSON.stringify(INITIAL_SENTENCES),
            JSON.stringify(INITIAL_QUIZ_QUESTIONS),
            JSON.stringify(INITIAL_FLASHCARDS),
          ]
        );
        sendJSON(res, 200, {
          profile: INITIAL_USER_PROFILE,
          scenarios: INITIAL_SCENARIOS,
          sentences: INITIAL_SENTENCES,
          quiz: INITIAL_QUIZ_QUESTIONS,
          flashcards: INITIAL_FLASHCARDS,
        });
        return;
      }

      const row = result.rows[0];
      sendJSON(res, 200, {
        profile: row.user_profile,
        scenarios: row.scenarios,
        sentences: row.sentences,
        quiz: row.quiz_questions,
        flashcards: row.flashcards,
      });
      return;
    }

    if (req.method === 'PUT') {
      const body = JSON.parse(await readBody(req));
      const { profile, scenarios, sentences, quiz, flashcards } = body;

      if (!profile || !sentences || !quiz || !flashcards) {
        sendJSON(res, 400, { error: 'Missing required state fields' });
        return;
      }

      await query(
        `INSERT INTO app_state (id, user_profile, scenarios, sentences, quiz_questions, flashcards, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6, now())
         ON CONFLICT (id) DO UPDATE SET
           user_profile = EXCLUDED.user_profile,
           scenarios = EXCLUDED.scenarios,
           sentences = EXCLUDED.sentences,
           quiz_questions = EXCLUDED.quiz_questions,
           flashcards = EXCLUDED.flashcards,
           updated_at = now()`,
        [
          STATE_ID,
          JSON.stringify(profile),
          JSON.stringify(scenarios ?? INITIAL_SCENARIOS),
          JSON.stringify(sentences),
          JSON.stringify(quiz),
          JSON.stringify(flashcards),
        ]
      );
      sendJSON(res, 200, { ok: true });
      return;
    }

    sendJSON(res, 405, { error: 'Method not allowed' });
  } catch (err) {
    console.error(err);
    sendJSON(res, 500, {
      error: 'Internal server error',
      message: err instanceof Error ? err.message : String(err),
      hasDbUrl: Boolean(process.env.DATABASE_URL),
    });
  }
}