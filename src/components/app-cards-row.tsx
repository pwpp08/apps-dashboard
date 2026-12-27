import { useEffect, useRef, useState } from "react"
import { AppPreview } from "@/components/app-preview"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { formatBytes, formatRelativeDate, platformLabel } from "@/lib/format"
import type { AppEntry, PlatformKind } from "@/types/app"
import { cn } from "cn"
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Download,
  LayoutGrid,
  Rows3,
} from "lucide-react"

type PlatformFilter = "all" | PlatformKind

type AppCardsRowProps = {
  apps: AppEntry[]
  platformFilter: PlatformFilter
  onPlatformFilterChange: (value: PlatformFilter) => void
  onSelectApp: (app: AppEntry) => void
}

export function AppCardsRow({
  apps,
  platformFilter,
  onPlatformFilterChange,
  onSelectApp,
}: AppCardsRowProps) {
  const trackRef = useRef<HTMLDivElement | null>(null)
  const [viewAll, setViewAll] = useState(false)
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(true)

  const syncScrollButtons = () => {
    const el = trackRef.current
    if (!el) return
    const { scrollLeft, scrollWidth, clientWidth } = el
    setCanScrollPrev(scrollLeft > 8)
    setCanScrollNext(scrollLeft + clientWidth < scrollWidth - 8)
  }

  useEffect(() => {
    syncScrollButtons()
  }, [apps.length, viewAll, platformFilter])

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current
    if (!el) return
    const firstCard = el.querySelector("article")
    const step = firstCard ? firstCard.getBoundingClientRect().width + 20 : 340
    el.scrollBy({ left: direction * step, behavior: "smooth" })
  }

  return (
    <section
      id="apps-row"
      aria-roledescription={viewAll ? undefined : "carousel"}
      aria-label="Applications and latest releases"
      className="mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 sm:pt-12"
    >
      {/* Clean non-corny row header matching reference controls */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-baseline gap-2.5">
            <h1 className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Apps
            </h1>
            <span className="font-mono text-xs text-muted-foreground">
              {apps.length}
            </span>
          </div>

          <Tabs
            value={platformFilter}
            onValueChange={(v) => onPlatformFilterChange(v as PlatformFilter)}
          >
            <TabsList className="h-8 rounded-full bg-card/90 p-0.5 ring-1 ring-border/70">
              <TabsTrigger value="all" className="rounded-full px-3 text-xs">
                All
              </TabsTrigger>
              <TabsTrigger
                value="android"
                className="rounded-full px-3 text-xs"
              >
                Android
              </TabsTrigger>
              <TabsTrigger value="ios" className="rounded-full px-3 text-xs">
                iOS
              </TabsTrigger>
              <TabsTrigger value="tv" className="rounded-full px-3 text-xs">
                TV
              </TabsTrigger>
              <TabsTrigger value="pwa" className="rounded-full px-3 text-xs">
                PWA
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="flex items-center gap-2">
          {!viewAll && (
            <div className="flex items-center gap-1.5">
              <Button
                type="button"
                variant="secondary"
                size="icon-sm"
                onClick={() => scrollByCard(-1)}
                disabled={!canScrollPrev}
                aria-label="Previous apps"
                className="rounded-lg"
              >
                <ArrowLeft className="size-4" />
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="icon-sm"
                onClick={() => scrollByCard(1)}
                disabled={!canScrollNext}
                aria-label="Next apps"
                className="rounded-lg"
              >
                <ArrowRight className="size-4" />
              </Button>
            </div>
          )}

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setViewAll((v) => !v)}
            className="h-8 rounded-lg px-3 text-xs"
          >
            {viewAll ? (
              <>
                <Rows3 className="size-3.5" />
                <span>Row view</span>
              </>
            ) : (
              <>
                <LayoutGrid className="size-3.5" />
                <span>View all</span>
              </>
            )}
          </Button>
        </div>
      </div>

      {apps.length === 0 ? (
        <div className="rounded-2xl border border-border/70 bg-card/60 px-6 py-12 text-center text-sm text-muted-foreground">
          No apps match the current filter.
        </div>
      ) : (
        <div
          ref={trackRef}
          onScroll={syncScrollButtons}
          tabIndex={viewAll ? undefined : 0}
          className={cn(
            viewAll
              ? "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              : "app-cards-track flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain pt-3 pb-4"
          )}
        >
          {apps.map((app, index) => {
            const release = app.latestRelease
            const primaryAsset =
              release?.assets.find((a) => a.isPrimary) ?? release?.assets[0]
            const extraAssetsCount = Math.max(
              0,
              (release?.assets.length ?? 0) +
                (app.secondaryRelease?.assets.length ?? 0) -
                1
            )
            const versionLabel = release?.versionLabel ?? "Live"
            const updatedLabel = release?.publishedAt
              ? formatRelativeDate(release.publishedAt)
              : ""

            return (
              <article
                key={app.id}
                role={viewAll ? undefined : "group"}
                aria-roledescription={viewAll ? undefined : "slide"}
                aria-label={`${app.name} (${index + 1} of ${apps.length})`}
                className={cn(
                  "group relative flex flex-col justify-between rounded-sm border border-black/20 bg-[#f2e2be] p-3.5 pt-4 text-[#181613] shadow-[0_14px_30px_-10px_rgba(0,0,0,0.6)] transition-transform duration-200 ease-out hover:-translate-y-1",
                  !viewAll &&
                    "w-[285px] shrink-0 snap-start sm:w-[300px] lg:w-[310px]"
                )}
              >
                {/* Masking tape at top center matching reference */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-1 rounded-[1px] border border-black/10 bg-[#e7dcc0]/75 shadow-xs backdrop-blur-[1px]"
                />

                <div>
                  {/* Dark-framed preview window */}
                  <button
                    type="button"
                    onClick={() => onSelectApp(app)}
                    aria-label={`Open ${app.name} details`}
                    className="relative block aspect-[16/10] w-full overflow-hidden rounded-xs border border-black/15 bg-[#121417] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181613]"
                  >
                    <AppPreview app={app} className="h-full w-full" />
                  </button>

                  {/* Title, icon, version */}
                  <div className="mt-3.5 flex items-start justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <img
                        src={app.icon}
                        alt=""
                        className="size-8 shrink-0 rounded-lg border border-black/15 object-cover shadow-xs"
                      />
                      <div className="min-w-0">
                        <h2 className="truncate font-heading text-base font-bold tracking-tight text-[#151310]">
                          {app.name}
                        </h2>
                        <div className="truncate text-[11px] font-medium text-[#5e5445]">
                          {app.platforms.map(platformLabel).join(" · ")} ·{" "}
                          {app.language}
                        </div>
                      </div>
                    </div>

                    <span className="shrink-0 rounded-full border border-black/15 bg-black/8 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#181613]">
                      {versionLabel}
                    </span>
                  </div>

                  {/* Short description */}
                  <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-[#3a3329]">
                    {app.shortDescription}
                  </p>
                </div>

                {/* Card footer actions */}
                <footer className="mt-4 flex items-center justify-between gap-2 border-t border-black/12 pt-3">
                  {primaryAsset ? (
                    <a
                      href={primaryAsset.url}
                      download
                      className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#181613] px-3 text-xs font-medium text-[#f2e2be] transition-colors hover:bg-[#2c2822] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181613]"
                    >
                      <Download className="size-3.5" />
                      <span>Download</span>
                      <span className="font-mono text-[10px] opacity-75">
                        {formatBytes(primaryAsset.size)}
                      </span>
                    </a>
                  ) : (
                    <a
                      href={app.liveUrl ?? app.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#181613] px-3 text-xs font-medium text-[#f2e2be] transition-colors hover:bg-[#2c2822] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181613]"
                    >
                      <span>Open PWA</span>
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => onSelectApp(app)}
                    className="inline-flex h-8 items-center gap-1 rounded-full px-2 text-xs font-semibold text-[#2a241c] transition-colors hover:bg-black/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181613]"
                  >
                    <span>
                      {extraAssetsCount > 0
                        ? `+${extraAssetsCount} builds`
                        : updatedLabel || "Details"}
                    </span>
                    <ArrowRight className="size-3.5" />
                  </button>
                </footer>
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}
