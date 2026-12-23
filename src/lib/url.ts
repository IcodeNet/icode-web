/** A site-relative path with the configured base path in front. */
export function url(path = "/"): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const clean = path.replace(/^\//, "");
  return `${base}/${clean}`;
}

/**
 * The contact page with a ?from= tag naming the page the link is on, so the
 * enquiry says where it came from (see src/lib/forms.ts). Tags are short and
 * stable: letters, digits and hyphens, such as "home" or "ai-assurance".
 */
export const contactFrom = (from: string) => url(`/contact/?from=${from}`);

/** The tag for a page: the last part of its path, or "home" for the home page. */
export function pageTag(pathname: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const rest = pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  const parts = rest.split("/").filter(Boolean);
  return parts.length ? parts[parts.length - 1] : "home";
}

export const CONTACT_EMAIL = "byron@icode.net";
export const mailto = (subject = "About a project") =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
