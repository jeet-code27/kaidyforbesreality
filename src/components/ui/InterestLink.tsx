"use client"

import { ButtonLink, type ButtonLinkProps } from "@/components/ui/Button"
import { selectInterest } from "@/lib/interest"

/** A button that jumps to the contact form with "I'm looking to" already set. */
export function InterestLink({ interest, ...props }: ButtonLinkProps & { interest: string }) {
  return <ButtonLink href="#contact" {...props} onClick={() => selectInterest(interest)} />
}
