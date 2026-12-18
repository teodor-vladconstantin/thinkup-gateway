import { Link } from "react-router-dom";
import PageHeader from "@/components/PageHeader";
import CopyButton from "@/components/CopyButton";

const COLORS = [
  { name: "Plum", hex: "#403762", rgb: "64, 55, 98", use: "Culoarea principală: fundaluri, titluri, butoane.", light: false },
  { name: "Mauve", hex: "#685d8e", rgb: "104, 93, 142", use: "Accent: linkuri, stări active.", light: false },
  { name: "Lilac", hex: "#b0abc2", rgb: "176, 171, 194", use: "Accent deschis: bannere, detalii.", light: true },
  { name: "Mist", hex: "#eeecf3", rgb: "238, 236, 243", use: "Fundal deschis pentru secțiuni.", light: true },
  { name: "Ink", hex: "#2a2442", rgb: "42, 36, 66", use: "Text pe fundal deschis.", light: false },
];

const LOGOS = [
  { file: "logo-color.png", name: "Logo color", note: "Pe fundal alb sau deschis.", bg: "bg-white" },
  { file: "logo-plum.png", name: "Logo plum", note: "Pe fundal alb sau deschis, în culorile site-ului.", bg: "bg-white" },
  { file: "logo-white.png", name: "Logo alb", note: "Pe fundal închis (plum, negru, fotografii întunecate).", bg: "bg-brand-plum" },
  { file: "mark-color.png", name: "Simbol color", note: "Pentru spații mici: avatar, favicon.", bg: "bg-white" },
  { file: "mark-white.png", name: "Simbol alb", note: "Simbolul pe fundal închis.", bg: "bg-brand-plum" },
  { file: "icon-plum.png", name: "Icon pătrat", note: "1024×1024, pentru profiluri de social media.", bg: "bg-white" },
];

const DONTS = [
  "Nu deforma logo-ul (nu îl întinde și nu îl înclina).",
  "Nu schimba culorile logo-ului în afara variantelor din kit.",
  "Nu îl pune pe fundaluri aglomerate sau cu contrast slab.",
  "Nu adăuga umbre, contururi sau alte efecte.",
  "Nu rescrie „thinkup” cu alt font.",
];

const SHORT = "ThinkUp Academy sprijină elevii de liceu să conceapă și să conducă proiecte de educație non-formală în școlile și comunitățile lor.";
const LONG =
  "ThinkUp Academy este o academie creată de elevi, cu sediul în Cluj-Napoca, administrată de Asociația ThinkUp Academy / Academia de Inventare. În fiecare an, elevii de liceu primesc un challenge cu o temă centrală și ajung să conceapă și să conducă proiecte de educație non-formală în propriile școli și comunități, cu sprijinul unor profesori ambasadori. Proiectele primesc feedback și note pentru inovație, impact și eficiență.";

function H({ children }: { children: string }) {
  return <h2 className="mb-6 text-3xl font-bold text-brand-plum md:text-4xl">{children}</h2>;
}

export default function Brand() {
  return (
    <div className="bg-white text-brand-ink">
      <PageHeader title="Brand kit">Logo-uri, culori, fonturi și reguli de folosire, pentru cine vrea să scrie despre noi sau să ne preia identitatea.</PageHeader>
      <div className="mx-auto max-w-6xl space-y-20 px-6 py-16">
        <section>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <H>Descarcă tot kit-ul</H>
            <a href="/brand/thinkup-brand-kit.zip" download className="bg-brand-plum px-7 py-3 font-semibold text-white hover:bg-brand-mauve">
              Descarcă .zip (logo-uri + culori)
            </a>
          </div>
          <p className="max-w-2xl text-lg">
            Fișierele sunt PNG cu fundal transparent. Ai nevoie de un format vectorial (SVG, PDF) sau de un alt format? Scrie-ne la{" "}
            <a className="underline" href="mailto:contact@think-up.academy">contact@think-up.academy</a>.
          </p>
        </section>

        <section>
          <H>Logo</H>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {LOGOS.map((l) => (
              <figure key={l.file} className="border border-brand-plum/20">
                <div className={`${l.bg} flex h-48 items-center justify-center p-6`}>
                  <img src={`/brand/${l.file}`} alt={l.name} className="max-h-full max-w-full object-contain" />
                </div>
                <figcaption className="flex items-start justify-between gap-3 p-4">
                  <div>
                    <p className="font-semibold text-brand-plum">{l.name}</p>
                    <p className="text-sm text-brand-ink/70">{l.note}</p>
                  </div>
                  <a href={`/brand/${l.file}`} download className="shrink-0 border border-brand-plum/40 px-3 py-1 text-sm font-semibold text-brand-plum hover:bg-brand-mist">
                    PNG
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            <div>
              <h3 className="mb-3 text-xl font-semibold text-brand-plum">Reguli de folosire</h3>
              <ul className="list-inside list-disc space-y-2 text-lg">
                <li>Lasă în jurul logo-ului un spațiu liber cel puțin cât înălțimea literei „t”.</li>
                <li>Lățime minimă: 120 px pe ecran sau 30 mm la tipar pentru logo; 24 px pentru simbol.</li>
                <li>Folosește varianta albă doar pe fundal închis, iar celelalte pe fundal deschis.</li>
              </ul>
            </div>
            <div>
              <h3 className="mb-3 text-xl font-semibold text-brand-plum">Ce nu facem</h3>
              <ul className="list-inside list-disc space-y-2 text-lg">
                {DONTS.map((d) => <li key={d}>{d}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <section>
          <H>Culori</H>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {COLORS.map((c) => (
              <div key={c.hex} className="border border-brand-plum/20">
                <div style={{ background: c.hex }} className={`flex h-28 items-end p-3 font-semibold ${c.light ? "text-brand-ink" : "text-white"}`}>{c.name}</div>
                <div className="space-y-2 p-3 text-sm">
                  <p className="font-mono">{c.hex}</p>
                  <p className="font-mono text-brand-ink/70">RGB {c.rgb}</p>
                  <p className="text-brand-ink/70">{c.use}</p>
                  <CopyButton text={c.hex} label="Copiază HEX" />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <H>Fonturi</H>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="border border-brand-plum/20 p-6">
              <p className="font-heading text-4xl font-bold text-brand-plum">Poppins</p>
              <p className="mt-2 text-sm text-brand-ink/70">Titluri, în Bold. Google Fonts, gratuit.</p>
            </div>
            <div className="border border-brand-plum/20 p-6">
              <p className="text-4xl font-medium text-brand-plum">Inter</p>
              <p className="mt-2 text-sm text-brand-ink/70">Text, în Regular și Medium. Google Fonts, gratuit.</p>
            </div>
            <div className="border border-brand-plum/20 p-6">
              <p className="font-serif text-4xl italic text-brand-plum">Playfair Display</p>
              <p className="mt-2 text-sm text-brand-ink/70">Accent, în Italic, doar pentru câteva cuvinte dintr-un titlu.</p>
            </div>
          </div>
        </section>

        <section>
          <H>Cum vorbim</H>
          <ul className="list-inside list-disc space-y-2 text-lg">
            <li>Direct și simplu, la persoana a doua singular: „tu”, nu „dumneavoastră”.</li>
            <li>Punem elevii în centru: ei au ideile, noi îi ajutăm să le ducă la capăt.</li>
            <li>Scriem cu diacritice și evităm jargonul.</li>
            <li>Sloganul nostru: <em className="font-serif">Liderii de mâine, din liceele de azi.</em></li>
          </ul>
        </section>

        <section>
          <H>Texte gata de folosit</H>
          <div className="space-y-6">
            {[{ t: "Descriere scurtă", v: SHORT }, { t: "Descriere completă", v: LONG }].map((b) => (
              <div key={b.t} className="border border-brand-plum/20 p-6">
                <div className="mb-3 flex items-center justify-between gap-4">
                  <h3 className="font-semibold text-brand-plum">{b.t}</h3>
                  <CopyButton text={b.v} />
                </div>
                <p className="text-lg leading-relaxed">{b.v}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-lg">
            Povestea completă o găsești la <Link className="underline" to="/despre">Despre ThinkUp</Link>. Pentru presă sau parteneriate, vezi <Link className="underline" to="/contact">Contact</Link>.
          </p>
        </section>
      </div>
    </div>
  );
}
