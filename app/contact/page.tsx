"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Mail, MapPin, Phone, ArrowRight, CheckCircle2 } from "lucide-react"

const contactInfo = [
  { icon: Mail,    label: "Email",   value: "info@ethicaltransformationsimpact.org",        sub: "We reply within 24 hours" },
  { icon: Phone,   label: "Phone",   value: "+254796 557 657",    sub: "Mon – Fri, 9am – 5pm EAT" },
  { icon: MapPin,  label: "Address", value: "Tharaka Nithi County, Kenya",      sub: "" },
]

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "", honeypot: "" })
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.name.trim())    e.name    = "Name is required."
    if (!form.email.trim())   e.email   = "Email is required."
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email."
    if (!form.message.trim()) e.message = "Message is required."
    return e
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (form.honeypot) return            // silent spam drop
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setSubmitting(true)
    await new Promise(r => setTimeout(r, 1000))
    setSubmitting(false)
    setDone(true)
  }

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [field]: e.target.value }))

  /* ── SUCCESS STATE ── */
  if (done) {
    return (
      <div className="bg-white min-h-screen flex items-center justify-center px-6">
        <div className="max-w-md w-full text-center flex flex-col items-center gap-6">
          <div className="w-16 h-16 rounded-full bg-[#edf5ed] flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8 text-[#4F8A4C]" />
          </div>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[#191919]">
            Message Received!
          </h2>
          <p className="text-[#696969] text-base leading-relaxed">
            Thank you for reaching out. We&apos;ll get back to you within 24 hours.
          </p>
          <Button
            onClick={() => { setDone(false); setForm({ name: "", email: "", message: "", honeypot: "" }) }}
            className="bg-[#4F8A4C] hover:bg-[#3a6b38] text-white rounded-full px-8 h-11 font-semibold"
          >
            Send Another Message
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white text-[#191919]">

      {/* ── PAGE HERO ── */}
      <section className="pt-36 pb-20 px-6 md:px-12 bg-[#0f1f10]">
        <div className="mx-auto max-w-7xl">
          <span className="inline-flex items-center gap-2 text-[#6db96a] text-xs font-bold uppercase tracking-[0.15em] mb-5">
            <span className="w-8 h-0.5 bg-[#6db96a]" /> Reach Out
          </span>
          <div className="grid md:grid-cols-2 gap-8 items-end">
            <h1 className="font-[family-name:var(--font-heading)] text-5xl md:text-6xl font-bold text-white leading-[1.08]">
              Let&apos;s Start a<br />
              <span className="text-[#6db96a]">Conversation.</span>
            </h1>
            <p className="text-white/60 text-lg leading-relaxed max-w-lg">
              Whether you want to partner, volunteer, donate, or simply learn more — we&apos;d love to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section className="py-24 px-6 md:px-12">
        <div className="mx-auto max-w-7xl grid lg:grid-cols-5 gap-16">

          {/* ── FORM (3 cols) ── */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-7">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="name" className="text-sm font-semibold text-[#191919]">
                    Full Name <span className="text-[#4F8A4C]">*</span>
                  </Label>
                  <Input
                    id="name" name="name" type="text"
                    value={form.name} onChange={set("name")}
                    placeholder="Jane Kamau"
                    className={`h-12 rounded-xl border bg-[#f9f9f9] text-[#191919] placeholder:text-gray-300 focus-visible:ring-[#4F8A4C] ${errors.name ? "border-red-400" : "border-gray-200"}`}
                  />
                  {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="email" className="text-sm font-semibold text-[#191919]">
                    Email Address <span className="text-[#4F8A4C]">*</span>
                  </Label>
                  <Input
                    id="email" name="email" type="email"
                    value={form.email} onChange={set("email")}
                    placeholder="jane@example.com"
                    className={`h-12 rounded-xl border bg-[#f9f9f9] text-[#191919] placeholder:text-gray-300 focus-visible:ring-[#4F8A4C] ${errors.email ? "border-red-400" : "border-gray-200"}`}
                  />
                  {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="message" className="text-sm font-semibold text-[#191919]">
                  Your Message <span className="text-[#4F8A4C]">*</span>
                </Label>
                <Textarea
                  id="message" name="message"
                  value={form.message} onChange={set("message")}
                  placeholder="Tell us how you'd like to get involved, or what you'd like to know..."
                  rows={6}
                  className={`rounded-xl border bg-[#f9f9f9] text-[#191919] placeholder:text-gray-300 focus-visible:ring-[#4F8A4C] resize-none ${errors.message ? "border-red-400" : "border-gray-200"}`}
                />
                {errors.message && <p className="text-red-500 text-xs">{errors.message}</p>}
              </div>

              {/* Honeypot — hidden from real users */}
              <div className="hidden" aria-hidden="true">
                <input
                  name="honeypot" tabIndex={-1} autoComplete="off"
                  value={form.honeypot} onChange={set("honeypot")}
                />
              </div>

              <Button
                type="submit"
                disabled={submitting}
                className="w-fit bg-[#4F8A4C] hover:bg-[#3a6b38] text-white rounded-full h-12 px-10 font-semibold gap-2 disabled:opacity-60"
              >
                {submitting ? "Sending…" : <><span>Send Message</span><ArrowRight className="w-4 h-4" /></>}
              </Button>
            </form>
          </div>

          {/* ── CONTACT INFO (2 cols) ── */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            <div className="flex flex-col gap-5">
              {contactInfo.map(({ icon: Icon, label, value, sub }) => (
                <div key={label} className="flex items-start gap-4 p-5 rounded-2xl bg-[#f9f9f9] border border-gray-100">
                  <div className="w-10 h-10 rounded-xl bg-[#edf5ed] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#4F8A4C]" />
                  </div>
                  <div>
                    <p className="text-[#696969] text-xs font-semibold uppercase tracking-wider mb-0.5">{label}</p>
                    <p className="font-[family-name:var(--font-heading)] font-bold text-[#191919] text-sm">{value}</p>
                    <p className="text-[#696969] text-xs mt-0.5">{sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div className="p-6 rounded-2xl bg-[#4F8A4C] text-white flex flex-col gap-4">
              <p className="font-[family-name:var(--font-heading)] font-bold text-base">Follow Our Work</p>
              <p className="text-white/65 text-sm leading-relaxed">
                Stay updated with stories from the field, research findings and program updates.
              </p>
              <div className="flex gap-3">
                {[
                  { label: "LinkedIn",   d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" },
                  // { label: "Twitter/X",  d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
                  { label: "Facebook",    d: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" },
                ].map(({ label, d }) => (
                  <button
                    key={label}
                    aria-label={label}
                    className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d={d} />
                    </svg>
                  </button>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  )
}
