import { Link } from "react-router-dom";
import PageHeader from "@/components/PageHeader";

export default function Contribute() {
  return (
    <div className="bg-white text-brand-ink">
      <PageHeader title="Susține ThinkUp" />
      <div className="mx-auto max-w-6xl px-6 py-20">
        <p className="mb-8 max-w-2xl text-xl leading-relaxed">
          Pregătim o platformă de contribuții prin care vei putea susține direct proiectele elevilor. Până atunci, scrie-ne.
        </p>
        <Link to="/contact?tip=sponsorship" className="inline-block bg-brand-plum px-7 py-3 font-semibold text-white hover:bg-brand-ink">Vreau să ajut</Link>
      </div>
    </div>
  );
}
