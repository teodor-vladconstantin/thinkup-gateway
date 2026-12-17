import PageHeader from "@/components/PageHeader";

export default function Privacy() {
  return (
    <div className="bg-white text-brand-ink">
      <PageHeader title="Politica de confidențialitate">Cum colectăm, folosim și protejăm datele tale.</PageHeader>
      <div className="mx-auto max-w-3xl px-6 py-16">
        <section className="border-t border-brand-plum/25 py-10">
          <h2 className="mb-4 text-2xl font-semibold text-brand-plum">1. Informațiile pe care le colectăm</h2>
          <div className="space-y-4 text-lg leading-relaxed">
            <p>
              Colectăm informațiile pe care ni le oferi voluntar atunci când:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Aplici la programele noastre sau pentru a deveni membru.</li>
                <li>Completezi formularele de contact de pe site.</li>
                <li>Te abonezi la newsletter sau la noutăți.</li>
                <li>Participi la evenimentele sau atelierele noastre.</li>
            </ul>
            <p>
              Aceste informații pot include numele, adresa de email, numărul de telefon, parcursul educațional și alte detalii relevante pentru aplicația sau solicitarea ta.
            </p>
          </div>
        </section>

        <section className="border-t border-brand-plum/25 py-10">
          <h2 className="mb-4 text-2xl font-semibold text-brand-plum">2. Cum folosim informațiile</h2>
          <div className="space-y-4 text-lg leading-relaxed">
            <p>
              Folosim informațiile colectate pentru a:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Procesa și evalua aplicațiile tale.</li>
                <li>Comunica cu tine despre programe, evenimente și noutăți.</li>
                <li>Îmbunătăți serviciile educaționale și funcționarea site-ului.</li>
                <li>Răspunde întrebărilor și solicitărilor tale.</li>
            </ul>
          </div>
        </section>

        <section className="border-t border-brand-plum/25 py-10">
          <h2 className="mb-4 text-2xl font-semibold text-brand-plum">3. Securitatea datelor</h2>
          <div className="space-y-4 text-lg leading-relaxed">
            <p>
              Aplicăm măsuri rezonabile de securitate pentru a proteja informațiile tale personale împotriva accesului, modificării, divulgării sau distrugerii neautorizate. Totuși, nicio metodă de transmitere prin internet nu este 100% sigură și nu putem garanta securitate absolută.
            </p>
          </div>
        </section>

        <section className="border-t border-brand-plum/25 py-10">
          <h2 className="mb-4 text-2xl font-semibold text-brand-plum">4. Servicii terțe</h2>
          <div className="space-y-4 text-lg leading-relaxed">
            <p>
              Putem folosi servicii terțe (de exemplu Supabase pentru baza de date sau instrumente de analiză) care prelucrează date în numele nostru. Acești furnizori sunt obligați prin acorduri de confidențialitate și nu pot folosi datele tale în alte scopuri.
            </p>
          </div>
        </section>

        <section className="border-t border-brand-plum/25 py-10">
          <h2 className="mb-4 text-2xl font-semibold text-brand-plum">5. Drepturile tale</h2>
          <div className="space-y-4 text-lg leading-relaxed">
            <p>
              Ai dreptul să ceri accesul la datele tale personale deținute de noi, corectarea sau ștergerea lor. Pentru a exercita aceste drepturi, scrie-ne la <a href="mailto:contact@think-up.academy" className="text-brand-mauve hover:text-brand-plum transition-colors">contact@think-up.academy</a>.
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
