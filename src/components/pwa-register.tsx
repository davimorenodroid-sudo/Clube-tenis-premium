"use client";

import { useEffect, useState } from "react";

type InstallPromptEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: "accepted" | "dismissed" }> };

export default function PwaRegister() {
  const [installEvent, setInstallEvent] = useState<InstallPromptEvent | null>(null);
  const [showIos, setShowIos] = useState(false);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    if ("serviceWorker" in navigator && window.location.protocol === "https:") {
      navigator.serviceWorker.register("/sw.js").catch((error) => console.warn("Falha ao registrar PWA:", error));
    }
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setInstallEvent(event as InstallPromptEvent);
    };
    const onInstalled = () => { setInstalled(true); setInstallEvent(null); setShowIos(false); };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const standalone = window.matchMedia("(display-mode: standalone)").matches || ("standalone" in navigator && (navigator as Navigator & {standalone?: boolean}).standalone === true);
    setShowIos(isIos && !standalone);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (installed || (!installEvent && !showIos)) return null;
  return <aside className="pwaInstall" aria-live="polite">
    <div><strong>Clube Premium no seu dispositivo</strong><small>{showIos ? "No Safari, toque em Compartilhar e depois em Adicionar à Tela de Início." : "Instale o aplicativo para abrir como um app, sem precisar procurar no navegador."}</small></div>
    {installEvent && <button onClick={async () => { await installEvent.prompt(); const choice = await installEvent.userChoice; if (choice.outcome === "accepted") setInstallEvent(null); }}>Instalar</button>}
    <button className="pwaClose" aria-label="Fechar aviso" onClick={() => {setShowIos(false);setInstallEvent(null);}}>×</button>
  </aside>;
}
