import { useState } from "react"
import { AppPreview } from "@/components/app-preview"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { GITHUB_OWNER } from "@/data/apps"
import { formatBytes, formatRelativeDate, platformLabel } from "@/lib/format"
import type { AppEntry, ReleaseAsset, ReleaseInfo } from "@/types/app"
import { cn } from "cn"
import {
  ArrowUpRight,
  Download,
  ExternalLink,
  Globe,
  Lock,
  Package,
} from "lucide-react"

type AppDetailDialogProps = {
  app: AppEntry | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

function AssetRow({ asset }: { asset: ReleaseAsset }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-border/80 bg-muted/40 px-3.5 py-2.5">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className="truncate text-sm font-medium text-foreground">
            {asset.label}
          </span>
          <Badge variant="outline" className="text-[10px]">
            {platformLabel(asset.platform)}
          </Badge>
        </div>
        <div className="mt-0.5 flex flex-wrap items-center gap-2 font-mono text-[11px] text-muted-foreground">
          <span className="truncate">{asset.name}</span>
          <span>·</span>
          <span>{formatBytes(asset.size)}</span>
          {asset.downloadCount > 0 && (
            <>
              <span>·</span>
              <span>{asset.downloadCount} downloads</span>
            </>
          )}
        </div>
      </div>

      <a
        href={asset.url}
        download
        className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full bg-primary px-3.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/85"
      >
        <Download className="size-3.5" />
        <span>Download</span>
      </a>
    </div>
  )
}

function ReleaseSection({
  title,
  release,
}: {
  title: string
  release: ReleaseInfo
}) {
  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold tracking-wide text-foreground uppercase">
            {title}
          </span>
          <Badge variant="secondary" className="font-mono text-[11px]">
            {release.versionLabel}
          </Badge>
          {release.isPrerelease && (
            <Badge variant="outline" className="text-[10px]">
              Pre-release
            </Badge>
          )}
        </div>
        <a
          href={release.url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
        >
          <span>{formatRelativeDate(release.publishedAt)}</span>
          <ExternalLink className="size-3" />
        </a>
      </div>

      <div className="space-y-2">
        {release.assets.map((asset) => (
          <AssetRow key={asset.url} asset={asset} />
        ))}
      </div>
    </div>
  )
}

export function AppDetailDialog({
  app,
  open,
  onOpenChange,
}: AppDetailDialogProps) {
  const [activeShot, setActiveShot] = useState(0)

  if (!app) return null

  const hasGallery = app.screenshots.length > 0
  const safeShotIndex =
    activeShot < app.screenshots.length ? activeShot : 0
  const release = app.latestRelease

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) setActiveShot(0)
        onOpenChange(nextOpen)
      }}
    >
      <DialogContent className="max-h-[90svh] overflow-y-auto rounded-3xl p-5 sm:max-w-2xl sm:p-6">
        <DialogHeader className="pr-8">
          <div className="flex items-center gap-3.5">
            <img
              src={app.icon}
              alt=""
              className="size-12 shrink-0 rounded-2xl border border-border object-cover shadow-sm"
            />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <DialogTitle className="text-xl font-semibold tracking-tight">
                  {app.name}
                </DialogTitle>
                {release && (
                  <Badge variant="secondary" className="font-mono text-xs">
                    {release.versionLabel}
                  </Badge>
                )}
                {app.isPrivate && (
                  <Badge variant="outline" className="gap-1 text-[10px]">
                    <Lock className="size-2.5" />
                    Private repo
                  </Badge>
                )}
              </div>
              <DialogDescription className="mt-1 flex flex-wrap items-center gap-2 text-xs">
                <span className="font-mono">
                  {GITHUB_OWNER}/{app.repo}
                </span>
                <span>·</span>
                <span>{app.stack}</span>
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {/* Preview or Screenshot Gallery */}
        <div className="space-y-2.5">
          {hasGallery ? (
            <div className="relative flex h-64 items-center justify-center overflow-hidden rounded-2xl border border-border/80 bg-[#101215] p-3">
              <div
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  background: `radial-gradient(circle at 50% 35%, ${app.accentHex}, transparent 70%)`,
                }}
              />
              <img
                src={app.screenshots[safeShotIndex]}
                alt={`${app.name} screenshot ${safeShotIndex + 1}`}
                className="relative z-10 h-full w-auto rounded-lg border border-white/15 object-contain shadow-xl"
              />
            </div>
          ) : (
            <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border/80">
              <AppPreview app={app} className="h-full w-full" />
            </div>
          )}

          {hasGallery && app.screenshots.length > 1 && (
            <div className="flex items-center justify-center gap-2">
              {app.screenshots.map((shot, idx) => (
                <button
                  key={shot}
                  type="button"
                  onClick={() => setActiveShot(idx)}
                  aria-label={`View screenshot ${idx + 1}`}
                  className={cn(
                    "h-12 overflow-hidden rounded-lg border transition-all",
                    idx === safeShotIndex
                      ? "border-primary ring-2 ring-ring/40"
                      : "border-border/60 opacity-60 hover:opacity-100"
                  )}
                >
                  <img
                    src={shot}
                    alt=""
                    className="h-full w-auto object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">
          {app.longDescription}
        </p>

        <Separator />

        {/* Downloads / Live PWA */}
        {app.liveUrl ? (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-muted/40 p-4">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                <Globe className="size-4" />
                <span>Installable Progressive Web App</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Opens directly in your browser and supports offline install to
                your home screen.
              </p>
            </div>
            <a
              href={app.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-primary px-4 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/85"
            >
              <span>Open App</span>
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>
        ) : null}

        {release && release.assets.length > 0 && (
          <ReleaseSection title="Latest builds" release={release} />
        )}

        {app.secondaryRelease && app.secondaryRelease.assets.length > 0 && (
          <ReleaseSection
            title="Stable release"
            release={app.secondaryRelease}
          />
        )}

        {release?.body && (
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              <Package className="size-3.5" />
              <span>Release notes</span>
            </div>
            <pre className="max-h-44 overflow-y-auto rounded-xl border border-border/70 bg-muted/35 p-3 font-sans text-xs leading-relaxed whitespace-pre-wrap text-foreground/90">
              {release.body}
            </pre>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-1.5">
            {app.platforms.map((p) => (
              <Badge key={p} variant="outline" className="text-[11px]">
                {platformLabel(p)}
              </Badge>
            ))}
            <Badge variant="outline" className="text-[11px]">
              {app.language}
            </Badge>
          </div>

          <a
            href={app.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <span>View repository on GitHub</span>
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </DialogContent>
    </Dialog>
  )
}
