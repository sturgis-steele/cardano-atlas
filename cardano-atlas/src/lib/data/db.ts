import { config } from "@/lib/config";

type SqlClient = {
  <T>(strings: TemplateStringsArray, ...values: unknown[]): Promise<T>;
  json: (value: unknown) => unknown;
};

let sqlPromise: Promise<SqlClient> | null = null;

export function hasDatabase() {
  return Boolean(config.databaseUrl);
}

export async function getSql() {
  if (!config.databaseUrl) {
    throw new Error("DATABASE_URL is not configured.");
  }

  if (!sqlPromise) {
    sqlPromise = import("postgres").then((module) => {
      const postgres = module.default as unknown as (
        url: string,
        options: Record<string, unknown>
      ) => SqlClient;

      return postgres(config.databaseUrl, {
        max: 5,
        idle_timeout: 20,
        connect_timeout: 10
      });
    });
  }

  return sqlPromise;
}
