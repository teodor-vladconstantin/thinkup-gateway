import { IMPACT } from "@/lib/impact";

export default function ImpactStats() {
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 md:grid-cols-5">
      {IMPACT.map((stat) => (
        <div key={stat.id} className="flex flex-col-reverse bg-[#1a0b2e] px-4 py-8 text-center last:col-span-2 md:last:col-span-1">
          <dt className="mt-2 text-sm uppercase tracking-wider text-purple-200/70">{stat.label}</dt>
          <dd className="font-heading text-4xl font-bold text-white md:text-5xl">
            {stat.value}
            {stat.suffix}
          </dd>
        </div>
      ))}
    </dl>
  );
}
