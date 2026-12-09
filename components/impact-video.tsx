"use client"

import { useRef, useState } from "react"
import { Play } from "lucide-react"

export function ImpactVideo() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [hasStarted, setHasStarted] = useState(false)
  const [playError, setPlayError] = useState("")

  const handlePlay = async () => {
    const video = videoRef.current
    if (!video) return

    setPlayError("")
    try {
      await video.play()
    } catch (error) {
      console.error("Unable to start the Impact video:", error)
      setPlayError("Video playback could not start. Please try again.")
    }
  }

  return (
    <div className="relative aspect-video overflow-hidden rounded-xl bg-[#191919] shadow-lg">
      <video
        ref={videoRef}
        aria-label="Ethical Transformation Impact community video"
        controls={hasStarted}
        playsInline
        preload="metadata"
        poster="/images/eti-community-session.webp"
        className="absolute inset-0 h-full w-full object-cover"
        onPlay={() => setHasStarted(true)}
      >
        <source
          src="https://fw56lx26ee.ufs.sh/f/FgUaCLdO2IEY1cAa6mw95yT8RmVxr3M1iKbCwIQ4codvAWf7"
          type="video/mp4"
        />
        Your browser does not support embedded video.
      </video>
      {!hasStarted && (
        <button
          type="button"
          onClick={handlePlay}
          aria-label="Watch our Impact video"
          className="group absolute inset-0 z-10 flex w-full cursor-pointer items-center justify-center text-left"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20"
          />
          <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#4F8A4C] text-white shadow-xl transition-transform group-hover:scale-110">
            <Play className="ml-1 h-6 w-6 fill-current" aria-hidden="true" />
          </span>
          <span className="absolute bottom-5 left-5 text-white">
            <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-white/75">
              Our Impact
            </span>
            <span className="mt-1 block text-lg font-semibold">
              Watch our impact video
            </span>
          </span>
        </button>
      )}
      {playError && (
        <p
          role="alert"
          className="absolute inset-x-3 bottom-14 z-20 rounded-md bg-black/75 px-3 py-2 text-sm text-white"
        >
          {playError}
        </p>
      )}
    </div>
  )
}
