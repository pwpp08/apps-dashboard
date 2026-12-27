import type { PlatformKind } from "@/types/app"

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "—"
  const units = ["B", "KB", "MB", "GB"]
  let value = bytes
  let idx = 0
  while (value >= 1024 && idx < units.length - 1) {
    value /= 1024
    idx += 1
  }
  return `${value.toFixed(idx >= 2 ? 1 : 0)} ${units[idx]}`
}

export function formatRelativeDate(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ""
  const diffMs = Date.now() - date.getTime()
  const diffDays = Math.floor(diffMs / 86_400_000)
  if (diffDays <= 0) return "Today"
  if (diffDays === 1) return "1d ago"
  if (diffDays < 30) return `${diffDays}d ago`
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
}

export function platformLabel(platform: PlatformKind): string {
  switch (platform) {
    case "android":
      return "Android"
    case "ios":
      return "iOS"
    case "tv":
      return "Android TV"
    case "pwa":
      return "Web PWA"
  }
}
