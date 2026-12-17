import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-[#1a0b2e] pt-24 pb-12 px-4 md:px-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Politica de <span className="font-serif italic text-purple-300">confidențialitate</span>
          </h1>
          <p className="text-purple-100/70 text-lg max-w-2xl mx-auto">
            Cum colectăm, folosim și protejăm datele tale.
          </p>
        </div>

        <Card className="border-0 shadow-lg bg-white/5 backdrop-blur-sm text-purple-100">
          <CardHeader>
            <CardTitle className="text-2xl text-white">1. Informațiile pe care le colectăm</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-purple-100/80 leading-relaxed">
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
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-white/5 backdrop-blur-sm text-purple-100">
          <CardHeader>
            <CardTitle className="text-2xl text-white">2. Cum folosim informațiile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-purple-100/80 leading-relaxed">
            <p>
              Folosim informațiile colectate pentru a:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Procesa și evalua aplicațiile tale.</li>
                <li>Comunica cu tine despre programe, evenimente și noutăți.</li>
                <li>Îmbunătăți serviciile educaționale și funcționarea site-ului.</li>
                <li>Răspunde întrebărilor și solicitărilor tale.</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-white/5 backdrop-blur-sm text-purple-100">
          <CardHeader>
            <CardTitle className="text-2xl text-white">3. Securitatea datelor</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-purple-100/80 leading-relaxed">
            <p>
              Aplicăm măsuri rezonabile de securitate pentru a proteja informațiile tale personale împotriva accesului, modificării, divulgării sau distrugerii neautorizate. Totuși, nicio metodă de transmitere prin internet nu este 100% sigură și nu putem garanta securitate absolută.
            </p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-white/5 backdrop-blur-sm text-purple-100">
          <CardHeader>
            <CardTitle className="text-2xl text-white">4. Servicii terțe</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-purple-100/80 leading-relaxed">
            <p>
              Putem folosi servicii terțe (de exemplu Supabase pentru baza de date sau instrumente de analiză) care prelucrează date în numele nostru. Acești furnizori sunt obligați prin acorduri de confidențialitate și nu pot folosi datele tale în alte scopuri.
            </p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-white/5 backdrop-blur-sm text-purple-100">
          <CardHeader>
            <CardTitle className="text-2xl text-white">5. Drepturile tale</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-purple-100/80 leading-relaxed">
            <p>
              Ai dreptul să ceri accesul la datele tale personale deținute de noi, corectarea sau ștergerea lor. Pentru a exercita aceste drepturi, scrie-ne la <a href="mailto:contact@think-up.academy" className="text-purple-300 hover:text-white transition-colors">contact@think-up.academy</a>.
            </p>
          </CardContent>
        </Card>

        <div className="text-center text-purple-200/40 text-sm mt-12">
            Ultima actualizare: 17 decembrie 2026
        </div>
      </div>
    </div>
  );
}
