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
        <div data-no-rv className="relative mx-auto hidden aspect-[430/610] h-[62vh] md:block" aria-hidden>
          <img src="/logo-mark-bubble.png" alt="" className="absolute inset-0 h-full w-full" style={{ opacity: Math.min(1, p * 4) }} />
          <img
            src="/logo-mark-stroke.png"
            alt=""
            className="absolute inset-0 h-full w-full"
            style={{ clipPath: `inset(${(1 - Math.min(1, p * 1.1)) * 100}% 0 0 0)` }}
          />
        </div>
      </div>
    </section>
  );
}
