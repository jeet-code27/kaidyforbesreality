import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"

/**
 * Shared frame for every public page. The admin panel lives outside this
 * (site) group, so it gets neither the site navbar nor the footer.
 */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Navbar />
      <main className="flex-1 overflow-x-clip">{children}</main>
      <Footer />
    </>
  )
}
