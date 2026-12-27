export type PlatformKind = "android" | "ios" | "tv" | "pwa"

export type ReleaseAsset = {
  name: string
  label: string
  platform: PlatformKind
  size: number
  downloadCount: number
  url: string
  isPrimary?: boolean
}

export type ReleaseInfo = {
  tagName: string
  versionLabel: string
  name: string
  publishedAt: string
  url: string
  isPrerelease: boolean
  body: string
  assets: ReleaseAsset[]
}

export type BoardNode = {
  /** Percentage X coordinate on the desktop corkboard (0-100) */
  x: number
  /** Percentage Y coordinate on the desktop corkboard (0-100) */
  y: number
  /** Subtle tilt in degrees (-4 to 4) */
  rotate: number
  /** Pushpin accent color */
  pinColor: "crimson" | "amber" | "cobalt" | "olive"
}

export type AppEntry = {
  id: string
  name: string
  repo: string
  repoUrl: string
  isPrivate: boolean
  language: string
  stack: string
  shortDescription: string
  longDescription: string
  platforms: PlatformKind[]
  icon: string
  screenshots: string[]
  previewVariant: "screenshots" | "notely" | "lockin" | "shadow" | "streamable" | "vivi" | "mononote"
  accentHex: string
  liveUrl?: string
  latestRelease?: ReleaseInfo
  secondaryRelease?: ReleaseInfo
  board: BoardNode
}
