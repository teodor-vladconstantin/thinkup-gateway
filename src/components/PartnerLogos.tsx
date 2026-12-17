type Partner = { id: string; name: string; logo_url: string | null; website_url?: string | null };

export default function PartnerLogos({ partners }: { partners: Partner[] }) {
  return (
    <ul className="flex flex-wrap items-center gap-x-14 gap-y-8">
      {partners.map((partner) => {
        const mark = partner.logo_url ? (
          <img src={partner.logo_url} alt={partner.name} className="h-16 w-auto object-contain mix-blend-multiply" />
        ) : (
          <span className="font-semibold">{partner.name}</span>
        );
        return (
          <li key={partner.id}>
            {partner.website_url ? (
              <a href={partner.website_url} target="_blank" rel="noopener noreferrer">{mark}</a>
            ) : (
              mark
            )}
          </li>
        );
      })}
    </ul>
  );
}
