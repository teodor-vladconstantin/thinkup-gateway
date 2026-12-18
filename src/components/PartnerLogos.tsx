type Partner = { id: string; name: string; logo_url: string | null; website_url?: string | null };

function Mark({ partner }: { partner: Partner }) {
  const mark = partner.logo_url ? (
    <img src={partner.logo_url} alt={partner.name} className="h-16 w-auto object-contain mix-blend-multiply" />
  ) : (
    <span className="font-semibold">{partner.name}</span>
  );
  return partner.website_url ? (
    <a href={partner.website_url} target="_blank" rel="noopener noreferrer">{mark}</a>
  ) : (
    mark
  );
}

export default function PartnerLogos({ partners, marquee }: { partners: Partner[]; marquee?: boolean }) {
  if (marquee) {
    // The row is repeated so it always fills the width; half of it scrolls past, then the loop restarts.
    const row = Array.from({ length: 3 }, () => partners).flat();
    return (
      <div className="marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="marquee-track flex w-max">
          {[0, 1].map((half) => (
            <ul key={half} aria-hidden={half === 1} className="flex shrink-0 items-center gap-14 pr-14">
              {row.map((partner, i) => (
                <li key={i}><Mark partner={partner} /></li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    );
  }
  return (
    <ul className="flex flex-wrap items-center gap-x-14 gap-y-8">
      {partners.map((partner) => (
        <li key={partner.id}><Mark partner={partner} /></li>
      ))}
    </ul>
  );
}
