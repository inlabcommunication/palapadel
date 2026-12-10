import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Identificativo della versione: il commit su Vercel, altrimenti l'ora della build.
// Finisce sia nel codice dell'app (__APP_BUILD_ID__) sia in /version.json: quando i
// due non coincidono, l'app sa che è uscita una versione nuova e propone "Aggiorna".
const buildId =
  (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env?.VERCEL_GIT_COMMIT_SHA ||
  `build-${Date.now()}`;

export default defineConfig({
  plugins: [
    react(),
    {
      name: "palapadel-version-file",
      apply: "build",
      generateBundle() {
        this.emitFile({ type: "asset", fileName: "version.json", source: JSON.stringify({ buildId }) });
      },
    },
  ],
  define: {
    __APP_BUILD_ID__: JSON.stringify(buildId),
  },
});
