import Link from "next/link"
import { Mail, MapPin } from "lucide-react"
import Image from "next/image"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/team", label: "Our Team" },
  { href: "/donate", label: "Donate" },
  { href: "/contact", label: "Contact" },
]

const programs = [
  "Alternative Proteins",
  "Community Development",
  "Policy Advocacy",
  "Research",
  "Public Health",
  "Animal Welfare Advocacy",
  "Environmental Sustainability",
]

const socials = [
  { href: "https://www.linkedin.com/company/ethicaltransformationimpact", label: "LinkedIn",    d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" },
  // { href: "#", label: "Twitter / X", d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
  // { href: "#", label: "Instagram",   d: "M7 2a5 5 0 0 0-5 5v10a5 5 0 0 0 5 5h10a5 5 0 0 0 5-5V7a5 5 0 0 0-5-5H7zm5 5a5 5 0 1 1 0 10A5 5 0 0 1 12 7zm6.5-.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" },
  { href: "https://www.facebook.com/share/18Dt5xdPtK/?mibextid=wwXIfr", label: "Facebook",    d: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" },
]

export default function Footer() {
  return (
    <footer className="bg-[#0f1f10] text-white">

      {/* Main grid */}
      <div className="mx-auto max-w-7xl px-6 md:px-12 py-20 grid grid-cols-1 md:grid-cols-4 gap-12">

        {/* Brand — takes 2 cols on md */}
        <div className="md:col-span-2 flex flex-col gap-5">
          <Link href="/" className="flex items-center gap-2.5 w-fit">
            <Image src="/ethical-logo.png" alt="Green Earth Logo" width={150} height={150} className="rounded-full" />
          </Link>

          <p className="text-white/50 text-sm leading-relaxed max-w-sm">
            A just and sustainable change for people, animals, and planet — through ethical food systems, agroecology, and community empowerment.
          </p>

          {/* Contact info */}
          <div className="flex flex-col gap-2 pt-2">
            <div className="flex items-center gap-2 text-white/40 text-sm">
              <Mail className="w-4 h-4 shrink-0" />
              <span>info@ethicaltransformationsimpact.org</span>
            </div>
            <div className="flex items-center gap-2 text-white/40 text-sm">
              <MapPin className="w-4 h-4 shrink-0" />
              <span>Tharaka Nithi County, Kenya</span>
            </div>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-3 pt-2">
            {socials.map(({ d, href, label }) => (
              <Link
                key={label}
                href={href}
                aria-label={label}
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-[#4F8A4C] flex items-center justify-center text-white/60 hover:text-white transition-colors duration-200"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d={d} />
                </svg>
              </Link>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div className="flex flex-col gap-4">
          <p className="text-white text-sm font-semibold uppercase tracking-[0.12em]">Pages</p>
          <div className="w-8 h-px bg-[#4F8A4C] mb-1" />
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-white/45 hover:text-white text-sm transition-colors duration-200"
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Programs */}
        <div className="flex flex-col gap-4">
          <p className="text-white text-sm font-semibold uppercase tracking-[0.12em]">Programs</p>
          <div className="w-8 h-px bg-[#4F8A4C] mb-1" />
          {programs.map((p) => (
            <span key={p} className="text-white/45 text-sm">{p}</span>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="mx-auto max-w-7xl px-6 md:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/25 text-xs">
            &copy; {new Date().getFullYear()} Ethical Transformation Impact. All rights reserved.
          </p>
          <p className="text-white/20 text-xs">Built with purpose. Product of <a href="https://konnectstudio.co.ke"></a></p>
        </div>
      </div>

    </footer>
  )
}
