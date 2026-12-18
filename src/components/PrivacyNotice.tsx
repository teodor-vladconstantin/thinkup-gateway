import { Link } from "react-router-dom";

export default function PrivacyNotice() {
  return (
    <p className="text-sm leading-relaxed text-brand-ink/70">
      Trimițând formularul, confirmi că ai citit <Link to="/privacy" className="underline">Politica de confidențialitate</Link> și că accepți{" "}
      <Link to="/terms" className="underline">Termenii și condițiile</Link>. Dacă ai sub 16 ani, ai acordul părintelui sau al reprezentantului tău legal.
    </p>
  );
}
