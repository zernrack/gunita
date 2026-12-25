import "server-only";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { readServerEnv } from "@/lib/env/server";

// Pass a single runtime's bindings. Never merge in another environment.
export function createDb(bindings: object) {
  const { DATABASE_URL } = readServerEnv(bindings);
  return drizzle(neon(DATABASE_URL));
}
