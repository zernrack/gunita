import {
  bindings,
  defineConfig,
  defineWorker,
  type ConfigContext,
} from "cf/config";

function cacheBinding({ isPreview, mode }: ConfigContext) {
  // Preview builds can also have mode "production". Prefer cf's target signal.
  const preview = isPreview || mode === "preview";
  const builds = process.env.WORKERS_CI === "1";
  const dev = { remote: false };

  if (!preview && !builds) return bindings.kv({ dev });

  if (!preview && process.env.WORKERS_CI_BRANCH !== "main") {
    throw new Error(
      "Only main may build for production. Use cf previews deploy.",
    );
  }

  const previewId = process.env.GUNITA_KV_PREVIEW_ID?.trim();
  const productionId = process.env.GUNITA_KV_PRODUCTION_ID?.trim();
  if (!previewId || !productionId) {
    const missing = [
      !previewId && "GUNITA_KV_PREVIEW_ID",
      !productionId && "GUNITA_KV_PRODUCTION_ID",
    ].filter(Boolean);
    throw new Error(
      `Missing or blank ${preview ? "preview" : "production"} build variables: ${missing.join(", ")}. Check Build variables and secrets for this target.`,
    );
  }
  if (previewId.toLowerCase() === productionId.toLowerCase()) {
    throw new Error(
      "Set distinct GUNITA_KV_PREVIEW_ID and GUNITA_KV_PRODUCTION_ID build variables.",
    );
  }
  return bindings.kv({ id: preview ? previewId : productionId, dev });
}

export default defineConfig((context) => ({
  worker: defineWorker({
    name: "dearbloom",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-25",
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      VINEXT_KV_CACHE: cacheBinding(context),
    },
  }),
}));
