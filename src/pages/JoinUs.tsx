import PageHeader from '@/components/PageHeader';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { fetchPublishedCampaigns } from '@/lib/recruitment';
import { campaignTypeLabels } from '@/types/recruitment';

export default function JoinUs() {
  const { data: campaigns, isLoading } = useQuery({
    queryKey: ['published-campaigns'],
    queryFn: fetchPublishedCampaigns,
  });

  return (
    <div className="bg-white text-brand-ink">
      <PageHeader title="Alătură-te Academiei">Alege campania de recrutare la care vrei să aplici.</PageHeader>
      <div className="mx-auto max-w-6xl px-6 py-20">
        {isLoading ? (
          <p>Se încarcă...</p>
        ) : !campaigns?.length ? (
          <>
            <p className="mb-8 max-w-2xl text-xl leading-relaxed">
              Nu există recrutări deschise momentan. Scrie-ne și îți răspundem când se deschide următoarea.
            </p>
            <Link to="/contact?tip=volunteering" className="inline-block bg-brand-plum px-7 py-3 font-semibold text-white hover:bg-brand-ink">Scrie-ne</Link>
          </>
        ) : (
          campaigns.map((campaign) => (
            <article key={campaign.id} className="grid items-start gap-x-10 gap-y-4 border-t-2 border-brand-plum py-10 md:grid-cols-[1fr_1.3fr_auto]">
              <div>
                <h2 className="text-2xl font-semibold text-brand-plum">{campaign.title}</h2>
                <p className="mt-1 text-brand-ink/70">{campaignTypeLabels[campaign.type]}</p>
              </div>
              <p className="text-lg leading-relaxed">{campaign.description}</p>
              <Link to={`/aplica/${campaign.slug}`} className="inline-block bg-brand-plum px-7 py-3 font-semibold text-white hover:bg-brand-ink">Aplică acum</Link>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
