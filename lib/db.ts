import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

let cachedSql: NeonQueryFunction<false, false> | null = null;
let cachedUrl: string | null = null;

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

export function getSql(): NeonQueryFunction<false, false> | null {
  const url = process.env.DATABASE_URL;
  if (!url) {
    return null;
  }

  if (!cachedSql || cachedUrl !== url) {
    cachedSql = neon(url);
    cachedUrl = url;
  }

  return cachedSql;
}

export async function withDb<T>(fallback: T, run: (sql: NeonQueryFunction<false, false>) => Promise<T>): Promise<T> {
  const sql = getSql();
  if (!sql) {
    return fallback;
  }

  try {
    return await run(sql);
  } catch (error) {
    console.error("Database query failed", error);
    return fallback;
  }
}
