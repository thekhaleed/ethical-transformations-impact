import { Poppins, Open_Sans } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { cn } from "@/lib/utils"

const fontHeading = Poppins({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700"],
})

const fontSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
})

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Ethical Transformation Impact - Sustainable Food Systems for People, Animals and the Planet",
  description: "Advancing food systems that are just for people, animals and the planet through plant-based solutions, agroecology, and community empowerment.",
  keywords: "sustainability, agroecology, ethical food, animal welfare, community empowerment, nonprofit",
  authors: [{ name: "Ethical Transformation Impact" }],
  openGraph: {
    title: "Ethical Transformation Impact",
    description: "Advancing just food systems for people, animals and the planet through sustainable agriculture and community development.",
    type: "website",
    siteName: "Ethical Transformation Impact",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ethical Transformation Impact",
    description: "Advancing just food systems for people, animals and the planet.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={cn("antialiased", fontHeading.variable, fontSans.variable)}>
      <body className="font-sans">
        <ThemeProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
