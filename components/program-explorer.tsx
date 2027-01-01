"use client"

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react"
import { ArrowRight, BookOpen, FlaskConical, Globe, Heart, Leaf, Megaphone, Users } from "lucide-react"
import { ProgramGallery, type ProgramMedia } from "@/components/program-gallery"
import { cn } from "@/lib/utils"

const icons = { leaf: Leaf, book: BookOpen, flask: FlaskConical, megaphone: Megaphone, users: Users, heart: Heart, globe: Globe }

export type Program = {
  id: string
  icon: keyof typeof icons
  title: string
  summary: string
  desc: string
  media: ProgramMedia[]
}

/** Fired by links elsewhere on the page (e.g. the About pills) to open a program. */
export const SELECT_PROGRAM_EVENT = "eti:select-program"

const pad = (n: number) => String(n).padStart(2, "0")

export function ProgramExplorer({ programs }: { programs: Program[] }) {
  const [active, setActive] = useState(0)
  const listRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  // Keep the selected chip visible in the horizontal (mobile) list.
  useEffect(() => {
    const list = listRef.current
    const tab = tabRefs.current[active]
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return
    list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" })
  }, [active])

  const selectById = useCallback(
    (id: string, scroll: boolean) => {
      const index = programs.findIndex((p) => p.id === id)
      if (index === -1) return
      setActive(index)
      if (scroll) document.getElementById("programs")?.scrollIntoView({ behavior: "smooth" })
    },
    [programs],
  )

  // Deep links (#program-research) and clicks from the About pills.
  useEffect(() => {
    const fromHash = () => selectById(window.location.hash.slice(1), true)
    const fromEvent = (e: Event) => selectById((e as CustomEvent<string>).detail, true)
    fromHash()
    window.addEventListener("hashchange", fromHash)
    window.addEventListener(SELECT_PROGRAM_EVENT, fromEvent)
    return () => {
      window.removeEventListener("hashchange", fromHash)
      window.removeEventListener(SELECT_PROGRAM_EVENT, fromEvent)
    }
  }, [selectById])

  const focusTab = (index: number) => {
    const next = (index + programs.length) % programs.length
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  const onTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }
    if (e.key in keys) {
      e.preventDefault()
      focusTab(index + keys[e.key])
    } else if (e.key === "Home") {
      e.preventDefault()
      focusTab(0)
    } else if (e.key === "End") {
      e.preventDefault()
      focusTab(programs.length - 1)
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(280px,0.75fr)_1.6fr] lg:gap-10">
      {/* ── Program list: horizontal chips on mobile, numbered list on desktop ── */}
      <div
        ref={listRef}
        role="tablist"
        aria-label="ETI program areas"
        aria-orientation="vertical"
        className="relative -mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:sticky lg:top-28 lg:mx-0 lg:flex-col lg:self-start lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden"
      >
        {programs.map(({ id, icon, title }, index) => {
          const Icon = icons[icon]
          const selected = index === active
          return (
            <button
              key={id}
              ref={(el) => {
                tabRefs.current[index] = el
              }}
              type="button"
              role="tab"
              id={`${id}-tab`}
              aria-selected={selected}
              aria-controls={`${id}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(e) => onTabKeyDown(e, index)}
              className={cn(
                "group relative flex shrink-0 snap-start items-center gap-3 rounded-full border px-4 py-2.5 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F8A4C]",
                "lg:rounded-xl lg:border-transparent lg:px-5 lg:py-4",
                selected
                  ? "border-[#4F8A4C] bg-[#4F8A4C] text-white shadow-lg shadow-[#4F8A4C]/20"
                  : "border-[#d9e4d7] bg-white text-[#191919] hover:border-[#4F8A4C] lg:bg-transparent lg:hover:bg-[#edf5ed]",
              )}
            >
              <span
                className={cn(
                  "hidden font-[family-name:var(--font-heading)] text-sm font-semibold tabular-nums lg:block",
                  selected ? "text-white/70" : "text-[#4F8A4C]",
                )}
              >
                {pad(index + 1)}
              </span>
              <Icon className={cn("h-4 w-4 shrink-0 lg:hidden", selected ? "text-white" : "text-[#4F8A4C]")} aria-hidden="true" />
              <span className="whitespace-nowrap font-[family-name:var(--font-heading)] text-sm font-medium lg:flex-1 lg:whitespace-normal lg:text-base">
                {title}
              </span>
              <ArrowRight
                aria-hidden="true"
                className={cn(
                  "hidden h-4 w-4 shrink-0 transition-all duration-300 lg:block",
                  selected ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-60",
                )}
              />
            </button>
          )
        })}
      </div>

      {/* ── Detail panels: stacked in one grid cell so the height never jumps ── */}
      <div className="grid [grid-template-areas:'stack']">
        {programs.map(({ id, icon, title, summary, desc, media }, index) => {
          const Icon = icons[icon]
          const selected = index === active
          const next = programs[(index + 1) % programs.length]
          return (
            <section
              key={id}
              id={`${id}-panel`}
              role="tabpanel"
              aria-labelledby={`${id}-tab`}
              inert={!selected}
              className={cn(
                "flex flex-col gap-6 [grid-area:stack] transition-[opacity,transform] duration-500 ease-out",
                selected ? "translate-y-0 opacity-100" : "pointer-events-none invisible translate-y-3 opacity-0 max-lg:hidden",
              )}
            >
              <ProgramGallery
                title={title}
                media={media}
                priority={index === 0}
                overlay={
                  <>
                    <span className="mb-3 flex items-center gap-3 text-white/80">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#4F8A4C] text-white">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-[0.16em]">
                        Program {pad(index + 1)} / {pad(programs.length)}
                      </span>
                    </span>
                    <span className="block font-[family-name:var(--font-heading)] text-2xl font-semibold leading-tight text-white sm:text-4xl">
                      {title}
                    </span>
                  </>
                }
              />

              <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-end md:gap-10">
                <div>
                  <p className="font-[family-name:var(--font-heading)] text-lg font-medium leading-snug text-[#191919] sm:text-xl">
                    {summary}
                  </p>
                  <p className="mt-3 text-base leading-relaxed text-[#696969]">{desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => focusTab(index + 1)}
                  className="group inline-flex items-center gap-3 self-start text-left text-sm font-semibold text-[#4F8A4C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4F8A4C] md:self-end"
                >
                  <span>
                    <span className="block text-xs font-medium uppercase tracking-[0.14em] text-[#696969]">Next</span>
                    <span className="whitespace-nowrap">{next.title}</span>
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#4F8A4C] transition-colors group-hover:bg-[#4F8A4C] group-hover:text-white">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
