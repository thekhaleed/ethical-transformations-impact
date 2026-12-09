import Link from "next/link"
import Image from "next/image"
import heroImage from "../public/images/hero-women-smallholder-farmers.webp"
import aboutImage from "../public/images/about.webp"
import { ProgramPills } from "@/components/program-pills"
import { ImpactVideo } from "@/components/impact-video"
import { Button } from "@/components/ui/button"
import {
  ArrowRight, ArrowUpRight, ChevronDown, Goal, Leaf, Users, Globe, BookOpen,
  FlaskConical, Megaphone, Heart, Sprout, Shield, Play
} from "lucide-react"

/* ─────────────────── DATA ─────────────────── */

const stats = [
  { value: "2K+", label: "Farmers Trained" },
  { value: "15+", label: "Communities" },
  { value: "80%", label: "Women-Led" },
  { value: "60%", label: "Youth-Led" },
]

const programs = [
  { id: "program-alternative-proteins", icon: Leaf, title: "Alternative Proteins", summary: "Plant-based, drought-tolerant crops improve nutrition, reduce reliance on animal products, and support animal welfare.", desc: "We champion plant-based protein sources and drought-tolerant, nutrient-rich crops as sustainable alternatives to meat and dairy. These choices can reduce environmental pressure while advancing more compassionate food systems and improving nutrition." },
  { id: "program-educational-initiatives", icon: BookOpen, title: "Educational Initiatives", summary: "Workshops and training build skills in agroecology, nutrition, entrepreneurship, and ethical food systems.", desc: "Knowledge is the foundation of change. We run community workshops, school programs, and institutional trainings to build skills in agroecology, nutrition, entrepreneurship, and ethical food systems. Empowering people to grow, process, and market sustainable foods." },
  { id: "program-research", icon: FlaskConical, title: "Research", summary: "Participatory research develops evidence on agroecology, plant-based food, and climate adaptation.", desc: "Our participatory research explores innovative solutions in agroecology, plant-based food systems, and climate adaptation. We generate data to inform local strategies, shape national policies, and promote evidence-based approaches to ethical transformation." },
  { id: "program-policy-advocacy", icon: Megaphone, title: "Policy Advocacy", summary: "We advance plant-based strategies and food justice in public policy.", desc: "We work with local governments, civil society, and policy institutions to mainstream plant-based strategies and food justice into development plans, ensuring that sustainable solutions influence decisions from the ground up." },
  { id: "program-community-development", icon: Users, title: "Community Development", summary: "Women- and youth-led cooperatives strengthen livelihoods, resilience, and shared ownership.", desc: "ETI fosters women and youth-led cooperatives and social enterprises, enabling collective ownership of food systems. These community networks drive economic empowerment, strengthen resilience, and create sustainable income streams." },
  { id: "program-public-health", icon: Heart, title: "Public Health", summary: "Plant-based nutrition and dietary awareness support healthier, more accessible food for all.", desc: "We promote plant-based nutrition and dietary awareness campaigns to improve community health, prevent non-communicable diseases, and make nutritious food accessible and affordable for all." },
  { id: "program-environmental-sustainability", icon: Globe, title: "Environmental Sustainability", summary: "Agroecology, reforestation, and soil restoration help people and ecosystems flourish.", desc: "Through agroecological farming, reforestation, and soil restoration, we work to reverse land degradation, restore biodiversity, and enhance climate resilience. Creating a future where people and planet flourish together." },
]

const whyUs = [
  { icon: Sprout, title: "Ground-Up Approach", desc: "We work directly with farmers and communities, not just institutions." },
  { icon: Shield, title: "Accountability First", desc: "Radical transparency in everything we do — from funding to field results." },
  { icon: Users,  title: "Women at the Centre", desc: "80% of our programs are led by or designed for women farmers." },
]

const values = [
  { icon: Goal, title: "Fierce Competence", meaning: "Do the work well, for the most people", root: "Harambee: pulling together for results" },
  { icon: Heart, title: "Humble Self-Awareness", meaning: "Listen first, especially to those closest to the problem", root: "Respect for elders and lived knowledge" },
  { icon: Sprout, title: "Ready Adaptation", meaning: "Learn fast; adjust to each community", root: "Resourcefulness under constraint" },
  { icon: Users, title: "Inclusive Collaboration", meaning: "Go far together, across differences", root: "Ubuntu: “I am because we are”" },
  { icon: Shield, title: "Caring Accountability", meaning: "Hold each other to excellence, with care", root: "Utu: honesty rooted in humaneness" },
]

const featuredLeaders = [
  { name: "John Nyambane", role: "Executive Director", image: "John.webp" },
  { name: "Danah Davis", role: "Global Strategic Advisor", image: "Danah.webp" },
  { name: "Sai Sreenidhi Mudigonda", role: "Campaign Advisor & Mentor", image: "Sreenidhi.webp" },
  { name: "Prof. Germano Mwabu", role: "Director (Strategic Growth and Development)", image: "Germano.webp" },
]

/* ─────────────────── PAGE ─────────────────── */

export default function HomePage() {
  return (
    <div className="bg-white text-[#191919] overflow-x-hidden">

      {/* ══════════ HERO ══════════ */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#1e3d1c]">
        {/* BG image */}
        <Image
          src={heroImage}
          alt="Women smallholder farmers tending crops together in Kenya"
          fill priority
          sizes="100vw"
          placeholder="blur"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#10160d]/80 via-[#10160d]/35 to-[#10160d]/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#10160d]/60 via-transparent to-[#10160d]/15" />
        <p className="absolute bottom-3 right-4 z-10 max-w-[80vw] text-right text-[10px] leading-relaxed text-white/70 sm:right-6 md:right-[7vw]">
          Photo by{" "}
          <a
            href="https://www.flickr.com/photos/mckaysavage/5111402213/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
          >
            McKay Savage
          </a>
          {" "}via{" "}
          <a
            href="https://commons.wikimedia.org/wiki/File:Women_smallholder_farmers_in_Kenya.jpg"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
          >
            Wikimedia Commons
          </a>
          {" · "}
          <a
            href="https://creativecommons.org/licenses/by/2.0/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
          >
            CC BY 2.0
          </a>
          {" · cropped and optimized"}
        </p>

        {/* Content */}
        <div className="relative z-10 mx-auto w-full px-5 pb-20 pt-28 sm:px-6 md:px-[7vw] md:pb-24">
          <div className="flex max-w-5xl flex-col gap-4">
            <div>
              <h1 className="font-[family-name:var(--font-heading)] text-[clamp(2.15rem,8vw,3.5rem)] font-semibold leading-[1.02] tracking-tight text-white sm:text-[clamp(3.5rem,5vw,5rem)]">
              Transforming Lives.
            </h1>
             <h1 className="font-[family-name:var(--font-heading)] text-[clamp(2.15rem,8vw,3.5rem)] font-semibold leading-[1.02] tracking-tight text-white sm:text-[clamp(3.5rem,5vw,5rem)]">
              Nourishing the <span className="text-[#e1e4c4]">Planet.</span>
            </h1>
            </div>
            <div className="flex flex-col items-start gap-4 pt-1 md:flex-row md:items-center md:gap-4">
              <p className="max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg md:text-xl">
                We build just, sustainable food systems through agroecology, community empowerment and ethical advocacy for people, animals and the planet.
              </p>
              <Button asChild size="lg"
                className="h-11 shrink-0 gap-3 rounded-full bg-white px-5 text-xs font-semibold uppercase tracking-wide text-[#333817] shadow-lg shadow-black/20 hover:bg-white/90 sm:h-12 sm:px-6 sm:text-sm">
                <Link href="#fellowship">
                  Explore the Fellowship
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#4F8A4C]">
                    <ArrowUpRight className="h-3.5 w-3.5 text-white" />
                  </span>
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Stats strip — solid dark base, no blur clash */}
      </section>
        {/* <div className="absolute inset-x-0 bottom-0 border-t border-white/15 bg-[#10160d]/35 backdrop-blur-sm">
          <div className="mx-auto grid max-w-7xl grid-cols-2 px-6 py-2 md:grid-cols-4 md:px-12">
            {stats.map((s, i) => (
              <div key={s.label} className={`py-2 text-center ${i < 3 ? "border-r border-white/15" : ""}`}>
                <p className="font-[family-name:var(--font-heading)] text-2xl font-semibold text-white md:text-3xl">{s.value}</p>
                <p className="mt-1 text-[10px] uppercase tracking-wider text-white/65 md:text-xs">{s.label}</p>
              </div>
            ))}
          </div>
        </div> */}

      {/* ══════════ FELLOWSHIP & PARTNERS ══════════ */}
      <section id="fellowship" className="bg-[#fafaf8] px-5 py-20 sm:px-6 sm:py-24 md:px-[7vw] md:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <figure className="mx-auto w-full max-w-xl">
            <div className="relative aspect-video overflow-hidden rounded-[1.25rem] bg-white shadow-[0_24px_60px_-24px_rgba(25,25,25,0.3)] ring-1 ring-black/5">
              <Image
                src="/images/just-food-systems-fellowship-sita-lamartin.webp"
                alt="Just Food Systems Leadership Fellowship mentor Sita Lamartin and program focus"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-4 flex items-center gap-3">
              <span className="h-8 w-1 rounded-full bg-[#4F8A4C]" aria-hidden="true" />
              <span>
                <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#4F8A4C]">
                  Mentor spotlight
                </span>
                <span className="block text-sm font-semibold text-[#191919]">
                  Meet Sita Lamartin
                </span>
              </span>
            </figcaption>
          </figure>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#4F8A4C]">
              Our Flagship Fellowship
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl font-semibold leading-tight text-[#191919] sm:text-4xl">
              Just Food Systems Leadership Fellowship
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#696969] md:text-lg">
              Through mentorship and research projects, students build the skills to advocate for just food systems on their campuses and in their communities. Meet our mentor, Sita Lamartin.
            </p>

            <div className="mt-7">
              <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#4F8A4C]">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#4F8A4C]/10">
                  <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                </span>
                A glimpse of the fellowship
              </p>
              <div className="aspect-video overflow-hidden rounded-xl bg-[#191919] shadow-lg">
                <video
                  aria-label="Fellowship in action"
                  controls
                  playsInline
                  preload="metadata"
                  className="h-full w-full"
                >
                  <source
                    src="https://fw56lx26ee.ufs.sh/f/FgUaCLdO2IEYVHbB9pyeT73qSdJWru2U4AlmFBHRZj1pLDcx"
                    type="video/mp4"
                  />
                  Your browser does not support embedded video.
                </video>
              </div>
            </div>

            <div className="mt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#696969]">
                In collaboration with
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <div className="flex h-16 w-20 items-center justify-center rounded-md bg-white p-2">
                  <Image
                    src="/images/eti-collaboration-logo.webp"
                    alt="Ethical Transformation Impact"
                    width={96}
                    height={96}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="flex h-16 w-36 items-center justify-center rounded-md bg-white p-2">
                  <Image
                    src="/images/new-roots-institute-logo.webp"
                    alt="New Roots Institute"
                    width={160}
                    height={80}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="flex h-16 w-20 items-center justify-center rounded-md bg-white p-2">
                  <Image
                    src="/images/sand-logo.webp"
                    alt="SAND — Students Taking Action for Nature and Dignity"
                    width={80}
                    height={96}
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ ABOUT US ══════════ */}
      <section className="bg-white px-5 py-24 sm:px-6 sm:py-28 md:px-[7vw] md:py-32 xl:flex xl:min-h-[100svh] xl:items-center">
        <div className="w-full">
          <div className="mx-auto mb-20 max-w-3xl text-center sm:mb-24">
            <p className="mb-8 text-base font-semibold uppercase tracking-[0.18em] text-[#4F8A4C] sm:text-lg">
              How we make impact
            </p>
            <p className="text-2xl leading-relaxed text-[#55574c] sm:text-3xl">
              We champion plant-based, climate-smart solutions that uplift vulnerable communities, protect the environment and advance ethical practices across agriculture, nutrition and policy.
            </p>
          </div>

          <div className="grid gap-x-6 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            <article className="flex min-h-[300px] flex-col justify-between rounded-lg bg-[#edf5ed] p-8 sm:p-9 md:min-h-[340px]">
              <p className="max- text-sm font-semibold uppercase tracking-[0.14em] text-[#4F8A4C]">
                Solutions that uplift vulnerable communities
              </p>
              <div>
                <p className="font-[family-name:var(--font-heading)] text-[4.25rem] font-semibold leading-none tracking-tight text-[#191919] sm:text-[4.75rem]">
                  30+
                </p>
                <p className="mt-4 text-base leading-relaxed text-[#55574c] sm:text-lg">
                  Households empowered to advance ethical practices across agriculture, nutrition and policy.
                </p>
              </div>
            </article>

            <article className="relative min-h-[300px] overflow-hidden rounded-lg bg-[#edf5ed] md:min-h-[340px]">
              <Image
                src="/images/fellowship-session.webp"
                alt="Participants gathered around a conference table for a discussion"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#10160d]/90 via-[#10160d]/25 to-transparent" />
              <div
                aria-hidden="true"
                className="absolute left-5 top-5 flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-[#4F8A4C] text-white shadow-md"
              >
                <Goal className="h-7 w-7" strokeWidth={2} />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-8 text-white sm:p-9">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/75">
                  Our in person session with just food systems leadership fellows at University of Nairobi
                </p>
                
              </div>
            </article>

            <article className="flex min-h-[300px] flex-col justify-between rounded-lg bg-[#4F8A4C] p-8 text-white sm:p-9 md:min-h-[340px]">
              <div className="flex items-start justify-between gap-4">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/75">
                  People and planet
                </p>
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/70 bg-white/10"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
              <h3 className="mt-8 font-[family-name:var(--font-heading)] text-2xl font-semibold uppercase leading-tight tracking-wide sm:text-3xl">
                People, animals, and planet
              </h3>
              <div className="mt-8 flex items-center gap-3 pt-4">
                <div aria-hidden="true" className="flex shrink-0 flex-row -space-x-3">
                  <span className="relative z-30 flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#4F8A4C] ring-2 ring-[#4F8A4C]">
                    <Users className="h-4 w-4" />
                  </span>
                  <span className="relative z-20 flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#4F8A4C] ring-2 ring-[#4F8A4C]">
                    <Leaf className="h-4 w-4" />
                  </span>
                  <span className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#4F8A4C] ring-2 ring-[#4F8A4C]">
                    <Globe className="h-4 w-4" />
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-white/85 sm:text-base">
                  A just and sustainable change
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ══════════ ABOUT ══════════ */}
      <section id="about" className="bg-white px-5 py-20 sm:px-6 sm:py-24 md:px-[7vw] md:py-28">
        <div className="w-full">
          <div className="grid items-end gap-5 md:grid-cols-2">
            <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#4F8A4C]">
              About
            </p>
            <h2 className="font-[family-name:var(--font-heading)] text-[clamp(1.25rem,4vw,3rem)] font-semibold leading-tight text-[#191919] md:text-right">
              <span className="block whitespace-nowrap">Rooted in Community.</span>
              <span className="block whitespace-nowrap">Driven by Justice.</span>
            </h2>
          </div>

          <div className="mt-8 grid items-start gap-8 md:grid-cols-2 md:gap-12">
            <ProgramPills programs={programs.map(({ id, title }) => ({ id, title }))} />
            <div className="space-y-4 text-lg leading-relaxed text-[#696969] md:text-xl">
              <p>
                ETI is a pioneering nonprofit transforming food systems at the intersection of poverty, climate change, and social justice. We champion plant-based, climate-smart solutions that uplift vulnerable communities, advance animal welfare, and protect the ecosystems we share.
              </p>
              <p>
                Our flagship Just Food Systems Leadership Fellowship equips students to become advocates for change on their campuses and in their communities. We are also developing plant-based livelihood opportunities with women farmers.
              </p>
              <Button asChild className="mt-2 h-11 w-fit gap-3 rounded-full bg-[#4F8A4C] px-5 text-xs font-semibold uppercase tracking-wide text-white hover:bg-[#3a6b38]">
                <Link href="/team">
                  Meet Our Team
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          <div id="about-details" className="mt-10 grid scroll-mt-24 gap-4 md:grid-cols-2">
            <article className="rounded-lg bg-[#edf5ed] p-6 sm:p-8">
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-[#4F8A4C]">
              Our Mission
            </h3>
            <p className="mt-3 font-[family-name:var(--font-heading)] text-xl font-medium leading-relaxed text-[#191919] sm:text-2xl">
              To equip African women and youth to lead the transition to just, resilient food systems
            </p>
            </article>
            <article className="rounded-lg bg-[#f3f4ef] p-6 sm:p-8">
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-[#4F8A4C]">
              Our Vision
            </h3>
            <p className="mt-3 font-[family-name:var(--font-heading)] text-xl font-medium leading-relaxed text-[#191919] sm:text-2xl">
              A world where food systems are just for people, animals and the planet.
            </p>
            </article>
          </div>

          <div className="mt-12 grid items-start gap-3 md:mt-16 lg:grid-cols-[1.8fr_0.9fr]">
            <figure className="relative aspect-[3/2] overflow-hidden rounded-xl bg-[#edf5ed]">
              <Image
                src={aboutImage}
                alt="Women farmers working together in a field"
                fill
                sizes="(min-width: 1024px) 65vw, 100vw"
                placeholder="blur"
                className="object-contain"
              />
              <figcaption className="absolute left-4 top-4 rounded-full border border-white/60 bg-white/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#315d32] shadow-sm backdrop-blur-sm sm:left-5 sm:top-5">
                Community-led change
              </figcaption>
            </figure>
            <article className="relative flex flex-col overflow-hidden rounded-xl bg-[#173d25] p-6 text-white sm:p-8 lg:self-center lg:p-7 xl:p-9">
              <div aria-hidden="true" className="absolute -right-14 -top-14 h-40 w-40 rounded-full border border-white/10" />
              <div className="relative">
                <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#a6d39a]">
                  Stronger together
                </p>
                <h3 className="max-w-sm font-[family-name:var(--font-heading)] text-2xl font-semibold leading-tight sm:text-3xl">
                  Women and youth-led cooperatives
                </h3>
                <p className="mt-4 text-sm leading-6 text-white/75 sm:text-[15px]">
                  ETI fosters women and youth-led cooperatives and social enterprises, enabling collective ownership of food systems. These community networks drive economic empowerment, strengthen resilience and create sustainable income streams.
                </p>
              </div>
              <Button asChild className="relative mt-4 h-11 w-fit gap-3 rounded-full bg-[#a6d39a] px-5 text-xs font-semibold uppercase tracking-wide text-[#173d25] hover:bg-white">
                <Link href="/donate">
                  Get Involved
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            </article>
          </div>
        </div>
      </section>

      {/* ══════════ OUR VALUES ══════════ */}
      <section id="values" className="bg-[#fafaf8] px-5 py-20 sm:px-6 sm:py-24 md:px-[7vw] md:py-28">
        <div className="w-full">
          <div className="mb-10 grid items-end gap-6 md:mb-12 md:grid-cols-2">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-[#4F8A4C]">
                Our Values
              </p>
              <h2 className="font-[family-name:var(--font-heading)] text-3xl font-semibold leading-tight text-[#191919] sm:text-4xl">
                Five Strands of Values-Based Leadership
              </h2>
            </div>
            <p className="text-base leading-relaxed text-[#696969] md:text-lg">
              Our values build on the values-based leadership framework of our partner, New Roots Institute. We hold the same five strands, rooted in African traditions that have long guided how communities lead, decide and care for one another.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <figure className="relative min-h-[360px] overflow-hidden rounded-xl bg-[#edf5ed] sm:min-h-[460px] lg:min-h-[640px]">
              <Image
                src="/images/ava-summit-ghana-2026.webp"
                alt="ETI's founder and Executive Director speaking at the AVA Summit in Accra, Ghana, in 2026"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 px-5 pb-5 pt-16 text-sm leading-relaxed text-white sm:px-6 sm:pb-6">
                Our founder and Executive Director facilitating a session on building the African plant-based advocacy movement at AVA Summit, Accra, Ghana, 2026.
              </figcaption>
            </figure>

            <div className="grid content-start gap-3">
              {values.map(({ icon: Icon, title, meaning, root }) => (
                <article key={title} className="flex items-start gap-4 rounded-lg bg-[#f3f4ef] p-4 sm:p-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#4F8A4C] text-white">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-[family-name:var(--font-heading)] text-base font-semibold leading-snug text-[#191919]">
                      {title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#55574c]">
                      {meaning}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#696969]">
                      <span className="font-semibold text-[#4F8A4C]">African root:</span> {root}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ PROGRAMS ══════════ */}
      <section className="bg-[#fafaf8] px-5 py-20 sm:px-6 sm:py-24 md:px-[7vw] md:py-28" id="programs">
        <div className="w-full">
          <div className="mb-10 grid items-end gap-6 md:mb-12 md:grid-cols-2">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-[#4F8A4C]">
                Our Work
              </p>
              <h2 className="font-[family-name:var(--font-heading)] text-4xl font-semibold leading-tight text-[#191919] sm:text-5xl">
                Building a Just and Sustainable Future
              </h2>
            </div>
            <p className="text-base leading-relaxed text-[#696969] md:text-lg">
              At ETI, we believe that true transformation requires action on multiple fronts. Our programs are designed to address the root causes of poverty, malnutrition, and climate vulnerability, while building a future centered on justice, compassion, and sustainability.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="relative min-h-[360px] overflow-hidden rounded-xl bg-[#edf5ed] sm:min-h-[480px] lg:min-h-[700px]">
              <Image
                src="/images/eti-community-session.webp"
                alt="An ETI participant writing notes beside the organization's banner during an outdoor session"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-center"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {programs.map(({ id, icon: Icon, title, summary, desc }) => (
                <details id={id} key={id} className="group scroll-mt-24 rounded-lg bg-[#f3f4ef] transition-colors hover:bg-[#edf5ed] open:bg-[#edf5ed]">
                  <summary className="cursor-pointer list-none rounded-lg p-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F8A4C] [&::-webkit-details-marker]:hidden sm:p-6">
                    <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#4F8A4C] text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="block font-[family-name:var(--font-heading)] text-lg font-semibold leading-snug text-[#191919]">
                      {title}
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-[#696969]">
                      {summary}
                    </span>
                    <span className="mt-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#4F8A4C]">
                      <span className="group-open:hidden">Explore this area</span>
                      <span className="hidden group-open:inline">Show less</span>
                      <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                    </span>
                  </summary>
                  <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                    <p className="pt-4 text-sm leading-relaxed text-[#696969]">
                      {desc}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ IMPACT ══════════ */}
      <section
        id="impact"
        aria-labelledby="impact-heading"
        className="bg-white px-5 py-14 sm:px-6 sm:py-16 md:px-[7vw] md:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-8">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#4F8A4C]">
              Our Impact
            </p>
            <h2 id="impact-heading" className="font-[family-name:var(--font-heading)] text-3xl font-semibold leading-tight text-[#191919] sm:text-4xl">
              Impact beyond the numbers
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-y-8 rounded-lg bg-[#4F8A4C] px-6 py-8 text-white sm:px-10 sm:py-10 md:grid-cols-4 md:gap-y-0 md:px-12">
            <p className="col-span-2 mb-2 text-center text-xs font-medium text-white/75 md:col-span-4 md:mb-6">
              People, animals and planet
            </p>
            {stats.map(({ value, label }, index) => (
              <div
                key={label}
                className={`px-3 text-center ${index > 0 ? "md:border-l md:border-white/20" : ""}`}
              >
                <p className="font-[family-name:var(--font-heading)] text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
                  {value}
                </p>
                <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/75 sm:text-xs">
                  {label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid items-start gap-5 lg:grid-cols-[1.3fr_1fr]">
            <ImpactVideo />
            <figure className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#edf5ed] shadow-lg">
              <Image
                src="/images/impact-community-gathering.jpeg"
                alt="Community members gathered outdoors beneath trees"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-5 pb-5 pt-12 text-sm font-medium text-white">
                Community gathering
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ══════════ VIDEO ══════════ */}
      <section className="relative overflow-hidden bg-white px-5 py-20 sm:px-6 sm:py-24 md:px-[7vw] md:py-28">
        <div className="pointer-events-none absolute right-0 top-0 h-[600px] w-[600px] -translate-y-1/2 rounded-full bg-[#4F8A4C]/5 blur-3xl" />

        <div className="relative mx-auto flex max-w-5xl flex-col gap-10 sm:gap-12">
          <div className="mx-auto max-w-2xl text-center">
            <span className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#4F8A4C]">
              Our Story
            </span>
            <h2 className="font-[family-name:var(--font-heading)] text-4xl font-bold leading-[1.1] text-[#191919] sm:text-5xl">
              See the Change<br />
              <span className="text-[#191919]">We&apos;re Creating</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#696969]">
              Watch how ETI is transforming communities, restoring ecosystems, and building a more just food system.
            </p>
          </div>

          <div className="aspect-video overflow-hidden rounded-3xl bg-[#191919] shadow-2xl">
            <video
              aria-label="Ethical Transformation Impact story video"
              controls
              playsInline
              preload="metadata"
              poster="/images/impact-community-gathering.jpeg"
              className="h-full w-full object-contain"
            >
              <source
                src="https://fw56lx26ee.ufs.sh/f/FgUaCLdO2IEYLt6tDm8Rbd91AvhCpMxZeJ0qOnzsmtaW25uU"
                type="video/mp4"
              />
              Your browser does not support embedded video.
            </video>
          </div>
        </div>
      </section>

      {/* ══════════ TEAM ══════════ */}
      <section id="team" className="bg-[#fafaf8] px-5 py-20 sm:px-6 sm:py-24 md:px-[7vw] md:py-28">
        <div className="w-full">
          <div className="mb-10 flex flex-col gap-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-[#4F8A4C]">
                Our Team
              </p>
              <h2 className="font-[family-name:var(--font-heading)] text-3xl font-semibold leading-tight text-[#191919] sm:text-4xl">
                The People Behind ETI
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-[#696969] md:text-lg">
              Meet the leaders bringing experience, care and community-rooted vision to our work.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:items-start">
            {featuredLeaders.map((leader, index) => (
              <article
                key={leader.name}
                className={`group relative aspect-[4/5] overflow-hidden rounded-xl bg-[#edf5ed] ${index === 1 ? "lg:mt-10" : index === 3 ? "lg:mt-6" : ""}`}
              >
                <Image
                  src={`/images/team/${leader.image}`}
                  alt={leader.name}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#10160d]/90 via-[#10160d]/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/75">
                    {leader.role}
                  </p>
                  <h3 className="mt-2 font-[family-name:var(--font-heading)] text-xl font-semibold leading-snug sm:text-2xl">
                    {leader.name}
                  </h3>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 flex justify-end">
            <Button asChild className="h-11 w-fit gap-3 rounded-full bg-[#4F8A4C] px-5 text-xs font-semibold uppercase tracking-wide text-white hover:bg-[#3a6b38]">
              <Link href="/team">
                Meet Our Team
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ══════════ TESTIMONIALS ══════════ */}
      

      {/* ══════════ CTA ══════════ */}
      <section className="bg-white px-5 py-16 sm:px-6 sm:py-20 md:px-[7vw] md:py-24">
        <div className="relative isolate overflow-hidden rounded-2xl bg-[#1e3d1c] sm:rounded-[2rem]">
          <div className="absolute inset-0 bg-[#4F8A4C]" />

          <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full border border-white/10" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 left-1/3 h-[28rem] w-[28rem] rounded-full border border-white/10" />

          <div className="relative z-10 grid items-center gap-8 px-6 py-14 sm:px-10 sm:py-16 md:grid-cols-[1fr_17rem] md:gap-12 md:px-14 md:py-20">
            <div>
              <span className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white/65">
                Take Action
              </span>
              <h2 className="max-w-3xl font-[family-name:var(--font-heading)] text-4xl font-bold leading-[1.08] text-white sm:text-5xl md:text-6xl">
                Be Part of the Movement.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
                Every contribution, big or small, helps us reach more farmers, protect more land and feed more families with dignity.
              </p>
            </div>

            <div className="flex flex-col gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm sm:p-5">
              <Button asChild size="lg"
                className="h-12 w-full gap-2 rounded-full border-0 bg-white px-6 text-base font-semibold text-[#191919] hover:bg-gray-100">
                <Link href="/donate">
                  Donate Now <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg"
                className="h-12 w-full rounded-full border border-white/25 bg-white/10 px-6 text-base font-medium text-white hover:bg-white/20">
                <Link href="/contact">Get in Touch</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
