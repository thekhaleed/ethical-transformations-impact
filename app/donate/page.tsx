import Image from "next/image"
import donateHeroImage from "../../public/images/eti-women-community.webp"
import { CopyTextButton } from "@/components/copy-text-button"
import { Button } from "@/components/ui/button"
import { Shield, Heart, CreditCard, ArrowUpRight, CheckCircle2, Wallet, Smartphone } from "lucide-react"

/* PayPal checkout links, one per amount. */
const PAYPAL_ANY_AMOUNT = "https://www.paypal.com/ncp/payment/R5BQVUP6YVXFA"

const tiers = [
  {
    amount: "$100",
    href: "https://www.paypal.com/ncp/payment/JXJ237J73YFKU",
    title: "Supporter",
    desc: "Fund community workshops and training materials for smallholder farmers.",
    impact: "Supports 5 farmers with educational resources",
    featured: false,
  },
  {
    amount: "$300",
    href: "https://www.paypal.com/ncp/payment/DD3PWBCMEPH22",
    title: "Advocate",
    desc: "Contribute to sustainable farming equipment, seeds, and field tools.",
    impact: "Equips 20 farmers with essential tools",
    featured: true,
  },
  {
    amount: "$1000",
    href: "https://www.paypal.com/ncp/payment/46RJ55Z264RYE",
    title: "Champion",
    desc: "Enable large-scale community development and agroecology programs.",
    impact: "Transforms an entire village farming system",
    featured: false,
  },
]

const otherAmounts = [
  { amount: "$10", href: "https://www.paypal.com/ncp/payment/LJU8JZJWJ8B26" },
  { amount: "$20", href: "https://www.paypal.com/ncp/payment/Q89JT8UC94M46" },
  { amount: "$50", href: "https://www.paypal.com/ncp/payment/CNJ6DDMC2UWVL" },
  { amount: "$500", href: "https://www.paypal.com/ncp/payment/2R89XES8KZLG6" },
]

const external = { target: "_blank", rel: "noopener noreferrer" } as const

const trustBadges = [
  { icon: Shield,     label: "SSL Encrypted",   sub: "Secure transactions" },
  { icon: Heart,      label: "Tax Deductible",   sub: "Official nonprofit" },
  { icon: CreditCard, label: "100% Transparent", sub: "Full fund reporting" },
]

export default function DonatePage() {
  return (
    <div className="bg-white text-[#191919]">

      {/* ── PAGE HERO ── */}
      <section className="relative pt-36 pb-24 px-6 md:px-12 overflow-hidden bg-[#0f1f10]">
        <div className="mx-auto max-w-7xl grid md:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-6">
            <span className="inline-flex items-center gap-2 text-[#6db96a] text-xs font-bold uppercase tracking-[0.15em]">
              <span className="w-8 h-0.5 bg-[#6db96a]" /> Make a Difference
            </span>
            <h1 className="font-[family-name:var(--font-heading)] text-5xl md:text-6xl font-bold text-white leading-[1.08]">
              Your Gift Feeds<br />
              <span className="text-[#6db96a]">Real Change.</span>
            </h1>
            <p className="text-white/60 text-lg leading-relaxed max-w-md">
              Every contribution — big or small — goes directly to farmers, communities, and the ecosystems that sustain us all.
            </p>
          </div>
          <div className="relative h-72 overflow-hidden rounded-3xl bg-[#1e3d1c] shadow-xl md:h-96">
            <Image
              src={donateHeroImage}
              alt="ETI community members participating in a program"
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              placeholder="blur"
              className="object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur rounded-xl px-5 py-3">
              <p className="text-[#4F8A4C] font-bold text-sm">500+ farmers reached</p>
              <p className="text-[#696969] text-xs">through donor-funded programs</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── DONATION TIERS ── */}
      <section className="py-24 px-6 md:px-12">
        <div className="mx-auto max-w-5xl flex flex-col gap-12">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 text-[#4F8A4C] text-xs font-bold uppercase tracking-[0.15em] mb-4">
              <span className="w-8 h-0.5 bg-[#4F8A4C]" /> Choose Your Impact
            </span>
            <h2 className="font-[family-name:var(--font-heading)] text-4xl font-bold text-[#191919]">
              How Would You Like to Give?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {tiers.map((tier) => (
              <div
                key={tier.title}
                className={`relative flex flex-col gap-5 rounded-xl p-7 border transition-all duration-200 ${
                  tier.featured
                    ? "bg-[#4F8A4C] border-[#4F8A4C] text-white shadow-xl shadow-[#4F8A4C]/20 scale-[1.03]"
                    : "bg-white border-gray-100 shadow-sm hover:shadow-md hover:border-[#4F8A4C]/30"
                }`}
              >
                {tier.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-[#4F8A4C] text-xs font-bold uppercase tracking-widest px-4 py-1 rounded-full whitespace-nowrap">
                    Most Popular
                  </span>
                )}
                <div>
                  <p className={`text-xs font-bold uppercase tracking-widest mb-1 ${tier.featured ? "text-white/60" : "text-[#4F8A4C]"}`}>
                    {tier.title}
                  </p>
                  <p className={`font-[family-name:var(--font-heading)] text-4xl font-bold ${tier.featured ? "text-white" : "text-[#191919]"}`}>
                    {tier.amount}
                  </p>
                </div>
                <p className={`text-sm leading-relaxed ${tier.featured ? "text-white/75" : "text-[#696969]"}`}>
                  {tier.desc}
                </p>
                <div className={`flex items-start gap-2 text-sm ${tier.featured ? "text-white/80" : "text-[#4F8A4C]"}`}>
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{tier.impact}</span>
                </div>
                <Button
                  asChild
                  className={`w-full rounded-full h-11 font-semibold mt-auto gap-1.5 ${
                    tier.featured
                      ? "bg-white text-[#4F8A4C] hover:bg-white/90"
                      : "bg-[#4F8A4C] text-white hover:bg-[#3a6b38]"
                  }`}
                >
                  <a href={tier.href} {...external} aria-label={`Donate ${tier.amount} with PayPal (opens in a new tab)`}>
                    Donate {tier.amount} <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </Button>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-center gap-4">
            <p className="text-sm font-medium text-[#696969]">Or choose another amount</p>
            <div className="flex flex-wrap justify-center gap-3">
              {otherAmounts.map(({ amount, href }) => (
                <a
                  key={amount}
                  href={href}
                  {...external}
                  aria-label={`Donate ${amount} with PayPal (opens in a new tab)`}
                  className="min-w-20 rounded-full border border-[#d9e4d7] bg-white px-6 py-2.5 text-center font-[family-name:var(--font-heading)] text-base font-semibold text-[#191919] transition-colors hover:border-[#4F8A4C] hover:bg-[#edf5ed] hover:text-[#4F8A4C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F8A4C]"
                >
                  {amount}
                </a>
              ))}
              <a
                href={PAYPAL_ANY_AMOUNT}
                {...external}
                aria-label="Donate any amount with PayPal (opens in a new tab)"
                className="rounded-full border border-[#4F8A4C] bg-[#edf5ed] px-6 py-2.5 font-[family-name:var(--font-heading)] text-base font-semibold text-[#4F8A4C] transition-colors hover:bg-[#4F8A4C] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F8A4C]"
              >
                Any amount
              </a>
            </div>
            <p className="flex items-center gap-1.5 text-xs text-[#696969]">
              <Shield className="h-3.5 w-3.5 text-[#4F8A4C]" aria-hidden="true" />
              Secure checkout with PayPal. Opens in a new tab. Pay with a PayPal account or card.
            </p>
          </div>
        </div>
      </section>

      {/* ── CUSTOM AMOUNT ── */}
      <section className="py-16 px-6 md:px-12 bg-[#f9f9f9] border-y border-gray-100">
        <div className="mx-auto max-w-xl text-center flex flex-col items-center gap-5">
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[#191919]">
            Give a Custom Amount.
          </h2>
          <p className="text-[#696969] text-sm leading-relaxed">
            Every contribution makes a difference. Choose any amount you&apos;re comfortable with on PayPal&apos;s secure checkout.
            Giving in Kenyan Shillings? Use the <a href="#donate" className="font-semibold text-[#4F8A4C] underline underline-offset-2">KCB Paybill</a> below.
          </p>
          <Button asChild className="rounded-full h-12 bg-[#4F8A4C] hover:bg-[#3a6b38] text-white px-8 font-semibold gap-1.5">
            <a href={PAYPAL_ANY_AMOUNT} {...external} aria-label="Donate any amount with PayPal (opens in a new tab)">
              Donate any amount <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </Button>
        </div>
      </section>

      {/* ── PAYMENT METHODS ── */}
      <section className="py-24 px-6 md:px-12 bg-white" id="donate">
        <div className="mx-auto max-w-5xl flex flex-col gap-12">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 text-[#4F8A4C] text-xs font-bold uppercase tracking-[0.15em] mb-4">
              <span className="w-8 h-0.5 bg-[#4F8A4C]" /> Other Ways to Give
            </span>
            <h2 className="font-[family-name:var(--font-heading)] text-4xl font-bold text-[#191919]">
              Payment Methods
            </h2>
            <p className="text-[#696969] mt-3 text-base max-w-lg mx-auto">
              Give via KCB Paybill or PayPal. All funds go 100% directly to our programs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">

            {/* ── MPESA ── */}
            <div className="rounded-xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
              <div className="flex items-center gap-3 px-6 py-4 bg-[#f9f9f9] border-b border-gray-100">
                <div className="w-9 h-9 rounded-lg bg-[#edf5ed] flex items-center justify-center">
                  <Smartphone className="w-5 h-5 text-[#4F8A4C]" />
                </div>
                <div>
                  <p className="font-[family-name:var(--font-heading)] font-bold text-[#191919] text-sm">KCB Paybill</p>
                  <p className="text-[#696969] text-xs">Pay via M-Pesa Paybill</p>
                </div>
              </div>
              <div className="px-6 py-5 flex flex-col gap-4 flex-1">
                {/* Paybill + Account highlight */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#edf5ed] rounded-xl p-4 text-center">
                    <p className="text-[#4F8A4C] text-xs font-bold uppercase tracking-wider mb-1">Paybill No.</p>
                    <p className="font-[family-name:var(--font-heading)] font-bold text-[#191919] text-2xl tracking-wide">
                    522522
                    </p>
                  </div>
                  <div className="bg-[#edf5ed] rounded-xl p-4 text-center">
                    <p className="text-[#4F8A4C] text-xs font-bold uppercase tracking-wider mb-1">Account No.</p>
                    <p className="font-[family-name:var(--font-heading)] font-bold text-[#191919] text-2xl tracking-wide">
                      1357548737
                    </p>
                  </div>
                </div>
                <p className="text-center text-sm text-[#696969]">
                  Account name: <span className="font-semibold text-[#191919]">Ethical Transformation</span>
                </p>

                {/* Step-by-step */}
                <div className="flex flex-col gap-2 pt-1">
                  <p className="text-[#696969] text-xs font-bold uppercase tracking-wider">How to pay</p>
                  {[
                    "Go to M-Pesa on your phone",
                    "Select Lipa na M-Pesa",
                    "Select Pay Bill",
                    "Enter Paybill: 522522",
                    "Enter Account: 1357548737",
                    "Enter amount & your PIN",
                  ].map((step, i) => (
                    <div key={step} className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-[#4F8A4C] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <span className="text-[#696969] text-xs leading-relaxed">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ── PAYPAL ── */}
            <div className="rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
              <div className="flex items-center gap-3 px-6 py-4 bg-[#f9f9f9] border-b border-gray-100">
                <div className="w-9 h-9 rounded-lg bg-[#edf5ed] flex items-center justify-center">
                  <Wallet className="w-5 h-5 text-[#4F8A4C]" />
                </div>
                <div>
                  <p className="font-[family-name:var(--font-heading)] font-bold text-[#191919] text-sm">PayPal</p>
                  <p className="text-[#696969] text-xs">Fast, secure international giving</p>
                </div>
              </div>
              <div className="px-6 py-8 flex flex-col items-center gap-6 flex-1 justify-center">
                {/* PayPal logo wordmark */}
                <div className="flex items-center gap-1">
                  <span className="font-bold text-[#003087] text-2xl">Pay</span>
                  <span className="font-bold text-[#009cde] text-2xl">Pal</span>
                </div>
                <p className="text-[#696969] text-sm text-center leading-relaxed max-w-xs">
                  Give any amount through PayPal&apos;s secure checkout. You can pay with a PayPal account or a debit or credit card.
                </p>
                <div className="flex flex-col items-center gap-3 w-full max-w-xs">
                  <Button asChild className="w-full rounded-full h-11 bg-[#009cde] hover:bg-[#007ab8] text-white font-bold gap-2">
                    <a href={PAYPAL_ANY_AMOUNT} {...external} aria-label="Donate with PayPal (opens in a new tab)">
                      Donate with PayPal <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </Button>
                  <p className="text-[#696969] text-xs pt-2">Or send directly to our PayPal email</p>
                  <div className="flex items-center gap-2 bg-[#f9f9f9] border border-gray-100 rounded-xl px-4 py-2.5 w-full justify-between">
                    <span className="text-[#191919] text-sm font-semibold break-all">ethicaltransformationi@gmail.com</span>
                    <CopyTextButton text="ethicaltransformationi@gmail.com" />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── TRUST BADGES ── */}
      <section className="py-16 px-6 md:px-12 bg-[#f9f9f9] border-t border-gray-100">
        <div className="mx-auto max-w-4xl grid sm:grid-cols-3 gap-6">
          {trustBadges.map(({ icon: Icon, label, sub }) => (
            <div key={label} className="flex items-center gap-4 p-5 rounded-2xl bg-white border border-gray-100 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-[#edf5ed] flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-[#4F8A4C]" />
              </div>
              <div>
                <p className="font-[family-name:var(--font-heading)] font-bold text-[#191919] text-sm">{label}</p>
                <p className="text-[#696969] text-xs">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── IMPACT QUOTE ── */}
      <section className="py-20 px-6 md:px-12 bg-[#4F8A4C]">
        <div className="mx-auto max-w-3xl text-center text-white flex flex-col gap-5">
          <p className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-bold leading-snug">
            &ldquo;Every contribution, no matter the size, helps build a more sustainable and equitable world.&rdquo;
          </p>
          <p className="text-white/60 text-sm uppercase tracking-widest">— ETI Mission</p>
        </div>
      </section>

    </div>
  )
}
