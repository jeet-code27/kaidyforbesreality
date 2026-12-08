import Link from "next/link"
import { cn } from "@/lib/utils"
import { FORM_CONSENT } from "@/data/legal"

/** Contact consent shown under every lead form, linking to the Privacy Policy and Terms. */
export function FormConsent({ className }: { className?: string }) {
  return (
    <p className={cn("text-xs leading-relaxed text-muted-foreground", className)}>
      {FORM_CONSENT} See our{" "}
      <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-navy">
        Privacy Policy
      </Link>{" "}
      and{" "}
      <Link href="/terms" className="underline underline-offset-2 hover:text-navy">
        Terms
      </Link>
      .
    </p>
  )
}
