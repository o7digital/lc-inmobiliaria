export const COOKIE_CONSENT_KEY = "lc-cookie-consent";
export const COOKIE_CONSENT_EVENT = "lc-cookie-consent-change";
export type CookieConsent = "accepted" | "rejected";
export function readCookieConsent(): CookieConsent | null {
  try {
    const value = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    return value === "accepted" || value === "rejected" ? value : null;
  } catch {
    return null;
  }
}
export function saveCookieConsent(choice: CookieConsent) {
  try {
    window.localStorage.setItem(COOKIE_CONSENT_KEY, choice);
  } catch {
    // Apply this visit's choice even when browser storage is unavailable.
  }
  window.dispatchEvent(new CustomEvent(COOKIE_CONSENT_EVENT, { detail: choice }));
}
