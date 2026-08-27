// Shared between client and server so both sides reject the exact same
// formats. Requires a non-whitespace local part, a domain with at least one
// dot, and an alphabetic extension of 2+ characters.
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email);
}
