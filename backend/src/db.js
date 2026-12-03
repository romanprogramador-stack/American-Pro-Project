import pg from 'pg';
import {config} from './config.js';
const {Pool}=pg;

// Render internal DB usually works without SSL; external/connection strings with
// sslmode=require need TLS. rejectUnauthorized:false is the common pattern on
// managed Postgres when the CA is not installed in the container.
const needsSsl =
  process.env.PGSSLMODE === 'require' ||
  process.env.DATABASE_SSL === 'true' ||
  (config.databaseUrl && /sslmode=require/i.test(config.databaseUrl)) ||
  process.env.NODE_ENV === 'production';

export const pool = new Pool({
  connectionString: config.databaseUrl,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
  ...(needsSsl ? {ssl: {rejectUnauthorized: false}} : {})
});
pool.on('error', e => console.error('PostgreSQL pool error', e));
export const query = (sql, params) => pool.query(sql, params);
