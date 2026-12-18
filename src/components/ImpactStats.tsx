import { IMPACT } from "@/lib/impact";
import { useInView } from "@/lib/motion";
import CountUp from "@/components/CountUp";

// Each row watches the screen on its own, so every number counts when you actually see it.
function Row({ stat, explain }: { stat: (typeof IMPACT)[number]; explain?: boolean }) {
  const [ref, seen] = useInView<HTMLDivElement>(0.6);
  return (
    <div ref={ref}>
      <span aria-hidden className="block h-px origin-left bg-brand-plum/25 transition-transform duration-1000 ease-out" style={{ transform: `scaleX(${seen ? 1 : 0})` }} />
      <div className="grid items-baseline gap-x-8 py-5 md:grid-cols-[13rem_1fr]">
        <dd className="font-heading text-5xl font-bold tabular-nums md:text-7xl">
          <CountUp to={Number(stat.value)} run={seen} ms={2200} />
          {stat.suffix}
        </dd>
        <dt className="text-xl font-medium">
          {stat.label}
          {explain && <span className="mt-1 block text-base font-normal text-brand-plum/80">{stat.how}</span>}
        </dt>
      </div>
    </div>
  );
}

export default function ImpactStats({ explain }: { explain?: boolean }) {
  return (
    <dl>
      {IMPACT.map((stat) => (
        <Row key={stat.id} stat={stat} explain={explain} />
      ))}
      <span aria-hidden className="block h-px bg-brand-plum/25" />
    </dl>
  );
}
