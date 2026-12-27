import type { AppEntry } from "@/types/app"
import { cn } from "cn"
import { Lock, Tv } from "lucide-react"

type AppPreviewProps = {
  app: AppEntry
  className?: string
}

function NotelyRender({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0f2419] via-[#101814] to-[#0a0d0b] p-2.5 select-none",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 -left-8 size-36 rounded-full bg-[#166534]/35 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -bottom-8 size-32 rounded-full bg-[#0088ff]/20 blur-2xl"
      />

      {/* Android Tablet Frame */}
      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-xl border-[3px] border-[#262a28] bg-[#f6f6f6] text-[#111111] shadow-[0_14px_32px_rgba(0,0,0,0.65)]">
        {/* Document tabs + floating S Pen tool tray */}
        <div className="flex items-center justify-between border-b border-[#dcdcdc] bg-[#f2f2f2] px-2 py-1">
          <div className="flex items-center gap-1">
            <span className="rounded-md border border-[#d4d4d4] bg-white px-1.5 py-0.5 text-[7.5px] font-semibold text-[#111]">
              Bio Notes
            </span>
            <span className="rounded-md px-1.5 py-0.5 text-[7.5px] font-medium text-[#555]">
              Slides.pdf
            </span>
          </div>
          <div className="flex items-center gap-1 rounded-full border border-black/10 bg-white px-1.5 py-0.5 shadow-2xs">
            <span className="size-1.5 rounded-full bg-[#0088ff]" />
            <span className="size-1.5 rounded-full bg-[#ff8d28]" />
            <span className="size-1.5 rounded-full bg-[#34c759]" />
            <span className="text-[7px] font-semibold text-[#2b2b2b]">
              Pen · Lasso · Audio
            </span>
          </div>
        </div>

        {/* Split view: Handwritten page + Side FSRS study panel */}
        <div className="flex min-h-0 flex-1">
          {/* Ink Canvas */}
          <div
            className="relative flex-1 bg-white p-2"
            style={{
              backgroundImage:
                "linear-gradient(to right, #e9edf3 1px, transparent 1px), linear-gradient(to bottom, #e9edf3 1px, transparent 1px)",
              backgroundSize: "10px 10px",
            }}
          >
            <svg
              viewBox="0 0 155 100"
              className="h-full w-full"
              aria-hidden="true"
            >
              {/* Handwritten ink & highlight */}
              <path
                d="M8 22 Q 26 8, 44 20 T 82 14"
                fill="none"
                stroke="#0088ff"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M10 42 H 102"
                stroke="#ffeb99"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <text x="12" y="45" fontSize="8.5" fontWeight="600" fill="#111">
                Action potential
              </text>
              {/* Drawn clean shape + arrow */}
              <circle
                cx="30"
                cy="74"
                r="13"
                fill="#d8f0ff"
                stroke="#0088ff"
                strokeWidth="1.5"
              />
              <path
                d="M48 74 H 74 M 70 70 L 75 74 L 70 78"
                fill="none"
                stroke="#2b2b2b"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              {/* Sticky note */}
              <rect
                x="92"
                y="54"
                width="54"
                height="36"
                rx="4"
                fill="#ffeb99"
                stroke="#e5b800"
                strokeWidth="0.9"
              />
              <text x="98" y="69" fontSize="7.5" fontWeight="700" fill="#2b2b2b">
                Na⁺ influx
              </text>
              <text x="98" y="80" fontSize="6.5" fill="#555">
                +30 mV peak
              </text>
            </svg>

            {/* In-page audio recording pill */}
            <div className="absolute bottom-1.5 left-2 flex items-center gap-1 rounded-full border border-black/10 bg-[#f6f6f6] px-1.5 py-0.5 text-[7px] font-medium text-[#2b2b2b] shadow-2xs">
              <span className="size-1.5 rounded-full bg-[#ff383c]" />
              <span>04:12</span>
            </div>
          </div>

          {/* Docked Study / FSRS Side Panel */}
          <div className="flex w-[39%] flex-col justify-between border-l border-[#dcdcdc] bg-[#f2f2f2] p-2">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[7px] font-bold tracking-wider text-[#1e7d36] uppercase">
                  FSRS Quiz
                </span>
                <span className="rounded bg-[#6d5bff]/15 px-1 py-0.5 text-[6.5px] font-semibold text-[#6d5bff]">
                  Tutor
                </span>
              </div>
              <div className="mt-1.5 rounded-md border border-black/8 bg-white p-1.5 shadow-2xs">
                <div className="text-[8.5px] leading-snug font-semibold text-[#111]">
                  What opens at −55 mV?
                </div>
                <div className="mt-1 text-[7px] text-[#555]">
                  Voltage-gated Na⁺
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-1">
              <span className="rounded bg-[#ffd2dd] py-0.5 text-center text-[6.5px] font-semibold text-[#9f1239]">
                Again
              </span>
              <span className="rounded bg-[#e6f8e9] py-0.5 text-center text-[6.5px] font-semibold text-[#1e7d36]">
                Good
              </span>
              <span className="rounded bg-[#d8f0ff] py-0.5 text-center text-[6.5px] font-semibold text-[#0070d6]">
                Easy
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function StreamableRender({
  app,
  className,
}: {
  app: AppEntry
  className?: string
}) {
  const tvScreen = app.screenshots[0]
  const remoteScreen = app.screenshots[1]

  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-[#091210] select-none",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          background:
            "radial-gradient(circle at 28% 28%, #10b981, transparent 62%), radial-gradient(circle at 82% 85%, #065f46, transparent 58%)",
        }}
      />

      {/* Widescreen Android TV Display */}
      <div className="relative h-full w-full p-2.5">
        <div className="relative h-[86%] w-[78%] overflow-hidden rounded-lg border-2 border-white/20 bg-black shadow-[0_18px_40px_rgba(0,0,0,0.8)]">
          {tvScreen && (
            <img
              src={tvScreen}
              alt="Streamable Android TV interface"
              loading="lazy"
              className="h-full w-full object-cover object-top"
            />
          )}
          <div className="absolute top-1.5 left-1.5 flex items-center gap-1 rounded-full bg-black/75 px-2 py-0.5 text-[8px] font-semibold text-emerald-300 backdrop-blur-xs">
            <Tv className="size-2.5" />
            <span>Android TV</span>
          </div>
        </div>

        {/* TV Stand foot */}
        <div
          aria-hidden="true"
          className="ml-[28%] h-1.5 w-[22%] rounded-b-sm bg-white/20"
        />

        {/* Foreground Phone Remote */}
        {remoteScreen && (
          <div className="absolute right-2.5 bottom-2 z-10 h-[86%] w-[33%] rotate-[2deg] overflow-hidden rounded-[14px] border-2 border-white/30 bg-black shadow-[0_20px_42px_rgba(0,0,0,0.9)]">
            <img
              src={remoteScreen}
              alt="Streamable phone remote"
              loading="lazy"
              className="h-full w-full object-cover object-top"
            />
          </div>
        )}
      </div>
    </div>
  )
}

function ViviMusicRender({
  app,
  className,
}: {
  app: AppEntry
  className?: string
}) {
  const playerScreen = app.screenshots[0]
  const homeScreen = app.screenshots[1]

  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-[#171116] select-none",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          background:
            "radial-gradient(circle at 30% 35%, #f472b6, transparent 60%), radial-gradient(circle at 78% 75%, #818cf8, transparent 58%)",
        }}
      />

      <div className="relative flex h-full w-full items-center justify-center gap-2.5 px-3 py-2">
        {/* Full Now Playing screen (scaled to show artwork + controls clearly) */}
        {playerScreen && (
          <div className="relative z-10 h-full w-[44%] -rotate-[2deg] overflow-hidden rounded-[14px] border-2 border-white/25 bg-black shadow-[0_18px_36px_rgba(0,0,0,0.8)]">
            <img
              src={playerScreen}
              alt="Vivi Music Now Playing"
              loading="lazy"
              className="h-full w-full object-cover object-center"
            />
          </div>
        )}

        {/* Home & Quick Picks + Mini Player */}
        {homeScreen && (
          <div className="relative h-[94%] w-[44%] rotate-[2.5deg] overflow-hidden rounded-[14px] border-2 border-white/20 bg-white shadow-[0_16px_32px_rgba(0,0,0,0.7)]">
            <img
              src={homeScreen}
              alt="Vivi Music Quick Picks"
              loading="lazy"
              className="h-full w-full object-cover object-top"
            />
          </div>
        )}
      </div>
    </div>
  )
}

function LockInRender({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#1d1c1a] via-[#171614] to-[#11100f] p-2.5 select-none",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 left-1/4 size-36 rounded-full bg-[#8ea4ba]/20 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 -bottom-6 size-32 rounded-full bg-[#9aa851]/18 blur-2xl"
      />

      {/* Authentic LockIn warm-charcoal workspace */}
      <div className="relative flex h-full w-full items-stretch gap-2 overflow-hidden rounded-xl border border-white/10 bg-[#262523] p-2 text-[#F2EFE9] shadow-[0_14px_32px_rgba(0,0,0,0.65)]">
        {/* Left: Chained Blue Dome Timer */}
        <div className="flex w-[44%] flex-col items-center justify-between rounded-xl bg-[#33312E] p-2">
          <div className="flex w-full items-center justify-between text-[7.5px]">
            <span className="font-bold text-[#F2EFE9]">Sorozat</span>
            <span className="rounded-full bg-[#46525F] px-1.5 py-0.5 text-[6.5px] font-semibold text-[#F2EFE9]">
              Tanulás
            </span>
          </div>

          <svg
            viewBox="0 -42 200 165"
            className="w-[78%] overflow-visible"
            aria-hidden="true"
          >
            <path
              d="M72 6 Q100 -4 128 6 L126 -10 Q100 -18 74 -10 Z"
              fill="#1E1D1B"
              stroke="rgba(242,239,233,0.7)"
              strokeWidth="2.5"
            />
            <path
              d="M100 -34 L150 -18 L100 -2 L50 -18 Z"
              fill="#1E1D1B"
              stroke="rgba(242,239,233,0.7)"
              strokeWidth="2.5"
            />
            <path
              d="M0 120 V100 A100 100 0 0 1 200 100 V120 Z"
              fill="#46525F"
            />
            <clipPath id="lockin-dome-clip">
              <path d="M0 120 V100 A100 100 0 0 1 200 100 V120 Z" />
            </clipPath>
            <rect
              x="0"
              y="44"
              width="200"
              height="78"
              fill="#8EA4BA"
              clipPath="url(#lockin-dome-clip)"
            />
            <circle cx="78" cy="64" r="12" fill="#F2EFE9" />
            <circle cx="122" cy="64" r="12" fill="#F2EFE9" />
            <circle cx="80" cy="64" r="6" fill="#1E1D1B" />
            <circle cx="124" cy="64" r="6" fill="#1E1D1B" />
          </svg>

          <div className="w-full text-center">
            <div className="font-mono text-sm leading-none font-extrabold tracking-tight">
              24:38
            </div>
            {/* Chain segment strip */}
            <div className="mt-1.5 flex items-center gap-1">
              <span className="h-1.5 flex-1 rounded-full bg-[#8EA4BA]" />
              <span className="h-1.5 w-4 rounded-full bg-[#9AA851]" />
              <span className="h-1.5 flex-1 rounded-full bg-white/15" />
            </div>
          </div>
        </div>

        {/* Right: Tasks + App Lock gate */}
        <div className="flex min-w-0 flex-1 flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold tracking-tight">Ma</span>
              <span className="rounded-full bg-[#3D4230] px-1.5 py-0.5 text-[7px] font-semibold text-[#9AA851]">
                2 / 3 kész
              </span>
            </div>

            <div className="mt-1 space-y-1">
              <div className="flex items-center gap-1.5 rounded-md bg-[#33312E] px-1.5 py-1">
                <span className="size-2 shrink-0 rounded-full bg-[#9AA851]" />
                <span className="truncate text-[8.5px] font-semibold text-[#F2EFE9]/55 line-through">
                  Anatómia tételek
                </span>
              </div>
              <div className="flex items-center gap-1.5 rounded-md border border-[#8EA4BA]/45 bg-[#403D39] px-1.5 py-1">
                <span className="size-2 shrink-0 rounded-full border border-[#8EA4BA]" />
                <span className="truncate text-[8.5px] font-semibold text-[#F2EFE9]">
                  30p gyakorló teszt
                </span>
              </div>
            </div>
          </div>

          {/* App Lock card */}
          <div className="rounded-lg border border-[#F0776A]/35 bg-[#33312E] p-1.5">
            <div className="flex items-center justify-between text-[7.5px] font-semibold text-[#F0776A]">
              <span className="flex items-center gap-1">
                <Lock className="size-2.5" />
                <span>Zárak aktív</span>
              </span>
              <span className="text-[#F2EFE9]/55">1 feladat van</span>
            </div>
            <div className="mt-1 flex items-center gap-1 text-[7px] text-[#F2EFE9]/75">
              <span className="rounded bg-white/10 px-1 py-0.5">Instagram</span>
              <span className="rounded bg-white/10 px-1 py-0.5">TikTok</span>
              <span className="rounded bg-white/10 px-1 py-0.5">YT</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ShadowChancellorRender({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#2a1714] via-[#1c1311] to-[#120d0c] p-2.5 select-none",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 left-1/2 size-40 -translate-x-1/2 rounded-full bg-[#c45b55]/25 blur-2xl"
      />

      {/* Screen-printed 1932 tabletop board + ballot cards */}
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-[#fbf7ef]/20 bg-[#fbf7ef] p-2 text-[#2f2b28] shadow-[0_14px_32px_rgba(0,0,0,0.65)]">
        {/* Room header */}
        <div className="flex items-center justify-between border-b border-[#2f2b28]/15 pb-1 text-[7.5px] font-bold">
          <span className="tracking-wider uppercase">Table Mode · H9K2</span>
          <span className="rounded bg-[#efe6d6] px-1.5 py-0.5 font-mono text-[7px] text-[#5c544d]">
            7 Players
          </span>
        </div>

        {/* Policy Tracks */}
        <div className="grid grid-cols-2 gap-1.5">
          <div className="rounded border border-[#6a95c3]/50 bg-[#c4daee]/45 px-1.5 py-1">
            <div className="flex items-center justify-between text-[7px] font-bold text-[#1d3350] uppercase">
              <span>Republic</span>
              <span>3/5</span>
            </div>
            <div className="mt-0.5 grid grid-cols-5 gap-0.5">
              {[0, 1, 2, 3, 4].map((i) => (
                <span
                  key={i}
                  className={cn(
                    "h-2 rounded-[1px] border border-[#2d4c6f]/40",
                    i < 3 ? "bg-[#2d4c6f]" : "bg-white/75"
                  )}
                />
              ))}
            </div>
          </div>

          <div className="rounded border border-[#c45b55]/50 bg-[#f0cdc9]/45 px-1.5 py-1">
            <div className="flex items-center justify-between text-[7px] font-bold text-[#3f1716] uppercase">
              <span>Iron Order</span>
              <span>2/6</span>
            </div>
            <div className="mt-0.5 grid grid-cols-6 gap-0.5">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <span
                  key={i}
                  className={cn(
                    "h-2 rounded-[1px] border border-[#7c2f2c]/40",
                    i < 2 ? "bg-[#9a2b25]" : "bg-white/75"
                  )}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Ballot & Secret Role Cards */}
        <div className="flex items-center justify-center gap-2 py-0.5">
          {/* JA! Ballot */}
          <div className="flex h-14 w-11 -rotate-5 flex-col items-center justify-center rounded border-2 border-[#2d4c6f] bg-[#efe6d6] text-[#1d3350] shadow-sm">
            <span className="font-heading text-xs font-black tracking-tight">
              JA!
            </span>
            <span className="text-[6px] font-bold uppercase opacity-75">
              Vote
            </span>
          </div>

          {/* Center Shadow Emblem Role Card */}
          <div className="z-10 flex h-16 w-12 flex-col items-center justify-between rounded border-2 border-[#2f2b28] bg-[#2f2b28] p-1 text-[#fbf7ef] shadow-md">
            <span className="text-[5.5px] font-bold tracking-widest text-[#e6b85c] uppercase">
              Shadow
            </span>
            <svg viewBox="0 0 100 100" className="size-8" aria-hidden="true">
              <g fill="currentColor">
                <path d="M10 100 C12 82 26 74 50 72 C74 74 88 82 90 100 Z" />
                <path d="M31 78 L39 62 L50 76 L61 62 L69 78 L60 92 L50 80 L40 92 Z" />
                <path d="M35 42 C34 60 41 70 50 70 C59 70 66 60 65 42 Z" />
                <path d="M27 40 C27 22 33 12 42 13 C46 15 54 15 58 13 C67 12 73 22 73 40 Z" />
                <ellipse cx="50" cy="40" rx="43" ry="7.5" />
              </g>
              <rect x="27.5" y="31" width="45" height="4.5" fill="#c45b55" />
              <path
                d="M38.5 53 q5 -3.2 9 0 q-5 2.2 -9 0z M52.5 53 q4 -3.2 9 0 q-4 2.2 -9 0z"
                fill="#fbf7ef"
              />
            </svg>
            <span className="text-[5px] tracking-wider opacity-80 uppercase">
              Secret
            </span>
          </div>

          {/* NEIN! Ballot */}
          <div className="flex h-14 w-11 rotate-5 flex-col items-center justify-center rounded border-2 border-[#7c2f2c] bg-[#efe6d6] text-[#7c2f2c] shadow-sm">
            <span className="font-heading text-xs font-black tracking-tight">
              NEIN!
            </span>
            <span className="text-[6px] font-bold uppercase opacity-75">
              Veto
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

function MonoNoteRender({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#09090b] via-[#111113] to-[#050506] p-2.5 select-none",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 right-1/4 size-36 rounded-full bg-zinc-400/12 blur-2xl"
      />

      {/* Monochrome Zinc Phone + Lockscreen Notification split */}
      <div className="relative flex h-full w-full items-stretch gap-2 overflow-hidden rounded-xl border border-[#27272a] bg-[#09090b] p-2 text-[#fafafa] shadow-[0_14px_32px_rgba(0,0,0,0.7)]">
        {/* Left: Drag-and-drop checklist & subtasks */}
        <div className="flex min-w-0 flex-1 flex-col justify-between rounded-lg border border-[#27272a] bg-[#18181b] p-2">
          <div>
            <div className="flex items-center justify-between border-b border-[#27272a] pb-1">
              <span className="text-[9.5px] font-semibold tracking-tight">
                Tasks
              </span>
              <span className="rounded-full border border-[#27272a] bg-[#27272a] px-1.5 py-0.5 font-mono text-[6.5px] text-[#a1a1aa]">
                Local SQLite
              </span>
            </div>

            <div className="mt-1.5 space-y-1">
              <div className="flex items-center gap-1.5 rounded-md border border-[#27272a] bg-[#09090b] px-1.5 py-1">
                <span className="size-2.5 shrink-0 rounded-[3px] border border-[#fafafa]" />
                <span className="truncate text-[8px] font-medium">
                  Ship MonoNote release
                </span>
              </div>
              {/* Nested subtask */}
              <div className="ml-3 flex items-center gap-1.5 rounded-md border border-[#27272a]/70 bg-[#09090b]/60 px-1.5 py-0.5">
                <span className="size-2 shrink-0 rounded-[2px] bg-[#fafafa]" />
                <span className="truncate text-[7px] text-[#a1a1aa] line-through">
                  Verify exact alarms
                </span>
              </div>
              <div className="flex items-center justify-between rounded-md border border-[#27272a] bg-[#09090b] px-1.5 py-1">
                <div className="flex min-w-0 items-center gap-1.5">
                  <span className="size-2.5 shrink-0 rounded-[3px] border border-[#71717a]" />
                  <span className="truncate text-[8px]">Pick up groceries</span>
                </div>
                <span className="shrink-0 font-mono text-[6.5px] text-[#a1a1aa]">
                  18:30
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[7px] text-[#71717a]">
            <span>Zinc Dark</span>
            <span>Drag · Archive</span>
          </div>
        </div>

        {/* Right: Persistent Lockscreen / Notification Shade Tasks */}
        <div className="flex w-[44%] flex-col justify-between rounded-lg border border-[#3f3f46] bg-[#141417] p-2">
          <div>
            <div className="flex items-center justify-between text-[7px] text-[#a1a1aa]">
              <span className="font-semibold text-[#fafafa]">Lockscreen</span>
              <span>Active · 3</span>
            </div>
            <div className="mt-1.5 space-y-1">
              <div className="flex items-center gap-1 rounded border border-[#27272a] bg-[#09090b] px-1.5 py-1">
                <span className="flex size-2.5 shrink-0 items-center justify-center rounded-[2px] bg-[#fafafa] text-[6px] font-bold text-[#09090b]">
                  ✓
                </span>
                <span className="truncate text-[7px] text-[#a1a1aa] line-through">
                  Read notes
                </span>
              </div>
              <div className="flex items-center gap-1 rounded border border-[#27272a] bg-[#09090b] px-1.5 py-1">
                <span className="size-2.5 shrink-0 rounded-[2px] border border-[#fafafa]" />
                <span className="truncate text-[7px] font-medium">
                  Ship release
                </span>
              </div>
              <div className="flex items-center gap-1 rounded border border-[#27272a] bg-[#09090b] px-1.5 py-1">
                <span className="size-2.5 shrink-0 rounded-[2px] border border-[#71717a]" />
                <span className="truncate text-[7px]">Groceries</span>
              </div>
            </div>
          </div>

          <div className="rounded bg-[#27272a] px-1.5 py-0.5 text-center text-[6.5px] font-medium text-[#d4d4d8]">
            Tap in shade to check
          </div>
        </div>
      </div>
    </div>
  )
}

export function AppPreview({ app, className }: AppPreviewProps) {
  if (app.previewVariant === "notely") {
    return <NotelyRender className={className} />
  }
  if (app.previewVariant === "streamable") {
    return <StreamableRender app={app} className={className} />
  }
  if (app.previewVariant === "vivi") {
    return <ViviMusicRender app={app} className={className} />
  }
  if (app.previewVariant === "lockin") {
    return <LockInRender className={className} />
  }
  if (app.previewVariant === "mononote") {
    return <MonoNoteRender className={className} />
  }
  if (app.previewVariant === "shadow") {
    return <ShadowChancellorRender className={className} />
  }

  // Locus render (preserved unchanged)
  const primary = app.screenshots[0]
  const secondary = app.screenshots[1]

  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-[#0c0e12] select-none",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-38"
        style={{
          background: `radial-gradient(circle at 35% 30%, ${app.accentHex}, transparent 62%), radial-gradient(circle at 80% 80%, rgba(255,255,255,0.14), transparent 55%)`,
        }}
      />

      <div className="relative h-full w-full">
        {secondary && (
          <div className="absolute top-3 right-3 h-[125%] w-[52%] rotate-[4deg] overflow-hidden rounded-[18px] border-[2.5px] border-white/15 bg-black shadow-[0_18px_40px_rgba(0,0,0,0.75)]">
            <img
              src={secondary}
              alt={`${app.name} secondary screen`}
              loading="lazy"
              className="h-full w-full object-cover object-top"
            />
          </div>
        )}

        {primary && (
          <div className="absolute top-2.5 left-3.5 z-10 h-[130%] w-[56%] -rotate-[3deg] overflow-hidden rounded-[18px] border-[2.5px] border-white/25 bg-black shadow-[0_22px_45px_rgba(0,0,0,0.85)]">
            <img
              src={primary}
              alt={`${app.name} screen`}
              loading="lazy"
              className="h-full w-full object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/12"
            />
          </div>
        )}
      </div>
    </div>
  )
}
