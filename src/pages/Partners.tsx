import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Loader2, ExternalLink } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";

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
    <div className="min-h-screen bg-[#1a0b2e] flex flex-col pt-32 pb-16 px-4 font-sans text-white">
      <div className="container mx-auto max-w-6xl space-y-12 text-center">
        
        <div className="space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            <span className="font-serif italic text-purple-300">Parteneriate</span>
          </h1>
          <p className="text-xl text-purple-100/70 leading-relaxed font-light max-w-2xl mx-auto">
            Susține elevii care duc proiecte la capăt în liceele lor.
          </p>
        </div>

        <div className="grid gap-6 text-left md:grid-cols-2">
          {WAYS.map((way) => (
            <article key={way.tip} className="flex flex-col rounded-xl bg-white p-8 text-slate-700">
              <h2 className="text-xl font-bold text-slate-900">{way.title}</h2>
              <ul className="mt-4 flex-1 list-disc space-y-2 pl-5">
                {way.benefits.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>
              <Link to={`/contact?tip=${way.tip}`} className="mt-6 font-semibold text-purple-700 underline-offset-4 hover:underline">
                Scrie-ne
              </Link>
            </article>
          ))}
        </div>
        <p className="text-sm text-purple-200/70">
          Sponsorii nu primesc date personale ale elevilor. Temele propuse sunt aprobate de ThinkUp.
        </p>

        <h2 className="pt-8 text-2xl font-bold">Partenerii noștri</h2>

        {loading ? (
          <div className="flex justify-center items-center py-24">
            <Loader2 className="h-10 w-10 animate-spin text-purple-400" />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {partners.length > 0 ? (
              partners.map((partner) => (
                <a 
                  key={partner.id} 
                  href={partner.website_url || "#"} 
                  target={partner.website_url ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  className="group block h-full"
                >
                  <Card className="bg-white border-0 overflow-hidden hover:translate-y-[-4px] transition-all duration-300 h-48 flex items-center justify-center relative shadow-lg rounded-xl">
                    <CardContent className="p-6 flex items-center justify-center w-full h-full">
                      {partner.logo_url ? (
                        <img 
                          src={partner.logo_url} 
                          alt={partner.name} 
                          className="max-h-24 max-w-full object-contain grayscale group-hover:grayscale-0 transition-all duration-500 opacity-70 group-hover:opacity-100"
                        />
                      ) : (
                        <span className="text-xl font-bold text-slate-700 font-serif italic text-center">
                          {partner.name}
                        </span>
                      )}
                      {partner.website_url && (
                        <ExternalLink className="absolute top-3 right-3 w-4 h-4 text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                      )}
                    </CardContent>
                  </Card>
                </a>
              ))
            ) : (
              <div className="col-span-full py-20 text-purple-200/40 text-lg">
                Lista de parteneri va apărea aici.
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
