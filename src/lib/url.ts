/** A site-relative path with the configured base path in front. */
export function url(path = "/"): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const clean = path.replace(/^\//, "");
  return `${base}/${clean}`;
}

export const CONTACT_EMAIL = "byron@icode.net";
export const mailto = (subject = "A first conversation") =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
