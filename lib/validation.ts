// Shared between client and server so both sides reject the exact same
// formats. Requires a non-whitespace local part, a domain with at least one
// dot, and an alphabetic extension of 2+ characters.
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email);
}

// Minimum length for a first name once trimmed — short enough to allow
// legitimate short names, long enough to reject stray single-character input.
export const MIN_FIRST_NAME_LENGTH = 2;

export function isValidFirstName(firstName: string): boolean {
  return firstName.trim().length >= MIN_FIRST_NAME_LENGTH;
}

// Providers we check user input against for likely typos (e.g. "gail.com"
// -> "gmail.com"). Kept short and specific to well-known providers: a false
// positive here would "correct" someone's legitimate, less common domain.
const COMMON_EMAIL_DOMAINS = [
  "gmail.com",
  "hotmail.com",
  "outlook.com",
  "yahoo.com",
  "icloud.com",
  "yandex.com",
] as const;

// A typo is at most this many single-character edits away from a known
// domain. 2 catches both single-letter slips (gail.com) and adjacent-letter
// transpositions (gmial.com, which costs 2 under plain Levenshtein) without
// reaching far enough to misfire on an unrelated short domain.
const TYPO_DISTANCE_THRESHOLD = 2;

function levenshteinDistance(a: string, b: string): number {
  const rows = a.length + 1;
  const cols = b.length + 1;
  const distances: number[][] = Array.from({ length: rows }, () =>
    new Array<number>(cols).fill(0),
  );

  for (let i = 0; i < rows; i++) {
    distances[i][0] = i;
  }
  for (let j = 0; j < cols; j++) {
    distances[0][j] = j;
  }

  for (let i = 1; i < rows; i++) {
    for (let j = 1; j < cols; j++) {
      const substitutionCost = a[i - 1] === b[j - 1] ? 0 : 1;
      distances[i][j] = Math.min(
        distances[i - 1][j] + 1, // deletion
        distances[i][j - 1] + 1, // insertion
        distances[i - 1][j - 1] + substitutionCost, // substitution
      );
    }
  }

  return distances[rows - 1][cols - 1];
}

// Suggests a corrected address when the domain looks like a near-miss typo
// of a common provider. Returns null when the domain already matches a known
// provider exactly, or isn't close enough to one to be a confident typo
// (e.g. a legitimate company domain) rather than false-correcting it.
export function suggestEmailCorrection(email: string): string | null {
  const trimmed = email.trim();
  const atIndex = trimmed.lastIndexOf("@");
  if (atIndex === -1 || atIndex === trimmed.length - 1) {
    return null;
  }

  const localPart = trimmed.slice(0, atIndex);
  const domain = trimmed.slice(atIndex + 1).toLowerCase();

  if (
    (COMMON_EMAIL_DOMAINS as readonly string[]).includes(domain)
  ) {
    return null;
  }

  let closestDomain: string | null = null;
  let closestDistance = Infinity;

  for (const candidate of COMMON_EMAIL_DOMAINS) {
    const distance = levenshteinDistance(domain, candidate);
    if (distance < closestDistance) {
      closestDistance = distance;
      closestDomain = candidate;
    }
  }

  if (!closestDomain || closestDistance > TYPO_DISTANCE_THRESHOLD) {
    return null;
  }

  return `${localPart}@${closestDomain}`;
}
