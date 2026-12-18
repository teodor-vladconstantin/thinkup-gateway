import { Link } from "react-router-dom";
import PageHeader from "@/components/PageHeader";
import LegalSection from "@/components/LegalSection";
import PressMentions from "@/components/PressMentions";

export default function About() {
  return (
    <div className="bg-white text-brand-ink">
      <PageHeader title="Despre ThinkUp">Academia creată de elevi, pentru elevi.</PageHeader>
      <article className="mx-auto max-w-3xl px-6 py-16">
        <p className="mb-10 font-serif text-2xl italic leading-relaxed text-brand-plum">
          Liderii de mâine, din liceele de azi. Așa ne-am propus să fim, din prima zi.
        </p>

        <LegalSection title="De unde venim">
          <p>
            ThinkUp Academy s-a născut la Cluj-Napoca, în 2020, din inițiativa unor elevi de la Transylvania College. Academia a fost inaugurată oficial online, pe 6 iulie 2020,
            iar presa locală a descris-o drept prima academie din Europa creată de elevi pentru elevi.
          </p>
          <p>
            Astăzi, structura din spatele ei este Asociația ThinkUp Academy / Academia de Inventare, cu sediul în Cluj-Napoca.
          </p>
        </LegalSection>

        <LegalSection title="Ce credem">
          <p>
            Elevii au idei bune, dar rareori au cadrul, sprijinul și încrederea de a le duce la capăt. Noi construim acest cadru: îi ajutăm pe liceeni să conceapă și să conducă
            proiecte de educație non-formală în școlile și comunitățile lor.
          </p>
        </LegalSection>

        <LegalSection title="Cum funcționează">
          <ul>
            <li><strong>Challenge cu temă.</strong> În fiecare an stabilim challenge-uri cu o temă centrală.</li>
            <li><strong>Proiecte în licee.</strong> Fiecare elev ambasador face un proiect în liceul lui, împreună cu profesorii ambasadori.</li>
            <li><strong>Feedback și note.</strong> Proiectele primesc feedback și note pentru inovație, impact și eficiență.</li>
          </ul>
          <p>Pe tot parcursul, urmăm trei pași: <em className="font-serif">creează</em> ideea, <em className="font-serif">implementează</em> proiectul și <em className="font-serif">exprimă</em> povestea lui, cu încredere.</p>
        </LegalSection>

        <LegalSection title="Rezultate">
          <p>
            Cifrele actualizate despre ambasadori și proiecte le găsești pe pagina <Link to="/impact">Impact</Link>, împreună cu explicația despre cum le calculăm.
          </p>
        </LegalSection>

        <LegalSection title="Implică-te">
          <ul>
            <li>Ești elev și ai o idee? <Link to="/join-us">Înscrie-te</Link>.</li>
            <li>Vrei să susții un challenge? Vezi <Link to="/partners">Parteneriate</Link>.</li>
            <li>Scrii despre noi? Ia logo-urile și textele gata de folosit din <Link to="/brand">Brand kit</Link>.</li>
          </ul>
        </LegalSection>
      </article>
      <PressMentions heading="În presă" />
    </div>
  );
}
