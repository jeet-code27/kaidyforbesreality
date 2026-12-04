import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | Admin · Kaidy Forbes" },
  robots: { index: false, follow: false },
}

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <>
      {/* The site's floating call button isn't useful inside the admin panel. */}
      <style>{`.kf-floating-call{display:none!important}`}</style>
      {children}
    </>
  )
}
