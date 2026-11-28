const Re = globalThis.__CORA_RUNTIME__.CoraSDK, {
  Focusable: Kt,
  FocusGroup: I,
  FocusScope: Gt,
  useFocusable: Jt,
  useIsFocused: Wt,
  useSystem: pe,
  useIsAppActive: Zt,
  useParallax: Yt,
  useDesignUnit: Xt,
  spring: ei,
  ease: ti,
  duration: ii,
  fade: ri,
  stagger: ni,
  NativeBridge: ai,
  isNativeHost: si,
  CoraSpeech: ci,
  useSystemPrefs: li,
  updateSystemPrefs: oi,
  triggerScreensaverNow: di,
  getActiveProfile: ui,
  getSystemPrefs: mi,
  useI18n: hi,
  t: pi,
  translate: fi,
  getActiveLocale: yi,
  resolveSystemLocale: gi,
  localizeAppManifest: vi,
  localizeProfileName: ki,
  registerAppI18n: qi,
  useAppI18n: Si,
  LOCALE_DESCRIPTORS: bi,
  LANGUAGE_CYCLE_ORDER: Ni,
  useCommercialEntitlement: wi,
  getEntitlementSnapshot: Ti,
  validateProLicenseKey: xi,
  generateProLicenseKey: Li,
  hasProFeature: Mi,
  TRIAL_DAYS: _i,
  PinPadSheet: Ai,
  useBack: Ci,
  useRemoteCommand: Pi,
  useRemoteProfile: Qe,
  useInputPassthrough: $i,
  useRawKey: Ii,
  useAIContext: Ee,
  useAIAction: Z,
  TVScrollView: fe,
  TVButton: N,
  TVTabs: Ne,
  Poster: Q,
  Shelf: V,
  PosterGrid: ae,
  TVCard: xe,
  TVTextField: Fe,
  TVSection: Le,
  TVListRow: Me,
  TVToggleRow: Ui,
  TVCycleRow: zi,
  Sheet: _e,
  ProgressBar: He,
  TVNavigationStack: Be,
  useNavigationStack: Oe,
  createAppStore: Ve,
  useAppStore: Ae,
  shallowEqual: Ri,
  TVVideoPlayer: Qi,
  usePlaybackProgress: Ei,
  createProgressTracker: Fi,
  useDrmAuth: Hi,
  acquireUnderlaySurface: Bi,
  releaseUnderlaySurface: Oi,
  resolveCachedImageUrl: je,
  resolveProxiedMediaUrl: De,
  QRCodeSVG: Vi,
  encodeQRMatrix: ji,
  AudioSession: U,
  useAudioSession: X,
  useAudioTime: Ke,
  AppAIRegistry: Di
} = Re, Ge = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20800%20480'%3e%3cdefs%3e%3clinearGradient%20id='qm-bg'%20x1='0'%20y1='0'%20x2='1'%20y2='1'%3e%3cstop%20offset='0%25'%20stop-color='%23fa243c'%20/%3e%3cstop%20offset='48%25'%20stop-color='%23c91868'%20/%3e%3cstop%20offset='100%25'%20stop-color='%230b1c2c'%20/%3e%3c/linearGradient%3e%3cradialGradient%20id='qm-glow'%20cx='0.72'%20cy='0.28'%20r='0.6'%3e%3cstop%20offset='0%25'%20stop-color='%2322e1ff'%20stop-opacity='0.52'%20/%3e%3cstop%20offset='100%25'%20stop-color='%2322e1ff'%20stop-opacity='0'%20/%3e%3c/radialGradient%3e%3c/defs%3e%3crect%20width='800'%20height='480'%20fill='url(%23qm-bg)'%20/%3e%3crect%20width='800'%20height='480'%20fill='url(%23qm-glow)'%20/%3e%3c/svg%3e", Je = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20800%20480'%3e%3cdefs%3e%3clinearGradient%20id='qm-note'%20x1='0'%20y1='0'%20x2='0.8'%20y2='1'%3e%3cstop%20offset='0%25'%20stop-color='%23ffffff'%20/%3e%3cstop%20offset='100%25'%20stop-color='%23dff9ff'%20/%3e%3c/linearGradient%3e%3c/defs%3e%3ccircle%20cx='400'%20cy='240'%20r='142'%20fill='none'%20stroke='rgba(255,255,255,0.22)'%20stroke-width='6'%20/%3e%3ccircle%20cx='400'%20cy='240'%20r='106'%20fill='rgba(255,255,255,0.1)'%20/%3e%3cpath%20d='M446%20138v132.5c0%2024.6-20.1%2044.5-45%2044.5s-45-19.9-45-44.5%2020.1-44.5%2045-44.5c8.4%200%2016.3%202.3%2023%206.3V176l-76%2021v98.5c0%2024.6-20.1%2044.5-45%2044.5s-45-19.9-45-44.5%2020.1-44.5%2045-44.5c8.4%200%2016.3%202.3%2023%206.3V164c0-9.2%206.2-17.2%2015-19.6l88-24.2c12.1-3.3%2024%205.8%2024%2017.8z'%20fill='url(%23qm-note)'%20/%3e%3ccircle%20cx='516'%20cy='148'%20r='12'%20fill='%235ce8ff'%20opacity='0.85'%20/%3e%3ccircle%20cx='546'%20cy='182'%20r='7'%20fill='%23ffffff'%20opacity='0.65'%20/%3e%3c/svg%3e";
function We(e, i, r) {
  const n = Number(e) || 0, a = Number(i) || 0, d = r.length === 2 ? Number(r) / 100 : r.length === 3 ? Number(r) / 1e3 : +`0.${r}`;
  return n * 60 + a + (Number.isFinite(d) ? d : 0);
}
function ce(e) {
  const i = [];
  for (const r of e.replace(/^\uFEFF/, "").split(/\r?\n/)) {
    const n = r.trim();
    if (!n) continue;
    const a = /^((?:\[\d{1,3}:\d{2}(?:[.:]\d{1,3})?\])+)(.*)$/.exec(n);
    if (!a) continue;
    const d = a[2].replace(/<\d{1,3}:\d{2}(?:[.:]\d{1,3})?>/g, "").trim();
    if (!d) continue;
    const c = /\[(\d{1,3}):(\d{2})(?:[.:](\d{1,3}))?\]/g;
    let l;
    for (; (l = c.exec(a[1])) !== null; )
      i.push({ startTime: We(l[1], l[2], l[3] || "0"), text: d });
  }
  return i.sort((r, n) => r.startTime - n.startTime), i;
}
function Ze(e) {
  var r;
  const i = /\[language:([^\]]*)\]/.exec(e);
  if (!(i != null && i[1])) return [];
  try {
    let n = i[1].trim();
    for (; n.length % 4 !== 0; ) n += "=";
    let a = "";
    if (typeof atob == "function") {
      const l = atob(n), y = Uint8Array.from(l, (h) => h.charCodeAt(0));
      a = new TextDecoder("utf-8").decode(y);
    }
    if (!a) return [];
    const c = (r = JSON.parse(a).content) == null ? void 0 : r.find((l) => l.type === 1);
    return !c || !Array.isArray(c.lyricContent) ? [] : c.lyricContent.map((l) => Array.isArray(l) ? l.join("").trim() : String(l ?? "").trim());
  } catch {
    return [];
  }
}
function Ye(e, i = "") {
  const r = ce(e);
  if (!r.length) return [];
  const n = i ? ce(i) : [];
  return r.map((a, d) => {
    var y;
    const c = ((y = r[d + 1]) == null ? void 0 : y.startTime) ?? a.startTime + 6, l = n.find((h) => Math.abs(h.startTime - a.startTime) < 0.8);
    return {
      startTime: a.startTime,
      endTime: Math.max(a.startTime + 0.5, c),
      text: a.text,
      ...l ? { translation: l.text } : {}
    };
  });
}
function Xe(e, i = "") {
  var d;
  const r = Ze(e), n = i ? ce(i) : [], a = [];
  for (const c of e.replace(/^\uFEFF/, "").split(/\r?\n/)) {
    const l = /^\[(\d+),(\d+)\](.*)$/.exec(c.trim());
    if (!l) continue;
    const y = Number(l[1]), h = Math.max(100, Number(l[2])), k = y / 1e3, b = (y + h) / 1e3, x = l[3], f = [];
    let w = "";
    const o = /<(\d+),(\d+)(?:,\d+)?>([^<]*)/g;
    let p;
    for (; (p = o.exec(x)) !== null; ) {
      const g = y + Number(p[1]), T = Math.max(20, Number(p[2])), P = p[3];
      f.push({
        text: P,
        startTime: g / 1e3,
        endTime: (g + T) / 1e3
      }), w += P;
    }
    const v = (w || x.replace(/<[^>]*>/g, "")).trim();
    if (!v) continue;
    const _ = a.length, u = ((d = n.find((g) => Math.abs(g.startTime - k) < 0.9)) == null ? void 0 : d.text) || r[_] || void 0;
    a.push({
      startTime: k,
      endTime: b,
      text: v,
      ...u ? { translation: u } : {},
      ...f.length > 0 ? { words: f } : {}
    });
  }
  return a;
}
function et(e) {
  if (!e || typeof e != "object") return [];
  const i = e, r = i.lyric_entity || {}, n = typeof r.content == "string" ? r.content.replace(/\u0000/g, "") : "";
  if (!n.trim()) return [];
  const a = i.lang_translations || {}, d = a["zh-CN"] || a["ZH-HANS-CN"] || Object.values(a)[0], c = typeof (d == null ? void 0 : d.content) == "string" ? d.content : "";
  if (r.type === "krc" || /^\[\d+,\d+\]/m.test(n)) {
    const l = Xe(n, c);
    if (l.length > 0) return l;
  }
  return Ye(n, c);
}
async function L(e, i = {}) {
  var a;
  const r = await fetch("/api/app-rpc/qishui-music", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ operation: e, params: i })
  });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const n = await r.json();
  if (!n.ok)
    throw new Error(((a = n.error) == null ? void 0 : a.message) || "汽水音乐接口请求失败");
  return n.data;
}
function ee(e) {
  let i = "";
  if (typeof e == "string")
    i = e.startsWith("https://") ? e : "";
  else if (e && typeof e == "object" && !Array.isArray(e)) {
    const r = e, a = (Array.isArray(r.urls) ? r.urls : []).find((d) => typeof d == "string" && d.startsWith("https://")) || "";
    if (a) {
      const d = typeof r.uri == "string" ? r.uri : "", c = typeof r.template_prefix == "string" ? r.template_prefix : "";
      i = d && a.endsWith("/") ? `${a}${d}${c ? `~${c}-image.image` : ""}` : a;
    }
  }
  return i ? je(i) : "";
}
function K(e) {
  var b, x;
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const i = e, r = i.base_info || {}, n = String(r.id || i.id || "");
  if (!/^\d+$/.test(n)) return null;
  const a = i.related_info || {}, d = a.album_link || {}, c = i.display_info || {}, l = Array.isArray(a.artist_links) ? a.artist_links : Array.isArray((b = r.song_maker_team) == null ? void 0 : b.composers) ? r.song_maker_team.composers : [], y = l.map((f) => String((f == null ? void 0 : f.name) || "")).filter(Boolean), h = (x = l[0]) != null && x.id ? String(l[0].id) : void 0, k = Math.max(0, Math.round((Number(r.duration_ms) || 0) / 1e3));
  return {
    id: n,
    title: String(r.name || "未知曲目"),
    artist: y.join(" / ") || "未知音乐人",
    ...h ? { artistId: h } : {},
    album: String(d.name || ""),
    albumName: String(d.name || ""),
    coverUrl: ee(c.cover_url),
    durationSec: k
  };
}
function te(e, i = "playlist") {
  var y, h;
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const r = e, n = r.base_info || {}, a = String(n.id || "");
  if (!a) return null;
  const d = r.display_info || {}, c = ((y = r.relation_info) == null ? void 0 : y.owner) || {}, l = (h = r.resource_cnt) == null ? void 0 : h.track_cnt;
  return {
    id: a,
    type: i,
    name: String(n.title || n.name || "歌单"),
    coverUrl: ee(i === "artist" ? n.url_avatar : d.url_cover),
    description: String(n.desc || n.intro || ""),
    ...l != null ? { trackCount: Number(l) } : {},
    ownerId: String(n.owner_id || c.id || ""),
    creatorName: c.nickname ? String(c.nickname) : void 0,
    isOwned: r.isOwned != null ? !!r.isOwned : void 0,
    isLiked: Number(n.type) === 1 && r.isOwned === !0
  };
}
function tt(e) {
  if (!e || typeof e != "object") return null;
  const i = e;
  return i.id ? {
    id: String(i.id),
    nickname: String(i.nickname || "汽水用户"),
    avatarUrl: ee(i.avatar),
    isVip: !!i.isVip
  } : null;
}
async function ie(e = {}) {
  const i = await L("feed", {
    queue: e.queue || "fm",
    ...e.preference ? { preference: e.preference } : {},
    ...e.scene ? { scene: e.scene } : {},
    ...e.first ? { first: !0 } : {},
    limit: e.limit ?? 20
  });
  return { items: (i.items || []).map(K).filter((n) => n !== null), hasMore: !!i.hasMore };
}
async function le() {
  const e = await L("feed_modes");
  if (!Array.isArray(e)) return [];
  const i = /* @__PURE__ */ new Set(), r = [];
  for (const n of e)
    !n.id || !n.name || i.has(n.id) || (i.add(n.id), r.push({
      id: String(n.id),
      name: String(n.name),
      group: String(n.group || "场景"),
      coverUrl: ee(n.coverUrl)
    }));
  return r;
}
async function oe(e, i = 24, r = 0) {
  const n = await L("search", { query: e, limit: i, offset: r });
  return {
    items: (n.items || []).map(K).filter((a) => a !== null),
    hasMore: !!n.hasMore
  };
}
async function it(e, i = 20, r = 0) {
  const n = await L("search_playlists", { query: e, limit: i, offset: r });
  return {
    items: (n.items || []).map((a) => te(a, "playlist")).filter((a) => a !== null),
    hasMore: !!n.hasMore
  };
}
async function rt(e, i = "") {
  const r = await L("playlist_detail", { id: e, ownerId: i, limit: 1 });
  return te(r, "playlist");
}
async function nt(e, i = "", r = 50, n = 0) {
  const a = await L("playlist_tracks", {
    id: e,
    ownerId: i,
    limit: r,
    offset: n
  });
  return {
    items: (a.items || []).map(K).filter((d) => d !== null),
    hasMore: !!a.hasMore
  };
}
async function at(e) {
  const i = await L("artist_detail", { id: e });
  return te(i, "artist");
}
async function st(e, i = 50, r = 0) {
  const n = await L("artist_songs", { id: e, limit: i, offset: r });
  return {
    items: (n.items || []).map(K).filter((a) => a !== null),
    hasMore: !!n.hasMore
  };
}
async function ct(e, i = "standard") {
  const r = await L("audio", { id: e, quality: i });
  return {
    url: De(r.url),
    isPreview: !!r.preview,
    clipStartSec: r.clipStartMs ? Math.round(r.clipStartMs / 1e3) : void 0,
    badge: r.preview ? "VIP 试听片段" : "汽水音源"
  };
}
async function lt(e) {
  return L("lyrics", { id: e });
}
async function Ce() {
  const e = await L("login_status");
  return tt(e);
}
async function ot() {
  const { key: e } = await L("login_qr_key"), { imageUrl: i } = await L("login_qr_create", { key: e });
  return { key: e, imageUrl: i };
}
async function dt(e) {
  return L("login_qr_check", { key: e });
}
async function we(e) {
  await L("login_qr_cancel", { key: e });
}
async function ut() {
  await L("logout");
}
async function mt() {
  return ((await L("user_playlists", { limit: 40, offset: 0 })).items || []).map((i) => te(i, "playlist")).filter((i) => i !== null);
}
async function ht() {
  return ((await L("recent_played", { limit: 30, offset: 0 })).items || []).map(K).filter((i) => i !== null);
}
async function pt(e, i) {
  await L("like_song", { id: e, liked: i });
}
const R = Ve("qishui-music", {
  localLikedTracks: [],
  recentTracks: [],
  lastSceneId: "",
  lastSceneName: ""
});
let F = { queue: "fm" };
function ft(e) {
  var r;
  const i = {
    id: e.id,
    title: e.title,
    artist: e.artist,
    album: e.album,
    coverUrl: e.coverUrl,
    durationSec: e.durationSec,
    ...(r = e.extra) != null && r.artistId ? { artistId: String(e.extra.artistId) } : {}
  };
  R.set((n) => {
    const a = n.recentTracks.filter((d) => d.id !== i.id);
    return { ...n, recentTracks: [i, ...a].slice(0, 30) };
  });
}
let Te = !1;
function re() {
  Te || (Te = !0, U.registerProvider("qishui-music", {
    appName: "汽水音乐",
    async resolveStream(e) {
      ft(e);
      const i = await ct(e.id, "standard");
      return {
        url: i.url,
        isPreview: i.isPreview,
        clipStartSec: i.clipStartSec,
        badge: i.badge
      };
    },
    async resolveLyrics(e) {
      const i = await lt(e.id);
      return et(i);
    },
    async onQueueNearEnd() {
      return F ? (await ie({
        queue: F.queue || "fm",
        preference: F.preference,
        scene: F.scene,
        limit: 16
      })).items.map(ye) : [];
    }
  }));
}
re();
function ye(e) {
  return {
    id: e.id,
    title: e.title,
    artist: e.artist,
    album: e.album || e.albumName,
    coverUrl: e.coverUrl,
    durationSec: e.durationSec,
    ...e.artistId ? { extra: { artistId: e.artistId } } : {}
  };
}
async function D(e, i = 0, r = null) {
  e.length && (re(), F = r, await U.playQueue({
    appId: "qishui-music",
    appName: "汽水音乐",
    tracks: e.map(ye),
    startIndex: i
  }));
}
async function j(e = {}) {
  re(), F = e, e.scene && R.set((r) => ({
    ...r,
    lastSceneId: e.scene || "",
    lastSceneName: e.sceneName || ""
  }));
  const i = await ie({
    queue: e.queue || "fm",
    preference: e.preference,
    scene: e.scene,
    first: !0,
    limit: 20
  });
  return i.items.length > 0 && await U.playQueue({
    appId: "qishui-music",
    appName: e.sceneName ? `汽水 · ${e.sceneName}` : "汽水音乐",
    tracks: i.items.map(ye),
    startIndex: 0
  }), i.items;
}
function yt(e) {
  return R.get().localLikedTracks.some((i) => i.id === e);
}
async function gt(e, i) {
  const n = !yt(e.id);
  if (R.set((a) => {
    const d = a.localLikedTracks.filter((c) => c.id !== e.id);
    return {
      ...a,
      localLikedTracks: n ? [e, ...d].slice(0, 200) : d
    };
  }), !i)
    return { liked: n, cloudSynced: !1 };
  try {
    return await pt(e.id, n), { liked: n, cloudSynced: !0 };
  } catch {
    return { liked: n, cloudSynced: !1 };
  }
}
const Ki = {
  id: "qishui-music",
  tier: "external",
  category: "音乐电台",
  kind: "react",
  name: "汽水音乐",
  description: "Apple Music 沉浸黑胶舞台与逐字动态歌词 · 场景电台与个性化推荐，支持退回桌面后台连播。",
  tint: "#FA243C",
  icon: {
    layers: [
      { src: Ge, depth: 0 },
      { src: Je, depth: 1.25 }
    ]
  },
  topShelf: () => Promise.resolve().then(() => kt).then((e) => ({ load: e.loadTopShelf })),
  entry: () => Promise.resolve().then(() => Dt),
  ai: {
    summary: "CoraOS 原生音乐播放器（汽水音乐）：支持个性化推荐流、熟悉/新鲜电台模式、情绪场景电台、歌曲与歌单搜索、逐字歌词以及系统级后台连续播放。",
    getState: () => {
      const e = U.getSnapshot(), i = R.get();
      return {
        nowPlaying: e.ownerAppId === "qishui-music" && e.currentTrack ? {
          title: e.currentTrack.title,
          artist: e.currentTrack.artist,
          isPlaying: e.isPlaying,
          currentTime: Math.round(e.currentTime),
          duration: Math.round(e.duration)
        } : null,
        likedCount: i.localLikedTracks.length,
        recentCount: i.recentTracks.length,
        lastSceneName: i.lastSceneName || null
      };
    },
    tools: [
      {
        name: "play_recommend",
        description: "播放汽水音乐个性推荐电台或指定场景/偏好电台（如“运动”“助眠”“新鲜”）",
        parameters: {
          mode: {
            type: "string",
            description: "推荐偏好模式：default（默认）、familiar（熟悉风格）、fresh（新鲜探索）"
          },
          sceneQuery: {
            type: "string",
            description: "可选场景名称关键词，例如 车载 / 运动 / 助眠 / 专注 / Chill"
          }
        },
        handler(e, i) {
          return i.launch({ route: "ai-radio", params: e }), { ok: !0, launched: "ai-radio", ...e };
        }
      },
      {
        name: "search_and_play",
        description: "在汽水音乐中搜索歌曲或歌手并立即播放最匹配的单曲",
        parameters: {
          query: { type: "string", description: "歌名、歌手或关键词", required: !0 }
        },
        handler(e, i) {
          return i.launch({ route: "search-play", params: { query: String(e.query || "") } }), { ok: !0, query: String(e.query || "") };
        }
      },
      {
        name: "search_music",
        description: "打开汽水音乐搜索页查找歌曲或歌单",
        parameters: {
          query: { type: "string", description: "搜索关键词", required: !0 }
        },
        handler(e, i) {
          return i.launch({ route: "search", params: { query: String(e.query || "") } }), { ok: !0, query: String(e.query || "") };
        }
      },
      {
        name: "open_now_playing",
        description: "打开汽水音乐全屏正在播放与滚动歌词舞台",
        parameters: {},
        handler(e, i) {
          return i.launch({ route: "now-playing" }), { ok: !0 };
        }
      }
    ]
  }
}, vt = async () => {
  try {
    const r = (await ie({ queue: "explore", first: !0, limit: 8 })).items.filter((n) => !!n.coverUrl);
    if (r.length > 0)
      return {
        style: "carousel",
        items: r.slice(0, 5).map((n) => ({
          id: `qm-${n.id}`,
          title: n.title,
          badge: "汽水推荐",
          meta: [n.artist, n.album || "单曲"].filter(Boolean),
          overview: `立即进入「${n.title}」沉浸播放与逐字滚动歌词舞台，退回桌面不断播。`,
          image: n.coverUrl || "",
          actionLabel: "立即播放",
          action: { appId: "qishui-music", route: "search-play", params: { query: `${n.title} ${n.artist}` } }
        }))
      };
  } catch {
  }
  const e = R.get().recentTracks.filter((i) => !!i.coverUrl);
  return e.length > 0 ? {
    style: "sectioned",
    sections: [
      {
        title: "最近聆听",
        items: e.slice(0, 6).map((i) => ({
          id: `qm-recent-${i.id}`,
          title: i.title,
          image: i.coverUrl || "",
          aspect: "poster",
          action: { appId: "qishui-music", route: "now-playing" }
        }))
      }
    ]
  } : null;
}, kt = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  loadTopShelf: vt
}, Symbol.toStringTag, { value: "Module" })), qt = globalThis.__CORA_RUNTIME__.jsxRuntime, { Fragment: St, jsx: t, jsxs: m } = qt, bt = globalThis.__CORA_RUNTIME__.React, {
  Children: Gi,
  Component: Ji,
  Fragment: Wi,
  PureComponent: Zi,
  StrictMode: Yi,
  Suspense: Xi,
  cloneElement: er,
  createContext: tr,
  createElement: de,
  createRef: ir,
  forwardRef: Pe,
  isValidElement: rr,
  lazy: nr,
  memo: ar,
  startTransition: sr,
  useCallback: cr,
  useContext: lr,
  useDebugValue: or,
  useDeferredValue: dr,
  useEffect: z,
  useId: ur,
  useImperativeHandle: mr,
  useInsertionEffect: hr,
  useLayoutEffect: pr,
  useMemo: Nt,
  useReducer: fr,
  useRef: ue,
  useState: q,
  useSyncExternalStore: yr,
  useTransition: gr,
  version: vr
} = bt;
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wt = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), $e = (...e) => e.filter((i, r, n) => !!i && i.trim() !== "" && n.indexOf(i) === r).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Tt = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xt = Pe(
  ({
    color: e = "currentColor",
    size: i = 24,
    strokeWidth: r = 2,
    absoluteStrokeWidth: n,
    className: a = "",
    children: d,
    iconNode: c,
    ...l
  }, y) => de(
    "svg",
    {
      ref: y,
      ...Tt,
      width: i,
      height: i,
      stroke: e,
      strokeWidth: n ? Number(r) * 24 / Number(i) : r,
      className: $e("lucide", a),
      ...l
    },
    [
      ...c.map(([h, k]) => de(h, k)),
      ...Array.isArray(d) ? d : [d]
    ]
  )
);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const M = (e, i) => {
  const r = Pe(
    ({ className: n, ...a }, d) => de(xt, {
      ref: d,
      iconNode: i,
      className: $e(`lucide-${wt(e)}`, n),
      ...a
    })
  );
  return r.displayName = `${e}`, r;
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const me = M("ChevronLeft", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const H = M("Disc3", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M6 12c0-1.7.7-3.2 1.8-4.2", key: "oqkarx" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ["path", { d: "M18 12c0 1.7-.7 3.2-1.8 4.2", key: "1eah9h" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ge = M("Heart", [
  [
    "path",
    {
      d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
      key: "c3ymky"
    }
  ]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Lt = M("History", [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Mt = M("ListMusic", [
  ["path", { d: "M21 15V6", key: "h1cx4g" }],
  ["path", { d: "M18.5 18a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z", key: "8saifv" }],
  ["path", { d: "M12 12H3", key: "18klou" }],
  ["path", { d: "M16 6H3", key: "1wxfjs" }],
  ["path", { d: "M12 18H3", key: "11ftsu" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _t = M("LogOut", [
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }],
  ["polyline", { points: "16 17 21 12 16 7", key: "1gabdz" }],
  ["line", { x1: "21", x2: "9", y1: "12", y2: "12", key: "1uyos4" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const At = M("Pause", [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ve = M("Play", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ct = M("Radio", [
  ["path", { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9", key: "1vaf9d" }],
  ["path", { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5", key: "u1ii0m" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ["path", { d: "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5", key: "1j5fej" }],
  ["path", { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19", key: "10b0cb" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Pt = M("RefreshCw", [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $t = M("Repeat1", [
  ["path", { d: "m17 2 4 4-4 4", key: "nntrym" }],
  ["path", { d: "M3 11v-1a4 4 0 0 1 4-4h14", key: "84bu3i" }],
  ["path", { d: "m7 22-4-4 4-4", key: "1wqhfi" }],
  ["path", { d: "M21 13v1a4 4 0 0 1-4 4H3", key: "1rx37r" }],
  ["path", { d: "M11 10h1v4", key: "70cz1p" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const It = M("Repeat", [
  ["path", { d: "m17 2 4 4-4 4", key: "nntrym" }],
  ["path", { d: "M3 11v-1a4 4 0 0 1 4-4h14", key: "84bu3i" }],
  ["path", { d: "m7 22-4-4 4-4", key: "1wqhfi" }],
  ["path", { d: "M21 13v1a4 4 0 0 1-4 4H3", key: "1rx37r" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const he = M("Search", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ie = M("Shuffle", [
  ["path", { d: "m18 14 4 4-4 4", key: "10pe0f" }],
  ["path", { d: "m18 2 4 4-4 4", key: "pucp1d" }],
  ["path", { d: "M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22", key: "1ailkh" }],
  ["path", { d: "M2 6h1.972a4 4 0 0 1 3.6 2.2", key: "km57vx" }],
  ["path", { d: "M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45", key: "os18l9" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ut = M("SkipBack", [
  ["polygon", { points: "19 20 9 12 19 4 19 20", key: "o2sva" }],
  ["line", { x1: "5", x2: "5", y1: "19", y2: "5", key: "1ocqjk" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zt = M("SkipForward", [
  ["polygon", { points: "5 4 15 12 5 20 5 4", key: "16p6eg" }],
  ["line", { x1: "19", x2: "19", y1: "5", y2: "19", key: "futhcm" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Rt = M("Smartphone", [
  ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2", key: "1yt0o3" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ue = M("Sparkles", [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Y = M("User", [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
]);
function Qt(e) {
  return !e || !Number.isFinite(e) ? "" : `${Math.floor(e / 60)}:${String(Math.floor(e % 60)).padStart(2, "0")}`;
}
const Et = ({ kind: e, id: i, ownerId: r, seed: n, onPlayOpenStage: a, onBack: d }) => {
  const c = X(), [l, y] = q(n || null), [h, k] = q([]), [b, x] = q(!0);
  z(() => {
    let o = !0;
    return x(!0), e === "artist" ? Promise.all([
      at(i).catch(() => null),
      st(i, 50, 0).catch(() => ({ items: [] }))
    ]).then(([p, v]) => {
      o && (p && y(p), k(v.items), x(!1));
    }) : Promise.all([
      rt(i, r).catch(() => null),
      nt(i, r, 60, 0).catch(() => ({ items: [] }))
    ]).then(([p, v]) => {
      o && (p && y((_) => ({ ..._, ...p })), k(v.items), x(!1));
    }), () => {
      o = !1;
    };
  }, [e, i, r]);
  const f = async (o) => {
    h.length && (await D(h, o, null), a());
  }, w = async () => {
    if (!h.length) return;
    const o = [...h].sort(() => Math.random() - 0.5);
    await D(o, 0, null), a();
  };
  return /* @__PURE__ */ m("div", { className: "qm-collection-root", children: [
    /* @__PURE__ */ m("div", { className: "qm-collection-side", children: [
      /* @__PURE__ */ t(I, { id: "qm-col-back", children: /* @__PURE__ */ t(N, { variant: "plain", icon: /* @__PURE__ */ t(me, { size: "1em" }), aiLabel: "返回上一页", onSelect: d, children: "返回" }) }),
      /* @__PURE__ */ t("div", { className: `qm-collection-cover ${e === "artist" ? "is-artist" : ""}`, children: l != null && l.coverUrl ? /* @__PURE__ */ t("img", { src: l.coverUrl, alt: l.name }) : /* @__PURE__ */ t(H, { size: "3em" }) }),
      /* @__PURE__ */ t("h1", { className: "qm-collection-title", children: (l == null ? void 0 : l.name) || (e === "artist" ? "歌手主页" : "歌单详情") }),
      /* @__PURE__ */ m("div", { className: "qm-collection-meta t-callout t-secondary", children: [
        l != null && l.creatorName ? `${l.creatorName} · ` : "",
        h.length > 0 ? `共 ${h.length} 首曲目` : b ? "加载中…" : "暂无曲目"
      ] }),
      (l == null ? void 0 : l.description) && /* @__PURE__ */ t("p", { className: "qm-collection-desc t-footnote", children: l.description }),
      /* @__PURE__ */ m(I, { id: "qm-col-actions", className: "qm-collection-actions", children: [
        /* @__PURE__ */ t(
          N,
          {
            autoFocus: !0,
            variant: "solid",
            icon: /* @__PURE__ */ t(ve, { size: "1em", fill: "currentColor" }),
            aiLabel: "播放全部曲目",
            disabled: h.length === 0,
            onSelect: () => void f(0),
            children: "播放全部"
          }
        ),
        /* @__PURE__ */ t(
          N,
          {
            icon: /* @__PURE__ */ t(Ie, { size: "1em" }),
            aiLabel: "随机播放列表",
            disabled: h.length === 0,
            onSelect: () => void w(),
            children: "随机播放"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ t(fe, { maskTop: !0, className: "qm-collection-list", children: /* @__PURE__ */ t(I, { id: "qm-col-tracks", children: b ? /* @__PURE__ */ t("div", { className: "qm-empty-box t-callout t-secondary", children: "正在获取曲目列表…" }) : h.length === 0 ? /* @__PURE__ */ t("div", { className: "qm-empty-box t-callout t-secondary", children: "该列表暂无可读取曲目" }) : /* @__PURE__ */ t(Le, { title: e === "artist" ? "热门单曲" : "歌曲列表", children: h.map((o, p) => {
      var v;
      return /* @__PURE__ */ t(
        Me,
        {
          title: `${p + 1}. ${o.title}`,
          subtitle: `${o.artist}${o.album ? ` · ${o.album}` : ""}`,
          value: Qt(o.durationSec),
          checked: ((v = c.currentTrack) == null ? void 0 : v.id) === o.id,
          aiLabel: `播放 ${o.title} - ${o.artist}`,
          onSelect: () => void f(p)
        },
        o.id
      );
    }) }) }) })
  ] });
}, Ft = ({ open: e, onClose: i, onSuccess: r }) => {
  const [n, a] = q(null), [d, c] = q(""), [l, y] = q("正在生成抖音授权二维码…"), [h, k] = q(null), [b, x] = q(0);
  return z(() => {
    if (!e) return;
    let f = !0, w = null;
    return k(null), c(""), y("正在连接抖音开放平台生成二维码…"), ot().then(({ key: o, imageUrl: p }) => {
      if (!f) {
        we(o).catch(() => {
        });
        return;
      }
      w = o, a(o), c(p), y("请使用手机「抖音 App」扫一扫确认登录汽水音乐");
    }).catch((o) => {
      f && k(o instanceof Error ? o.message : "二维码获取失败");
    }), () => {
      f = !1, w && we(w).catch(() => {
      }), a(null);
    };
  }, [e, b]), z(() => {
    if (!e || !n) return;
    let f = !0;
    const w = window.setInterval(async () => {
      var o;
      try {
        const p = await dt(n);
        if (!f) return;
        if (p.state === "scanned")
          y("已扫码，请在手机上点击确认授权…");
        else if (p.state === "confirmed") {
          y("登录成功，正在同步资料库…");
          const v = await Ce().catch(() => null);
          if (!f) return;
          r(v), i();
        } else p.state === "expired" ? k("二维码已过期，请刷新重试") : p.state === "error" && k(((o = p.failure) == null ? void 0 : o.case) === "refused" ? "已取消授权登录" : "授权状态异常，请刷新重试");
      } catch {
      }
    }, 2e3);
    return () => {
      f = !1, window.clearInterval(w);
    };
  }, [e, n, i, r]), /* @__PURE__ */ t(
    _e,
    {
      id: "qishui-login-sheet",
      open: e,
      onClose: i,
      title: "抖音扫码授权登录汽水音乐",
      subtitle: "授权后可同步红心收藏、自建歌单与最近聆听；不登录也可畅听推荐流与场景电台",
      children: /* @__PURE__ */ m("div", { className: "qm-login-wrap", children: [
        /* @__PURE__ */ t("div", { className: "qm-login-qr", children: d ? /* @__PURE__ */ t("img", { src: d, alt: "抖音扫码登录" }) : /* @__PURE__ */ m("div", { className: "qm-login-qr-placeholder t-footnote", children: [
          /* @__PURE__ */ t(Rt, { size: "1.8em" }),
          /* @__PURE__ */ t("span", { children: h ? "加载失败" : "生成中…" })
        ] }) }),
        /* @__PURE__ */ m("div", { className: "qm-login-info", children: [
          /* @__PURE__ */ t("div", { className: "t-headline", children: h ? "登录未能完成" : "手机扫码即刻同步" }),
          /* @__PURE__ */ t("div", { className: `t-callout ${h ? "qm-error-text" : "t-secondary"}`, children: h || l }),
          /* @__PURE__ */ m(I, { id: "qm-login-actions", className: "qm-login-actions", children: [
            /* @__PURE__ */ t(
              N,
              {
                autoFocus: !0,
                icon: /* @__PURE__ */ t(Pt, { size: "1em" }),
                aiLabel: "刷新登录二维码",
                onSelect: () => x((f) => f + 1),
                children: "刷新二维码"
              }
            ),
            /* @__PURE__ */ t(N, { aiLabel: "关闭登录弹窗", onSelect: i, children: "暂不登录" })
          ] })
        ] })
      ] })
    }
  );
}, Ht = [
  { id: "listen-now", label: "现在就听", icon: /* @__PURE__ */ t(Ue, { size: "0.95em" }) },
  { id: "radio", label: "场景电台", icon: /* @__PURE__ */ t(Ct, { size: "0.95em" }) },
  { id: "search", label: "搜索", icon: /* @__PURE__ */ t(he, { size: "0.95em" }) },
  { id: "library", label: "资料库", icon: /* @__PURE__ */ t(ge, { size: "0.95em" }) }
], Bt = [
  { id: "track", label: "单曲" },
  { id: "playlist", label: "歌单" }
], Ot = ({
  tab: e,
  onTabChange: i,
  user: r,
  onUserChange: n,
  initialSearchQuery: a = "",
  onOpenLogin: d,
  onOpenNowPlaying: c,
  onOpenCollection: l
}) => {
  var be;
  const { toast: y } = pe(), h = X(), [k] = Ae(R), [b, x] = q([]), [f, w] = q([]), [o, p] = q(!0), [v, _] = q(a), [C, u] = q("track"), [g, T] = q([]), [P, E] = q([]), [$, G] = q(!1), [B, ke] = q([]), [qe, Se] = q([]);
  z(() => {
    let s = !0;
    return p(!0), Promise.all([
      ie({ queue: "explore", first: !0, limit: 18 }).catch(() => ({ items: [] })),
      le().catch(() => [])
    ]).then(([S, A]) => {
      s && (x(S.items), w(A), p(!1));
    }), () => {
      s = !1;
    };
  }, [r == null ? void 0 : r.id]), z(() => {
    if (!r) {
      ke([]), Se([]);
      return;
    }
    let s = !0;
    return Promise.all([
      mt().catch(() => []),
      ht().catch(() => [])
    ]).then(([S, A]) => {
      s && (ke(S), Se(A));
    }), () => {
      s = !1;
    };
  }, [r]), z(() => {
    a && a !== v && _(a);
  }, [a]);
  const ne = async (s) => {
    const S = s.trim();
    if (S) {
      G(!0);
      try {
        const [A, ze] = await Promise.all([
          oe(S, 25, 0),
          it(S, 20, 0)
        ]);
        T(A.items), E(ze.items);
      } catch (A) {
        y(A instanceof Error ? A.message : "搜索失败");
      } finally {
        G(!1);
      }
    }
  };
  z(() => {
    e === "search" && v.trim() && g.length === 0 && !$ && ne(v);
  }, [e]);
  const J = async (s, S, A = null) => {
    await D(s, S, A), c();
  }, O = async (s) => {
    y(s.sceneName ? `正在开启「${s.sceneName}」电台…` : "正在调频汽水推荐电台…");
    try {
      (await j({ queue: "fm", ...s })).length > 0 ? c() : y("暂未获取到电台曲目");
    } catch (S) {
      y(S instanceof Error ? S.message : "启动电台失败");
    }
  }, W = qe.length > 0 ? qe : k.recentTracks;
  return /* @__PURE__ */ m(fe, { className: "qm-home-root", children: [
    /* @__PURE__ */ m("header", { className: "qm-header", children: [
      /* @__PURE__ */ m("div", { className: "qm-brand", children: [
        /* @__PURE__ */ t("span", { className: "qm-brand-badge", children: /* @__PURE__ */ t(H, { size: "1em" }) }),
        /* @__PURE__ */ t("span", { className: "qm-brand-name", children: "汽水音乐" })
      ] }),
      /* @__PURE__ */ t(
        Ne,
        {
          id: "qm-main-tabs",
          variant: "glass",
          items: Ht,
          value: e,
          onChange: (s) => i(s)
        }
      ),
      /* @__PURE__ */ m(I, { id: "qm-header-right", className: "qm-header-right", children: [
        h.currentTrack && /* @__PURE__ */ m(
          N,
          {
            variant: "solid",
            icon: /* @__PURE__ */ t(H, { size: "1em" }),
            aiLabel: `返回正在播放：${h.currentTrack.title}`,
            onSelect: c,
            children: [
              "正在播放 · ",
              h.currentTrack.title
            ]
          }
        ),
        /* @__PURE__ */ t(
          N,
          {
            icon: /* @__PURE__ */ t(Y, { size: "1em" }),
            aiLabel: r ? `已登录 ${r.nickname}` : "抖音扫码登录汽水音乐",
            onSelect: () => {
              r ? i("library") : d();
            },
            children: r ? r.nickname : "扫码登录"
          }
        )
      ] })
    ] }),
    e === "listen-now" && /* @__PURE__ */ m("div", { className: "qm-section-stack", children: [
      /* @__PURE__ */ m("section", { className: "qm-hero", children: [
        /* @__PURE__ */ m("div", { className: "qm-hero-copy", children: [
          /* @__PURE__ */ t("div", { className: "qm-hero-kicker t-footnote", children: "APPLE MUSIC PARADIGM · QISHUI LIVE" }),
          /* @__PURE__ */ t("h1", { className: "t-title1", children: "个性推荐漫游" }),
          /* @__PURE__ */ t("p", { className: "t-callout t-secondary", children: "基于实时曲风偏好开启无限连播电台，退回桌面或浏览其他应用时自动保持后台无缝发声。" }),
          /* @__PURE__ */ m(I, { id: "qm-hero-btns", className: "qm-hero-actions", children: [
            /* @__PURE__ */ t(
              N,
              {
                autoFocus: !0,
                variant: "solid",
                size: "lg",
                icon: /* @__PURE__ */ t(ve, { size: "1em", fill: "currentColor" }),
                aiLabel: "开启个性推荐电台",
                onSelect: () => void O({}),
                children: "开启漫游电台"
              }
            ),
            /* @__PURE__ */ t(
              N,
              {
                icon: /* @__PURE__ */ t(ge, { size: "1em" }),
                aiLabel: "播放熟悉红心偏好电台",
                onSelect: () => void O({ preference: "familiar", sceneName: "熟悉偏好" }),
                children: "熟悉偏好"
              }
            ),
            /* @__PURE__ */ t(
              N,
              {
                icon: /* @__PURE__ */ t(Ue, { size: "1em" }),
                aiLabel: "播放新鲜发现电台",
                onSelect: () => void O({ preference: "fresh", sceneName: "新鲜探索" }),
                children: "新鲜探索"
              }
            )
          ] })
        ] }),
        ((be = b[0]) == null ? void 0 : be.coverUrl) && /* @__PURE__ */ t("div", { className: "qm-hero-mosaic", children: b.slice(0, 4).map((s) => /* @__PURE__ */ t("img", { src: s.coverUrl, alt: s.title }, s.id)) })
      ] }),
      o && b.length === 0 ? /* @__PURE__ */ t("div", { className: "qm-empty-box t-callout t-secondary", children: "正在从汽水曲库拉取每日推荐流…" }) : b.length > 0 && /* @__PURE__ */ t(V, { id: "qm-explore-shelf", title: "为你推荐单曲", children: b.map((s, S) => {
        var A;
        return /* @__PURE__ */ t(
          Q,
          {
            aspect: "square",
            image: s.coverUrl,
            title: s.title,
            subtitle: s.artist,
            badge: ((A = h.currentTrack) == null ? void 0 : A.id) === s.id ? "播放中" : void 0,
            onSelect: () => void J(b, S, { queue: "explore" })
          },
          s.id
        );
      }) }),
      f.length > 0 && /* @__PURE__ */ t(V, { id: "qm-quick-scenes", title: "此刻场景电台", children: f.slice(0, 10).map((s) => /* @__PURE__ */ t(
        Q,
        {
          aspect: "square",
          image: s.coverUrl,
          title: s.name,
          subtitle: s.group,
          onSelect: () => void O({ scene: s.id, sceneName: s.name })
        },
        s.id
      )) })
    ] }),
    e === "radio" && /* @__PURE__ */ m("div", { className: "qm-section-stack", children: [
      /* @__PURE__ */ m("div", { className: "qm-subhead", children: [
        /* @__PURE__ */ t("h2", { className: "t-title2", children: "场景与情绪电台" }),
        /* @__PURE__ */ t("span", { className: "t-callout t-secondary", children: "选择任意客厅氛围，一键开启连续流" })
      ] }),
      f.length === 0 ? /* @__PURE__ */ t("div", { className: "qm-empty-box t-callout t-secondary", children: "暂未获取到场景列表，请检查网络或 CrossHost 代理" }) : /* @__PURE__ */ t(ae, { id: "qm-scenes-grid", columns: 5, children: f.map((s, S) => /* @__PURE__ */ t(
        Q,
        {
          autoFocus: S === 0,
          aspect: "square",
          image: s.coverUrl,
          title: s.name,
          subtitle: s.group,
          onSelect: () => void O({ scene: s.id, sceneName: s.name })
        },
        s.id
      )) })
    ] }),
    e === "search" && /* @__PURE__ */ m("div", { className: "qm-section-stack", children: [
      /* @__PURE__ */ m(I, { id: "qm-search-bar", className: "qm-search-row", children: [
        /* @__PURE__ */ t(
          Fe,
          {
            autoFocus: !0,
            wide: !0,
            icon: /* @__PURE__ */ t(he, { size: "1em" }),
            placeholder: "输入歌名、歌手或歌单关键词，按确认键搜索…",
            value: v,
            onChange: _,
            onSubmit: (s) => void ne(s)
          }
        ),
        /* @__PURE__ */ t(
          N,
          {
            variant: "solid",
            icon: /* @__PURE__ */ t(he, { size: "1em" }),
            aiLabel: "执行音乐搜索",
            onSelect: () => void ne(v),
            children: $ ? "搜索中…" : "搜索"
          }
        )
      ] }),
      /* @__PURE__ */ t(
        Ne,
        {
          id: "qm-search-kind",
          variant: "pill",
          items: Bt,
          value: C,
          onChange: (s) => u(s)
        }
      ),
      C === "track" ? g.length > 0 ? /* @__PURE__ */ t(ae, { id: "qm-search-tracks", columns: 5, children: g.map((s, S) => {
        var A;
        return /* @__PURE__ */ t(
          Q,
          {
            aspect: "square",
            image: s.coverUrl,
            title: s.title,
            subtitle: s.artist,
            badge: ((A = h.currentTrack) == null ? void 0 : A.id) === s.id ? "播放中" : void 0,
            onSelect: () => void J(g, S, null)
          },
          s.id
        );
      }) }) : /* @__PURE__ */ t("div", { className: "qm-empty-box t-callout t-secondary", children: $ ? "正在搜索汽水音乐曲库…" : "输入关键词即可搜索汽水音乐百万曲库" }) : P.length > 0 ? /* @__PURE__ */ t(ae, { id: "qm-search-playlists", columns: 5, children: P.map((s) => /* @__PURE__ */ t(
        Q,
        {
          aspect: "square",
          image: s.coverUrl,
          title: s.name,
          subtitle: s.creatorName || (s.trackCount ? `${s.trackCount} 首` : "汽水歌单"),
          onSelect: () => l(s)
        },
        s.id
      )) }) : /* @__PURE__ */ t("div", { className: "qm-empty-box t-callout t-secondary", children: $ ? "正在搜索歌单…" : "暂无歌单搜索结果" })
    ] }),
    e === "library" && /* @__PURE__ */ m("div", { className: "qm-section-stack", children: [
      /* @__PURE__ */ t(I, { id: "qm-account-card", children: /* @__PURE__ */ m(xe, { variant: "glass", padding: "md", className: "qm-account-banner", aiLabel: r ? `账号 ${r.nickname}` : "登录汽水音乐账号", children: [
        /* @__PURE__ */ m("div", { className: "qm-account-left", children: [
          /* @__PURE__ */ t("span", { className: "qm-account-avatar", children: r != null && r.avatarUrl ? /* @__PURE__ */ t("img", { src: r.avatarUrl, alt: r.nickname }) : /* @__PURE__ */ t(Y, { size: "1.4em" }) }),
          /* @__PURE__ */ m("div", { children: [
            /* @__PURE__ */ t("div", { className: "t-title3", children: r ? r.nickname : "未登录汽水账号（游客推荐模式）" }),
            /* @__PURE__ */ t("div", { className: "t-callout t-secondary", children: r ? r.isVip ? "已授权同步云端歌单与喜欢列表" : "已登录汽水音乐 · 可同步歌单与红心收藏" : "用抖音扫码授权即可同步我的歌单与云端红心收藏" })
          ] })
        ] }),
        r ? /* @__PURE__ */ t(
          N,
          {
            icon: /* @__PURE__ */ t(_t, { size: "1em" }),
            aiLabel: "退出汽水音乐账号",
            onSelect: () => {
              ut().then(() => {
                n(null), y("已退出汽水音乐登录");
              });
            },
            children: "退出登录"
          }
        ) : /* @__PURE__ */ t(N, { autoFocus: !0, variant: "solid", icon: /* @__PURE__ */ t(Y, { size: "1em" }), aiLabel: "立即抖音扫码登录", onSelect: d, children: "抖音扫码登录" })
      ] }) }),
      B.length > 0 && /* @__PURE__ */ t(V, { id: "qm-cloud-playlists", title: "我的歌单与收藏", children: B.map((s) => /* @__PURE__ */ t(
        Q,
        {
          aspect: "square",
          image: s.coverUrl,
          title: s.name,
          subtitle: s.trackCount ? `${s.trackCount} 首` : s.isLiked ? "我喜欢的音乐" : "收藏歌单",
          onSelect: () => l(s)
        },
        s.id
      )) }),
      k.localLikedTracks.length > 0 && /* @__PURE__ */ t(V, { id: "qm-local-liked", title: "本机红心收藏", children: k.localLikedTracks.map((s, S) => /* @__PURE__ */ t(
        Q,
        {
          aspect: "square",
          image: s.coverUrl,
          title: s.title,
          subtitle: s.artist,
          onSelect: () => void J(k.localLikedTracks, S, null)
        },
        s.id
      )) }),
      W.length > 0 && /* @__PURE__ */ t(V, { id: "qm-recent-shelf", title: "最近聆听", children: W.map((s, S) => /* @__PURE__ */ t(
        Q,
        {
          aspect: "square",
          image: s.coverUrl,
          title: s.title,
          subtitle: s.artist,
          onSelect: () => void J(W, S, null)
        },
        s.id
      )) }),
      B.length === 0 && k.localLikedTracks.length === 0 && W.length === 0 && /* @__PURE__ */ m("div", { className: "qm-empty-box t-callout t-secondary", children: [
        /* @__PURE__ */ t(Lt, { size: "1.4em" }),
        /* @__PURE__ */ t("span", { children: "播放任意歌曲或点击喜欢后，你的专属音乐档案会沉淀在这里" })
      ] })
    ] })
  ] });
};
function se(e) {
  if (!Number.isFinite(e) || e <= 0) return "0:00";
  const i = Math.floor(e);
  return `${Math.floor(i / 60)}:${String(i % 60).padStart(2, "0")}`;
}
const Vt = ({ cloudLoggedIn: e, onOpenArtist: i, onBack: r }) => {
  var C;
  const { toast: n } = pe(), a = X(), d = Ke(!0), c = a.currentTrack, [l] = Ae(
    R,
    (u) => !!(c && u.localLikedTracks.some((g) => g.id === c.id))
  ), [y, h] = q(!1), k = ue(null), b = ue([]), [x, f] = q(!1), w = Nt(() => {
    const u = a.lyrics;
    if (!u.length) return -1;
    let g = -1;
    for (let T = 0; T < u.length && d + 0.12 >= u[T].startTime; T++)
      g = T;
    return g >= 0 ? g : 0;
  }, [a.lyrics, d]);
  z(() => {
    if (x || w < 0) return;
    const u = k.current, g = b.current[w];
    if (!u || !g) return;
    const T = Math.max(0, g.offsetTop - u.clientHeight * 0.42 + g.clientHeight / 2);
    typeof u.scrollTo == "function" ? u.scrollTo({ top: T, behavior: "smooth" }) : u.scrollTop = T;
  }, [w, x, c == null ? void 0 : c.id]);
  const o = a.duration > 0 ? Math.min(1, Math.max(0, d / a.duration)) : 0, p = (C = c == null ? void 0 : c.extra) != null && C.artistId ? String(c.extra.artistId) : void 0, v = a.repeatMode === "one" ? /* @__PURE__ */ t($t, { size: "1.05em" }) : a.repeatMode === "shuffle" ? /* @__PURE__ */ t(Ie, { size: "1.05em" }) : /* @__PURE__ */ t(It, { size: "1.05em" }), _ = async () => {
    if (!c) return;
    const u = await gt(
      {
        id: c.id,
        title: c.title,
        artist: c.artist,
        album: c.album,
        coverUrl: c.coverUrl,
        durationSec: c.durationSec,
        artistId: p
      },
      e
    );
    n(u.liked ? "已加入喜欢列表" : "已取消喜欢");
  };
  return c ? /* @__PURE__ */ m("div", { className: "qm-np-root", children: [
    /* @__PURE__ */ m("div", { className: "qm-np-ambient", "aria-hidden": !0, children: [
      c.coverUrl && /* @__PURE__ */ m(St, { children: [
        /* @__PURE__ */ t("img", { src: c.coverUrl, alt: "", className: "qm-np-bg-blob a" }),
        /* @__PURE__ */ t("img", { src: c.coverUrl, alt: "", className: "qm-np-bg-blob b" })
      ] }),
      /* @__PURE__ */ t("div", { className: "qm-np-scrim" })
    ] }),
    /* @__PURE__ */ m("div", { className: "qm-np-topbar", children: [
      /* @__PURE__ */ t(I, { id: "qm-np-top", className: "qm-np-top-actions", children: /* @__PURE__ */ t(
        N,
        {
          variant: "plain",
          icon: /* @__PURE__ */ t(me, { size: "1em" }),
          aiLabel: "返回上一页（音乐在后台继续播放）",
          onSelect: r,
          children: "返回"
        }
      ) }),
      /* @__PURE__ */ m("div", { className: "qm-np-source-pill t-footnote", children: [
        /* @__PURE__ */ t(H, { size: "0.95em" }),
        /* @__PURE__ */ t("span", { children: a.ownerAppName || "汽水音乐" }),
        c.badge && /* @__PURE__ */ t("span", { className: "qm-np-badge", children: c.badge })
      ] })
    ] }),
    /* @__PURE__ */ m("div", { className: "qm-np-stage", children: [
      /* @__PURE__ */ m("div", { className: "qm-np-left", children: [
        /* @__PURE__ */ t("div", { className: `qm-np-art-frame ${a.isPlaying ? "is-playing" : "is-paused"}`, children: c.coverUrl ? /* @__PURE__ */ t("img", { src: c.coverUrl, alt: c.title }) : /* @__PURE__ */ t("div", { className: "qm-np-art-fallback", children: /* @__PURE__ */ t(H, { size: "3.5em" }) }) }),
        /* @__PURE__ */ m("div", { className: "qm-np-meta", children: [
          /* @__PURE__ */ t("h1", { className: "qm-np-title", children: c.title }),
          /* @__PURE__ */ m("div", { className: "qm-np-artist-row", children: [
            p ? /* @__PURE__ */ t(
              N,
              {
                variant: "plain",
                icon: /* @__PURE__ */ t(Y, { size: "0.95em" }),
                aiLabel: `查看歌手 ${c.artist}`,
                onSelect: () => i(p, c.artist),
                children: c.artist
              }
            ) : /* @__PURE__ */ t("span", { className: "qm-np-artist-text", children: c.artist }),
            c.album && /* @__PURE__ */ m("span", { className: "qm-np-album-text", children: [
              " · ",
              c.album
            ] })
          ] }),
          a.error && /* @__PURE__ */ t("div", { className: "qm-np-error t-footnote", children: a.error })
        ] })
      ] }),
      /* @__PURE__ */ t(
        "div",
        {
          ref: k,
          className: "qm-lyrics-scroll",
          "data-tv-scroll": "none",
          onMouseEnter: () => f(!0),
          onMouseLeave: () => f(!1),
          children: a.lyricsLoading ? /* @__PURE__ */ t("div", { className: "qm-lyrics-placeholder t-headline", children: "正在加载时间轴歌词…" }) : a.lyrics.length === 0 ? /* @__PURE__ */ t("div", { className: "qm-lyrics-placeholder t-headline", children: "纯音乐 · 请静享旋律" }) : /* @__PURE__ */ m(I, { id: "qm-lyrics-lines", className: "qm-lyrics-list", children: [
            /* @__PURE__ */ t("div", { className: "qm-lyrics-spacer" }),
            a.lyrics.map((u, g) => {
              const T = g === w, P = Math.abs(g - w);
              return /* @__PURE__ */ m(
                xe,
                {
                  variant: "surface",
                  padding: "none",
                  scroll: "nearest",
                  className: `qm-lyric-line ${T ? "is-active" : P === 1 ? "is-near" : P === 2 ? "is-mid" : "is-far"}`,
                  aiLabel: `跳转歌词：${u.text}`,
                  onFocus: () => f(!0),
                  onSelect: () => {
                    f(!1), U.seek(u.startTime);
                  },
                  children: [
                    /* @__PURE__ */ t(
                      "span",
                      {
                        ref: ($) => {
                          b.current[g] = $ == null ? void 0 : $.closest("button");
                        },
                        className: "qm-lyric-main",
                        children: T && u.words && u.words.length > 0 ? u.words.map(($, G) => {
                          const B = d + 0.06 >= $.startTime;
                          return /* @__PURE__ */ t("span", { className: B ? "qm-word is-lit" : "qm-word", children: $.text }, G);
                        }) : u.text
                      }
                    ),
                    u.translation && /* @__PURE__ */ t("span", { className: "qm-lyric-trans", children: u.translation })
                  ]
                },
                `${g}-${u.startTime}`
              );
            }),
            /* @__PURE__ */ t("div", { className: "qm-lyrics-spacer" })
          ] })
        }
      )
    ] }),
    /* @__PURE__ */ m("div", { className: "qm-np-dock", children: [
      /* @__PURE__ */ m("div", { className: "qm-np-progress-row", children: [
        /* @__PURE__ */ t("span", { className: "qm-np-time t-num", children: se(d) }),
        /* @__PURE__ */ t(He, { value: o }),
        /* @__PURE__ */ t("span", { className: "qm-np-time t-num", children: se(a.duration) })
      ] }),
      /* @__PURE__ */ m(I, { id: "qm-np-controls", className: "qm-np-controls", children: [
        /* @__PURE__ */ t(
          N,
          {
            variant: l ? "solid" : "glass",
            icon: /* @__PURE__ */ t(ge, { size: "1.05em", fill: l ? "currentColor" : "none" }),
            aiLabel: l ? "取消红心喜欢" : "加入红心喜欢",
            onSelect: () => void _(),
            children: l ? "已喜欢" : "喜欢"
          }
        ),
        /* @__PURE__ */ m("div", { className: "qm-np-transport", children: [
          /* @__PURE__ */ t(N, { icon: /* @__PURE__ */ t(Ut, { size: "1.15em" }), aiLabel: "上一首", onSelect: () => void U.prev() }),
          /* @__PURE__ */ t(
            N,
            {
              autoFocus: !0,
              size: "lg",
              variant: "solid",
              icon: a.isPlaying ? /* @__PURE__ */ t(At, { size: "1.25em" }) : /* @__PURE__ */ t(ve, { size: "1.25em", fill: "currentColor" }),
              aiLabel: a.isPlaying ? "暂停播放" : "继续播放",
              onSelect: () => void U.togglePlay(),
              children: a.isPlaying ? "暂停" : a.isBuffering ? "缓冲中" : "播放"
            }
          ),
          /* @__PURE__ */ t(N, { icon: /* @__PURE__ */ t(zt, { size: "1.15em" }), aiLabel: "下一首", onSelect: () => void U.next() })
        ] }),
        /* @__PURE__ */ m("div", { className: "qm-np-right-btns", children: [
          /* @__PURE__ */ t(
            N,
            {
              icon: v,
              aiLabel: `切换循环模式，当前 ${a.repeatMode}`,
              onSelect: () => {
                const u = U.cycleRepeatMode();
                n(u === "one" ? "单曲循环" : u === "shuffle" ? "随机播放" : "列表循环");
              },
              children: a.repeatMode === "one" ? "单曲" : a.repeatMode === "shuffle" ? "随机" : "循环"
            }
          ),
          /* @__PURE__ */ m(
            N,
            {
              icon: /* @__PURE__ */ t(Mt, { size: "1.05em" }),
              aiLabel: "打开待播清单",
              onSelect: () => h(!0),
              children: [
                "待播 (",
                a.queue.length,
                ")"
              ]
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ t(
      _e,
      {
        id: "qm-up-next",
        open: y,
        onClose: () => h(!1),
        size: "tall",
        title: "待播清单",
        subtitle: `共 ${a.queue.length} 首歌曲`,
        children: /* @__PURE__ */ t(fe, { className: "qm-queue-scroll", children: /* @__PURE__ */ t(I, { id: "qm-queue-list", children: /* @__PURE__ */ t(Le, { children: a.queue.map((u, g) => /* @__PURE__ */ t(
          Me,
          {
            autoFocus: g === a.currentIndex,
            title: `${g + 1}. ${u.title}`,
            subtitle: `${u.artist}${u.album ? ` · ${u.album}` : ""}`,
            value: se(u.durationSec || 0),
            checked: g === a.currentIndex,
            aiLabel: `播放待播第 ${g + 1} 首：${u.title}`,
            onSelect: () => {
              h(!1), U.playIndex(g);
            }
          },
          `${u.id}-${g}`
        )) }) }) })
      }
    )
  ] }) : /* @__PURE__ */ t("div", { className: "qm-np-root", children: /* @__PURE__ */ m("div", { className: "qm-np-empty", children: [
    /* @__PURE__ */ t(H, { size: "2.4em" }),
    /* @__PURE__ */ t("div", { className: "t-title2", children: "当前暂无播放曲目" }),
    /* @__PURE__ */ t("div", { className: "t-callout t-secondary", children: "返回首页选择个性电台或任意歌曲即可开启大屏沉浸音乐舞台" }),
    /* @__PURE__ */ t(I, { id: "qm-np-empty-actions", children: /* @__PURE__ */ t(N, { autoFocus: !0, icon: /* @__PURE__ */ t(me, { size: "1em" }), aiLabel: "返回汽水音乐首页", onSelect: r, children: "返回浏览" }) })
  ] }) });
};
re();
const jt = ({ launch: e }) => {
  const { toast: i } = pe(), r = X(), n = Oe({ key: "home", kind: "home" }), [a, d] = q("listen-now"), [c, l] = q(""), [y, h] = q(null), [k, b] = q(!1), x = ue("");
  z(() => {
    R.hydrate(), Ce().then((o) => h(o)).catch(() => {
    });
  }, []);
  const f = () => {
    n.current.kind !== "now-playing" && n.push({ key: `np-${Date.now()}`, kind: "now-playing" });
  }, w = (o) => {
    n.push({
      key: `col-${o.type}-${o.id}`,
      kind: "collection",
      collectionType: o.type === "artist" ? "artist" : "playlist",
      id: o.id,
      ownerId: o.ownerId,
      seed: o
    });
  };
  return z(() => {
    var p, v, _, C;
    const o = JSON.stringify(e || {});
    if (!(!e.route || o === x.current)) {
      if (x.current = o, e.route === "now-playing") {
        f();
        return;
      }
      if (e.route === "search") {
        const u = String(((p = e.params) == null ? void 0 : p.query) || "").trim();
        u && l(u), d("search"), n.reset({ key: "home", kind: "home" });
        return;
      }
      if (e.route === "search-play") {
        const u = String(((v = e.params) == null ? void 0 : v.query) || "").trim();
        u && oe(u, 16, 0).then(async (g) => {
          g.items.length > 0 ? (await D(g.items, 0, null), f()) : i(`未找到「${u}」相关曲目`);
        });
        return;
      }
      if (e.route === "ai-radio") {
        const u = (_ = e.params) == null ? void 0 : _.mode, g = String(((C = e.params) == null ? void 0 : C.sceneQuery) || "").trim().toLowerCase();
        (async () => {
          if (g) {
            const E = (await le().catch(() => [])).find(($) => $.name.toLowerCase().includes(g));
            if (E) {
              await j({ queue: "fm", scene: E.id, sceneName: E.name }), f();
              return;
            }
          }
          await j({ queue: "fm", preference: u === "familiar" || u === "fresh" ? u : void 0 }), f();
        })();
      }
    }
  }, [e]), Qe({
    scene: n.current.kind === "now-playing" ? "nas.play" : "app.installed",
    activeAppName: r.currentTrack ? `${r.currentTrack.title} · 汽水音乐` : "汽水音乐"
  }), Ee({
    screen: n.current.kind === "now-playing" ? "now-playing" : a,
    loggedIn: !!y,
    nickname: (y == null ? void 0 : y.nickname) || null,
    nowPlaying: r.currentTrack ? {
      title: r.currentTrack.title,
      artist: r.currentTrack.artist,
      isPlaying: r.isPlaying,
      currentTime: Math.round(r.currentTime),
      duration: Math.round(r.duration)
    } : null
  }), Z("play_recommend", async (o) => {
    var C, u;
    const p = o.mode === "familiar" || o.mode === "fresh" ? o.mode : void 0, v = String(o.sceneQuery || "").trim().toLowerCase();
    if (v) {
      const T = (await le().catch(() => [])).find((P) => P.name.toLowerCase().includes(v));
      if (T) {
        const P = await j({ queue: "fm", scene: T.id, sceneName: T.name });
        return P.length > 0 && f(), { ok: !0, scene: T.name, track: ((C = P[0]) == null ? void 0 : C.title) || null };
      }
    }
    const _ = await j({ queue: "fm", preference: p });
    return _.length > 0 && f(), { ok: !0, mode: p || "default", track: ((u = _[0]) == null ? void 0 : u.title) || null };
  }), Z("search_and_play", async (o) => {
    const p = String(o.query || "").trim();
    if (!p) return { ok: !1, error: "query 不能为空" };
    const v = await oe(p, 16, 0);
    return v.items.length === 0 ? { ok: !1, error: `未找到「${p}」相关歌曲` } : (await D(v.items, 0, null), f(), { ok: !0, playing: v.items[0].title, artist: v.items[0].artist });
  }), Z("search_music", async (o) => {
    const p = String(o.query || "").trim();
    return p ? (l(p), d("search"), n.reset({ key: "home", kind: "home" }), { ok: !0, query: p }) : { ok: !1, error: "query 不能为空" };
  }), Z("open_now_playing", () => (f(), { ok: !0 })), /* @__PURE__ */ m("div", { className: "qm-app", children: [
    /* @__PURE__ */ t(
      Be,
      {
        stack: n.stack,
        onPop: () => n.pop(),
        renderScreen: (o, p, { pop: v }) => o.kind === "now-playing" ? /* @__PURE__ */ t(
          Vt,
          {
            cloudLoggedIn: !!y,
            onOpenArtist: (_, C) => n.push({
              key: `col-artist-${_}`,
              kind: "collection",
              collectionType: "artist",
              id: _,
              seed: { id: _, type: "artist", name: C, coverUrl: "", description: "" }
            }),
            onBack: v
          }
        ) : o.kind === "collection" ? /* @__PURE__ */ t(
          Et,
          {
            kind: o.collectionType,
            id: o.id,
            ownerId: o.ownerId,
            seed: o.seed,
            onPlayOpenStage: f,
            onBack: v
          }
        ) : /* @__PURE__ */ t(
          Ot,
          {
            tab: a,
            onTabChange: d,
            user: y,
            onUserChange: h,
            initialSearchQuery: c,
            onOpenLogin: () => b(!0),
            onOpenNowPlaying: f,
            onOpenCollection: w
          }
        )
      }
    ),
    /* @__PURE__ */ t(Ft, { open: k, onClose: () => b(!1), onSuccess: h })
  ] });
}, Dt = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: jt
}, Symbol.toStringTag, { value: "Module" }));
export {
  Ki as manifest
};
