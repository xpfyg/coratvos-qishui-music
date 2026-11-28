// Lightweight @cora/sdk shim used by local tests & TypeScript type-checking outside CoraOS monorepo.
// At runtime inside CoraOS, '@cora/sdk' binds to globalThis.__CORA_RUNTIME__.CoraSDK.
import type React from "react";

export type AppTier = "system" | "external";
export type ResolvedLocale = "zh-CN" | "zh-TW" | "en" | "ja";

export interface IconLayer { src: string; depth: number; }
export interface AppIconSpec { layers: IconLayer[]; }
export interface DeepLink { appId: string; route?: string; params?: Record<string, unknown>; }
export interface LaunchParams { route?: string; params?: Record<string, unknown>; command?: Record<string, unknown>; }
export interface AppProps { launch: LaunchParams; }
export interface TVRouteBase { key: string; }

export interface ShelfHeroItem {
  id: string;
  title: string;
  logo?: string;
  meta?: string[];
  overview?: string;
  image: string;
  progress?: number;
  actionLabel?: string;
  action: DeepLink;
}

export interface ShelfPosterItem {
  id: string;
  title: string;
  image: string;
  aspect?: "poster" | "landscape";
  progress?: number;
  action: DeepLink;
}

export type TopShelfContent =
  | { style: "carousel"; items: ShelfHeroItem[] }
  | { style: "sectioned"; backdrop?: string; sections: { title: string; items: ShelfPosterItem[] }[] };

export interface TopShelfProvider {
  load(): Promise<TopShelfContent | null>;
}

export interface AIToolParamSpec {
  type: "string" | "number" | "boolean";
  description: string;
  required?: boolean;
  enum?: string[];
}

export interface AppAIToolContext {
  appId: string;
  isMounted: boolean;
  launch: (params?: LaunchParams) => void;
  exit: () => void;
  toast: (title: string) => void;
}

export interface AppAIToolSpec {
  name: string;
  description: string;
  parameters?: Record<string, AIToolParamSpec>;
  handler?: (args: Record<string, unknown>, ctx: AppAIToolContext) => Promise<unknown> | unknown;
}

export interface AppAISpec {
  summary: string;
  tools?: AppAIToolSpec[];
  getState?: () => Promise<Record<string, unknown>> | Record<string, unknown>;
}

export interface ReactAppManifest {
  id: string;
  tier?: AppTier;
  category?: string;
  version?: string;
  author?: string;
  kind: "react";
  name: string;
  description?: string;
  tint: string;
  icon: AppIconSpec;
  topShelf?: () => Promise<TopShelfProvider>;
  ai?: AppAISpec;
  i18n?: Partial<Record<ResolvedLocale, { name?: string; description?: string; category?: string }>>;
  entry: () => Promise<{ default: React.ComponentType<AppProps> }>;
}

export interface WebAppManifest {
  id: string;
  tier?: AppTier;
  category?: string;
  kind: "web";
  channelId: string;
  name: string;
  description?: string;
  tint: string;
  icon: AppIconSpec;
  topShelf?: () => Promise<TopShelfProvider>;
  ai?: AppAISpec;
  i18n?: Partial<Record<ResolvedLocale, { name?: string; description?: string; category?: string }>>;
}

export type AppManifest = ReactAppManifest | WebAppManifest;

export interface AudioLyricWord { text: string; startTime: number; endTime: number; }
export interface AudioLyricLine { time: number; text: string; words?: AudioLyricWord[]; }
export interface AudioTrackItem {
  id: string;
  title: string;
  artist?: string;
  album?: string;
  coverUrl?: string;
  duration?: number;
  extra?: Record<string, unknown>;
}
export interface AudioStreamResolved {
  url: string;
  mimeType?: string;
  lyrics?: AudioLyricLine[];
}
export interface AudioProviderAdapter {
  id: string;
  resolveStream: (track: AudioTrackItem) => Promise<AudioStreamResolved | null>;
}

export function resolveCachedImageUrl(url: string): string {
  if (!url) return "";
  const clean = url.startsWith("//") ? `https:${url}` : url.replace(/^http:\/\//i, "https://");
  if (!/^https:\/\//i.test(clean)) return clean;
  return `/api/img-cache?url=${encodeURIComponent(clean)}`;
}

export function resolveProxiedMediaUrl(url?: string): string {
  if (!url) return "";
  const clean = url.startsWith("//") ? `https:${url}` : url.replace(/^http:\/\//i, "https://");
  if (!/^https:\/\//i.test(clean)) return clean;
  return `/api/media-proxy?url=${encodeURIComponent(clean)}`;
}

export function getSystemPrefs() {
  return { profiles: [{ id: "default", name: "主账号" }], activeProfileId: "default" };
}

export function getActiveProfile(prefs: { profiles?: Array<{ id: string; name: string }>; activeProfileId?: string }) {
  return prefs.profiles?.find((p) => p.id === prefs.activeProfileId) || { id: "default", name: "主账号" };
}

export function createAppStore<T extends Record<string, unknown>>(appId: string, initial: T) {
  let state: T = initial;
  try {
    const raw = globalThis.localStorage?.getItem(`coraos.appstore.${appId}`);
    if (raw) state = { ...initial, ...JSON.parse(raw) };
  } catch { /* ignore */ }
  const listeners = new Set<() => void>();
  return {
    get: () => state,
    set: (updater: T | ((prev: T) => T)) => {
      state = typeof updater === "function" ? updater(state) : updater;
      try {
        globalThis.localStorage?.setItem(`coraos.appstore.${appId}`, JSON.stringify(state));
      } catch { /* ignore */ }
      listeners.forEach((fn) => fn());
    },
    hydrate: async () => state,
    subscribe: (fn: () => void) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    }
  };
}

export const AudioSession = {
  registerProvider: (_adapter: AudioProviderAdapter) => {},
  getSnapshot: () => ({
    ownerAppId: null as string | null,
    ownerAppName: "",
    currentTrack: null as AudioTrackItem | null,
    queue: [] as AudioTrackItem[],
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    lyrics: [] as AudioLyricLine[]
  }),
  playQueue: async () => {},
  togglePlay: async () => {},
  next: async () => {},
  prev: async () => {},
  stop: () => {}
};

export const NativeBridge = {
  async proxyFetch() {
    return { ok: false, status: 500, body: "" };
  },
  drm: {
    async openAuth() { return { ok: false, error: "mock" }; }
  }
};

let registeredApps: AppManifest[] = [];
let controller: {
  getPhase?: () => string;
  getActiveApp?: () => AppManifest | null;
  launch?: (id: string, params?: LaunchParams) => void;
  exit?: () => void;
  toast?: (msg: string) => void;
} = {};
const liveHandlers = new Map<string, Map<string, (args: Record<string, unknown>, ctx: AppAIToolContext) => unknown>>();
export const AppAIRegistry = {
  setApps(apps: AppManifest[]) {
    registeredApps = apps;
  },
  setController(ctrl: typeof controller) {
    controller = ctrl || {};
  },
  listApps() {
    return registeredApps;
  },
  async describeAllApps() {
    return registeredApps.map((app) => ({
      id: app.id,
      name: app.name,
      kind: app.kind,
      summary: app.ai?.summary || "",
      tools: (app.ai?.tools || []).map((t) => ({ name: t.name, description: t.description }))
    }));
  },
  clearAppRuntime(appId: string) {
    liveHandlers.delete(appId);
  },
  async executeAppTool(appId: string, toolName: string, args: Record<string, unknown> = {}) {
    const app = registeredApps.find((a) => a.id === appId);
    const tool = app?.ai?.tools?.find((t) => t.name === toolName);
    if (!tool?.handler) return { ok: false, error: `Unknown tool ${toolName}` };
    const ctx: AppAIToolContext = {
      appId,
      isMounted: false,
      launch: (params) => controller.launch?.(appId, params),
      exit: () => controller.exit?.(),
      toast: (msg) => controller.toast?.(msg)
    };
    return await tool.handler(args, ctx);
  }
};
