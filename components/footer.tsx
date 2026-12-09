import Link from "next/link"
import { ArrowUpRight, Mail, MapPin } from "lucide-react"
import Image from "next/image"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/team", label: "Our Team" },
  { href: "/donate", label: "Donate" },
  { href: "/contact", label: "Contact" },
]

const programs = [
  "Alternative Proteins",
  "Educational Initiatives",
  "Research",
  "Policy Advocacy",
  "Community Development",
  "Public Health",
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
    <footer className="relative overflow-hidden bg-[#0f1f10] text-white">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#6db96a]/70 to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full border border-white/[0.04]" />

      <div className="relative mx-auto px-5 py-16 sm:px-6 md:px-[7vw] md:py-20">
        <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
          <div className="flex flex-col gap-6 md:col-span-2 lg:col-span-1 lg:pr-8">
            <div className="flex items-center gap-4">
              <Link
                href="/"
                aria-label="Ethical Transformation Impact home"
                className="shrink-0 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6db96a]"
              >
                <Image
                  src="/ethical-logo.webp"
                  alt="Green Earth Logo"
                  width={80}
                  height={80}
                  sizes="80px"
                  className="rounded-full ring-1 ring-white/10"
                />
              </Link>
              <p className="font-[family-name:var(--font-heading)] text-lg font-semibold leading-snug text-white sm:text-xl">
                Ethical Transformation<br />Impact
              </p>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-white/55">
              A just and sustainable change for people, animals and the planet — through ethical food systems, agroecology, and community empowerment.
            </p>

            <div className="flex flex-col gap-3">
              <a
                href="mailto:info@ethicaltransformationsimpact.org"
                className="group flex w-fit max-w-full items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 text-sm text-white/60 transition-colors hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#4F8A4C]/20 text-[#8fc58c]">
                  <Mail className="h-4 w-4" />
                </span>
                <span className="min-w-0 break-words pt-1">info@ethicaltransformationsimpact.org</span>
              </a>
              <div className="flex w-fit max-w-full items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 text-sm text-white/60">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#4F8A4C]/20 text-[#8fc58c]">
                  <MapPin className="h-4 w-4" />
                </span>
                <span className="pt-1">Tharaka Nithi County, Kenya</span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-1">
              {socials.map(({ d, href, label }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/65 transition-colors duration-200 hover:border-[#4F8A4C] hover:bg-[#4F8A4C] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6db96a]"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                    <path d={d} />
                  </svg>
                </Link>
              ))}
            </div>
          </div>

          <div className="grid gap-10 md:col-span-2 sm:grid-cols-[0.7fr_1.3fr] lg:col-span-1 lg:border-l lg:border-white/10 lg:pl-10">
            <nav aria-labelledby="footer-pages-heading" className="flex flex-col gap-4">
              <h2 id="footer-pages-heading" className="text-sm font-semibold uppercase tracking-[0.14em] text-white">
                Pages
              </h2>
              <div className="h-px w-8 bg-[#4F8A4C]" />
              <div className="flex flex-col gap-3">
                {navLinks.map((link, index) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="group flex w-fit items-center gap-2 text-sm text-white/55 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6db96a]"
                  >
                    <span className="font-mono text-[10px] text-[#6db96a]/70">0{index + 1}</span>
                    {link.label}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                ))}
              </div>
            </nav>

            <div className="flex flex-col gap-4">
              <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-white">
                Programs
              </h2>
              <div className="h-px w-8 bg-[#4F8A4C]" />
              <div className="grid grid-cols-2 gap-x-5">
                {programs.map((program, index) => (
                  <span
                    key={program}
                    className="flex min-h-11 items-center justify-between gap-3 border-b border-white/10 py-2 text-xs leading-relaxed text-white/60 transition-colors hover:text-white sm:text-sm"
                  >
                    {program}
                    <span aria-hidden="true" className="shrink-0 font-mono text-[10px] tracking-wide text-[#6db96a]/70">
                      0{index + 1}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-white/35">
            &copy; {new Date().getFullYear()} Ethical Transformation Impact. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 text-xs text-white/40">
            Built with purpose. Product of
            <a
              href="https://konnectstudio.co.ke"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-white/70 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6db96a]"
            >
              Konnect Studio <ArrowUpRight className="h-3 w-3" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
