import { afterEach, expect, it, vi } from "vitest";
import config from "../../cloudflare.config";

function binding(isPreview = false, mode = "production") {
  return config({ isPreview, mode }).worker.env.VINEXT_KV_CACHE;
}

afterEach(() => vi.unstubAllEnvs());

it("keeps development and local builds on simulated KV even with ambient IDs", () => {
  vi.stubEnv("WORKERS_CI", undefined);
  vi.stubEnv("GUNITA_KV_PRODUCTION_ID", "production");
  for (const mode of ["development", "test", "production"]) {
    expect(binding(false, mode)).toEqual({
      type: "kv",
      dev: { remote: false },
    });
  }
});

it("keeps preview builds isolated even in Vite production mode", () => {
  vi.stubEnv("WORKERS_CI", "1");
  vi.stubEnv("WORKERS_CI_BRANCH", "task-2");
  vi.stubEnv("GUNITA_KV_PREVIEW_ID", "preview");
  vi.stubEnv("GUNITA_KV_PRODUCTION_ID", "production");
  expect(binding(true)).toMatchObject({
    id: "preview",
    dev: { remote: false },
  });
  expect(binding(false, "preview")).toMatchObject({ id: "preview" });
  expect(() => binding()).toThrow(/Only main/);
  vi.stubEnv("WORKERS_CI_BRANCH", "main");
  expect(binding()).toMatchObject({ id: "production", dev: { remote: false } });
  expect(binding(true)).toMatchObject({ id: "preview" });
});

it.each([
  [undefined, "production"],
  ["preview", undefined],
  ["  ", "production"],
  ["SAME", "same"],
])("rejects missing or shared namespaces (%s, %s)", (preview, production) => {
  vi.stubEnv("WORKERS_CI", "1");
  vi.stubEnv("WORKERS_CI_BRANCH", "main");
  vi.stubEnv("GUNITA_KV_PREVIEW_ID", preview);
  vi.stubEnv("GUNITA_KV_PRODUCTION_ID", production);
  expect(() => binding(true)).toThrow(/distinct/);
  expect(() => binding()).toThrow(/distinct/);
});
