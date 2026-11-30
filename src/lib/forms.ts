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
