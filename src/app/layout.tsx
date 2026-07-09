import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Kralovec AI — Sourcing & Import from China to Europe",
  description:
    "Kralovec AI is a Poznań-based trading company that sources products across Hong Kong, Macao and mainland China, imports them into Europe, and delivers to buyers across Ukraine, Poland, Germany, France, Spain, Italy and beyond.",
  keywords:
    "import from China, China sourcing, Hong Kong sourcing, Macao, European importer, Poland trading company, Poznań, wholesale China products, Ukraine importer, Germany importer, Kralovec AI",
  openGraph: {
    title: "Kralovec AI — Sourcing & Import from China to Europe",
    description:
      "Your European partner for sourcing and importing products from China. We buy, import, clear customs and deliver across Europe.",
    url: "https://kralovec-ai.com",
    siteName: "Kralovec AI",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  )
}
