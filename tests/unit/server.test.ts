import { afterEach, expect, it, vi } from "vitest";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { createDb } from "@/db/client";
import { readServerEnv } from "@/lib/env/server";

vi.mock("server-only", () => ({}));
vi.mock("@neondatabase/serverless", () => ({
  neon: vi.fn(() => "http-client"),
}));
vi.mock("drizzle-orm/neon-http", () => ({ drizzle: vi.fn(() => "database") }));

const development = {
  APP_ENV: "development",
  APP_URL: "http://localhost:3001",
  DATABASE_URL: "postgresql://tester@dev.invalid/dearbloom",
};

afterEach(() => {
  vi.clearAllMocks();
  vi.unstubAllEnvs();
});

it.each(["development", "preview", "production"])(
  "validates %s bindings",
  (APP_ENV) => {
    const bindings = { ...development, APP_ENV };
    expect(readServerEnv({ ...bindings, ASSETS: {} })).toEqual(bindings);
  },
);

it.each([
  ["APP_ENV", "staging"],
  ["APP_URL", "file:///tmp"],
  ["DATABASE_URL", "https://secret.invalid/database"],
  ["DATABASE_URL", "postgresql://host"],
  ["DATABASE_URL", "malformed-sensitive-input"],
  ["DATABASE_URL", ""],
  ["DATABASE_URL", "postgres://host.invalid/db"],
])("rejects invalid %s without revealing its value", (key, value) => {
  expect(() => readServerEnv({ ...development, [key]: value })).toThrow(
    new Error(`Missing or invalid server configuration: ${key}`),
  );
});

it.each(["development", "preview"])(
  "never falls back to ambient credentials for %s",
  (APP_ENV) => {
    vi.stubEnv("DATABASE_URL", "postgres://tester@other.invalid/db");
    expect(() => createDb({ APP_ENV, APP_URL: development.APP_URL })).toThrow(
      /DATABASE_URL/,
    );
    expect(neon).not.toHaveBeenCalled();
  },
);

it("passes each runtime's own HTTP client to Drizzle", () => {
  expect(createDb(development)).toBe("database");
  expect(neon).toHaveBeenCalledWith(development.DATABASE_URL);
  const preview = "postgres://tester@preview.invalid/dearbloom";
  createDb({ ...development, APP_ENV: "preview", DATABASE_URL: preview });
  expect(neon).toHaveBeenLastCalledWith(preview);
  expect(drizzle).toHaveBeenCalledWith("http-client");
});
