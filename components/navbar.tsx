"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import Image from "next/image"

const links = [
  { href: "/", label: "Home" },
  { href: "/team", label: "Our Team" },
  { href: "/#programs", label: "Our Programs" },
  { href: "/contact", label: "Contact" },
]

export default function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className={cn(
      "fixed inset-x-0 top-0 z-50 transition-all duration-300",
      scrolled ? "bg-white/95 shadow-sm backdrop-blur" : "bg-transparent"
    )}>
      <div className={cn(
        "mx-auto mt-6 flex w-[calc(100%-2rem)] max-w-7xl items-center justify-between rounded-full border px-5 py-4 transition-all md:w-[86vw] md:max-w-none md:px-7",
        scrolled
          ? "border-transparent bg-transparent"
          : "border-white/15 bg-[#11170f]/35 backdrop-blur-md"
      )}>
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <Image src="/ethical-logo.webp" alt="Green Earth Logo" width={150} height={62} sizes="150px" className="h-12 w-auto object-contain" />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "rounded-full px-5 py-2 text-base font-medium transition-colors",
                pathname === l.href
                  ? scrolled
                    ? "font-semibold text-[#4F8A4C]"
                    : "bg-white text-[#343817] font-semibold"
                  : scrolled
                    ? "text-[#696969] hover:text-[#191919]"
                    : "text-white/75 hover:text-white"
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button asChild
            className={cn(
              "h-11 rounded-full px-6 text-base font-semibold transition-all",
              scrolled
                ? "bg-[#4F8A4C] hover:bg-[#3a6b38] text-white"
                : "border border-white/40 bg-white text-[#343817] hover:bg-white/90"
            )}>
            <Link href="/donate">Donate Now</Link>
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          className={cn("md:hidden", scrolled ? "text-[#191919]" : "text-white")}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-6 flex flex-col gap-5 shadow-lg">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={cn(
                "text-sm font-medium",
                pathname === l.href ? "text-[#4F8A4C] font-semibold" : "text-[#696969]"
              )}
            >
              {l.label}
            </Link>
          ))}
          <Button asChild className="bg-[#4F8A4C] hover:bg-[#3a6b38] text-white rounded-full w-full">
            <Link href="/donate" onClick={() => setOpen(false)}>Donate Now</Link>
          </Button>
        </div>
      )}
    </header>
  )
}
