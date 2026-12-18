const PRESS = [
  {
    outlet: "Adevărul",
    logo: "/press/adevarul.svg",
    title: "Liceanul care a organizat o conferință internațională. Va pune bazele unei academii unice în România",
    href: "https://adevarul.ro/locale/cluj-napoca/liceanul-organizat-conferinta-internationala-vorbit-iohannis-ciolos-boc-pune-bazele-academii-unice-romania-1_5db183e6892c0bb0c6df87ba/index.html",
  },
  {
    outlet: "Cluj24",
    logo: "/press/cluj24-header.jpg",
    title: "„ThinkUp Academy”, prima academie din Europa creată de elevi pentru elevi la Cluj",
    href: "https://cluj24.ro/thinkup-academy-prima-academie-din-europa-creata-de-elevi-pentru-elevi-la-cluj-12607.html",
  },
  {
    outlet: "România Pozitivă",
    logo: "/press/romania-pozitiva.png",
    title: "ThinkUp Academy își deschide ușile pentru noi elevi!",
    href: "https://www.romaniapozitiva.ro/implica-te/thinkup-academy-isi-deschide-usile-pentru-noi-elevi/",
  },
  {
    outlet: "Monitorul de Cluj",
    logo: "/press/monitorul-de-cluj.webp",
    title: "Erik Birinyi, liceanul care scoate în evidență nevoile elevilor",
    href: "https://www.monitorulcj.ro/actualitate/77161-erik-birinyi-liceanul-care-scoate-in-evidenta-nevoile-elevilor-care-sunt-realizarile-tanarului-pana-la-17-ani",
  },
];

export default function PressMentions({ heading = "Au scris despre noi" }: { heading?: string }) {
  return (
    <section className="bg-white py-20 text-brand-plum" aria-label={heading}>
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-10 text-3xl font-bold md:text-5xl">{heading}</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PRESS.map((p) => (
            <a
              key={p.href}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col border border-brand-plum/20 hover:border-brand-plum"
            >
              <div className="flex h-28 items-center justify-center bg-white p-6">
                <img src={p.logo} alt={p.outlet} loading="lazy" className="max-h-full max-w-full object-contain" />
              </div>
              <div className="flex flex-1 flex-col justify-between gap-4 border-t border-brand-plum/20 p-5">
                <p className="text-lg font-semibold leading-snug text-brand-ink">{p.title}</p>
                <span className="font-semibold underline underline-offset-4 group-hover:text-brand-mauve">Citește articolul ↗</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
