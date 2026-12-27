import { useCallback, useMemo, useState } from "react"
import { AppCardsRow } from "@/components/app-cards-row"
import { AppDetailDialog } from "@/components/app-detail-dialog"
import { CorkboardHero } from "@/components/corkboard-hero"
import { Navbar } from "@/components/navbar"
import { GITHUB_OWNER, INITIAL_APPS } from "@/data/apps"
import { syncAllAppReleases } from "@/lib/github-releases"
import type { AppEntry, PlatformKind } from "@/types/app"

type PlatformFilter = "all" | PlatformKind

export function App() {
  const [apps, setApps] = useState<AppEntry[]>(INITIAL_APPS)
  const [search, setSearch] = useState("")
  const [platformFilter, setPlatformFilter] = useState<PlatformFilter>("all")
  const [selectedAppId, setSelectedAppId] = useState<string | null>(null)
  const [syncing, setSyncing] = useState(false)
  const [syncedAt, setSyncedAt] = useState<string | null>(null)

  const handleSync = useCallback(async (force = false) => {
    setSyncing(true)
    try {
      const result = await syncAllAppReleases(INITIAL_APPS, force)
      setApps(result.apps)
      setSyncedAt(result.syncedAt)
    } finally {
      setSyncing(false)
    }
  }, [])

  const filteredApps = useMemo(() => {
    const query = search.trim().toLowerCase()
    return apps.filter((app) => {
      const matchesPlatform =
        platformFilter === "all" || app.platforms.includes(platformFilter)
      if (!matchesPlatform) return false
      if (!query) return true
      return (
        app.name.toLowerCase().includes(query) ||
        app.repo.toLowerCase().includes(query) ||
        app.shortDescription.toLowerCase().includes(query) ||
        app.stack.toLowerCase().includes(query) ||
        app.language.toLowerCase().includes(query)
      )
    })
  }, [apps, platformFilter, search])

  const selectedApp = useMemo(
    () => apps.find((a) => a.id === selectedAppId) ?? null,
    [apps, selectedAppId]
  )

  return (
    <div className="relative min-h-svh bg-background text-foreground">
      {/* Subtle studio ambient vignette matching the reference backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_75%_55%_at_50%_0%,rgba(120,130,115,0.12),transparent_70%)]"
      />

      <Navbar
        search={search}
        onSearchChange={setSearch}
        onSync={() => void handleSync(true)}
        syncing={syncing}
        syncedAt={syncedAt}
        totalApps={apps.length}
      />

      <main>
        <CorkboardHero
          apps={apps}
          selectedAppId={selectedAppId}
          onSelectApp={(app) => setSelectedAppId(app.id)}
        />

        <AppCardsRow
          apps={filteredApps}
          platformFilter={platformFilter}
          onPlatformFilterChange={setPlatformFilter}
          onSelectApp={(app) => setSelectedAppId(app.id)}
        />
      </main>

      <footer className="border-t border-border/60 py-5 text-center text-xs text-muted-foreground">
        <span>
          {GITHUB_OWNER} · {apps.length} repositories
        </span>
      </footer>

      <AppDetailDialog
        app={selectedApp}
        open={selectedApp !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedAppId(null)
        }}
      />
    </div>
  )
}

export default App
