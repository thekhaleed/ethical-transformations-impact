import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import {
  ArrowRight, Leaf, Users, Globe,
  FlaskConical, Megaphone, Heart, Sprout, Shield, Panda
} from "lucide-react"

/* ─────────────────── DATA ─────────────────── */

const stats = [
  { value: "2K+", label: "Farmers Trained" },
  { value: "15+", label: "Communities" },
  { value: "80%", label: "Women-Led" },
  { value: "60%", label: "Youth-Led" },
]

const programs = [
  { icon: Leaf,        title: "Alternative Proteins",       desc: "Championing plant-based food that reduces reliance on animal agriculture." },
  { icon: Users,       title: "Community Development",      desc: "Empowering local communities through cooperatives and farmer networks." },
  { icon: FlaskConical,title: "Research",                   desc: "Evidence-based agroecological research that informs policy and practice." },
  { icon: Megaphone,   title: "Policy Advocacy",            desc: "Shaping food and agriculture policy for justice and equity." },
  { icon: Heart,       title: "Public Health",              desc: "Connecting nutrition, food access, and community well-being." },
  { icon: Panda,       title: "Animal Welfare Advocacy", desc: "Championing for humane and sustainable relationships with animals." },
  { icon: Globe,       title: "Environmental Sustainability", desc: "Protecting ecosystems through regenerative farming practices." },
]

const whyUs = [
  { icon: Sprout, title: "Ground-Up Approach", desc: "We work directly with farmers and communities, not just institutions." },
  { icon: Shield, title: "Accountability First", desc: "Radical transparency in everything we do — from funding to field results." },
  { icon: Users,  title: "Women at the Centre", desc: "80% of our programs are led by or designed for women farmers." },
]

/* ─────────────────── PAGE ─────────────────── */

export default function HomePage() {
  return (
    <div className="bg-white text-[#191919] overflow-x-hidden">

      {/* ══════════ HERO ══════════ */}
      <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
        {/* BG image */}
        <Image
          src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1920&q=90"
          alt="Farmers working in sustainable fields"
          fill priority
          className="object-cover object-center"
        />
        {/* Single clean overlay — dark forest green, heavy left, fades right */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f1f10]/95 via-[#0f1f10]/70 to-[#0f1f10]/20" />

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-7xl w-full px-6 md:px-12 py-36 pb-48">
          <div className="max-w-2xl flex flex-col gap-8">
            {/* Pill badge */}
            <span className="w-fit flex items-center gap-2.5 bg-[#4F8A4C]/20 border border-[#4F8A4C]/40 text-white text-xs font-bold uppercase tracking-[0.18em] px-4 py-2 rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#6db96a] animate-pulse" />
              Ethical Transformation Impact
            </span>

            <h1 className="font-[family-name:var(--font-heading)] text-6xl md:text-[5.5rem] font-bold text-white leading-[1.0] tracking-tight">
              Feed the<br />
              <span className="text-[#6db96a]">Future.</span><br />
              Heal the<br />Planet.
            </h1>

            <p className="text-white/70 text-lg md:text-xl leading-relaxed">
              We build just, sustainable food systems through agroecology, community empowerment and ethical advocacy; for people, animals and the planet.
            </p>

            <div className="flex flex-wrap gap-4 pt-1">
              <Button asChild size="lg"
                className="bg-[#4F8A4C] hover:bg-[#3a6b38] text-white h-13 px-8 text-base font-semibold rounded-full gap-2 shadow-lg shadow-black/30">
                <Link href="/donate">
                  Support Our Work <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline"
                className="border-white/25 bg-transparent text-white hover:bg-white/10 h-13 px-8 text-base rounded-full">
                <Link href="/team">Meet the Team</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Stats strip — solid dark base, no blur clash */}
        <div className="absolute bottom-0 left-0 right-0 bg-[#0a160b]/90 border-t border-white/8">
          <div className="mx-auto max-w-7xl px-6 md:px-12 py-5 grid grid-cols-2 md:grid-cols-4">
            {stats.map((s, i) => (
              <div key={s.label} className={`text-center py-3 ${i < 3 ? "border-r border-white/8" : ""}`}>
                <p className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-bold text-white">{s.value}</p>
                <p className="text-white/45 text-xs mt-1 uppercase tracking-wider">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ MISSION SPLIT ══════════ */}
      <section className="relative py-28 px-6 md:px-12 bg-white overflow-hidden">
        {/* Decorative blob */}
        <div className="pointer-events-none absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-[#4F8A4C]/5 blur-3xl" />

        <div className="mx-auto max-w-7xl grid md:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden h-[520px] shadow-2xl">
              <Image
                src="/images/about.jpg"
                alt="Women farmers working sustainably"
                fill className="object-cover"
              />
            </div>
            {/* Floating stat card */}
            <div className="absolute -bottom-6 -right-6 bg-[#4F8A4C] text-white rounded-xl px-6 py-5 shadow-xl">
              <p className="font-[family-name:var(--font-heading)] text-4xl font-bold">80%</p>
              <p className="text-white/70 text-sm mt-1">Women-led programs</p>
            </div>
          </div>

          {/* Text side */}
          <div className="flex flex-col gap-7">
            <span className="inline-flex items-center gap-2 text-[#4F8A4C] text-xs font-bold uppercase tracking-[0.15em]">
              <span className="w-8 h-0.5 bg-[#4F8A4C]" /> Who We Are
            </span>
            <h2 className="font-[family-name:var(--font-heading)] text-5xl font-bold text-[#191919] leading-[1.1]">
              Rooted in Community.<br />
              <span className="text-[#4F8A4C]">Driven by Justice.</span>
            </h2>
            <p className="text-[#696969] text-base leading-[1.85]">
              ETI is a pioneering nonprofit transforming food systems at the intersection of poverty, climate change, and social justice. We champion plant-based, climate-smart solutions that uplift vulnerable communities and protect our environment.
            </p>

            {/* Mission / Vision mini cards */}
            <div className="grid grid-cols-1 gap-4 pt-2">
              <div className="flex gap-4 p-5 rounded-xl bg-[#f9f9f9] border border-gray-100">
                <div className="w-1 rounded-full bg-[#4F8A4C] shrink-0" />
                <div>
                  <p className="font-[family-name:var(--font-heading)] font-bold text-[#191919] text-sm mb-1">Our Mission</p>
                  <p className="text-[#696969] text-sm leading-relaxed">Our mission is to empower ultra-poor smallholder households, especially women and youth, to transform their livelihoods through climate-resilient agroecology, plant-based food systems and the promotion of humane and sustainable relationships with animals.</p>
                </div>
              </div>
              <div className="flex gap-4 p-5 rounded-xl bg-[#f9f9f9] border border-gray-100">
                <div className="w-1 rounded-full bg-[#4F8A4C] shrink-0" />
                <div>
                  <p className="font-[family-name:var(--font-heading)] font-bold text-[#191919] text-sm mb-1">Our Vision</p>
                  <p className="text-[#696969] text-sm leading-relaxed">A world where food is a right — produced in harmony with nature, with dignity and justice for all.</p>
                </div>
              </div>
            </div>

            <Button asChild className="w-fit rounded-full bg-[#4F8A4C] hover:bg-[#3a6b38] px-8 h-12 font-semibold text-white gap-2">
              <Link href="/team">
                Meet the team <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ══════════ WHY ETI ══════════ */}
      <section className="py-20 px-6 md:px-12 bg-[#f9f9f9]">
        <div className="mx-auto max-w-7xl grid md:grid-cols-3 gap-6">
          {whyUs.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-white rounded-xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-[#edf5ed] flex items-center justify-center mb-5">
                <Icon className="w-6 h-6 text-[#4F8A4C]" />
              </div>
              <h3 className="font-[family-name:var(--font-heading)] font-bold text-[#191919] text-lg mb-2">{title}</h3>
              <p className="text-[#696969] text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════ PROGRAMS ══════════ */}
      <section className="py-28 px-6 md:px-12 bg-white relative overflow-hidden" id="programs">
        <div className="pointer-events-none absolute -bottom-32 -left-32 w-[400px] h-[400px] rounded-full bg-[#4F8A4C]/5 blur-3xl" />

        <div className="mx-auto max-w-7xl flex flex-col gap-14">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-[#4F8A4C] text-xs font-bold uppercase tracking-[0.15em] mb-4">
              <span className="w-8 h-0.5 bg-[#4F8A4C]" /> What We Do
            </span>
            <h2 className="font-[family-name:var(--font-heading)] text-5xl font-bold text-[#191919] leading-[1.1]">
              Six Pillars of<br />
              <span className="text-[#4F8A4C]">Transformation</span>
            </h2>
            <p className="text-[#696969] mt-4 text-base leading-relaxed">
              Our programs span the full arc of change — from field to fork, community to capitol.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {programs.map(({ icon: Icon, title, desc }, i) => (
              <div key={title}
                className="group relative bg-[#f9f9f9] hover:bg-[#4F8A4C] rounded-xl p-7 border border-gray-100 transition-all duration-300 cursor-default overflow-hidden">
                {/* Large faint number */}
                <span className="absolute top-4 right-5 font-[family-name:var(--font-heading)] text-7xl font-bold text-black/5 group-hover:text-white/5 select-none leading-none">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="relative z-10 flex flex-col gap-4">
                  <div className="w-11 h-11 rounded-lg bg-white group-hover:bg-white/20 flex items-center justify-center transition-colors duration-300">
                    <Icon className="w-5 h-5 text-[#4F8A4C] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="font-[family-name:var(--font-heading)] font-bold text-[#191919] group-hover:text-white text-base transition-colors duration-300">{title}</h3>
                  <p className="text-[#696969] group-hover:text-white/70 text-sm leading-relaxed transition-colors duration-300">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ IMAGE + QUOTE BREAK ══════════ */}
      <section className="relative h-[50vh] min-h-[380px] overflow-hidden flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1800&q=80"
          alt="Sustainable farmland"
          fill className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#0f1f10]/85" />
        <div className="relative z-10 text-center text-white px-6 max-w-3xl mx-auto">
          <p className="font-[family-name:var(--font-heading)] text-3xl md:text-5xl font-bold leading-snug">
            &ldquo;A just and sustainable change for people, animals, and planet.&rdquo;
          </p>
          <p className="text-white/60 mt-4 text-sm uppercase tracking-widest">— ETI Tagline</p>
        </div>
      </section>

      {/* ══════════ VIDEO ══════════ */}
      {/* Replace YOUR_VIDEO_ID below with your YouTube video ID (e.g. dQw4w9WgXcQ) */}
      <section className="py-28 px-6 md:px-12 bg-white relative overflow-hidden">
        <div className="pointer-events-none absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-[#4F8A4C]/5 blur-3xl -translate-y-1/2" />

        <div className="mx-auto max-w-5xl flex flex-col gap-12">
          {/* Heading */}
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 text-[#4F8A4C] text-xs font-bold uppercase tracking-[0.15em] mb-4">
              <span className="w-8 h-0.5 bg-[#4F8A4C]" /> Our Story
            </span>
            <h2 className="font-[family-name:var(--font-heading)] text-5xl font-bold text-[#191919] leading-[1.1]">
              See the Change<br />
              <span className="text-[#4F8A4C]">We&apos;re Creating</span>
            </h2>
            <p className="text-[#696969] mt-4 text-base leading-relaxed">
              Watch how ETI is transforming communities, restoring ecosystems, and building a more just food system — one farm at a time.
            </p>
          </div>

          {/* Video embed */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-[#191919] aspect-video">
            <iframe
              src="https://www.youtube-nocookie.com/embed/XIGoDdSQ2DY?rel=0&modestbranding=1&color=white"
              title="ETI — Our Story"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
          </div>
        </div>
      </section>

      {/* ══════════ TESTIMONIALS ══════════ */}
      

      {/* ══════════ CTA ══════════ */}
      <section className="relative py-32 px-6 md:px-12 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?w=1800&q=85"
          alt="Farming community"
          fill
          className="object-cover object-center"
        />
        {/* Deep green overlay — clean, no colour clash */}
        <div className="absolute inset-0 bg-[#1e3d1c]/90" />

        {/* Subtle ring decorations */}
        <div className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full border border-white/5" />
        <div className="pointer-events-none absolute -bottom-24 -left-12 w-96 h-96 rounded-full border border-white/5" />

        <div className="relative z-10 mx-auto max-w-3xl text-center flex flex-col items-center gap-7">
          <span className="inline-flex items-center gap-2 text-white/50 text-xs font-bold uppercase tracking-[0.2em]">
            <span className="w-8 h-px bg-white/30" /> Take Action
          </span>
          <h2 className="font-[family-name:var(--font-heading)] text-5xl md:text-6xl font-bold text-white leading-[1.08]">
            Be Part of the Movement.
          </h2>
          <p className="text-white/60 text-lg max-w-xl leading-relaxed">
            Every contribution, big or small, helps us reach more farmers, protect more land and feed more families with dignity.
          </p>
          <div className="flex flex-wrap gap-4 justify-center pt-2">
            <Button asChild size="lg"
              className="bg-white hover:bg-gray-100 text-[#191919] border-0 rounded-full h-12 px-10 text-base font-semibold gap-2">
              <Link href="/donate">
                Donate Now <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button asChild size="lg"
              className="bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-full h-12 px-10 text-base font-medium">
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
      </section>

    </div>
  )
}
