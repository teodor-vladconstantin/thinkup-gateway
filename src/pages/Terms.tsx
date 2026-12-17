import PageHeader from "@/components/PageHeader";

export default function Terms() {
  return (
    <div className="bg-white text-brand-ink">
      <PageHeader title="Termeni și condiții">Citește cu atenție acești termeni înainte de a folosi serviciile noastre.</PageHeader>
      <div className="mx-auto max-w-3xl px-6 py-16">
        <section className="border-t border-brand-plum/25 py-10">
          <h2 className="mb-4 text-2xl font-semibold text-brand-plum">1. Acceptarea termenilor</h2>
          <div className="space-y-4 text-lg leading-relaxed">
            <p>
              Prin accesarea și folosirea site-ului și a serviciilor ThinkUp Academy, accepți să respecți acești Termeni și condiții. Dacă nu ești de acord cu vreo parte a lor, nu poți folosi serviciile noastre.
            </p>
          </div>
        </section>

        <section className="border-t border-brand-plum/25 py-10">
          <h2 className="mb-4 text-2xl font-semibold text-brand-plum">2. Servicii educaționale</h2>
          <div className="space-y-4 text-lg leading-relaxed">
            <p>
              ThinkUp Academy oferă programe educaționale, ateliere și resurse pentru tineri antreprenori și elevi. Ne rezervăm dreptul de a modifica, suspenda sau întrerupe orice parte a serviciilor noastre, în orice moment.
            </p>
            <p>
              Deși urmărim să oferim conținut educațional de calitate, nu garantăm rezultate anume în urma participării la programele noastre.
            </p>
          </div>
        </section>

        <section className="border-t border-brand-plum/25 py-10">
          <h2 className="mb-4 text-2xl font-semibold text-brand-plum">3. Conduita utilizatorilor</h2>
          <div className="space-y-4 text-lg leading-relaxed">
            <p>
              Utilizatorii trebuie să se comporte profesionist și respectuos. Hărțuirea, discursul instigator la ură sau orice comportament perturbator în comunitatea ori pe platformele noastre nu sunt tolerate și pot duce la încetarea accesului.
            </p>
          </div>
        </section>

        <section className="border-t border-brand-plum/25 py-10">
          <h2 className="mb-4 text-2xl font-semibold text-brand-plum">4. Proprietate intelectuală</h2>
          <div className="space-y-4 text-lg leading-relaxed">
            <p>
              Tot conținutul oferit de ThinkUp Academy, inclusiv, fără a se limita la, materialele de curs, logo-urile și conținutul site-ului, este proprietatea ThinkUp Academy și este protejat de drepturile de autor și de alte legi privind proprietatea intelectuală.
            </p>
          </div>
        </section>

        <section className="border-t border-brand-plum/25 py-10">
          <h2 className="mb-4 text-2xl font-semibold text-brand-plum">5. Limitarea răspunderii</h2>
          <div className="space-y-4 text-lg leading-relaxed">
            <p>
              ThinkUp Academy nu răspunde pentru daune indirecte, incidentale, speciale, subsecvente sau punitive rezultate din folosirea sau imposibilitatea de a folosi serviciile noastre.
            </p>
          </div>
        </section>

        <div className="text-center text-brand-mauve text-sm mt-12">
            Ultima actualizare: 17 decembrie 2026
        </div>
      </div>
    </div>
  );
}
