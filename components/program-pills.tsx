"use client"

type ProgramLink = {
  id: string
  title: string
}

export function ProgramPills({ programs }: { programs: ProgramLink[] }) {
  return (
    <div className="flex flex-wrap content-start gap-3">
      {programs.map(({ id, title }) => (
        <a
          key={id}
          href={`#${id}`}
          onClick={() => {
            const details = document.getElementById(id)
            if (details instanceof HTMLDetailsElement) details.open = true
          }}
          className="rounded-full border border-[#d9e4d7] px-5 py-2.5 text-base font-medium text-[#4F8A4C] transition-colors hover:border-[#4F8A4C] hover:bg-[#edf5ed] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F8A4C]"
        >
          {title}
        </a>
      ))}
    </div>
  )
}
