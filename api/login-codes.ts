import { Pool } from '@neondatabase/serverless';
import type { IncomingMessage, ServerResponse } from 'http';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';

export const config = {
  runtime: 'nodejs',
};

const SEED_CODES = readFileSync(
  fileURLToPath(new URL('./login-codes-seed.txt', import.meta.url)),
  'utf-8'
)
  .split('\n')
  .map((line) => line.trim())
  .filter(Boolean);

// 管理員專用登入碼：預設值可由環境變數 ADMIN_LOGIN_CODE 覆蓋
const ADMIN_LOGIN_CODE =
  process.env.ADMIN_LOGIN_CODE || 'EL-ADMIN-0001';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function query(text: string, params?: unknown[]) {
  return pool.query(text, params);
}

async function ensureSchema() {
  await query(`
    CREATE TABLE IF NOT EXISTS access_codes (
      code TEXT PRIMARY KEY,
      role TEXT NOT NULL DEFAULT 'user',
      status TEXT NOT NULL DEFAULT 'active',
      created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      used_at TIMESTAMPTZ,
      revoked_at TIMESTAMPTZ
    );
  `);
  // 舊資料表遷移：補上 role 欄位
  const columns = await query(
    `SELECT column_name FROM information_schema.columns
     WHERE table_name = 'access_codes' AND column_name = 'role'`
  );
  if (columns.rowCount === 0) {
    await query(`ALTER TABLE access_codes ADD COLUMN role TEXT NOT NULL DEFAULT 'user'`);
  }
}

async function seedCodes() {
  const result = await query('SELECT COUNT(*) AS count FROM access_codes');
  if (Number(result.rows[0].count) === 0) {
    const values = SEED_CODES.map((code) => `('${code}', 'user', 'active')`).join(
      ','
    );
    await query(
      `INSERT INTO access_codes (code, role, status) VALUES ${values}
       ON CONFLICT (code) DO NOTHING`
    );
  }
  // 確保管理員登入碼永遠存在
  await query(
    `INSERT INTO access_codes (code, role, status) VALUES ($1, 'admin', 'active')
     ON CONFLICT (code) DO UPDATE SET role = 'admin', status = 'active'`,
    [ADMIN_LOGIN_CODE]
  );
}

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
    await seedCodes();

    if (req.method === 'GET') {
      const result = await query(
        'SELECT * FROM access_codes ORDER BY created_at ASC'
      );
      sendJSON(res, 200, { codes: result.rows });
      return;
    }

    if (req.method === 'POST') {
      const body = JSON.parse(await readBody(req));
      const action = body.action;

      if (action === 'verify') {
        const code = String(body.code || '').trim().toUpperCase();
        if (!code) {
          sendJSON(res, 400, { valid: false, message: '請輸入登入碼' });
          return;
        }
        const result = await query(
          'SELECT * FROM access_codes WHERE code = $1',
          [code]
        );
        if (result.rowCount === 0) {
          sendJSON(res, 200, { valid: false, message: '登入碼不存在' });
          return;
        }
        const row = result.rows[0];
        if (row.status === 'revoked') {
          sendJSON(res, 200, { valid: false, message: '此登入碼已被停用' });
          return;
        }
        await query(
          'UPDATE access_codes SET used_at = COALESCE(used_at, now()) WHERE code = $1',
          [code]
        );
        sendJSON(res, 200, {
          valid: true,
          message: '登入成功',
          role: row.role || 'user',
        });
        return;
      }

      if (action === 'add') {
        const code = String(body.code || '').trim().toUpperCase();
        const role = body.role === 'admin' ? 'admin' : 'user';
        if (!code) {
          sendJSON(res, 400, { error: 'Missing code' });
          return;
        }
        await query(
          `INSERT INTO access_codes (code, role, status) VALUES ($1, $2, 'active')
           ON CONFLICT (code) DO NOTHING`,
          [code, role]
        );
        sendJSON(res, 200, { ok: true });
        return;
      }

      if (action === 'setStatus') {
        const code = String(body.code || '').trim().toUpperCase();
        const status = body.status === 'active' ? 'active' : 'revoked';
        if (!code) {
          sendJSON(res, 400, { error: 'Missing code' });
          return;
        }
        await query(
          `UPDATE access_codes
           SET status = $2, revoked_at = CASE WHEN $2 = 'revoked' THEN now() ELSE NULL END
           WHERE code = $1`,
          [code, status]
        );
        sendJSON(res, 200, { ok: true });
        return;
      }

      sendJSON(res, 400, { error: 'Unknown action' });
      return;
    }

    if (req.method === 'DELETE') {
      const url = new URL(req.url || '/', 'http://localhost');
      const code = String(url.searchParams.get('code') || '')
        .trim()
        .toUpperCase();
      if (!code) {
        sendJSON(res, 400, { error: 'Missing code' });
        return;
      }
      await query('DELETE FROM access_codes WHERE code = $1', [code]);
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