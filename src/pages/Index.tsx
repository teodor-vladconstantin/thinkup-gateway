import PartnerLogos from "@/components/PartnerLogos";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import Beam from "@/components/Beam";
import Words from "@/components/Words";
import PinnedYear from "@/components/PinnedYear";
import RomaniaMap from "@/components/RomaniaMap";
import ImpactStats from "@/components/ImpactStats";
import ProjectCards from "@/components/ProjectCards";
import { supabase } from "@/integrations/supabase/client";

export default function Index() {
  const { data: partners } = useQuery({
    queryKey: ["partners-home"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("partners")
        .select("id, name, logo_url")
        .eq("visible", true)
        .order("order_index", { ascending: true });
      if (error) throw error;
      return data ?? [];
    },
  });

  return (
    <div className="bg-white text-brand-ink">
      <section className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-brand-plum pb-16 pt-36 text-white md:pb-24 md:pt-44">
        <div aria-hidden className="wave-drift absolute inset-0 bg-[url('/waves.svg')] bg-cover" />
        <p className="rise-in relative mx-auto mb-8 w-full max-w-6xl px-6 text-sm font-semibold uppercase tracking-widest text-white/70">
          Liderii de mâine, din liceele de azi
        </p>
        <div className="beam-in relative">
          <Beam>
            <h1 className="text-balance text-4xl font-bold leading-[1.15] text-brand-plum md:text-6xl">
              <Words text="Elevii au idei. Noi îi ajutăm să le ducă la capăt." />
            </h1>
          </Beam>
        </div>
        <div style={{ animationDelay: "1.5s" }} className="rise-in relative mx-auto mt-16 flex max-w-6xl flex-col gap-8 px-6 md:flex-row md:items-end md:justify-between">
          <p className="max-w-xl text-lg leading-relaxed">
            ThinkUp Academy sprijină elevii de liceu să conceapă și să conducă proiecte de educație non-formală în școlile și
            comunitățile lor.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/join-us" className="bg-white px-7 py-3 font-semibold text-brand-plum hover:bg-brand-mist">Înscrie-te</Link>
            <Link to="/partners" className="border-2 border-white px-7 py-3 font-semibold hover:bg-white hover:text-brand-plum">Devino partener</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-20 text-brand-plum md:grid md:grid-cols-[1fr_1.3fr] md:items-center md:gap-16">
        <div className="mb-10 md:mb-0">
          <h2 className="text-3xl font-bold md:text-5xl">Ce au făcut ambasadorii până acum</h2>
          <Link to="/impact" className="mt-6 inline-block font-semibold underline underline-offset-4">Cum calculăm cifrele</Link>
        </div>
        <ImpactStats />
      </section>

      <PinnedYear />

      <section className="relative flex min-h-screen items-center overflow-hidden bg-brand-plum bg-[url('/waves.svg')] bg-cover py-20 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 md:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="text-3xl font-bold md:text-5xl">În 12 județe, de la Suceava la Dolj</h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed">Liceele partenere sunt în orașe mari și în orașe mici. Fiecare proiect pornește de la un elev din liceul lui.</p>
          </div>
          <RomaniaMap dark />
        </div>
      </section>

      <section className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-20">
        <h2 className="mb-10 text-3xl font-bold text-brand-plum md:text-5xl">Trei proiecte din licee</h2>
        <ProjectCards />
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-3xl font-bold text-brand-plum md:text-5xl">Urmărește-ne pe Instagram</h2>
        <a href="https://www.instagram.com/thinkup.academy/" target="_blank" rel="noopener noreferrer" className="mt-4 inline-block font-semibold text-brand-plum underline underline-offset-4">@thinkup.academy</a>
        <iframe
          src="https://www.instagram.com/thinkup.academy/embed"
          title="Instagram ThinkUp Academy"
          loading="lazy"
          className="mx-auto mt-10 h-[580px] w-full max-w-lg border-0"
        />
      </section>

      {!!partners?.length && (
        <section className="flex min-h-[60vh] items-center bg-brand-mist py-16">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="mb-8 text-2xl font-semibold text-brand-plum">Lucrăm alături de</h2>
            <PartnerLogos partners={partners} marquee />
          </div>
        </section>
      )}

      <section className="flex min-h-screen items-center bg-brand-plum bg-[url('/waves.svg')] bg-cover py-20 text-white">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="max-w-3xl text-3xl font-bold md:text-5xl">Vrei să susții următorul challenge?</h2>
          <Link to="/contact?tip=sponsorship" className="mt-8 inline-block bg-brand-lilac px-7 py-3 font-semibold text-brand-ink hover:bg-white">
            Vorbește cu noi
          </Link>
        </div>
      </section>
    </div>
  );
}
