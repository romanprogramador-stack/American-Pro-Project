import 'dotenv/config';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import pg from 'pg';

if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is required');
const { Client } = pg;
const here = path.dirname(fileURLToPath(import.meta.url));

const needsSsl =
  process.env.PGSSLMODE === 'require' ||
  process.env.DATABASE_SSL === 'true' ||
  /sslmode=require/i.test(process.env.DATABASE_URL) ||
  process.env.NODE_ENV === 'production';

const client = new Client({
  connectionString: process.env.DATABASE_URL,
  ...(needsSsl ? {ssl: {rejectUnauthorized: false}} : {})
});

try {
  await client.connect();
  const schema = await readFile(path.join(here, '../database/schema.sql'), 'utf8');
  const seed = await readFile(path.join(here, '../database/seed.sql'), 'utf8');
  await client.query(schema);
  await client.query(seed);
  console.log('MEDICORE database schema and fictional demo records are ready.');
} catch (error) {
  console.error('MEDICORE database initialization failed:', error);
  process.exitCode = 1;
} finally {
  await client.end().catch(() => {});
}
