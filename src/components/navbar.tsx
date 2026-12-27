import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useTheme } from "@/components/theme-provider"
import { GITHUB_OWNER } from "@/data/apps"
import { formatRelativeDate } from "@/lib/format"
import {
  ArrowUpRight,
  Moon,
  RefreshCw,
  Search,
  Sun,
  X,
} from "lucide-react"

type NavbarProps = {
  search: string
  onSearchChange: (value: string) => void
  onSync: () => void
  syncing: boolean
  syncedAt: string | null
  totalApps: number
}

export function Navbar({
  search,
  onSearchChange,
  onSync,
  syncing,
  syncedAt,
  totalApps,
}: NavbarProps) {
  const { theme, setTheme } = useTheme()

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  return (
    <header className="sticky top-0 z-40 px-4 pt-3.5 sm:px-6 sm:pt-4">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full border border-border/80 bg-card/80 px-3.5 py-2 shadow-lg backdrop-blur-md"
      >
        <div className="flex items-center gap-3">
          <a
            href="#board"
            className="flex items-center gap-2.5 rounded-full py-0.5 pr-2 pl-1 transition-opacity hover:opacity-85"
          >
            <span className="flex size-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
              P
            </span>
            <span className="font-heading text-sm font-semibold tracking-tight text-foreground">
              {GITHUB_OWNER}
            </span>
            <span className="hidden rounded-full border border-border bg-muted/80 px-2 py-0.5 text-[11px] font-medium text-muted-foreground sm:inline-flex">
              {totalApps} apps
            </span>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            <a
              href="#board"
              className="rounded-full px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              Board
            </a>
            <a
              href="#apps-row"
              className="rounded-full px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              Releases
            </a>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative hidden w-44 sm:block md:w-56">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Filter apps..."
              aria-label="Filter apps"
              className="h-8 rounded-full border-border/70 bg-background/60 pr-7 pl-8 text-xs"
            />
            {search && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full p-0.5 text-muted-foreground hover:text-foreground"
              >
                <X className="size-3" />
              </button>
            )}
          </div>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onSync}
            disabled={syncing}
            className="h-8 rounded-full px-2.5 text-xs"
            title={
              syncedAt
                ? `Last synced ${formatRelativeDate(syncedAt)}`
                : "Fetch latest GitHub releases"
            }
          >
            <RefreshCw
              className={syncing ? "size-3.5 animate-spin" : "size-3.5"}
            />
            <span className="hidden md:inline">
              {syncing ? "Syncing" : "Sync"}
            </span>
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="rounded-full"
          >
            {theme === "dark" ? (
              <Sun className="size-3.5" />
            ) : (
              <Moon className="size-3.5" />
            )}
          </Button>

          <a
            href={`https://github.com/${GITHUB_OWNER}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-8 items-center gap-1 rounded-full bg-primary px-3 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/85"
          >
            <span>GitHub</span>
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </nav>
    </header>
  )
}
