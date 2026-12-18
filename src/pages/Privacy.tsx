import PageHeader from "@/components/PageHeader";
import LegalSection from "@/components/LegalSection";

const EMAIL = "contact@think-up.academy";

const PROCESSORS = [
  { name: "Supabase Inc.", role: "Baza de date, stocarea fișierelor încărcate și funcțiile care primesc formularele.", data: "Datele din formulare, fișierele atașate, conturile administratorilor." },
  { name: "Vercel Inc.", role: "Găzduirea site-ului.", data: "Adresa IP și date tehnice din jurnalele serverului." },
  { name: "Cloudflare, Inc. (Turnstile)", role: "Protecție anti-spam pe formulare.", data: "Adresa IP și semnale tehnice ale browserului, la trimiterea unui formular." },
  { name: "PostHog Inc. (server în UE, eu.i.posthog.com)", role: "Statistici de utilizare a site-ului.", data: "Pagini vizitate, tip de dispozitiv și browser, eveniment de trimitere a formularului; fără cookie-uri și fără stocare în browserul tău." },
  { name: "Functional Software, Inc. (Sentry, server în UE)", role: "Detectarea și remedierea erorilor tehnice.", data: "Detalii despre eroare, browser, adresa IP." },
  { name: "Google Ireland Limited (Google Fonts)", role: "Încărcarea fonturilor site-ului.", data: "Adresa IP, la încărcarea unei pagini." },
];

export default function Privacy() {
  return (
    <div className="bg-white text-brand-ink">
      <PageHeader title="Politica de confidențialitate">Cum colectăm, folosim și protejăm datele tale.</PageHeader>
      <div className="mx-auto max-w-3xl px-6 py-16">
        <LegalSection title="1. Cine suntem">
          <p>
            Operatorul datelor este <strong>Asociația ThinkUp Academy / Academia de Inventare</strong>, CUI 42232545, cu sediul în Aleea Băișoara 2A, Cluj-Napoca 400394, România
            (denumită „ThinkUp”, „noi”). Prelucrăm datele conform Regulamentului (UE) 2016/679 (GDPR) și legislației române aplicabile.
          </p>
          <p>
            Pentru orice întrebare despre datele tale, scrie-ne la <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
        </LegalSection>

        <LegalSection title="2. Ce date colectăm și de ce">
          <ul>
            <li>
              <strong>Formularul de contact:</strong> nume, email, organizație (opțional), subiect și mesaj. Le folosim ca să îți răspundem.
              Temei: demersul tău (art. 6 alin. 1 lit. b) și interesul nostru legitim de a răspunde solicitărilor (lit. f).
            </li>
            <li>
              <strong>Aplicările la campaniile noastre:</strong> datele cerute în formular (de exemplu nume, contact, școală, răspunsuri) și fișierele pe care le atașezi (de exemplu CV).
              Le folosim ca să evaluăm aplicația și să te contactăm. Temei: pașii premergători înscrierii, la cererea ta (art. 6 alin. 1 lit. b) și, acolo unde este cazul, consimțământul tău (lit. a).
            </li>
            <li>
              <strong>Date tehnice și statistici:</strong> adresă IP, browser, pagini vizitate, erori. Le folosim pentru securitatea, funcționarea și îmbunătățirea site-ului.
              Temei: interesul nostru legitim (art. 6 alin. 1 lit. f).
            </li>
          </ul>
          <p>Nu îți cerem date sensibile (de exemplu starea de sănătate sau convingeri religioase). Te rugăm să nu le incluzi în mesaje sau în fișiere.</p>
        </LegalSection>

        <LegalSection title="3. Minori">
          <p>
            Programele ThinkUp se adresează elevilor de liceu. Dacă ai sub 16 ani, ai nevoie de acordul părintelui sau al reprezentantului legal pentru ca prelucrarea datelor tale pe baza consimțământului să fie validă.
            Dacă aflăm că am primit date ale unui minor fără acest acord, le ștergem la cerere. Părinții ne pot scrie oricând la <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
        </LegalSection>

        <LegalSection title="4. Cine mai primește datele (furnizori)">
          <p>
            Folosim furnizorii de mai jos, care prelucrează date în numele nostru, pe baza unor acorduri de prelucrare a datelor. Nu vindem datele tale și nu le folosim pentru publicitate.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-base">
              <thead>
                <tr className="border-b border-brand-plum/40 text-brand-plum">
                  <th className="py-2 pr-4 font-semibold">Furnizor</th>
                  <th className="py-2 pr-4 font-semibold">Ce face</th>
                  <th className="py-2 font-semibold">Ce date primește</th>
                </tr>
              </thead>
              <tbody>
                {PROCESSORS.map((p) => (
                  <tr key={p.name} className="border-b border-brand-plum/15 align-top">
                    <td className="py-3 pr-4 font-semibold">{p.name}</td>
                    <td className="py-3 pr-4">{p.role}</td>
                    <td className="py-3">{p.data}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Datele pot fi accesate de membrii echipei ThinkUp care evaluează aplicațiile sau răspund mesajelor. Putem comunica date autorităților, dacă legea ne obligă.
          </p>
        </LegalSection>

        <LegalSection title="5. Transferuri în afara Spațiului Economic European">
          <p>
            Unii furnizori (de exemplu Vercel, Cloudflare, Supabase, Google) sunt companii din SUA sau au acces din afara SEE. Transferurile se bazează pe garanții adecvate:
            Clauzele Contractuale Standard ale Comisiei Europene și/sau cadrul UE–SUA pentru confidențialitatea datelor (EU–US Data Privacy Framework).
          </p>
        </LegalSection>

        <LegalSection title="6. Cât păstrăm datele">
          <ul>
            <li>Mesajele din formularul de contact: le revizuim și le ștergem manual, de regulă în cel mult 12 luni de la ultimul răspuns.</li>
            <li>Aplicațiile și fișierele atașate: le revizuim și le ștergem manual, de regulă în cel mult 12 luni de la încheierea campaniei. Dacă ești admis, datele necesare participării rămân pe durata ei.</li>
            <li>Statistici și jurnale de erori: pe perioada stabilită de furnizor, în formă pseudonimizată.</li>
          </ul>
          <p>La cererea ta, ștergem datele mai devreme, în afară de cazul în care legea ne obligă să le păstrăm.</p>
        </LegalSection>

        <LegalSection title="7. Cookie-uri și stocare în browser">
          <p>
            Site-ul nu folosește cookie-uri de marketing sau de urmărire și nu salvează identificatori de analiză în browserul tău. Statisticile PostHog rulează fără cookie-uri și fără stocare locală. Protecția anti-spam Cloudflare Turnstile poate folosi mecanisme tehnice strict necesare verificării.
            Platforma de administrare, accesibilă doar echipei, poate stoca o sesiune de autentificare.
          </p>
        </LegalSection>

        <LegalSection title="8. Drepturile tale">
          <p>Conform GDPR, ai dreptul la:</p>
          <ul>
            <li>acces la datele tale și la o copie a lor;</li>
            <li>rectificarea datelor inexacte;</li>
            <li>ștergerea datelor („dreptul de a fi uitat”);</li>
            <li>restricționarea prelucrării;</li>
            <li>portabilitatea datelor;</li>
            <li>opoziție față de prelucrarea bazată pe interes legitim;</li>
            <li>retragerea consimțământului, oricând, fără a afecta prelucrarea de până atunci.</li>
          </ul>
          <p>
            Pentru a le exercita, scrie-ne la <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. Îți răspundem în cel mult 30 de zile.
            Dacă consideri că ți-am încălcat drepturile, poți depune o plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP),{" "}
            <a href="https://www.dataprotection.ro" target="_blank" rel="noopener noreferrer">www.dataprotection.ro</a>.
          </p>
        </LegalSection>

        <LegalSection title="9. Securitate">
          <p>
            Folosim conexiuni criptate (HTTPS), acces restricționat la datele din aplicații și protecție anti-spam pe formulare. Nicio metodă de transmitere prin internet nu este totuși 100% sigură.
          </p>
        </LegalSection>

        <LegalSection title="10. Modificări">
          <p>Putem actualiza această politică. Versiunea în vigoare este mereu cea de pe această pagină, cu data ultimei actualizări de mai jos.</p>
        </LegalSection>

        <div className="mt-12 text-center text-sm text-brand-mauve">Ultima actualizare: 18 decembrie 2026</div>
      </div>
    </div>
  );
}
