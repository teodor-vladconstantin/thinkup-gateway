import { IMPACT } from "@/lib/impact";
import { useInView } from "@/lib/motion";
import CountUp from "@/components/CountUp";

export default function ImpactStats({ explain }: { explain?: boolean }) {
  const [ref, seen] = useInView<HTMLDListElement>(0.2);
  const rule = (i: number, cls: string) => (
    <span
      aria-hidden
      className={`block h-px origin-left transition-transform duration-1000 ease-out ${cls}`}
      style={{ transform: `scaleX(${seen ? 1 : 0})`, transitionDelay: `${i * 0.15}s` }}
    />
  );
  return (
    <dl ref={ref}>
      <span aria-hidden className="block h-0.5 origin-left bg-brand-plum transition-transform duration-1000 ease-out" style={{ transform: `scaleX(${seen ? 1 : 0})` }} />
      {IMPACT.map((stat, i) => (
        <div key={stat.id}>
          <div className="grid items-baseline gap-x-8 py-5 md:grid-cols-[13rem_1fr]">
            <dd className="font-heading text-5xl font-bold tabular-nums md:text-7xl">
              <CountUp to={Number(stat.value)} run={seen} />
              {stat.suffix}
            </dd>
            <dt className="text-xl font-medium">
              {stat.label}
              {explain && <span className="mt-1 block text-base font-normal text-brand-plum/80">{stat.how}</span>}
            </dt>
          </div>
          {rule(i + 1, "bg-brand-plum/25")}
        </div>
      ))}
    </dl>
  );
}
