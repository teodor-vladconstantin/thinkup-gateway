import { Link } from "react-router-dom";
import PageHeader from "@/components/PageHeader";
import ImpactStats from "@/components/ImpactStats";
import ProjectCards from "@/components/ProjectCards";
import { COUNTIES, IMPACT_CHECKED } from "@/lib/impact";

const CHALLENGES = [
  { title: "Challenge 0", text: "Elevii ambasadori și-au ales singuri tema proiectului: de la sănătate mintală și educație financiară la robotică și literatură." },
  { title: "Challenge 1", text: "Tema comună a fost dezbaterea. Ambasadorii au organizat ateliere și meciuri de dezbateri în liceele lor." },
];

export default function Impact() {
  return (
    <div className="bg-white text-brand-ink">
      <PageHeader title="Impactul nostru">Ce au făcut elevii ambasadori ThinkUp, în cifre.</PageHeader>

      <section className="mx-auto max-w-6xl px-6 py-20 text-brand-plum md:py-28" aria-label="ThinkUp în cifre">
        <ImpactStats explain />
        <p className="mt-4 text-sm text-brand-ink/70">Cifre verificate la {IMPACT_CHECKED}.</p>
      </section>

      <section className="bg-brand-lilac py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-bold md:text-5xl">Unde suntem</h2>
          <ul className="mt-10 grid grid-cols-2 gap-x-8 font-heading text-2xl font-semibold md:grid-cols-4">
            {COUNTIES.map((county) => (
              <li key={county} className="border-t-4 border-brand-plum py-4">{county}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-2">
        {CHALLENGES.map((challenge) => (
          <div key={challenge.title} className="border-t-[10px] border-brand-plum pt-5">
            <h2 className="text-2xl font-semibold text-brand-plum">{challenge.title}</h2>
            <p className="mt-3 text-lg leading-relaxed">{challenge.text}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <h2 className="mb-10 text-3xl font-bold text-brand-plum md:text-5xl">Trei proiecte, pe scurt</h2>
        <ProjectCards />
        <h2 className="mt-20 max-w-2xl text-3xl font-bold text-brand-plum">Ajută-ne să ajungem în mai multe licee</h2>
        <Link to="/partners" className="mt-6 inline-block bg-brand-plum px-7 py-3 font-semibold text-white hover:bg-brand-ink">Vezi cum poți susține</Link>
      </section>
    </div>
  );
}
