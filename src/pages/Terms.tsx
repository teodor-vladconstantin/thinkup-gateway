import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Terms() {
  return (
    <div className="min-h-screen bg-[#1a0b2e] pt-24 pb-12 px-4 md:px-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Termeni și <span className="font-serif italic text-purple-300">condiții</span>
          </h1>
          <p className="text-purple-100/70 text-lg max-w-2xl mx-auto">
            Citește cu atenție acești termeni înainte de a folosi serviciile noastre.
          </p>
        </div>

        <Card className="border-0 shadow-lg bg-white/5 backdrop-blur-sm text-purple-100">
          <CardHeader>
            <CardTitle className="text-2xl text-white">1. Acceptarea termenilor</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-purple-100/80 leading-relaxed">
            <p>
              Prin accesarea și folosirea site-ului și a serviciilor ThinkUp Academy, accepți să respecți acești Termeni și condiții. Dacă nu ești de acord cu vreo parte a lor, nu poți folosi serviciile noastre.
            </p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-white/5 backdrop-blur-sm text-purple-100">
          <CardHeader>
            <CardTitle className="text-2xl text-white">2. Servicii educaționale</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-purple-100/80 leading-relaxed">
            <p>
              ThinkUp Academy oferă programe educaționale, ateliere și resurse pentru tineri antreprenori și elevi. Ne rezervăm dreptul de a modifica, suspenda sau întrerupe orice parte a serviciilor noastre, în orice moment.
            </p>
            <p>
              Deși urmărim să oferim conținut educațional de calitate, nu garantăm rezultate anume în urma participării la programele noastre.
            </p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-white/5 backdrop-blur-sm text-purple-100">
          <CardHeader>
            <CardTitle className="text-2xl text-white">3. Conduita utilizatorilor</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-purple-100/80 leading-relaxed">
            <p>
              Utilizatorii trebuie să se comporte profesionist și respectuos. Hărțuirea, discursul instigator la ură sau orice comportament perturbator în comunitatea ori pe platformele noastre nu sunt tolerate și pot duce la încetarea accesului.
            </p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-white/5 backdrop-blur-sm text-purple-100">
          <CardHeader>
            <CardTitle className="text-2xl text-white">4. Proprietate intelectuală</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-purple-100/80 leading-relaxed">
            <p>
              Tot conținutul oferit de ThinkUp Academy, inclusiv, fără a se limita la, materialele de curs, logo-urile și conținutul site-ului, este proprietatea ThinkUp Academy și este protejat de drepturile de autor și de alte legi privind proprietatea intelectuală.
            </p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-white/5 backdrop-blur-sm text-purple-100">
          <CardHeader>
            <CardTitle className="text-2xl text-white">5. Limitarea răspunderii</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-purple-100/80 leading-relaxed">
            <p>
              ThinkUp Academy nu răspunde pentru daune indirecte, incidentale, speciale, subsecvente sau punitive rezultate din folosirea sau imposibilitatea de a folosi serviciile noastre.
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
