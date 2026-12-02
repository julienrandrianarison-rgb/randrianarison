import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import pg from 'pg'

const MIGRATIONS_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'db', 'migrations')
const MIGRATION_LOCK_KEY = 727001

// Charge .env.local en développement local (sur Vercel, les variables sont déjà définies).
try {
  process.loadEnvFile?.(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '.env.local'))
} catch {
  // Pas de fichier .env.local : on utilise les variables d'environnement du système.
}

const connection = {
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT ?? 6543),
  database: process.env.DB_NAME ?? 'randrianarsion',
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  ssl: process.env.DB_SSL === 'false' ? false : { rejectUnauthorized: false },
}

function hasCredentials() {
  return Boolean(connection.host && connection.user && connection.password)
}

async function listPendingMigrationFiles(client) {
  const files = (await readdir(MIGRATIONS_DIR)).filter((file) => file.endsWith('.sql')).sort()
  const { rows } = await client.query('select name from public.schema_migrations')
  const applied = new Set(rows.map((row) => row.name))
  return files.filter((file) => !applied.has(file))
}

async function applyMigration(client, file) {
  const sql = await readFile(path.join(MIGRATIONS_DIR, file), 'utf8')
  await client.query('begin')
  try {
    await client.query('select pg_advisory_xact_lock($1)', [MIGRATION_LOCK_KEY])
    const { rows } = await client.query('select 1 from public.schema_migrations where name = $1', [file])
    if (rows.length > 0) {
      await client.query('rollback')
      return false
    }
    await client.query(sql)
    await client.query('insert into public.schema_migrations (name) values ($1)', [file])
    await client.query('commit')
    return true
  } catch (error) {
    await client.query('rollback')
    throw error
  }
}

async function main() {
  if (!hasCredentials()) {
    const message = 'Database migrations skipped: DB_HOST, DB_USER and DB_PASSWORD are not set.'
    if (process.env.VERCEL_ENV === 'production' || process.env.NODE_ENV === 'production') {
      console.error(message)
      process.exitCode = 1
      return
    }
    console.warn(message)
    return
  }

  const client = new pg.Client(connection)
  await client.connect()
  try {
    await client.query(`
      create table if not exists public.schema_migrations (
        name text primary key,
        applied_at timestamptz not null default now()
      )
    `)
    const pending = await listPendingMigrationFiles(client)
    if (pending.length === 0) {
      console.log('Database is up to date.')
      return
    }
    for (const file of pending) {
      const applied = await applyMigration(client, file)
      console.log(applied ? `Applied ${file}` : `Skipped ${file} (already applied)`)
    }
  } finally {
    await client.end()
  }
}

try {
  await main()
} catch (error) {
  console.error('Database migration failed:', error.message)
  process.exitCode = 1
}
