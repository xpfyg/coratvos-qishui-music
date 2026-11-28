var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src-server/qishuiService.ts
var qishuiService_exports = {};
__export(qishuiService_exports, {
  QISHUI_IMAGE_HOSTS: () => QISHUI_IMAGE_HOSTS,
  QISHUI_MEDIA_HOSTS: () => QISHUI_MEDIA_HOSTS,
  QISHUI_UA: () => QISHUI_UA,
  QishuiService: () => QishuiService,
  createAppService: () => createAppService,
  isTrustedQishuiHost: () => isTrustedQishuiHost
});
module.exports = __toCommonJS(qishuiService_exports);
var import_node_crypto = __toESM(require("node:crypto"), 1);
var import_node_fs = __toESM(require("node:fs"), 1);
var import_node_path = __toESM(require("node:path"), 1);
var QISHUI_UA = "LunaOpenSDK/1.0.10";
var QISHUI_PREFIX = "/api/luna/v1/platform";
var QISHUI_CLIENT_KEY = "aw4bbxfujo741d09";
var QISHUI_COMMON = {
  aid: "765213",
  app_id: "765213",
  app_name: "byte_autoservice_lite",
  version_code: "100010",
  version_name: "1.0.10",
  channel: "bydSong",
  sdk_aid: "753999",
  caller_name: "luna_open_sdk",
  sdk_version_code: "100000100",
  sdk_version_name: "0.0.1",
  sdk_channel: "Test",
  vehicle_type: "BYD",
  device_brand: "BYD",
  device_type: "BYD",
  device_platform: "android",
  resolution: "1920x1080",
  os_version: "13",
  ac: "wifi"
};
var QISHUI_MEDIA_HOSTS = [
  "365yg.com",
  "douyinvod.com",
  "douyinscdn.com",
  "bytefcdn.com",
  "bytecdn.cn",
  "byteicdn.com",
  "ibytedtos.com",
  "pstatp.com",
  "snssdk.com",
  "bytedance.com",
  "bytetos.com",
  "volcvideo.com",
  "volccdn.com",
  "volces.com",
  "volcengineapi.com",
  "douyin.com",
  "qishui.com",
  "zijieapi.com",
  "zjcdn.com"
];
var QISHUI_IMAGE_HOSTS = [
  "byteimg.com",
  "douyinpic.com",
  "douyinstatic.com",
  "pstatp.com",
  "snssdk.com",
  "ibytedtos.com",
  "qishui.com"
];
var AUTH_CODES = /* @__PURE__ */ new Set([28001003, 28001007, 28001008, 10007]);
var RETRYABLE_READS = /* @__PURE__ */ new Set([
  "/search/",
  "/playlist/detail/",
  "/media/mget/",
  "/media/mcheck/",
  "/artist/detail/",
  "/artist/tracks/",
  "/feed/mode/",
  "/feed/song-tab/"
]);
var QishuiProtocolError = class extends Error {
  constructor(code, message, upstreamCode) {
    super(message);
    this.code = code;
    this.upstreamCode = upstreamCode;
  }
  stage;
};
function isTrustedQishuiHost(hostname, allowList) {
  const host = hostname.toLowerCase();
  return allowList.some((allowed) => host === allowed || host.endsWith(`.${allowed}`));
}
function isAccountId(v) {
  return typeof v === "string" && v.length > 0 && v.length <= 512 && !/[\s\x00-\x1f\x7f]/u.test(v);
}
function isQishuiDeviceId(v) {
  return typeof v === "string" && /^\d{19}$/.test(v);
}
function createQishuiDeviceId() {
  return (import_node_crypto.default.randomBytes(8).readBigUInt64BE() % 9000000000000000000n + 1000000000000000000n).toString();
}
function mediaIdOf(value) {
  if (typeof value !== "string" || !/^\d{1,30}$/.test(value)) {
    throw new QishuiProtocolError("invalid-response", "Invalid Qishui media ID");
  }
  return value;
}
function der(tag, ...values) {
  const value = Buffer.concat(values);
  const length = value.length < 128 ? Buffer.from([value.length]) : value.length < 256 ? Buffer.from([129, value.length]) : Buffer.from([130, value.length >> 8, value.length & 255]);
  return Buffer.concat([Buffer.from([tag]), length, value]);
}
function createQishuiGuard() {
  const { privateKey, publicKey } = import_node_crypto.default.generateKeyPairSync("ec", { namedCurve: "prime256v1" });
  const subject = der(
    48,
    ...[
      [3, "bd-ticket-guard"],
      [11, ""],
      [10, ""]
    ].map(
      ([id, val]) => der(49, der(48, der(6, Buffer.from([85, 4, Number(id)])), der(12, Buffer.from(String(val)))))
    )
  );
  const info = der(
    48,
    der(2, Buffer.from([0])),
    subject,
    publicKey.export({ type: "spki", format: "der" }),
    der(160)
  );
  const algorithm = der(48, der(6, Buffer.from("2a8648ce3d040302", "hex")));
  const req = der(48, info, algorithm, der(3, Buffer.from([0]), import_node_crypto.default.sign("sha256", info, privateKey)));
  const b64 = req.toString("base64").match(/.{1,64}/g)?.join("\n") || "";
  const pem = `-----BEGIN CERTIFICATE REQUEST-----
${b64}
-----END CERTIFICATE REQUEST-----
`;
  return {
    guardKey: privateKey.export({ type: "pkcs8", format: "pem" }).toString(),
    csr: Buffer.from(pem).toString("base64")
  };
}
function qishuiGuardHeaders(credential, apiPath) {
  const key = import_node_crypto.default.createPrivateKey(credential.guardKey);
  const timestamp = Math.floor(Date.now() / 1e3);
  const content = `ticket=${credential.ticket}&path=${QISHUI_PREFIX}${apiPath}&timestamp=${timestamp}`;
  return {
    "access-token": credential.ticket,
    "bd-ticket-guard-version": "1",
    "bd-ticket-guard-client-cert": credential.guardCert,
    "bd-ticket-guard-client-data": Buffer.from(
      JSON.stringify({
        ts_sign: credential.guardTsSign,
        req_content: "ticket,path,timestamp",
        req_sign: import_node_crypto.default.sign("sha256", Buffer.from(content), key).toString("base64"),
        timestamp
      })
    ).toString("base64")
  };
}
function readQishuiGuard(raw) {
  if (!raw || raw.length > 65536) throw new QishuiProtocolError("invalid-response", "Invalid guard header");
  const data = JSON.parse(Buffer.from(raw, "base64").toString("utf8"));
  for (const k of ["ticket", "ts_sign", "client_cert"]) {
    if (typeof data[k] !== "string" || !data[k] || data[k].length > 16384) {
      throw new QishuiProtocolError("invalid-response", "Invalid guard fields");
    }
  }
  const cert = data.client_cert;
  return {
    ticket: data.ticket,
    guardTsSign: data.ts_sign,
    guardCert: cert.includes("-----BEGIN") ? Buffer.from(cert).toString("base64") : cert
  };
}
function qishuiCredentialExpiry(raw) {
  const value = Number(raw || 0);
  const expires = value > 1e12 ? value : value > 1e9 ? value * 1e3 : value > 0 ? Date.now() + value * 1e3 : Date.now() + 6 * 36e5;
  return Number.isFinite(expires) && expires > Date.now() ? expires : Date.now() + 6 * 36e5;
}
function qrParams() {
  return {
    aid: "1128",
    client_key: QISHUI_CLIENT_KEY,
    scope: "user_info,luna.openapi.platform.interaction,luna.openapi.platform.me_tab,luna.commerce.openapi_platform.vip_info",
    state: "",
    next: "",
    jump_type: "native",
    optional_scope_check: "",
    optional_scope_uncheck: "",
    customize_params: '{"source":"pc_auth","not_skip_confirm":"true"}',
    source_from: "native",
    device_platform: "android",
    app_identity: import_node_crypto.default.createHash("md5").update("com.luna.music.car").digest("hex"),
    signature: "cf9024ea72d9c71813238b13ea107a3d"
  };
}
function publicTrack(raw) {
  const entity = raw.entity;
  const media = entity?.media;
  const track = raw.track_entity || media?.track_entity || entity?.track || raw.track || raw;
  const base = track.base_info || {};
  const id = String(base.id || track.id || "");
  if (!id) throw new QishuiProtocolError("invalid-response", "Qishui track identity is missing");
  return {
    id,
    base_info: track.base_info,
    related_info: track.related_info,
    display_info: track.display_info,
    commerce_info: track.commerce_info
  };
}
function checkedJson(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new QishuiProtocolError("invalid-response", "Invalid Qishui response");
  }
  const rec = data;
  const nested = rec.data;
  const code = Number(rec.err_no ?? nested?.error_code ?? 0);
  if (code) {
    throw new QishuiProtocolError(
      AUTH_CODES.has(code) ? "auth-required" : "unavailable",
      `Qishui rejected the request (${code})`,
      String(code)
    );
  }
  return rec;
}
var QishuiService = class {
  storePath;
  safeStorage;
  deviceId;
  session = null;
  revision = 0;
  tokenEntry;
  pendingQr = /* @__PURE__ */ new Map();
  qrGen = 0;
  refreshingUser = null;
  feedQueues = /* @__PURE__ */ new Map();
  feedActiveKeys = /* @__PURE__ */ new Map();
  feedTotal = 0;
  feedGen = 0;
  feedPending = Promise.resolve();
  playlistCursors = /* @__PURE__ */ new Map();
  playlistCursorAccount = "";
  constructor(userDataDir, safeStorage = null) {
    import_node_fs.default.mkdirSync(userDataDir, { recursive: true });
    this.safeStorage = safeStorage;
    this.storePath = import_node_path.default.join(userDataDir, "qishui_session.json");
    const loaded = this.readDiskState();
    this.deviceId = loaded.deviceId;
    this.session = loaded.session;
  }
  readDiskState() {
    let deviceId = "";
    let session = null;
    if (import_node_fs.default.existsSync(this.storePath)) {
      try {
        const raw = JSON.parse(import_node_fs.default.readFileSync(this.storePath, "utf8"));
        if (isQishuiDeviceId(raw.deviceId)) deviceId = raw.deviceId;
        if (raw.sealed) {
          const ss = this.safeStorage;
          if (ss?.isEncryptionAvailable()) {
            const parsed = JSON.parse(ss.decryptString(Buffer.from(raw.sealed, "base64")));
            if (parsed?.version === 1 && isAccountId(parsed.userId) && parsed.ticket) session = parsed;
          }
        } else if (raw.session?.version === 1 && isAccountId(raw.session.userId) && raw.session.ticket) {
          session = raw.session;
        }
      } catch {
      }
    }
    if (!deviceId) {
      deviceId = createQishuiDeviceId();
      this.writeDiskState(deviceId, session);
    }
    return { deviceId, session };
  }
  writeDiskState(deviceId, session) {
    try {
      const payload = { deviceId };
      if (session) {
        const ss = this.safeStorage;
        if (ss?.isEncryptionAvailable()) {
          payload.sealed = ss.encryptString(JSON.stringify(session)).toString("base64");
        } else {
          payload.session = session;
        }
      }
      const tmp = `${this.storePath}.tmp.${process.pid}.${Date.now()}`;
      import_node_fs.default.writeFileSync(tmp, JSON.stringify(payload), { encoding: "utf8", mode: 384 });
      import_node_fs.default.renameSync(tmp, this.storePath);
    } catch {
    }
  }
  saveSession(next) {
    this.session = { ...next, version: 1 };
    this.revision += 1;
    this.writeDiskState(this.deviceId, this.session);
  }
  clearSession() {
    this.session = null;
    this.revision += 1;
    this.writeDiskState(this.deviceId, null);
  }
  clearAccountCaches() {
    this.feedGen += 1;
    this.feedQueues.clear();
    this.feedActiveKeys.clear();
    this.feedTotal = 0;
    this.playlistCursors.clear();
  }
  buildQuery(baseUrl, extras = {}, devId = this.deviceId) {
    const params = new URLSearchParams({
      ...QISHUI_COMMON,
      device_id: devId,
      did: devId,
      iid: devId,
      vehicle_id: `qishui-${devId}`,
      _timestamp: String(Math.floor(Date.now() / 1e3)),
      _nonce: String(import_node_crypto.default.randomBytes(2).readUInt16BE())
    });
    for (const [k, v] of Object.entries(extras)) params.set(k, String(v));
    return `${baseUrl}?${params}`;
  }
  async http(url, opts = {}) {
    let response;
    try {
      const hasBody = opts.body !== void 0;
      const bodyStr = hasBody ? opts.form ? new URLSearchParams(opts.body).toString() : JSON.stringify(opts.body) : void 0;
      response = await fetch(url, {
        method: hasBody ? "POST" : "GET",
        credentials: "omit",
        redirect: "error",
        signal: AbortSignal.timeout(25e3),
        headers: {
          "user-agent": QISHUI_UA,
          ...hasBody ? { "content-type": opts.form ? "application/x-www-form-urlencoded" : "application/json" } : {},
          ...opts.headers
        },
        ...bodyStr !== void 0 ? { body: bodyStr } : {}
      });
    } catch {
      throw new QishuiProtocolError("network", "Qishui service could not be reached");
    }
    if (!response.ok) {
      const code = response.status === 429 ? "unavailable" : response.status === 401 || response.status === 403 ? "auth-required" : "network";
      throw new QishuiProtocolError(code, `Qishui HTTP ${response.status}`);
    }
    try {
      return { data: checkedJson(await response.json()), headers: response.headers };
    } catch (err) {
      if (err instanceof QishuiProtocolError) throw err;
      throw new QishuiProtocolError("invalid-response", "Qishui response is not JSON");
    }
  }
  acquireClientToken() {
    if (!this.tokenEntry) {
      const entry = {
        task: this.http(
          this.buildQuery(`https://open.qishui.com${QISHUI_PREFIX}/client/token/get/`, { trigger_type: "cold_start" })
        ).then(({ data }) => {
          if (typeof data.client_token !== "string" || !data.client_token) {
            throw new QishuiProtocolError("invalid-response", "Client token is missing");
          }
          return data.client_token;
        }).catch((err) => {
          if (this.tokenEntry === entry) this.tokenEntry = void 0;
          throw err;
        })
      };
      this.tokenEntry = entry;
    }
    return this.tokenEntry;
  }
  async platform(apiPath, body = {}, credential) {
    let resolvedCred = credential === true ? this.session : credential;
    if (credential === true && !resolvedCred) {
      throw new QishuiProtocolError("auth-required", "Sign in to Qishui first");
    }
    const account = resolvedCred || this.session;
    const rev = this.revision;
    const send = async (headers) => {
      const { data } = await this.http(
        this.buildQuery(`https://open.douyin.com${QISHUI_PREFIX}${apiPath}`, {}, account?.deviceId),
        {
          body: { ...body, common_params: { ...account?.userId ? { user_id: account.userId } : {} } },
          headers
        }
      );
      if (!data.data || typeof data.data !== "object") {
        throw new QishuiProtocolError("invalid-response", "Qishui data is missing");
      }
      return data.data;
    };
    if (resolvedCred) {
      return send(qishuiGuardHeaders(resolvedCred, apiPath));
    }
    let token = this.acquireClientToken();
    for (let attempt = 0; ; attempt++) {
      const accessToken = await token.task;
      if (attempt && rev !== this.revision) {
        throw new QishuiProtocolError("unavailable", "Qishui account changed during request");
      }
      try {
        return await send({ "access-token": accessToken });
      } catch (err) {
        if (!(err instanceof QishuiProtocolError) || err.upstreamCode !== "28001008") throw err;
        if (this.tokenEntry === token) this.tokenEntry = void 0;
        if (attempt || !RETRYABLE_READS.has(apiPath)) throw err;
        token = this.tokenEntry || (token.replacement ||= this.acquireClientToken());
      }
    }
  }
  async command(apiPath, body = {}) {
    const cred = this.session;
    if (!cred) throw new QishuiProtocolError("auth-required", "Sign in to Qishui first");
    const { data } = await this.http(
      this.buildQuery(`https://open.douyin.com${QISHUI_PREFIX}${apiPath}`, {}, cred.deviceId),
      {
        body: { ...body, common_params: { ...cred.userId ? { user_id: cred.userId } : {} } },
        headers: qishuiGuardHeaders(cred, apiPath)
      }
    );
    return data.data && typeof data.data === "object" ? data.data : {};
  }
  async exchangeTicket(access, guard, devId) {
    const accessCode = String(access.access_code || "");
    if (!accessCode) throw new QishuiProtocolError("invalid-response", "Access code is missing");
    const openId = String(access.open_id || access.open_uid || "");
    const response = await this.http(
      `https://open-client.douyin.com/passport/open/get_access_ticket/?${new URLSearchParams({
        aid: "1128",
        client_key: QISHUI_CLIENT_KEY,
        device_platform: "android"
      })}`,
      {
        body: { access_code: accessCode, open_id: openId },
        form: true,
        headers: {
          "bd-ticket-guard-version": "1",
          ...guard.csr ? { "bd-ticket-guard-client-csr": guard.csr } : { "bd-ticket-guard-client-cert": guard.guardCert || "" }
        }
      }
    );
    const guardInfo = readQishuiGuard(response.headers.get("bd-ticket-guard-server-data"));
    return {
      deviceId: devId,
      guardKey: guard.guardKey,
      ...guardInfo,
      accessCode,
      openId,
      expiresAt: qishuiCredentialExpiry(access.expires_time)
    };
  }
  async fetchMe(cred) {
    const res = await this.platform("/me/info/", {}, cred);
    const user = res.my_info || {};
    if (!isAccountId(user.id)) throw new QishuiProtocolError("invalid-response", "Qishui did not identify user");
    return {
      id: String(user.id),
      nickname: String(user.nickname || ""),
      avatar: user.medium_avatar_url || user.avatar_url || user.thumb_avatar_url,
      isVip: user.is_vip === true
    };
  }
  async refreshLoginStatus() {
    const old = this.session;
    if (!old) return null;
    const rev = this.revision;
    const signOut = () => {
      if (rev !== this.revision) return;
      this.clearSession();
      this.clearAccountCaches();
    };
    try {
      let candidate = old;
      if (old.expiresAt < Date.now() + 36e5) {
        const res = await this.http(
          this.buildQuery(`https://open.qishui.com${QISHUI_PREFIX}/access/code/refresh/`, { access_code: old.accessCode }, old.deviceId)
        );
        const access = res.data.data || res.data;
        const nextCred = await this.exchangeTicket(
          { ...access, open_id: access.open_id || access.open_uid || old.openId },
          old,
          old.deviceId
        );
        candidate = { ...old, ...nextCred };
      }
      const user = await this.fetchMe(candidate);
      if (user.id !== old.userId) {
        signOut();
        throw new QishuiProtocolError("auth-required", "Qishui account identity changed");
      }
      if (rev !== this.revision) return null;
      this.saveSession({ ...candidate, userId: user.id, user });
      return user;
    } catch (err) {
      if (err instanceof QishuiProtocolError && err.code === "auth-required" && err.upstreamCode) {
        signOut();
      }
      throw err;
    }
  }
  trustedMediaUrl(raw) {
    if (typeof raw !== "string" || !raw) return null;
    try {
      const url = new URL(raw);
      if (url.protocol !== "https:" || url.username || url.password || url.port && url.port !== "443" || !isTrustedQishuiHost(url.hostname, QISHUI_MEDIA_HOSTS)) {
        return null;
      }
      return url.href;
    } catch {
      return null;
    }
  }
  async resolveTrackAudio(track, requestedQuality = "standard") {
    const player = track.player_info;
    if (!player) throw new QishuiProtocolError("not-playable", "Qishui returned no player information");
    const levels = {
      medium: "standard",
      higher: "high",
      highest: "high",
      lossless: "lossless",
      hi_res: "hires"
    };
    const rank = (v) => ["standard", "high", "lossless", "hires"].indexOf(v);
    const isEnc = (item) => {
      const ei = item.encrypt_info;
      return Boolean(ei?.encrypt || ei?.spade_a || item.PlayAuth || Number(item.Encrypt || 0));
    };
    for (const variant of ["full", "preview"]) {
      const variantObj = player[variant];
      const info = variantObj?.video_model_info;
      if (!info) continue;
      const candidates = [];
      const add = (rawUrl, q, bitrate) => {
        const u = this.trustedMediaUrl(rawUrl);
        if (u) {
          candidates.push({ url: u, quality: levels[String(q || "")] || "standard", bitrate: Number(bitrate || 0) });
        }
      };
      if (info.video_model) {
        const model = typeof info.video_model === "string" ? JSON.parse(info.video_model) : info.video_model;
        const list = Array.isArray(model?.video_list) ? model.video_list : [];
        for (const item of list) {
          if (isEnc(item) || !item.main_url) continue;
          const meta = item.video_meta;
          add(item.main_url, meta?.quality, meta?.bitrate);
        }
      }
      if (!candidates.length && info.url_player_info) {
        const infoUrl = this.trustedMediaUrl(info.url_player_info);
        if (infoUrl) {
          const { data } = await this.http(infoUrl);
          const list = data.Result?.Data && data.Result.Data.PlayInfoList;
          const fallbackList = list || data.data?.PlayInfoList || data.PlayInfoList;
          if (Array.isArray(fallbackList)) {
            for (const item of fallbackList) {
              if (isEnc(item) || !item.MainPlayUrl) continue;
              add(item.MainPlayUrl, item.Quality, item.Bitrate);
            }
          }
        }
      }
      if (!candidates.length) continue;
      const allowed = candidates.filter((c) => rank(c.quality) <= rank(requestedQuality));
      const picked = (allowed.length ? allowed : candidates).sort(
        (a, b) => rank(b.quality) - rank(a.quality) || b.bitrate - a.bitrate
      )[0];
      const clipStartMs = Number(variantObj?.duration?.start_ms);
      const exp = Number(info.expire_at);
      return {
        url: picked.url,
        quality: picked.quality,
        fetchedAt: Date.now(),
        ...exp > Date.now() / 1e3 ? { expiresAt: exp * 1e3 } : {},
        preview: variant === "preview",
        ...variant === "preview" && Number.isFinite(clipStartMs) && clipStartMs > 0 ? { clipStartMs } : {}
      };
    }
    throw new QishuiProtocolError("unsupported", "Qishui returned protected audio only");
  }
  async fetchTrack(id) {
    const data = await this.platform("/media/mget/", { media_list: [{ id, type: "track" }], card_context: {} });
    const list = Array.isArray(data.media_list) ? data.media_list : null;
    if (!list) throw new QishuiProtocolError("invalid-response", "Qishui media_list is missing");
    const hit = list.find((item) => {
      const t = item.track_entity;
      const b = t?.base_info;
      return String(item.media_id || b?.id || "") === id;
    });
    if (!hit?.track_entity) throw new QishuiProtocolError("not-playable", "Qishui did not return the track");
    return hit.track_entity;
  }
  async search(query, type, limit, offset) {
    if (!query) return { items: [], hasMore: false, nextOffset: offset };
    const items = [];
    const searchId = import_node_crypto.default.randomUUID();
    let cursor = offset;
    let more = false;
    while (items.length < limit) {
      const data = await this.platform("/search/", {
        q: query,
        cursor: String(cursor),
        search_id: searchId,
        from_search_id: searchId,
        search_method: "input",
        search_type: type,
        search_scene: "normal",
        scene_name: "search",
        ab_param: "",
        last_viewed_media: {}
      });
      const groups = Array.isArray(data.result_groups) ? data.result_groups : [];
      const group = groups.find((g) => g.id === `${type}s`) || groups[0];
      if (!group) break;
      const batch = (Array.isArray(group.data) ? group.data : []).map((row) => row.entity?.[type]).filter(Boolean);
      const remaining = limit - items.length;
      items.push(...batch.slice(0, remaining));
      more = batch.length > remaining || group.has_more === true;
      if (!batch.length || !more || items.length === limit) break;
      const next = Number(group.next_cursor);
      if (!Number.isSafeInteger(next) || next <= cursor) break;
      cursor = next;
    }
    return {
      items: type === "track" ? items.map((x) => publicTrack(x)) : items,
      hasMore: more && items.length > 0,
      nextOffset: offset + items.length
    };
  }
  getPlaylistMark(id, ownerId) {
    const user = this.session?.userId || "";
    if (user !== this.playlistCursorAccount) {
      this.playlistCursors.clear();
      this.playlistCursorAccount = user;
    }
    const key = `${id}:${ownerId}`;
    let entry = this.playlistCursors.get(key);
    if (entry && Date.now() - entry.at > 5 * 6e4) entry = void 0;
    this.playlistCursors.delete(key);
    entry ||= { at: Date.now(), positions: /* @__PURE__ */ new Map() };
    this.playlistCursors.set(key, entry);
    while (this.playlistCursors.size > 32) {
      const oldest = this.playlistCursors.keys().next().value;
      if (oldest) this.playlistCursors.delete(oldest);
      else break;
    }
    return entry;
  }
  async playlistPage(id, ownerId, limit, offset) {
    const marks = this.getPlaylistMark(id, ownerId);
    let lineage = { cursor: "0" };
    let consumed = 0;
    for (const [pos, mark] of marks.positions) {
      if (pos <= offset && pos > consumed) {
        consumed = pos;
        lineage = mark;
      }
    }
    let cursor = lineage.cursor;
    const seen = /* @__PURE__ */ new Set();
    for (let anc = lineage; anc; anc = anc.previous) seen.add(anc.cursor);
    const items = [];
    let collection = consumed ? marks.collection : void 0;
    let hasMore = false;
    let pages = 0;
    while (items.length < limit && pages < 500) {
      pages++;
      seen.add(cursor);
      const data = await this.platform("/playlist/detail/", {
        playlist_id: id,
        owner_id: ownerId || "",
        count: 100,
        cursor,
        type: null
      });
      collection ||= data.playlist;
      if (cursor === "0") marks.collection = data.playlist;
      const batch = Array.isArray(data.media_entities) ? data.media_entities : [];
      const start = Math.max(0, offset - consumed);
      const remaining = limit - items.length;
      items.push(...batch.slice(start, start + remaining).map(publicTrack));
      consumed += batch.length;
      const next = String(data.next_cursor ?? "");
      const upstreamMore = data.has_more === true;
      const unused = consumed > offset + items.length;
      hasMore = unused || upstreamMore;
      if (upstreamMore && seen.has(next)) break;
      if (upstreamMore && batch.length && next) {
        lineage = { cursor: next, previous: lineage };
        marks.positions.set(consumed, lineage);
      }
      if (!upstreamMore || items.length === limit || !batch.length || !next) break;
      cursor = next;
    }
    return { items, collection, hasMore: hasMore && items.length > 0, nextOffset: offset + items.length };
  }
  async fetchUserPlaylists(limit, offset) {
    const items = [];
    for (const [apiPath, field, owned] of [
      ["/me/playlist/", "playlists", true],
      ["/me/collection/mixed/", "mixed_collections", false]
    ]) {
      let cursor = "";
      const seen = /* @__PURE__ */ new Set();
      for (let p = 0; p < 500; p++) {
        seen.add(cursor);
        const data = await this.platform(apiPath, { count: 100, cursor, item_types: ["playlist"] }, true);
        const rows = data[field] ?? (apiPath === "/me/playlist/" ? data.playlist_list : void 0);
        for (const row of Array.isArray(rows) ? rows : []) {
          const pl = row.playlist || row;
          const base = pl.base_info;
          if (base?.id) items.push({ ...pl, isOwned: owned });
        }
        if (!data.has_more) break;
        const next = String(data.next_cursor ?? "");
        if (!next || seen.has(next) || !rows?.length) break;
        cursor = next;
      }
    }
    const unique = [
      ...new Map(items.map((it) => [String(it.base_info.id), it])).values()
    ];
    return {
      items: unique.slice(offset, offset + limit),
      total: unique.length,
      nextOffset: offset + Math.min(limit, Math.max(0, unique.length - offset)),
      hasMore: offset + limit < unique.length
    };
  }
  async fetchLikedSongs() {
    let cursor = "";
    const seen = /* @__PURE__ */ new Set();
    let likedPlaylist = null;
    for (let i = 0; i < 20; i++) {
      seen.add(cursor);
      const data = await this.platform("/me/playlist/", { count: 100, cursor }, true);
      const rows = data.playlists || data.playlist_list || [];
      for (const row of rows) {
        const pl = row?.playlist || row || {};
        const base = pl.base_info || {};
        if (Number(base.type) === 1 && base.id) {
          likedPlaylist = { id: String(base.id), ownerId: String(base.owner_id || "") };
          break;
        }
      }
      if (likedPlaylist || data.has_more !== true) break;
      const next = String(data.next_cursor ?? "");
      if (!next || seen.has(next)) break;
      cursor = next;
    }
    if (!likedPlaylist) throw new QishuiProtocolError("invalid-response", "Qishui liked playlist not found");
    const ids = /* @__PURE__ */ new Set();
    cursor = "";
    seen.clear();
    let whole = false;
    for (let count = 0; count < 500; count++) {
      seen.add(cursor);
      const data = await this.platform("/playlist/detail/", {
        playlist_id: likedPlaylist.id,
        owner_id: likedPlaylist.ownerId,
        count: 100,
        cursor,
        type: 1
      });
      const media = data.media_entities || data.media_list || [];
      for (const item of media) {
        ids.add(String(publicTrack(item).id));
      }
      if (data.has_more !== true) {
        whole = true;
        break;
      }
      const next = String(data.next_cursor ?? "");
      if (!next || seen.has(next)) break;
      cursor = next;
    }
    return { ids: [...ids], whole, total: ids.size };
  }
  async request(operation, raw = {}) {
    try {
      const limit = Math.min(Math.max(1, Number(raw.limit ?? 30) || 30), 100);
      const offset = Math.max(0, Number(raw.offset ?? 0) || 0);
      let data;
      switch (operation) {
        case "login_qr_key": {
          const mine = ++this.qrGen;
          for (const [k, v] of this.pendingQr) if (v.expiresAt <= Date.now()) this.pendingQr.delete(k);
          this.pendingQr.clear();
          const res = await this.http(`https://open.douyin.com/oauth/get_qrcode/?${new URLSearchParams(qrParams())}`);
          const qrData = res.data.data;
          if (!qrData?.token || !qrData?.qrcode) throw new QishuiProtocolError("invalid-response", "QR code missing");
          if (mine !== this.qrGen) throw new QishuiProtocolError("unavailable", "Sign-in cancelled");
          const key = import_node_crypto.default.randomBytes(16).toString("hex");
          this.pendingQr.set(key, {
            token: String(qrData.token),
            qr: `data:image/png;base64,${String(qrData.qrcode)}`,
            expiresAt: Date.now() + 3e5
          });
          data = { key };
          break;
        }
        case "login_qr_create": {
          const entry = this.pendingQr.get(String(raw.key || ""));
          if (!entry || entry.expiresAt <= Date.now()) throw new QishuiProtocolError("unavailable", "QR session expired");
          data = { imageUrl: entry.qr };
          break;
        }
        case "login_qr_check": {
          const key = String(raw.key || "");
          const entry = this.pendingQr.get(key);
          if (!entry || entry.expiresAt <= Date.now()) {
            data = { state: "expired" };
            break;
          }
          if (!entry.task) {
            const rev = this.revision;
            entry.task = (async () => {
              const res = await this.http(
                `https://open.douyin.com/oauth/check_qrcode/?${new URLSearchParams({
                  ...qrParams(),
                  token: entry.token,
                  timestamp: String(Date.now())
                })}`
              );
              const q = res.data.data;
              const status = String(q?.status || "");
              if (status !== "confirmed") {
                if (status === "expired" || status === "refused") this.pendingQr.delete(key);
                return status === "refused" ? { state: "error", failure: { case: "refused" } } : { state: status === "new" ? "waiting" : status };
              }
              const code = String(q?.code || q?.auth_code || "");
              if (!code) throw new QishuiProtocolError("invalid-response", "Authorization code missing");
              const accessRes = await this.http(
                this.buildQuery(`https://open.qishui.com${QISHUI_PREFIX}/access/code/get/`, { auth_code: code })
              );
              const access = accessRes.data.data || accessRes.data;
              const guard = createQishuiGuard();
              const ticketInfo = await this.exchangeTicket(access, guard, this.deviceId);
              const provisional = {
                version: 1,
                ...ticketInfo,
                userId: "",
                user: { id: "", nickname: "", isVip: false }
              };
              const user = await this.fetchMe(provisional);
              if (this.pendingQr.get(key) !== entry || this.revision !== rev) return { state: "expired" };
              this.saveSession({ ...provisional, userId: user.id, user });
              this.pendingQr.delete(key);
              this.clearAccountCaches();
              return { state: "confirmed" };
            })().finally(() => {
              entry.task = void 0;
            });
          }
          data = await entry.task;
          break;
        }
        case "login_qr_cancel":
          this.pendingQr.delete(String(raw.key || ""));
          data = null;
          break;
        case "login_status":
          if (!this.refreshingUser) {
            this.refreshingUser = this.refreshLoginStatus().finally(() => {
              this.refreshingUser = null;
            });
          }
          data = await this.refreshingUser;
          break;
        case "logout":
          this.qrGen += 1;
          this.pendingQr.clear();
          this.clearSession();
          this.clearAccountCaches();
          data = null;
          break;
        case "search":
          data = await this.search(String(raw.query || "").trim(), "track", limit, offset);
          break;
        case "search_playlists":
          data = await this.search(String(raw.query || "").trim(), "playlist", limit, offset);
          break;
        case "song_detail":
          data = publicTrack(await this.fetchTrack(mediaIdOf(raw.id)));
          break;
        case "lyrics": {
          const tr = await this.fetchTrack(mediaIdOf(raw.id));
          data = tr.display_info?.lyric_info || {};
          break;
        }
        case "audio": {
          const quality = typeof raw.quality === "string" ? raw.quality : "standard";
          data = await this.resolveTrackAudio(await this.fetchTrack(mediaIdOf(raw.id)), quality);
          break;
        }
        case "playlist_detail":
        case "playlist_tracks": {
          const pageRes = await this.playlistPage(
            mediaIdOf(raw.id),
            typeof raw.ownerId === "string" ? raw.ownerId : "",
            limit,
            offset
          );
          data = operation === "playlist_detail" ? pageRes.collection || null : pageRes;
          break;
        }
        case "user_playlists":
          data = await this.fetchUserPlaylists(limit, offset);
          break;
        case "artist_detail": {
          const res = await this.platform("/artist/detail/", { artist_id: mediaIdOf(raw.id) });
          data = res.artist_info;
          break;
        }
        case "artist_songs": {
          const res = await this.platform("/artist/tracks/", {
            artist_id: mediaIdOf(raw.id),
            count: 50,
            cursor: "0"
          });
          const tracks = (Array.isArray(res.tracks) ? res.tracks : []).map(
            (t) => publicTrack(t)
          );
          data = {
            items: tracks.slice(offset, offset + limit),
            total: tracks.length,
            nextOffset: Math.min(offset + limit, tracks.length),
            hasMore: offset + limit < tracks.length
          };
          break;
        }
        case "feed_modes": {
          const res = await this.platform("/feed/mode/");
          const blocks = Array.isArray(res.feed_mode_block) ? res.feed_mode_block : [];
          data = blocks.flatMap(
            (block) => (Array.isArray(block.feed_mode) ? block.feed_mode : []).flatMap(
              (item) => {
                const mode = item.entity?.feed_mode;
                const id = mode?.scene_mode?.scene_mode_id;
                return id == null ? [] : [{ id: String(id), name: String(mode?.text || ""), group: String(block.title || ""), coverUrl: mode?.url_info }];
              }
            )
          );
          break;
        }
        case "feed": {
          const mine = this.feedGen;
          const runFeed = async () => {
            if (mine !== this.feedGen) throw new QishuiProtocolError("unavailable", "Qishui account changed");
            const scene = raw.scene != null ? String(raw.scene) : void 0;
            const preference = typeof raw.preference === "string" ? raw.preference : void 0;
            const queue = raw.queue === "explore" ? "explore" : "fm";
            const key = `${queue}:${scene ?? preference ?? "default"}`;
            if (this.feedQueues.size > 100) this.feedQueues.clear();
            const prev = this.feedQueues.get(key);
            const state = raw.first === true || !prev || this.feedActiveKeys.get(queue) !== key ? { count: 0, selectedAt: Date.now() } : prev;
            const res = await this.platform("/feed/song-tab/", {
              played_media: [],
              is_first_request: state.count === 0,
              with_client_cache: state.count !== 0,
              is_did_first_request: false,
              count: limit,
              feed_preference: {
                scene_mode_id: scene == null ? null : Number(scene),
                scene_mode_select_time: scene == null ? null : state.selectedAt,
                preference_mode: preference || null,
                total_request_count: ++this.feedTotal,
                preference_mode_request_count: state.count + 1,
                current_mode_request_count: state.count + 1
              }
            });
            const rawItems = Array.isArray(res.items) ? res.items : [];
            if (mine !== this.feedGen) throw new QishuiProtocolError("unavailable", "Qishui account changed");
            this.feedActiveKeys.set(queue, key);
            state.count += 1;
            this.feedQueues.set(key, state);
            return {
              items: rawItems.filter((it) => !it.type || it.type === "track").map(publicTrack),
              hasMore: res.has_more === true
            };
          };
          const out = this.feedPending.then(runFeed, runFeed);
          this.feedPending = out.catch(() => {
          });
          data = await out;
          break;
        }
        case "liked_songs":
          data = await this.fetchLikedSongs();
          break;
        case "like_song": {
          const trackId = mediaIdOf(raw.id);
          if (raw.liked) {
            await this.command("/media/collect/", {
              media: [{ id: trackId, type: "track" }],
              scene: "",
              collect_action: 1
            });
          } else {
            await this.command("/media/cancel/collect/", { media: [{ id: trackId, type: "track" }] });
          }
          data = null;
          break;
        }
        case "dislike_song": {
          const trackId = mediaIdOf(raw.id);
          await this.command("/dislike/", {
            item_id: trackId,
            author_ids: [],
            dislike_item_type: "track",
            action_type: raw.disliked ? 0 : 1
          });
          data = null;
          break;
        }
        case "recent_played": {
          const collected = [];
          let cursor = "";
          let consumed = 0;
          let hasMore = false;
          for (let i = 0; i < 50; i++) {
            const res = await this.platform("/me/recent-played/", { count: 100, cursor, media_type: "track", scene: "me_tab" }, true);
            const rows = Array.isArray(res.media) ? res.media : [];
            for (const row of rows) {
              const media = row.media;
              if (!media?.track_entity) continue;
              const tr = publicTrack(media);
              if (consumed >= offset && collected.length < limit) collected.push(tr);
              consumed++;
            }
            const upMore = res.has_more === true;
            hasMore = consumed > offset + collected.length || upMore;
            if (!upMore || collected.length >= limit) break;
            const next = String(res.next_cursor ?? "");
            if (!next || next === cursor) break;
            cursor = next;
          }
          data = { items: collected, hasMore: hasMore && collected.length > 0, nextOffset: offset + collected.length };
          break;
        }
        case "check_tracks": {
          const ids = Array.isArray(raw.ids) ? [...new Set(raw.ids.map(mediaIdOf))].slice(0, 100) : [];
          const res = await this.platform("/media/mcheck/", {
            media_list: ids.map((id) => ({ id, type: "track" }))
          });
          const rows = Array.isArray(res.media_status_list) ? res.media_status_list : [];
          data = {
            statuses: rows.map((row) => ({
              id: String(row.id ?? ""),
              riskResult: Number(row.risk_info?.risk_result ?? -1),
              status: Number(row.risk_info?.status ?? 0)
            }))
          };
          break;
        }
        default:
          throw new QishuiProtocolError("unsupported", `Unsupported Qishui operation: ${operation}`);
      }
      return { ok: true, data };
    } catch (err) {
      if (err instanceof QishuiProtocolError) {
        return {
          ok: false,
          error: {
            code: err.code,
            message: err.message,
            ...err.upstreamCode ? { upstreamCode: err.upstreamCode } : {},
            ...err.stage ? { stage: err.stage } : {}
          }
        };
      }
      return {
        ok: false,
        error: { code: "invalid-response", message: err instanceof Error ? err.message : "Qishui request failed" }
      };
    }
  }
};
function createAppService(ctx) {
  const svc = new QishuiService(ctx.userDataDir, ctx.safeStorage ?? null);
  return {
    handleRequest: (operation, params = {}) => svc.handleRequest(operation, params)
  };
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  QISHUI_IMAGE_HOSTS,
  QISHUI_MEDIA_HOSTS,
  QISHUI_UA,
  QishuiService,
  createAppService,
  isTrustedQishuiHost
});
