import { Link } from "react-router-dom";
import PageHeader from "@/components/PageHeader";
import LegalSection from "@/components/LegalSection";

const EMAIL = "contact@think-up.academy";

export default function Terms() {
  return (
    <div className="bg-white text-brand-ink">
      <PageHeader title="Termeni și condiții">Regulile de folosire a site-ului și a formularelor ThinkUp Academy.</PageHeader>
      <div className="mx-auto max-w-3xl px-6 py-16">
        <LegalSection title="1. Cine suntem">
          <p>
            Site-ul <strong>think-up.academy</strong> este administrat de <strong>Asociația ThinkUp Academy / Academia de Inventare</strong>, CUI 42232545, cu sediul în Aleea Băișoara 2A, Cluj-Napoca 400394, România,
            email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> (denumită „ThinkUp”, „noi”).
          </p>
        </LegalSection>

        <LegalSection title="2. Acceptarea termenilor">
          <p>
            Prin folosirea site-ului sau prin trimiterea unui formular, accepți acești termeni. Dacă nu ești de acord, te rugăm să nu folosești site-ul.
            Dacă ai sub 16 ani, folosește formularele doar cu acordul părintelui sau al reprezentantului legal.
          </p>
        </LegalSection>

        <LegalSection title="3. Ce oferă site-ul">
          <p>
            Site-ul prezintă ThinkUp Academy, proiectele elevilor ambasadori și campaniile de înscriere, și îți permite să ne scrii sau să aplici online.
            Programele sunt de educație non-formală și nu înlocuiesc educația școlară. Nu garantăm admiterea în programe sau un anumit rezultat în urma participării.
          </p>
        </LegalSection>

        <LegalSection title="4. Aplicări și mesaje">
          <ul>
            <li>Informațiile pe care le trimiți trebuie să fie reale, corecte și să îți aparțină.</li>
            <li>Trimiterea unei aplicări nu creează un drept de a fi admis. Selecția se face după criteriile fiecărei campanii.</li>
            <li>Fișierele atașate trebuie să fie în formatele acceptate de formular și să nu conțină programe dăunătoare sau conținut ilegal.</li>
            <li>Putem refuza sau șterge mesajele și aplicările care încalcă acești termeni sau sunt abuzive.</li>
          </ul>
          <p>
            Cum folosim datele pe care ni le trimiți este explicat în <Link to="/privacy">Politica de confidențialitate</Link>.
          </p>
        </LegalSection>

        <LegalSection title="5. Conduita">
          <p>Nu ai voie să:</p>
          <ul>
            <li>trimiți conținut ilegal, jignitor, discriminatoriu sau care încalcă drepturile altor persoane;</li>
            <li>te dai drept altă persoană sau organizație;</li>
            <li>încerci să accesezi zone protejate ale site-ului, să ocolești protecțiile anti-spam sau să încarci site-ul în mod automatizat;</li>
            <li>folosești site-ul pentru reclame nesolicitate.</li>
          </ul>
        </LegalSection>

        <LegalSection title="6. Proprietate intelectuală">
          <p>
            Textele, logo-urile, grafica, fotografiile și celelalte materiale de pe site aparțin ThinkUp sau partenerilor noștri și sunt protejate de legea drepturilor de autor.
            Le poți vizualiza pentru uz personal. Pentru orice altă folosire (copiere, republicare, distribuire) ai nevoie de acordul nostru scris.
          </p>
          <p>
            Conținutul pe care ni-l trimiți rămâne al tău. Ne acorzi dreptul să îl folosim doar pentru scopul pentru care l-ai trimis (de exemplu evaluarea aplicației).
            Orice altă folosire, cum ar fi publicarea unei fotografii sau a unui citat, se face doar cu acordul tău.
          </p>
        </LegalSection>

        <LegalSection title="7. Linkuri către alte site-uri">
          <p>
            Site-ul poate trimite către pagini terțe, de exemplu profilul nostru de Instagram. Nu controlăm aceste pagini și nu răspundem pentru conținutul sau politicile lor.
          </p>
        </LegalSection>

        <LegalSection title="8. Disponibilitate și răspundere">
          <p>
            Depunem eforturi rezonabile ca site-ul să funcționeze și informațiile să fie corecte, dar îl oferim „ca atare”. Putem modifica sau întrerupe oricând site-ul sau o parte din el.
          </p>
          <p>
            Răspundem pentru daunele pe care legea nu ne permite să le excludem. În rest, nu răspundem pentru daune indirecte sau pentru pierderi rezultate din folosirea sau imposibilitatea de a folosi site-ul.
          </p>
        </LegalSection>

        <LegalSection title="9. Modificări">
          <p>
            Putem actualiza acești termeni. Versiunea în vigoare este cea de pe această pagină. Dacă continui să folosești site-ul după o actualizare, accepți versiunea nouă.
          </p>
        </LegalSection>

        <LegalSection title="10. Legea aplicabilă și litigii">
          <p>
            Acești termeni sunt guvernați de legea română. Încercăm să rezolvăm orice neînțelegere pe cale amiabilă; scrie-ne la <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
            Dacă nu se poate, sunt competente instanțele din Cluj-Napoca, sub rezerva drepturilor tale legale de a te adresa instanței de la domiciliul tău, atunci când legea îți dă acest drept.
          </p>
        </LegalSection>

        <div className="mt-12 text-center text-sm text-brand-mauve">Ultima actualizare: 18 decembrie 2026</div>
      </div>
    </div>
  );
}
