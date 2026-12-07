"use client"

import { useState } from "react"
import { Copy, Check } from "lucide-react"

export function CopyTextButton({ text }: { text: string }) {
  const [status, setStatus] = useState("")

  async function copyText() {
    try {
      await navigator.clipboard.writeText(text)
      setStatus("Copied")
    } catch {
      setStatus("Copy failed — select the email to copy it")
    }
  }

  return (
    <button
      type="button"
      onClick={copyText}
      aria-label="Copy PayPal email"
      className="shrink-0 rounded p-1 text-[#696969] transition-colors hover:text-[#4F8A4C]"
    >
      {status === "Copied" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      <span className="sr-only" aria-live="polite">{status}</span>
    </button>
  )
}
