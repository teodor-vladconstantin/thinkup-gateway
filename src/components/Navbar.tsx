import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, BookOpen, Users, UserPlus, Mail, Handshake, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";

const leftLinks = [
  { label: "Impact", to: "/impact", icon: BarChart3 },
  { label: "Departamente", to: "/departments", icon: Users },
  { label: "Blog", to: "/blog", icon: BookOpen },
];

const rightLinks = [
  { label: "Înscrie-te", to: "/join-us", icon: UserPlus },
  { label: "Contact", to: "/contact", icon: Mail },
  { label: "Parteneriate", to: "/partners", icon: Handshake },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [open]);

  return (
    <>
      <nav
        className={cn(
          "fixed top-[var(--banner-h,0px)] z-50 w-full transition-colors",
          scrolled ? "bg-brand-plum shadow-md" : "bg-brand-plum lg:bg-transparent",
        )}
      >
        <div className="w-full h-20 flex items-center justify-between px-4 sm:px-8 max-w-6xl mx-auto">
          
          <Link to="/">
            <img src="/logos/logo-dark.png" alt="ThinkUp Academy" className="h-10 w-auto" />
          </Link>

          <div className="hidden items-center gap-7 lg:flex">
            {[...leftLinks, ...rightLinks].map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={cn(
                  "font-medium text-white",
                  l.to === "/partners" ? "bg-brand-lilac px-5 py-2 !text-brand-ink hover:bg-white" : "underline-offset-8 hover:underline",
                )}
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden relative p-3 text-white transition-all duration-300 hover:text-purple-300 hover:bg-purple-500/20 rounded-xl border border-white/10 hover:border-purple-500/30"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Închide meniul" : "Deschide meniul"}
          >
            <span className="relative block h-6 w-6">
              <Menu className={cn("h-6 w-6 absolute inset-0 transition-all duration-300", open ? "opacity-0 rotate-180 scale-75" : "opacity-100 rotate-0 scale-100")} />
              <X className={cn("h-6 w-6 absolute inset-0 transition-all duration-300", open ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-180 scale-75")} />
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu - OUTSIDE nav */}
      {open && (
        <>
          <div className="lg:hidden fixed inset-0 z-40 bg-black/40" onClick={() => setOpen(false)} />
          <div className="lg:hidden fixed inset-0 z-50 bg-brand-plum overflow-y-auto overflow-x-hidden p-4 no-scrollbar">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img src="/logos/logo-dark.png" alt="ThinkUp Logo" className="h-8 max-w-full" />
                <span className="text-white font-bold">ThinkUp</span>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Închide meniul" className="p-2 rounded-lg bg-white/10 text-white hover:bg-white/20">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-2">
              {[...leftLinks, ...rightLinks].map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block px-4 py-3 rounded-lg transition-all duration-200",
                    l.to === "/partners"
                      ? "bg-brand-mauve text-white"
                      : "text-white bg-white/5 hover:bg-purple-500/20"
                  )}
                >
                  {l.label}
                </Link>
              ))}
            </div>

            <div className="mt-6 border-t border-white/10 pt-4 text-center text-xs text-white/60">
              Liderii de mâine, din liceele de azi
            </div>
          </div>
        </>
      )}
    </>
  );
}

