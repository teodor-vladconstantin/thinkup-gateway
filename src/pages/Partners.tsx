import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Loader2 } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import PartnerLogos from "@/components/PartnerLogos";
import { supabase } from "@/integrations/supabase/client";

interface Partner {
  id: string;
  name: string;
  logo_url: string | null;
  website_url: string | null;
}

const WAYS = [
  { tip: "challenge", title: "Sponsor de challenge", benefits: ["Numele și logo-ul pe ediție și pe materiale", "Propui tema challenge-ului", "Loc în juriu", "Raport de impact după ediție"] },
  { tip: "sponsorship", title: "Sponsor anual", benefits: ["Logo pe site", "Mențiune la evenimente", "Raport anual de impact"] },
  { tip: "institution", title: "Partener educațional sau în natură", benefits: ["Logo pe site", "Ateliere pentru ambasadori", "Mentorat pentru ambasadori"] },
  { tip: "media", title: "Partener media", benefits: ["Acces la poveștile proiectelor", "Contact pentru interviuri"] },
];

export default function Partners() {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPartners = async () => {
      try {
        const { data, error } = await supabase
          .from("partners")
          .select("id, name, logo_url, website_url")
          .eq("visible", true)
          .order("order_index", { ascending: true });

        if (error) {
          throw error;
        }
        setPartners(data || []);
      } catch (error) {
        console.error("Error fetching partners:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPartners();
  }, []);

  return (
    <div className="bg-white text-brand-ink">
      <PageHeader title="Parteneriate">Susține elevii care duc proiecte la capăt în liceele lor.</PageHeader>

      <section className="mx-auto max-w-6xl px-6 py-20">
        {WAYS.map((way) => (
          <article key={way.tip} className="grid gap-x-10 gap-y-4 border-t-2 border-brand-plum py-10 md:grid-cols-[1fr_1.3fr_auto]">
            <h2 className="text-2xl font-semibold text-brand-plum">{way.title}</h2>
            <ul className="space-y-2 text-lg">
              {way.benefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>
            <div>
              <Link to={`/contact?tip=${way.tip}`} className="inline-block bg-brand-plum px-7 py-3 font-semibold text-white hover:bg-brand-ink">Scrie-ne</Link>
            </div>
          </article>
        ))}
        <p className="border-t border-brand-plum/25 pt-6 text-brand-ink/70">
          Sponsorii nu primesc date personale ale elevilor. Temele propuse sunt aprobate de ThinkUp.
        </p>
      </section>

      <section className="bg-brand-mist py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-8 text-2xl font-semibold text-brand-plum">Partenerii noștri</h2>
          {loading ? (
            <Loader2 className="h-8 w-8 animate-spin text-brand-mauve" />
          ) : partners.length ? (
            <PartnerLogos partners={partners} />
          ) : (
            <p>Lista de parteneri va apărea aici.</p>
          )}
        </div>
      </section>
    </div>
  );
}
