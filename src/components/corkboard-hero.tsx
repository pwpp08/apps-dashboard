import { BOARD_CONNECTIONS } from "@/data/apps"
import type { AppEntry } from "@/types/app"
import { cn } from "cn"
import { ArrowUpRight, Download } from "lucide-react"

type CorkboardHeroProps = {
  apps: AppEntry[]
  selectedAppId: string | null
  onSelectApp: (app: AppEntry) => void
}

function getPrimaryAction(app: AppEntry) {
  const primaryAsset =
    app.latestRelease?.assets.find((a) => a.isPrimary) ??
    app.latestRelease?.assets[0]
  if (primaryAsset) {
    return {
      href: primaryAsset.url,
      label: `Download ${primaryAsset.name}`,
      isPwa: false,
    }
  }
  return {
    href: app.liveUrl ?? app.repoUrl,
    label: `Open ${app.name}`,
    isPwa: true,
  }
}

export function CorkboardHero({
  apps,
  selectedAppId,
  onSelectApp,
}: CorkboardHeroProps) {
  const byId = new Map(apps.map((a) => [a.id, a]))

  return (
    <section
      id="board"
      aria-label="App pinboard"
      className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 sm:pt-6"
    >
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d0c0b] shadow-[0_28px_80px_-15px_rgba(0,0,0,0.9)] sm:rounded-3xl">
        {/* Outer walnut corkboard frame resting on the desk */}
        <div className="relative mx-2.5 mt-2.5 rounded-t-xl border-[10px] border-[#2c190e] bg-[#5c3a1f] shadow-[inset_0_0_32px_rgba(0,0,0,0.85),0_12px_30px_rgba(0,0,0,0.75)] sm:mx-4 sm:mt-4 sm:border-[14px]">
          {/* Wood bevel highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-[1px] rounded-xs border border-[#5b3822]/45"
          />

          {/* Corkboard surface */}
          <div
            className="relative overflow-hidden"
            style={{
              backgroundColor: "#754c29",
              backgroundImage: [
                "radial-gradient(ellipse 68% 65% at 44% 34%, rgba(214, 158, 96, 0.38), rgba(32, 16, 7, 0.78))",
                "repeating-radial-gradient(circle at 20% 25%, rgba(26, 13, 5, 0.16) 0 1px, transparent 1px 3.5px)",
                "repeating-radial-gradient(circle at 75% 70%, rgba(255, 224, 180, 0.09) 0 1px, transparent 1px 4.5px)",
              ].join(", "),
            }}
          >
            {/* Subtle SVG cork grain overlay */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.18] mix-blend-overlay"
            >
              <filter id="cork-noise">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.85"
                  numOctaves="3"
                  stitchTiles="stitch"
                />
              </filter>
              <rect width="100%" height="100%" filter="url(#cork-noise)" />
            </svg>

            {/* Studio lamp vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 shadow-[inset_0_0_110px_rgba(10,5,2,0.82)]"
            />

            {/* Decorative pinned paper scraps along left & right edges (matching reference board) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-14 -left-2 hidden h-28 w-20 rotate-6 rounded-xs border border-black/20 bg-[#dcd1b6]/80 p-2 shadow-md lg:block"
            >
              <div className="mx-auto -mt-3 size-2.5 rounded-full bg-slate-700 shadow" />
              <div className="mt-3 space-y-1.5 opacity-35">
                <div className="h-1 w-full rounded bg-stone-700" />
                <div className="h-1 w-4/5 rounded bg-stone-700" />
                <div className="h-1 w-full rounded bg-stone-700" />
                <div className="h-1 w-3/5 rounded bg-stone-700" />
              </div>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-44 left-3 hidden h-16 w-20 -rotate-7 rounded-xs border border-black/25 bg-[#e5dcc5]/90 p-1 shadow-lg lg:block"
            >
              <div className="h-full w-full bg-gradient-to-br from-slate-700 via-slate-800 to-stone-900 opacity-85" />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-12 left-4 hidden size-14 -rotate-3 rounded-xs border border-black/20 bg-[#4b6a88]/85 shadow-md lg:block"
            >
              <div className="mx-auto mt-1 size-2 rounded-full bg-red-600 shadow" />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-10 -right-2 hidden h-28 w-20 -rotate-6 rounded-xs border border-black/20 bg-[#dfd5bc]/80 p-2 shadow-md lg:block"
            >
              <div className="mx-auto -mt-3 size-2.5 rounded-full bg-amber-600 shadow" />
              <div className="mt-3 space-y-1.5 opacity-30">
                <div className="h-1 w-full rounded bg-stone-700" />
                <div className="h-1 w-3/4 rounded bg-stone-700" />
                <div className="h-1 w-5/6 rounded bg-stone-700" />
              </div>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-2 bottom-10 hidden h-24 w-16 rotate-5 rounded-xs border border-black/20 bg-[#d8ceb4]/80 p-2 shadow-md lg:block"
            >
              <div className="mx-auto -mt-3 size-2 rounded-full bg-red-700 shadow" />
            </div>

            {/* Desktop detective pinboard */}
            <div className="relative hidden h-[470px] w-full md:block lg:h-[520px]">
              {/* Red connecting strings */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <defs>
                  <filter
                    id="thread-shadow"
                    x="-10%"
                    y="-10%"
                    width="120%"
                    height="120%"
                  >
                    <feDropShadow
                      dx="0"
                      dy="0.45"
                      stdDeviation="0.35"
                      floodColor="#140403"
                      floodOpacity="0.7"
                    />
                  </filter>
                </defs>
                {BOARD_CONNECTIONS.map(([fromId, toId]) => {
                  const from = byId.get(fromId)
                  const to = byId.get(toId)
                  if (!from || !to) return null
                  const x1 = from.board.x
                  const y1 = from.board.y - 16
                  const x2 = to.board.x
                  const y2 = to.board.y - 16
                  const mx = (x1 + x2) / 2
                  const my = (y1 + y2) / 2 + 3.2
                  return (
                    <path
                      key={`${fromId}-${toId}`}
                      d={`M ${x1} ${y1} Q ${mx} ${my}, ${x2} ${y2}`}
                      fill="none"
                      stroke="#c82d28"
                      strokeOpacity="0.82"
                      strokeWidth="0.36"
                      filter="url(#thread-shadow)"
                    />
                  )
                })}
              </svg>

              {/* Pinned icon polaroids */}
              {apps.map((app) => {
                const action = getPrimaryAction(app)
                const isSelected = selectedAppId === app.id
                const versionText = app.latestRelease?.versionLabel ?? "Live"

                return (
                  <div
                    key={app.id}
                    style={{
                      left: `${app.board.x}%`,
                      top: `${app.board.y}%`,
                      transform: `translate(-50%, -50%) rotate(${app.board.rotate}deg)`,
                    }}
                    className={cn(
                      "group absolute w-[124px] transition-all duration-200 ease-out hover:z-30 hover:scale-[1.06] hover:rotate-0 focus-within:z-30 focus-within:rotate-0 lg:w-[144px]",
                      isSelected && "z-30 scale-[1.05]"
                    )}
                  >
                    {/* Red 3D pushpin */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-2.5 left-1/2 z-20 -translate-x-1/2"
                    >
                      <div className="mx-auto h-2 w-1.5 translate-y-2 rounded-b-full bg-black/60 blur-[1px]" />
                      <div className="size-4 rounded-full bg-gradient-to-br from-rose-400 via-red-600 to-red-950 shadow-[0_3px_6px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.45)]" />
                    </div>

                    {/* Vertical Polaroid Frame */}
                    <div
                      className={cn(
                        "relative rounded-[2px] border border-black/30 bg-[#ead9b4] p-2 pb-3 text-[#181613] shadow-[0_12px_24px_rgba(0,0,0,0.58)] transition-shadow group-hover:shadow-[0_20px_38px_rgba(0,0,0,0.75)] sm:p-2.5 sm:pb-3.5",
                        isSelected && "ring-2 ring-white/90"
                      )}
                    >
                      <button
                        type="button"
                        onClick={() => onSelectApp(app)}
                        aria-label={`Inspect ${app.name} (${versionText})`}
                        className="block w-full text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181613]"
                      >
                        {/* Dark square matte icon window */}
                        <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-[2px] border border-black/25 bg-[#101216] p-3">
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 opacity-28"
                            style={{
                              background: `radial-gradient(circle at 50% 45%, ${app.accentHex}, transparent 72%)`,
                            }}
                          />
                          <img
                            src={app.icon}
                            alt={`${app.name} icon`}
                            className="relative z-10 size-[68%] rounded-2xl object-cover shadow-[0_8px_18px_rgba(0,0,0,0.6)] transition-transform duration-200 group-hover:scale-105"
                          />
                        </div>

                        {/* Polaroid chin label */}
                        <div className="mt-2 truncate font-heading text-xs font-bold tracking-tight text-[#171512]">
                          {app.name}
                        </div>
                        <div className="truncate font-mono text-[9.5px] text-[#5c5141]">
                          {versionText}
                        </div>
                      </button>

                      {/* Direct download action pill appearing on hover/focus/touch */}
                      <a
                        href={action.href}
                        target={action.isPwa ? "_blank" : undefined}
                        rel={action.isPwa ? "noreferrer" : undefined}
                        download={!action.isPwa ? true : undefined}
                        title={action.label}
                        aria-label={action.label}
                        className="actions-reveal absolute right-1.5 bottom-1.5 inline-flex size-6 items-center justify-center rounded-full bg-[#181613] text-[#ead9b4] shadow-sm transition-all hover:scale-105 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181613]"
                      >
                        {action.isPwa ? (
                          <ArrowUpRight className="size-3" />
                        ) : (
                          <Download className="size-3" />
                        )}
                      </a>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Mobile / Tablet responsive icon pinboard */}
            <div className="grid grid-cols-2 gap-4 p-4 sm:grid-cols-3 md:hidden">
              {apps.map((app) => {
                const action = getPrimaryAction(app)
                const versionText = app.latestRelease?.versionLabel ?? "Live"
                return (
                  <div
                    key={app.id}
                    className="relative rounded-[2px] border border-black/30 bg-[#ead9b4] p-2 pb-2.5 text-[#181613] shadow-lg"
                  >
                    <div
                      aria-hidden="true"
                      className="mx-auto -mt-3.5 mb-1.5 size-3.5 rounded-full bg-gradient-to-br from-rose-400 via-red-600 to-red-950 shadow-md"
                    />
                    <button
                      type="button"
                      onClick={() => onSelectApp(app)}
                      className="block w-full text-center"
                    >
                      <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-[2px] border border-black/20 bg-[#101216] p-3">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 opacity-25"
                          style={{
                            background: `radial-gradient(circle at 50% 45%, ${app.accentHex}, transparent 72%)`,
                          }}
                        />
                        <img
                          src={app.icon}
                          alt={`${app.name} icon`}
                          className="relative z-10 size-[68%] rounded-xl object-cover shadow-md"
                        />
                      </div>
                      <div className="mt-1.5 truncate font-heading text-xs font-bold">
                        {app.name}
                      </div>
                      <div className="truncate font-mono text-[9.5px] text-[#5c5141]">
                        {versionText}
                      </div>
                    </button>
                    <a
                      href={action.href}
                      target={action.isPwa ? "_blank" : undefined}
                      rel={action.isPwa ? "noreferrer" : undefined}
                      download={!action.isPwa ? true : undefined}
                      aria-label={action.label}
                      className="absolute right-1.5 bottom-1.5 inline-flex size-6 items-center justify-center rounded-full bg-[#181613] text-[#ead9b4]"
                    >
                      {action.isPwa ? (
                        <ArrowUpRight className="size-3" />
                      ) : (
                        <Download className="size-3" />
                      )}
                    </a>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Wooden desk ledge with studio props (matching reference bottom bar) */}
        <div
          aria-hidden="true"
          className="relative h-10 border-t border-[#4b2d1c] bg-gradient-to-b from-[#331d10] via-[#221209] to-[#130a04] sm:h-12"
        >
          {/* Left: small potted plant & dark mug */}
          <div className="absolute -top-6 left-6 hidden items-end gap-4 sm:flex">
            <div className="relative flex flex-col items-center">
              <div className="flex -space-x-1.5">
                <span className="h-6 w-3 -rotate-18 rounded-full bg-emerald-800 shadow" />
                <span className="h-7 w-3 rounded-full bg-emerald-700 shadow" />
                <span className="h-6 w-3 rotate-18 rounded-full bg-emerald-900 shadow" />
              </div>
              <div className="h-5 w-7 rounded-b-md border-t border-stone-500/30 bg-[#3a3632] shadow-md" />
            </div>
            <div className="h-6 w-5 rounded-b-sm border-t border-white/10 bg-[#1a222b] shadow-md" />
          </div>

          {/* Center-left: small spiral notepad + pencil */}
          <div className="absolute -top-2 left-1/4 hidden -rotate-3 rounded-xs border border-black/40 bg-[#cbbba0] px-5 py-1.5 shadow-md md:block">
            <div className="h-1 w-10 rotate-6 rounded-full bg-amber-600/80" />
          </div>

          {/* Right: small sticky note stack & books */}
          <div className="absolute -top-2 right-8 hidden items-end gap-2 sm:flex">
            <div className="h-2.5 w-8 rounded-xs bg-[#3e5266] shadow" />
            <div className="h-2.5 w-7 rounded-xs bg-[#c7ab6c] shadow" />
            <div className="h-4 w-12 rounded-xs border-t border-white/10 bg-[#252429] shadow" />
          </div>
        </div>
      </div>
    </section>
  )
}
