/** Spam protection for the contact form – shared by the client form and the API route. */

/** Hidden field that people never see and bots tend to fill. Name chosen so browsers do not autofill it. */
export const HONEYPOT_FIELD = "nadimak";

/** Submissions faster than this after the form mounted are treated as bots. Do not raise above ~3 s. */
export const MIN_FILL_MS = 3000;

/** Upper bound for the raw request body (bytes). A real enquiry is a few KB at most. */
export const MAX_BODY_BYTES = 20_000;

export const EVENT_TYPES = [
  "vjencanje",
  "rodendan",
  "korporativni",
  "djevojacka-momacka",
  "klub",
  "privatna-zabava",
  "ostalo",
] as const;
