import { Link } from "react-router-dom";
import PageHeader from "@/components/PageHeader";

const NotFound = () => (
  <div className="bg-white text-brand-ink">
    <PageHeader title="Pagină negăsită" />
    <div className="mx-auto max-w-6xl px-6 py-20">
      <p className="mb-8 text-xl">Pagina căutată nu există sau a fost mutată.</p>
      <Link to="/" className="inline-block bg-brand-plum px-7 py-3 font-semibold text-white hover:bg-brand-ink">Înapoi acasă</Link>
    </div>
  </div>
);

export default NotFound;
