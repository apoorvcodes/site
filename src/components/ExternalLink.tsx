import Link from "next/link"
import type { ReactNode } from "react"

/** A plain blue link, opened in a new tab. */
export default function ExternalLink({ children, href }: { children: ReactNode; href: string }) {
  return (
    <Link className="text-link underline" href={href} rel="noopener noreferrer" target="_blank">
      {children}
    </Link>
  )
}
