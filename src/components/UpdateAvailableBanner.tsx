import { useEffect, useState } from "react";
import { RefreshCw, X } from "lucide-react";
import { CURRENT_BUILD_ID, fetchRemoteBuild, isNewBuildAvailable } from "../lib/appVersion";

const CHECK_EVERY_MS = 5 * 60 * 1000;

/**
 * Barra "Nuova versione disponibile — Aggiorna". Controlla all'avvio, ogni 5 minuti e
 * quando l'app torna in primo piano (utile per l'app installata, che resta aperta a
 * lungo). Toccando "Aggiorna" la pagina si ricarica con la versione nuova.
 */
export function UpdateAvailableBanner() {
  const [available, setAvailable] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const check = async () => {
      if (document.visibilityState !== "visible") return;
      const remote = await fetchRemoteBuild();
      if (!cancelled && isNewBuildAvailable(CURRENT_BUILD_ID, remote)) setAvailable(true);
    };
    const first = window.setTimeout(check, 5000);
    const timer = window.setInterval(check, CHECK_EVERY_MS);
    const onVisible = () => {
      if (document.visibilityState === "visible") void check();
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("online", onVisible);
    return () => {
      cancelled = true;
      window.clearTimeout(first);
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("online", onVisible);
    };
  }, []);

  if (!available || dismissed) return null;
  return (
    <div
      role="status"
      className="fixed left-1/2 top-[max(0.5rem,env(safe-area-inset-top))] z-[100] flex w-[calc(100%-1.5rem)] max-w-md -translate-x-1/2 items-center gap-2 rounded-xl border border-[rgba(187,255,94,0.35)] bg-[#0A0B08] py-2 pl-3 pr-2 text-[13px] text-[#FBF3DE] shadow-2xl"
    >
      <RefreshCw size={16} className="shrink-0 text-[#BBFF5E]" />
      <span className="flex-1 font-semibold">Nuova versione disponibile</span>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="rounded-full bg-[#BBFF5E] px-3.5 py-1.5 text-xs font-bold text-[#081208] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BBFF5E]"
      >
        Aggiorna
      </button>
      <button type="button" onClick={() => setDismissed(true)} aria-label="Più tardi" className="rounded-full p-1.5 text-[rgba(251,243,222,0.6)]">
        <X size={15} />
      </button>
    </div>
  );
}
