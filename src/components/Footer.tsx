import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-ink text-white pt-16 pb-8">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-4 col-span-1 md:col-span-1">
            <Link to="/" className="inline-block group">
              <h2 className="text-2xl font-bold tracking-tight">
                ThinkUp Academy
              </h2>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed max-w-xs">
              Liderii de mâine, din liceele de azi.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-brand-lilac">Descoperă</h3>
            <ul className="space-y-2">
              <li><Link to="/despre" className="text-white/70 hover:text-white transition-colors text-sm">Povestea ThinkUp</Link></li>
              <li><Link to="/impact" className="text-white/70 hover:text-white transition-colors text-sm">Impact</Link></li>
              <li><Link to="/departments" className="text-white/70 hover:text-white transition-colors text-sm">Departamente</Link></li>
              <li><Link to="/blog" className="text-white/70 hover:text-white transition-colors text-sm">Blog</Link></li>
              <li><Link to="/brand" className="text-white/70 hover:text-white transition-colors text-sm">Brand kit</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-brand-lilac">Implică-te</h3>
            <ul className="space-y-2">
              <li><Link to="/join-us" className="text-white/70 hover:text-white transition-colors text-sm">Înscrie-te</Link></li>
              <li><Link to="/partners" className="text-white/70 hover:text-white transition-colors text-sm">Parteneriate</Link></li>
              <li><Link to="/contribute" className="text-white/70 hover:text-white transition-colors text-sm">Contribuie</Link></li>
              <li><Link to="/contact" className="text-white/70 hover:text-white transition-colors text-sm">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
             <h3 className="font-semibold text-brand-lilac">Contact</h3>
             <div className="space-y-2 text-sm text-white/70">
                <p>Aleea Băișoara 2a</p>
                <p>Cluj-Napoca 400394, România</p>
                <p className="pt-2"><a href="tel:+40747045744" className="hover:text-white transition-colors">+40 747 045 744</a></p>
                <p><a href="mailto:contact@think-up.academy" className="hover:text-white transition-colors">contact@think-up.academy</a></p>
             </div>
             <div className="flex gap-4 pt-2">
                <a aria-label="Instagram ThinkUp Academy" href="https://www.instagram.com/thinkup.academy/" target="_blank" rel="noopener noreferrer" className="bg-white/5 p-2 rounded-full hover:bg-white/10 hover:text-brand-lilac transition-colors">
                  <Instagram className="w-4 h-4" />
                </a>
             </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/50">
            &copy; {currentYear} ThinkUp Academy. Toate drepturile rezervate.
          </p>
          <div className="flex gap-6 text-xs text-white/70">
            <Link to="/privacy" className="hover:text-white">Confidențialitate</Link>
            <Link to="/terms" className="hover:text-white">Termeni</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
