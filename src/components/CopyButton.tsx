import { useState } from "react";

export default function CopyButton({ text, label = "Copiază" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard.writeText(text).then(() => {
          setDone(true);
          setTimeout(() => setDone(false), 1500);
        });
      }}
      className="border border-brand-plum/40 px-3 py-1 text-sm font-semibold text-brand-plum hover:bg-brand-mist"
    >
      {done ? "Copiat" : label}
    </button>
  );
}
