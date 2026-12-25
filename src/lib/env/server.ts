import "server-only";
import { z } from "zod";

import { databaseUrl } from "./database-url";
const serverSchema = z.object({
  APP_ENV: z.enum(["development", "preview", "production"]),
  APP_URL: z.url({ protocol: /^https?$/ }),
  DATABASE_URL: databaseUrl,
});

export function readServerEnv(bindings: object) {
  const result = serverSchema.safeParse(bindings);
  if (!result.success) {
    const keys = new Set(result.error.issues.map((issue) => issue.path[0]));
    throw new Error(
      `Missing or invalid server configuration: ${[...keys].join(", ")}`,
    );
  }
  return result.data;
}
