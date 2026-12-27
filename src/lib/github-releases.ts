import { GITHUB_OWNER } from "@/data/apps"
import type {
  AppEntry,
  PlatformKind,
  ReleaseAsset,
  ReleaseInfo,
} from "@/types/app"

type GitHubAssetPayload = {
  name: string
  size: number
  download_count: number
  browser_download_url: string
}

type GitHubReleasePayload = {
  tag_name: string
  name: string | null
  published_at: string
  html_url: string
  prerelease: boolean
  draft: boolean
  body: string | null
  assets: GitHubAssetPayload[]
}

const CACHE_KEY = "pwpp08-dashboard-releases-v1"
const CACHE_TTL_MS = 5 * 60 * 1000

const IGNORED_ASSET_NAMES = new Set([
  "apps.json",
  "version.json",
  "changelog.json",
])

function detectAssetPlatform(filename: string): PlatformKind | null {
  const lower = filename.toLowerCase()
  if (lower.endsWith(".ipa")) return "ios"
  if (lower.endsWith(".apk")) {
    if (lower.includes("-tv")) return "tv"
    return "android"
  }
  return null
}

function buildAssetLabel(filename: string, platform: PlatformKind): string {
  const lower = filename.toLowerCase()
  if (platform === "ios") return "iOS IPA"
  if (platform === "tv") {
    return lower.includes("armeabi-v7a")
      ? "Android TV APK (ARMv7a)"
      : "Android TV APK (Universal)"
  }
  if (lower.includes("foss")) return "Android APK — FOSS"
  if (lower.includes("gms")) return "Android APK — GMS"
  return "Android APK"
}

function extractVersionLabel(rel: GitHubReleasePayload): string {
  const name = (rel.name ?? "").trim()
  const match = name.match(/v?\d+\.\d+(?:\.\d+)+/)
  if (match) {
    return match[0].startsWith("v") ? match[0] : `v${match[0]}`
  }
  if (rel.tag_name && rel.tag_name !== "latest") {
    return rel.tag_name
  }
  return name || rel.tag_name
}

function toReleaseInfo(rel: GitHubReleasePayload): ReleaseInfo {
  const assets: ReleaseAsset[] = []
  for (const a of rel.assets) {
    if (IGNORED_ASSET_NAMES.has(a.name.toLowerCase())) continue
    const platform = detectAssetPlatform(a.name)
    if (!platform) continue
    assets.push({
      name: a.name,
      label: buildAssetLabel(a.name, platform),
      platform,
      size: a.size,
      downloadCount: a.download_count,
      url: a.browser_download_url,
    })
  }
  if (assets.length > 0) {
    const firstAndroid = assets.find((a) => a.platform === "android")
    ;(firstAndroid ?? assets[0]).isPrimary = true
  }
  return {
    tagName: rel.tag_name,
    versionLabel: extractVersionLabel(rel),
    name: rel.name?.trim() || rel.tag_name,
    publishedAt: rel.published_at,
    url: rel.html_url,
    isPrerelease: rel.prerelease,
    body: (rel.body ?? "").trim(),
    assets,
  }
}

async function fetchRepoReleases(app: AppEntry): Promise<Partial<AppEntry> | null> {
  if (app.isPrivate) return null

  const res = await fetch(
    `https://api.github.com/repos/${GITHUB_OWNER}/${app.repo}/releases?per_page=8`,
    {
      headers: {
        Accept: "application/vnd.github+json",
      },
    }
  )

  if (!res.ok) return null
  const payloads = (await res.json()) as GitHubReleasePayload[]
  const valid = payloads.filter((r) => !r.draft)
  if (valid.length === 0) return null

  // Streamable splits mobile (v*) and TV (projector-v*) into sibling releases
  if (app.id === "streamable") {
    const phone = valid.find((r) => /^v\d/.test(r.tag_name))
    const tv = valid.find((r) => r.tag_name.startsWith("projector-v"))
    const primary = phone ?? valid[0]
    const info = toReleaseInfo(primary)
    if (tv) {
      const tvInfo = toReleaseInfo(tv)
      info.assets = [
        ...info.assets,
        ...tvInfo.assets.map((a) => ({ ...a, isPrimary: false })),
      ]
    }
    return { latestRelease: info }
  }

  // Locus ships active builds on the `latest` pre-release and stable tags separately
  if (app.id === "locus") {
    const newest = valid[0]
    const stable = valid.find((r) => !r.prerelease)
    const primaryInfo = toReleaseInfo(newest)
    const secondaryInfo =
      stable && stable.tag_name !== newest.tag_name
        ? toReleaseInfo(stable)
        : undefined
    return {
      latestRelease: primaryInfo,
      secondaryRelease: secondaryInfo,
    }
  }

  const latestStable = valid.find((r) => !r.prerelease) ?? valid[0]
  const info = toReleaseInfo(latestStable)
  if (info.assets.length === 0 && app.latestRelease) {
    return null
  }
  return { latestRelease: info }
}

export async function syncAllAppReleases(
  apps: AppEntry[],
  force = false
): Promise<{ apps: AppEntry[]; syncedAt: string; liveCount: number }> {
  if (!force) {
    try {
      const raw = sessionStorage.getItem(CACHE_KEY)
      if (raw) {
        const cached = JSON.parse(raw) as {
          timestamp: number
          updates: Record<string, Partial<AppEntry>>
          syncedAt: string
          liveCount: number
        }
        if (Date.now() - cached.timestamp < CACHE_TTL_MS) {
          return {
            apps: apps.map((a) =>
              cached.updates[a.id] ? { ...a, ...cached.updates[a.id] } : a
            ),
            syncedAt: cached.syncedAt,
            liveCount: cached.liveCount,
          }
        }
      }
    } catch {
      // Ignore malformed session cache
    }
  }

  const results = await Promise.allSettled(
    apps.map(async (app) => ({
      id: app.id,
      patch: await fetchRepoReleases(app),
    }))
  )

  const updates: Record<string, Partial<AppEntry>> = {}
  let liveCount = 0

  for (const r of results) {
    if (r.status === "fulfilled" && r.value.patch) {
      updates[r.value.id] = r.value.patch
      liveCount += 1
    }
  }

  const syncedAt = new Date().toISOString()
  try {
    sessionStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ timestamp: Date.now(), updates, syncedAt, liveCount })
    )
  } catch {
    // Ignore storage quota errors
  }

  return {
    apps: apps.map((a) => (updates[a.id] ? { ...a, ...updates[a.id] } : a)),
    syncedAt,
    liveCount,
  }
}
