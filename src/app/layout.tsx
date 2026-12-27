import { Analytics } from "@vercel/analytics/react"
import type { Metadata } from "next"
import type { PropsWithChildren } from "react"

import "@/styles/globals.css"
import { BASE_URL } from "@/util/constants"

export const metadata: Metadata = {
  appleWebApp: {
    title: "Apoorv Singh",
    statusBarStyle: "default",
  },
  applicationName: "Apoorv Singh",
  authors: [{ name: "Apoorv Singh", url: "https://github.com/apoorvcodes" }],
  category: "Personal Site",
  creator: "Apoorv Singh",
  description: "Apoorv Singh, speech researcher at Smallest AI, in San Francisco.",
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: ["/apple-touch-icon.png"],
  },
  keywords: ["Apoorv Singh", "apxrv", "developer", "researcher", "AI", "LLM", "speech", "full-duplex", "personal site"],
  manifest: "/site.webmanifest",
  metadataBase: new URL(BASE_URL),
  openGraph: {
    description: "Apoorv Singh, speech researcher at Smallest AI, in San Francisco.",
    siteName: "Apoorv Singh",
    title: "Apoorv Singh",
    type: "website",
    url: new URL(BASE_URL),
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Apoorv Singh" }],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@apoorv_codes",
    description: "Apoorv Singh, speech researcher at Smallest AI, in San Francisco.",
    images: ["/og.png"],
    title: "Apoorv Singh",
  },
  themeColor: "#ffffff",
  title: {
    default: "Apoorv Singh",
    template: "%s · Apoorv Singh",
  },
  viewport: {
    minimumScale: 1,
    initialScale: 1,
    width: "device-width",
  },
}

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
