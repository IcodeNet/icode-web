// The contact form, sent through Web3Forms (https://web3forms.com).
//
// WEB3FORMS_KEY is a PUBLIC form key, not a secret. Web3Forms keys are meant
// to sit in page HTML: the key only lets a page send messages to the inbox
// configured inside Web3Forms. It is committed on purpose (see AGENTS.md).
// Set PUBLIC_WEB3FORMS_KEY at build time to use a different key.
export const WEB3FORMS_PUBLIC_KEY = "7c8d0417-5c8b-47c9-b17a-f5f0e0b11e40";
export const WEB3FORMS_KEY: string = import.meta.env.PUBLIC_WEB3FORMS_KEY || WEB3FORMS_PUBLIC_KEY;
export const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
export const FORM_SUBJECT = "New enquiry from icode.net";
export const FORM_FROM_NAME = "iCode.net website";

// What we promise on /contact/ and /contact/thanks/. Byron set the reply time
// on 23 Dec 2026 (HQ website plan, change W4).
export const REPLY_TIME = "We reply within 2 working days.";
export const CALL_OFFER = "Prefer a call? Say so and suggest two times.";

// Where an enquiry came from, sent with the form as the hidden field
// "enquiry_source" and put in the email subject. It is read only from what the
// page already has: the ?from= tag in the contact link, and document.referrer
// when that is a page on this site. No cookie, no tracking script, nothing
// stored. Another site's address is never sent.
export const SOURCE_FIELD = "enquiry_source";
const TAG = /^[A-Za-z0-9-]{1,40}$/;
const PATH = /^\/[A-Za-z0-9\/-]{0,100}$/;

/** A short tag of letters, digits and hyphens, or "" for anything else. */
export function cleanTag(value: string | null | undefined): string {
  const tag = (value ?? "").trim();
  return TAG.test(tag) ? tag.toLowerCase() : "";
}

/** The path of a same-site referrer (no query or fragment), or "" when there is none, it is another site, or it is the contact page itself. */
export function cleanReferrerPath(referrer: string, origin: string): string {
  if (!referrer) return "";
  let ref: URL;
  try {
    ref = new URL(referrer);
  } catch {
    return "";
  }
  if (ref.origin !== origin) return "";
  const path = ref.pathname;
  if (!PATH.test(path) || /\/contact(\/|$)/.test(path)) return "";
  return path;
}

/** The hidden field's value and the email subject for a page and tag (either may be ""). */
export function enquirySource(path: string, tag: string): { source: string; subject: string } {
  const parts = [path && `page ${path}`, tag && `link tag ${tag}`].filter(Boolean);
  const where = path || "icode.net";
  return {
    source: parts.join(", "),
    subject: path || tag ? `Enquiry from ${where}${tag ? ` (${tag})` : ""}` : FORM_SUBJECT,
  };
}
