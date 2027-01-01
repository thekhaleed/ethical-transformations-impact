"use client"

import { useRef, useState, type ReactNode } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Expand, Play, X } from "lucide-react"

export type ProgramMedia =
  | { type: "image"; src: string; alt: string; caption?: string }
  | { type: "video"; src: string; poster: string; alt: string; caption?: string }

const thumbOf = (item: ProgramMedia) => (item.type === "video" ? item.poster : item.src)

/**
 * A featured photo (first media item) with the rest as thumbnails underneath.
 * Every item opens in a full-screen viewer with previous/next navigation.
 */
export function ProgramGallery({
  title,
  media,
  overlay,
  priority = false,
}: {
  title: string
  media: ProgramMedia[]
  overlay?: ReactNode
  priority?: boolean
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [active, setActive] = useState(0)

  if (media.length === 0) return null

  const open = (index: number) => {
    setActive(index)
    dialogRef.current?.showModal()
  }
  const close = () => dialogRef.current?.close()
  const step = (delta: number) => setActive((i) => (i + delta + media.length) % media.length)

  const [feature, ...rest] = media
  const current = media[active]

  return (
    <div className={rest.length > 0 ? "grid gap-3 sm:grid-cols-[minmax(0,3fr)_minmax(0,1fr)]" : ""}>
      <button
        type="button"
        onClick={() => open(0)}
        aria-label={`Open ${title} gallery: ${feature.alt}`}
        className="group/feature relative block aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#dfe9dd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F8A4C]"
      >
        <Image
          src={thumbOf(feature)}
          alt=""
          fill
          priority={priority}
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover/feature:scale-[1.03]"
        />
        <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
        <span
          aria-hidden="true"
          className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-black/45 px-3 py-1.5 text-xs font-medium text-white opacity-0 backdrop-blur-sm transition-opacity group-hover/feature:opacity-100 group-focus-visible/feature:opacity-100"
        >
          <Expand className="h-3.5 w-3.5" /> View gallery
        </span>
        {overlay && <span className="absolute inset-x-0 bottom-0 block p-5 text-left sm:p-7">{overlay}</span>}
      </button>

      {rest.length > 0 && (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-1 sm:grid-rows-[repeat(auto-fit,minmax(0,1fr))]">
          {rest.map((item, i) => (
            <li key={item.src} className="sm:min-h-0">
              <button
                type="button"
                onClick={() => open(i + 1)}
                aria-label={`Open ${item.type === "video" ? "video" : "photo"} ${i + 2} of ${media.length}: ${item.alt}`}
                className="group/thumb relative block aspect-[4/3] w-full sm:aspect-auto sm:h-full overflow-hidden rounded-lg bg-[#dfe9dd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F8A4C]"
              >
                <Image
                  src={thumbOf(item)}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 15vw, (min-width: 640px) 25vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover/thumb:scale-105"
                />
                {item.type === "video" && (
                  <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#4F8A4C] text-white">
                      <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
                    </span>
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}

      <dialog
        ref={dialogRef}
        aria-label={`${title} gallery`}
        onClick={(e) => {
          if (e.target === e.currentTarget) close()
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1)
          if (e.key === "ArrowLeft") step(-1)
        }}
        className="m-auto w-[min(92vw,1000px)] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-black/85"
      >
        <figure className="relative">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-black sm:aspect-[3/2]">
            {current.type === "video" ? (
              <video
                key={current.src}
                src={current.src}
                poster={current.poster}
                aria-label={current.alt}
                controls
                playsInline
                preload="metadata"
                className="h-full w-full object-contain"
              />
            ) : (
              <Image key={current.src} src={current.src} alt={current.alt} fill sizes="92vw" className="object-contain" />
            )}
          </div>
          <figcaption className="mt-3 flex items-center justify-between gap-4 text-sm text-white">
            <span>
              <span className="font-semibold">{title}</span>
              {current.caption ? ` · ${current.caption}` : ""}
            </span>
            <span className="shrink-0 text-white/70">
              {active + 1} / {media.length}
            </span>
          </figcaption>

          <button
            type="button"
            onClick={close}
            aria-label="Close gallery"
            className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
          {media.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous"
                className="absolute left-2 top-[calc(50%-1.25rem)] flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next"
                className="absolute right-2 top-[calc(50%-1.25rem)] flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </figure>
      </dialog>
    </div>
  )
}
