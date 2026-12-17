import { IMPACT } from "@/lib/impact";

export default function ImpactStats({ explain }: { explain?: boolean }) {
  return (
    <dl className="border-t-2 border-brand-plum">
      {IMPACT.map((stat) => (
        <div key={stat.id} className="grid items-baseline gap-x-8 border-b border-brand-plum/25 py-5 md:grid-cols-[13rem_1fr]">
          <dd className="font-heading text-5xl font-bold tabular-nums md:text-7xl">
            {stat.value}
            {stat.suffix}
          </dd>
          <dt className="text-xl font-medium">
            {stat.label}
            {explain && <span className="mt-1 block text-base font-normal text-brand-plum/80">{stat.how}</span>}
          </dt>
        </div>
      ))}
    </dl>
  );
}
