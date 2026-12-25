import { defineConfig } from "drizzle-kit";
import { z } from "zod";
import { databaseUrl } from "./src/lib/env/database-url";

const development = z
  .object({
    APP_ENV: z.literal("development"),
    DATABASE_URL: databaseUrl,
  })
  .safeParse(process.env);

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema/**/*.ts",
  out: "./drizzle",
  ...(development.success && {
    dbCredentials: { url: development.data.DATABASE_URL },
  }),
});
