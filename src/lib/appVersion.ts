// Controllo "è uscita una nuova versione dell'app?".
// La build pubblica /version.json con lo stesso identificativo inserito nel codice
// (__APP_BUILD_ID__, vedi vite.config.ts): se quello online è diverso, l'app che
// l'utente ha aperto è vecchia.

export const CURRENT_BUILD_ID = typeof __APP_BUILD_ID__ === "string" ? __APP_BUILD_ID__ : "";

/** true solo se il file letto è valido e indica una versione diversa da quella aperta. */
export function isNewBuildAvailable(currentBuildId: string, remote: unknown): boolean {
  if (!currentBuildId || !remote || typeof remote !== "object") return false;
  const remoteId = (remote as { buildId?: unknown }).buildId;
  return typeof remoteId === "string" && remoteId.length > 0 && remoteId !== currentBuildId;
}

/** Legge la versione online senza usare la cache del browser. Null se non disponibile. */
export async function fetchRemoteBuild(): Promise<unknown> {
  try {
    // Indirizzo fisso (il service worker ne tiene una sola copia, per l'offline);
    // niente cache grazie a cache: "no-store" e all'intestazione in vercel.json.
    const response = await fetch("/version.json", { cache: "no-store" });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}
