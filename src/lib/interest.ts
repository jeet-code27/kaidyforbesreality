/** Lets any CTA preselect the "I'm looking to" option in the contact form. */
export const INTEREST_EVENT = "kf:interest"

export function selectInterest(interest: string) {
  window.dispatchEvent(new CustomEvent(INTEREST_EVENT, { detail: interest }))
}
