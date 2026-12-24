import { cache } from "react";
import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

let cachedSql: NeonQueryFunction<false, false> | null = null;
let cachedUrl: string | null = null;

export type DatabaseHealth = "unconfigured" | "ok" | "error";

export class DatabaseQueryError extends Error {
  constructor(message: string, options?: { cause?: unknown }) {
    super(message, options);
    this.name = "DatabaseQueryError";
  }
}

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
    throw new DatabaseQueryError("Database query failed", { cause: error });
  }
}

export const getDatabaseHealth = cache(async (): Promise<DatabaseHealth> => {
  if (!isDatabaseConfigured()) {
    return "unconfigured";
  }

  try {
    await withDb(null, async (sql) => {
      await sql`SELECT 1`;
      return null;
    });
    return "ok";
  } catch {
    return "error";
  }
});
