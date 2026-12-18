import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { prefersReducedMotion } from "@/lib/motion";

const TARGETS = "h2, h3, p, li, img, form, blockquote, table, dl > div";

/** Tags text, lists and images inside <main> so they animate in as they scroll into view. */
export default function ScrollReveal() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const main = document.querySelector("main");
    if (!main) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("rv-in");
          else if (e.boundingClientRect.top > 0) e.target.classList.remove("rv-in"); // scrolled back up: play in reverse
        }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    const scan = () => {
      main.querySelectorAll<HTMLElement>(TARGETS).forEach((el) => {
        if (el.dataset.rv || el.closest("[data-no-rv], header, .rv")) return;
        el.dataset.rv = "1";
        const i = Array.from(el.parentElement?.children ?? []).indexOf(el);
        el.style.setProperty("--d", `${Math.min(i, 6) * 0.08}s`);
        el.classList.add(el.tagName === "H2" || el.tagName === "H3" ? "rv-h" : "rv");
        io.observe(el);
      });
    };
    scan();
    let raf = 0;
    const mo = new MutationObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(scan); });
    mo.observe(main, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); cancelAnimationFrame(raf); };
  }, [pathname]);
  return null;
}
