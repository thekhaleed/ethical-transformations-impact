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

export const metadata = {
  title: "Ethical Transformation Impact - Sustainable Change for People, Animals, and Planet",
  description: "A just and sustainable change for people, animals, and planet through ethical food systems, agroecology, and community empowerment.",
  keywords: "sustainability, agroecology, ethical food, community empowerment, nonprofit",
  authors: [{ name: "Ethical Transformation Impact" }],
  openGraph: {
    title: "Ethical Transformation Impact",
    description: "Transforming lives through sustainable agriculture and community development.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ethical Transformation Impact",
    description: "A just and sustainable change for people, animals, and planet.",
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
