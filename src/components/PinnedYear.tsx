import { useScrollProgress } from "@/lib/motion";

const STEPS = [
  { title: "Challenge cu temă", text: "În fiecare an stabilim challenge-uri cu o temă centrală." },
  { title: "Proiecte în licee", text: "Fiecare elev ambasador face un proiect în liceul lui, împreună cu profesorii ambasadori." },
  { title: "Feedback și note", text: "Proiectele primesc feedback și note pentru inovație, impact și eficiență." },
];

/** The year's three steps, pinned on screen while the logo arrow draws itself with the scroll. */
export default function PinnedYear() {
  const [ref, p] = useScrollProgress<HTMLElement>();
  const active = Math.min(STEPS.length - 1, Math.floor(p * STEPS.length));
  return (
    <section ref={ref} className="bg-brand-lilac text-brand-ink md:h-[320vh]">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:sticky md:top-0 md:h-screen md:grid-cols-[1.2fr_1fr] md:items-center md:py-0">
        <div>
          <h2 className="mb-12 text-3xl font-bold md:text-5xl">Un an în ThinkUp</h2>
          <ol className="space-y-8">
            {STEPS.map((step, i) => (
              <li
                key={step.title}
                className="border-t-[10px] border-brand-plum pt-5 transition-opacity duration-500"
                style={{ opacity: i <= active ? 1 : 0.28 }}
              >
                <h3 className="text-2xl font-semibold">{i + 1}. {step.title}</h3>
                <p className="mt-3 text-lg leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <svg viewBox="0 0 300 400" className="mx-auto hidden h-[60vh] md:block" aria-hidden fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M40 150 C 20 100, 110 70, 205 95 C 280 120, 290 230, 200 280 C 160 300, 120 300, 110 330 C 90 310, 60 290, 45 250 C 25 210, 30 180, 40 150 Z" fill="#685d8e" opacity={0.35} />
          <path pathLength={1} d="M70 385 C 25 290, 40 150, 130 70 C 165 40, 200 25, 235 18" stroke="#403762" strokeWidth={6} strokeDasharray={1} strokeDashoffset={1 - p} />
          <path pathLength={1} d="M200 12 L240 16 L228 54" stroke="#403762" strokeWidth={6} strokeDasharray={1} strokeDashoffset={p > 0.92 ? 0 : 1} style={{ transition: "stroke-dashoffset .4s" }} />
          <path pathLength={1} d="M95 330 C 55 250, 75 150, 135 145 C 175 145, 145 290, 105 325" stroke="#403762" strokeWidth={6} strokeDasharray={1} strokeDashoffset={1 - Math.min(1, p * 1.4)} />
        </svg>
      </div>
    </section>
  );
}
