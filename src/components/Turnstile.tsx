import { useEffect, useRef } from "react";

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, options: Record<string, unknown>) => string;
      remove: (id: string) => void;
    };
  }
}

// In dev, fall back to Cloudflare's always-pass test key.
const SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || (import.meta.env.DEV ? "1x00000000000000000000AA" : "");
const SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

// Tokens are single-use: change `key` after each submit to get a new one.
export default function Turnstile({ onToken }: { onToken: (token: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const callback = useRef(onToken);
  callback.current = onToken;

  useEffect(() => {
    let id: string | undefined;
    const render = () => {
      if (!ref.current || !window.turnstile || id) return;
      id = window.turnstile.render(ref.current, {
        sitekey: SITE_KEY,
        theme: "light",
        language: "ro",
        size: ref.current.clientWidth < 300 ? "compact" : "flexible", // normal widget needs 300px
        callback: (token: string) => callback.current(token),
        "expired-callback": () => callback.current(""),
        "error-callback": () => callback.current(""),
      });
    };

    let script = document.querySelector<HTMLScriptElement>(`script[src="${SRC}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = SRC;
      script.async = true;
      document.head.appendChild(script);
    }
    script.addEventListener("load", render);
    render();

    return () => {
      script.removeEventListener("load", render);
      if (id) window.turnstile?.remove(id);
      callback.current("");
    };
  }, []);

  return <div ref={ref} className="-mx-3 text-center sm:mx-0" />;
}
