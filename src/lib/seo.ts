const SITE = "https://www.think-up.academy";
const NAME = "ThinkUp Academy";
export const DEFAULT_DESCRIPTION =
  "ThinkUp Academy sprijină elevii de liceu să conceapă și să conducă proiecte de educație non-formală în școlile și comunitățile lor.";

function setMeta(attr: "name" | "property", key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
}

// SPA: Google renders JS, so per-page title/description/canonical are set at runtime.
export function setSeo(title?: string, description?: string) {
  const fullTitle = title ? `${title} | ${NAME}` : `${NAME}: Liderii de mâine, din liceele de azi`;
  const desc = description?.trim() || DEFAULT_DESCRIPTION;
  const url = SITE + window.location.pathname.replace(/\/$/, "");
  document.title = fullTitle;
  setMeta("name", "description", desc);
  setMeta("property", "og:title", fullTitle);
  setMeta("property", "og:description", desc);
  setMeta("property", "og:url", url);
  setMeta("name", "twitter:title", fullTitle);
  setMeta("name", "twitter:description", desc);
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.rel = "canonical";
    document.head.appendChild(link);
  }
  link.href = url;
}
