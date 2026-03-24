"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, useEffect } from "react"
import { Menu, X, Leaf } from "lucide-react"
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
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      scrolled
        ? "bg-white/95 backdrop-blur shadow-sm border-b border-gray-100"
        : "bg-transparent"
    )}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-12 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <Image src="/ethical-logo.png" alt="Green Earth Logo" width={150} height={150} className="rounded-full" />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "text-sm font-medium transition-colors",
                pathname === l.href
                  ? scrolled ? "text-[#4F8A4C] font-semibold" : "text-white font-semibold"
                  : scrolled ? "text-[#696969] hover:text-[#191919]" : "text-white/70 hover:text-white"
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button asChild
            className={cn(
              "rounded-full px-6 h-10 text-sm font-semibold transition-all",
              scrolled
                ? "bg-[#4F8A4C] hover:bg-[#3a6b38] text-white"
                : "bg-white/20 hover:bg-white/30 text-white border border-white/30"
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
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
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
