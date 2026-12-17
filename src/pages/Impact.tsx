import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import ImpactStats from "@/components/ImpactStats";
import ProjectCards from "@/components/ProjectCards";
import { COUNTIES, IMPACT, IMPACT_CHECKED } from "@/lib/impact";

const CHALLENGES = [
  { title: "Challenge 0", text: "Elevii ambasadori și-au ales singuri tema proiectului: de la sănătate mintală și educație financiară la robotică și literatură." },
  { title: "Challenge 1", text: "Tema comună a fost dezbaterea. Ambasadorii au organizat ateliere și meciuri de dezbateri în liceele lor." },
];

export default function Impact() {
  return (
    <div className="bg-[#1a0b2e]">
      <header className="container mx-auto px-4 pb-12 pt-32 md:px-6">
        <h1 className="text-4xl font-bold tracking-tight text-white md:text-6xl">
          Impactul <span className="font-serif italic text-purple-300">nostru</span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-purple-100/80">Ce au făcut elevii ambasadori ThinkUp, în cifre.</p>
      </header>

      <section className="container mx-auto px-4 pb-20 md:px-6" aria-label="ThinkUp în cifre">
        <ImpactStats />
      </section>

      <section className="bg-white py-20">
        <div className="container mx-auto grid gap-16 px-4 md:px-6 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Cum numărăm</h2>
            <dl className="mt-8 divide-y divide-slate-200">
              {IMPACT.map((stat) => (
                <div key={stat.id} className="py-4">
                  <dt className="font-semibold text-slate-900">
                    {stat.value}
                    {stat.suffix} {stat.label}
                  </dt>
                  <dd className="mt-1 text-slate-600">{stat.how}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-slate-500">Cifre verificate la {IMPACT_CHECKED}.</p>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Unde suntem</h2>
            <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {COUNTIES.map((county) => (
                <li key={county} className="rounded-lg border border-slate-200 px-4 py-3 font-medium text-slate-800">
                  {county}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="container mx-auto grid gap-10 px-4 py-20 md:grid-cols-2 md:px-6">
        {CHALLENGES.map((challenge) => (
          <div key={challenge.title} className="border-t border-white/20 pt-6">
            <h2 className="text-2xl font-bold text-white">{challenge.title}</h2>
            <p className="mt-3 leading-relaxed text-purple-100/70">{challenge.text}</p>
          </div>
        ))}
      </section>

      <section className="bg-slate-50 py-20">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="mb-10 text-3xl font-bold text-slate-900">Trei proiecte, pe scurt</h2>
          <ProjectCards />
        </div>
      </section>

      <section className="container mx-auto px-4 py-20 text-center md:px-6">
        <h2 className="text-3xl font-bold text-white">Ajută-ne să ajungem în mai multe licee</h2>
        <Button asChild size="lg" className="mt-8 bg-white font-semibold text-[#1a0b2e] hover:bg-purple-50">
          <Link to="/partners">Vezi cum poți susține</Link>
        </Button>
      </section>
    </div>
  );
}
