import 'server-only'
import pg from 'pg'

/**
 * Connexion directe à la base PostgreSQL (schéma `public` uniquement).
 * Les identifiants viennent exclusivement des variables d'environnement :
 * DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASSWORD.
 */

// Les colonnes bigint (ex. sum(), count()) sont renvoyées en nombre JS.
pg.types.setTypeParser(20, (value) => Number(value))

function requireEnv(name: string) {
  const value = process.env[name]
  if (!value) {
    throw new Error(`Variable d'environnement manquante : ${name}`)
  }
  return value
}

function createPool() {
  return new pg.Pool({
    host: requireEnv('DB_HOST'),
    port: Number(process.env.DB_PORT ?? 6543),
    database: process.env.DB_NAME ?? 'randrianarsion',
    user: requireEnv('DB_USER'),
    password: requireEnv('DB_PASSWORD'),
    ssl: process.env.DB_SSL === 'false' ? false : { rejectUnauthorized: false },
    max: 5,
    idleTimeoutMillis: 10_000,
    connectionTimeoutMillis: 10_000,
  })
}

// Un seul pool par processus (évite de saturer la base en développement).
const globalForDb = globalThis as unknown as { __dbPool?: pg.Pool }

function getPool() {
  globalForDb.__dbPool ??= createPool()
  return globalForDb.__dbPool
}

export async function query<T extends pg.QueryResultRow = pg.QueryResultRow>(
  text: string,
  params: unknown[] = [],
): Promise<T[]> {
  const result = await getPool().query<T>(text, params)
  return result.rows
}

export async function queryOne<T extends pg.QueryResultRow = pg.QueryResultRow>(
  text: string,
  params: unknown[] = [],
): Promise<T | null> {
  const rows = await query<T>(text, params)
  return rows[0] ?? null
}
