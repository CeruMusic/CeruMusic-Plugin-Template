exports.manifest = {
  manifestVersion: 3,
  id: "lemon.soda-account",
  name: "汽水音乐",
  version: "1.7.2",
  author: "lemon",
  license: "MIT",
  description: "澜音 v3 插件：汽水音乐账号（抖音扫码）、独立歌单分区、发现页歌单与排行榜、私人推荐电台、歌曲评论、搜索与逐字歌词；支持电脑网关设置页，桌面完整功能，手机端通过电脑网关播放",
  dataSchemas: {
    config: 1,
    state: 1
  },
  engines: {
    hostApi: "^3.0.0",
    logicRuntime: "ceru-js@1"
  },
  entry: {
    logic: {
      module: "logic.main"
    },
    views: [
      {
        id: "library",
        kind: "native",
        module: "render.library"
      },
      {
        id: "recommend",
        kind: "web",
        module: "view.recommend",
        title: "汽水 · 私人推荐",
        presentation: {
          kind: "drawer",
          placement: "right",
          size: 320
        }
      },
      {
        id: "settings",
        kind: "component",
        module: "view.settings",
        title: "汽水 · 电脑网关"
      }
    ],
    server: {
      module: "server.main",
      runtime: "node",
      lan: true
    }
  },
  provides: {
    providers: [
      {
        id: "qs",
        name: "汽水音乐",
        protocols: [
          "music.search@1",
          "music.resolve@1",
          "music.lyrics@1",
          "music.list@1",
          "music.charts@1",
          "music.playlists@1",
          "music.playlist@1",
          "music.playlist.list@1"
        ],
        qualities: [
          "128k",
          "320k",
          "flac"
        ],
        icon: {
          kind: "asset",
          resource: "soda.icon"
        },
        connectionMode: "none"
      }
    ],
    accounts: [
      {
        id: "qishui",
        title: "汽水音乐（抖音扫码）",
        icon: {
          kind: "asset",
          resource: "soda.icon"
        },
        multiple: false,
        loginMethods: [
          "qrcode"
        ],
        capabilities: [
          "profile"
        ]
      }
    ],
    actions: [
      {
        id: "render.library",
        title: "汽水音乐账号歌单"
      },
      {
        id: "library.refresh",
        title: "刷新汽水音乐歌单"
      },
      {
        id: "library.open",
        title: "打开汽水音乐歌单"
      },
      {
        id: "tracks.play",
        title: "播放汽水音乐歌曲"
      },
      {
        id: "recommend.start",
        title: "开启私人推荐电台"
      },
      {
        id: "recommend.stop",
        title: "退出私人推荐电台并还原播放列表"
      },
      {
        id: "recommend.status",
        title: "查询私人推荐电台状态"
      },
      {
        id: "comments.hot",
        title: "热门评论"
      },
      {
        id: "comments.get",
        title: "最新评论"
      },
      {
        id: "settings.state",
        title: "读取汽水音乐电脑网关设置"
      },
      {
        id: "settings.save",
        title: "保存汽水音乐电脑网关设置"
      },
      {
        id: "settings.reset",
        title: "清空汽水音乐电脑网关设置"
      }
    ]
  },
  uses: {
    permissions: [
      {
        key: "network",
        name: "network.request",
        reason: "访问汽水音乐与抖音开放接口，完成抖音扫码登录、读取账号歌单、发现页推荐歌单与排行榜、搜索曲目与歌词，并连接插件自己的本机服务"
      },
      {
        key: "playback-service",
        name: "network.private",
        reason: "访问插件内置的本机回环服务，取得完整歌曲音频流、私人推荐与评论数据"
      },
      {
        key: "local-playback",
        name: "network.serve",
        reason: "在插件内置的本机回环服务上提供汽水音乐完整歌曲音频流、私人推荐与评论读取接口"
      },
      {
        key: "playback",
        name: "player.control",
        reason: "私人推荐电台需要替换播放队列、切换顺序播放并把下一批推荐追加到列表末尾；退出时还原原队列与播放模式"
      },
      {
        key: "playback-read",
        name: "player.read",
        reason: "私人推荐电台需要读取当前播放歌曲与播放状态，才能判断何时补充下一批推荐，并在开启前快照原队列与播放模式供退出还原"
      },
      {
        key: "trusted",
        name: "runtime.trusted",
        reason: "在完全信任的独立进程中运行插件内置的汽水服务，以只读方式复用官方汽水音乐 PC 客户端的登录态与原生签名组件取得整曲音频、私人推荐与评论",
        optional: true
      },
      {
        key: "lan-playback",
        name: "network.serve.lan",
        reason: "允许已授权的局域网设备访问插件内置播放服务；仅在你开启局域网访问时使用",
        optional: true
      }
    ]
  },
  ui: {
    pages: [
      {
        id: "soda-library",
        title: "汽水音乐",
        mount: "playlist-section",
        view: "library",
        order: 0
      },
      {
        id: "soda-recommend",
        title: "汽水 · 私人推荐",
        mount: "sidebar",
        view: "recommend",
        icon: {
          kind: "asset",
          resource: "soda.icon"
        },
        group: "discover",
        order: 31
      },
      {
        id: "soda-settings",
        title: "汽水音乐",
        mount: "settings",
        view: "settings"
      }
    ],
    homeSections: [
      {
        id: "soda-playlists",
        title: "歌单",
        kind: "playlists",
        providerIds: [
          "qs"
        ],
        icon: {
          kind: "host",
          name: "library"
        },
        order: 10
      },
      {
        id: "soda-charts",
        title: "排行榜",
        kind: "charts",
        providerIds: [
          "qs"
        ],
        icon: {
          kind: "host",
          name: "chart"
        },
        order: 20
      }
    ]
  },
  config: {
    gatewayLan: false,
    gatewayPort: 0,
    gatewayToken: "",
    gatewayUrl: ""
  }
};
exports.package = {
  formatVersion: 2,
  syntax: "js",
  signature: {
    mode: "single@1",
    algorithm: "ed25519",
    keyId: "sha256:731d9887e2cc51fb1da56ba06f3a9850a879e9a11af6b06abf57927f7013221e",
    publicKey: "MCowBQYDK2VwAyEAF67IN4aljtqoj2jn6QHy4R4S3jxrkTKK+JLw6vmp92I=",
    value: "QNLhAt37dIRiqE2OOWsNgruRGsGHtFJw90kLvqZSY/LusHjyy1V6d+B85EpRbeX26XEUZepfHSqwKBnd1RqLCA=="
  }
};
// Invisible plugin logic
const LogicMain = /* @ceru-self-contained */ async function LogicMain(ctx) {
const __ceru_entry = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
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
  var __toCommonJS = (mod2) => __copyProps(__defProp({}, "__esModule", { value: true }), mod2);

  // src/index.js
  var index_exports = {};
  __export(index_exports, {
    default: () => index_default
  });

  // node_modules/@shiqianjiang/ceru-plugin-sdk/dist/music.js
  var record = (value) => !!value && typeof value === "object" && !Array.isArray(value);
  var text = (value, max = 4096) => typeof value === "string" && value.length <= max;
  var milliseconds = (value) => Number.isFinite(value) && Number(value) >= 0;
  function assertResourceRef(value) {
    if (!record(value) || !["providerId", "kind", "id"].every((key) => text(value[key], 2048) && value[key].length > 0) || value.pluginId !== void 0 && (!text(value.pluginId, 2048) || !value.pluginId))
      throw new Error("Invalid resource reference");
    if (value.connectionId !== void 0 && (!text(value.connectionId, 2048) || !value.connectionId))
      throw new Error("Invalid resource connection");
    if (value.scope !== void 0 && (value.scope !== "provider" || value.kind !== "track" || value.connectionId !== void 0))
      throw new Error("Provider scope requires a public track without a connection");
    if (value.pluginId === void 0 && value.scope !== "provider")
      throw new Error("Private resources require an owning plugin");
    if (value.data !== void 0) {
      if (!record(value.data))
        throw new Error("Invalid resource private data");
      let encoded;
      try {
        encoded = JSON.stringify(value.data);
      } catch {
        throw new Error("Resource private data must be JSON");
      }
      if (new TextEncoder().encode(encoded).byteLength > 64 * 1024)
        throw new Error("Resource private data exceeds 64 KiB");
    }
  }
  function assertContentPage(value) {
    if (!record(value) || !Array.isArray(value.items) || value.items.length > 1e4)
      throw new Error("Invalid content page");
    if (value.nextCursor != null && (!text(value.nextCursor, 2048) || !value.nextCursor.length))
      throw new Error("Invalid pagination cursor");
    for (const item of value.items) {
      if (!record(item) || !text(item.title) || !Array.isArray(item.capabilities) || !item.capabilities.every((entry) => text(entry, 128)))
        throw new Error("Invalid content item");
      assertResourceRef(item.ref);
      if (item.ref.kind === "track") {
        if (!record(item.metadata) || !Array.isArray(item.metadata.artists) || !item.metadata.artists.every((artist) => text(artist)))
          throw new Error("Track metadata must contain artists");
        if (item.metadata.durationMs !== void 0 && !milliseconds(item.metadata.durationMs))
          throw new Error("Invalid track duration");
        const { qualities, qualitySizes, qualitySizeLabels, hash } = item.metadata;
        if (hash !== void 0 && !text(hash, 4096))
          throw new Error("Invalid track hash");
        if (qualitySizeLabels !== void 0 && (!record(qualitySizeLabels) || Object.keys(qualitySizeLabels).length > 128 || Object.entries(qualitySizeLabels).some(([quality, label]) => !qualities?.includes(quality) || !text(label, 128))))
          throw new Error("Invalid track quality size labels");
        if (qualities !== void 0 && (!Array.isArray(qualities) || qualities.length > 128 || !qualities.every((quality) => text(quality, 128) && !!quality)))
          throw new Error("Invalid track qualities");
        if (qualitySizes !== void 0 && (!record(qualitySizes) || Object.keys(qualitySizes).length > 128 || Object.entries(qualitySizes).some(([quality, bytes]) => !qualities?.includes(quality) || !Number.isSafeInteger(bytes) || Number(bytes) <= 0)))
          throw new Error("Invalid track quality sizes");
      }
      if (item.ref.kind === "playlist" && item.playlist !== void 0) {
        if (!record(item.playlist))
          throw new Error("Invalid playlist metadata");
        if (item.playlist.trackCount !== void 0 && (!Number.isInteger(item.playlist.trackCount) || item.playlist.trackCount < 0))
          throw new Error("Invalid playlist track count");
      }
      if (item.ref.kind === "chart" && item.chart !== void 0 && !record(item.chart))
        throw new Error("Invalid chart metadata");
    }
  }

  // node_modules/@shiqianjiang/ceru-plugin-sdk/dist/lifecycle.js
  var LIFECYCLE_NAMES = ["onAppReady", "onInstall", "onUninstall", "onEnable", "onDisable", "onUpdate", "onOnline", "onOffline", "onLocaleChange", "onBeforeQuit", "onWindowShow", "onWindowHide", "onWindowFocus", "onWindowBlur", "onSuspend", "onResume", "onLock", "onUnlock", "onThemeChange", "onConfigChange", "onPermissionChange"];

  // node_modules/@shiqianjiang/ceru-plugin-sdk/dist/native-view.js
  function defineNativeView(render) {
    return async (input, operation) => {
      const value = await render(input, operation);
      assertNativeView(value);
      return value;
    };
  }
  function assertJson(value, ancestors = /* @__PURE__ */ new Set()) {
    if (value === null || typeof value === "string" || typeof value === "boolean")
      return;
    if (typeof value === "number" && Number.isFinite(value))
      return;
    if (!value || typeof value !== "object" || ancestors.has(value))
      throw new Error("Native view must contain JSON data only");
    if (!Array.isArray(value) && Object.getPrototypeOf(value) !== Object.prototype && Object.getPrototypeOf(value) !== null)
      throw new Error("Native view must contain JSON data only");
    ancestors.add(value);
    for (const item of Object.values(value))
      if (item !== void 0)
        assertJson(item, ancestors);
    ancestors.delete(value);
  }
  function assertNativeView(value, actions) {
    assertJson(value);
    const v = value;
    const text3 = (s, max = 500) => typeof s === "string" && s.length <= max;
    const action = (s) => text3(s, 128) && !!s && (!actions || actions.has(s));
    if (!v || v.type !== "page" || !Array.isArray(v.sections) || v.sections.length > 24 || v.title !== void 0 && !text3(v.title) || v.description !== void 0 && !text3(v.description, 4e3))
      throw new Error("Invalid native view");
    const validateActions = (items) => {
      if (items !== void 0 && (!Array.isArray(items) || items.length > 16))
        throw new Error("Invalid native actions");
      for (const item of items ?? [])
        if (!item || !text3(item.label, 100) || !item.label || !action(item.action) || item.primary !== void 0 && typeof item.primary !== "boolean" || JSON.stringify(item.input ?? {}).length > 16384)
          throw new Error("Invalid native action");
    };
    validateActions(v.actions);
    const ids = /* @__PURE__ */ new Set();
    for (const section of v.sections) {
      if (!section || !text3(section.id, 128) || !section.id || ids.has(section.id) || !["grid", "list"].includes(section.layout) || section.title !== void 0 && !text3(section.title) || section.onOpen !== void 0 && !action(section.onOpen) || section.onPlay !== void 0 && !action(section.onPlay))
        throw new Error("Invalid native section");
      ids.add(section.id);
      validateActions(section.itemActions);
      assertContentPage({ items: section.items });
    }
  }

  // node_modules/@shiqianjiang/ceru-plugin-sdk/dist/index.js
  function definePlugin(entry) {
    if (typeof entry === "function")
      return entry;
    return (ctx) => {
      const single = ctx.lifecycleOnly;
      if (single) {
        if (single === "onUpdate" && entry.onUpdate)
          ctx.lifecycle.onUpdate((update) => entry.onUpdate(ctx, update));
        else if (single !== "onUpdate" && entry[single])
          ctx.lifecycle[single](() => entry[single](ctx));
        return;
      }
      for (const name of LIFECYCLE_NAMES) {
        const handler = entry[name];
        if (!handler)
          continue;
        if (name === "onThemeChange")
          ctx.lifecycle.onThemeChange((theme) => entry.onThemeChange(ctx, theme));
        else if (name === "onUpdate")
          ctx.lifecycle.onUpdate((update) => entry.onUpdate(ctx, update));
        else if (name === "onLocaleChange")
          ctx.lifecycle.onLocaleChange((locale) => entry.onLocaleChange(ctx, locale));
        else if (name === "onConfigChange" || name === "onPermissionChange")
          ctx.lifecycle[name]((keys) => entry[name](ctx, keys));
        else
          ctx.lifecycle[name](() => entry[name](ctx));
      }
      if (entry.onIdle) {
        const { milliseconds: milliseconds2, handler } = entry.onIdle;
        ctx.lifecycle.onIdle(milliseconds2, () => handler(ctx));
      }
      return entry.setup(ctx);
    };
  }

  // src/bytes.js
  var B64_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  function utf8Encode(value) {
    const text3 = String(value == null ? "" : value);
    const out = [];
    for (let i = 0; i < text3.length; i++) {
      let code = text3.charCodeAt(i);
      if (code >= 55296 && code <= 56319 && i + 1 < text3.length) {
        const next = text3.charCodeAt(i + 1);
        if (next >= 56320 && next <= 57343) {
          code = 65536 + (code - 55296 << 10) + (next - 56320);
          i++;
        }
      }
      if (code < 128) out.push(code);
      else if (code < 2048) out.push(192 | code >> 6, 128 | code & 63);
      else if (code < 65536)
        out.push(224 | code >> 12, 128 | code >> 6 & 63, 128 | code & 63);
      else
        out.push(
          240 | code >> 18,
          128 | code >> 12 & 63,
          128 | code >> 6 & 63,
          128 | code & 63
        );
    }
    return new Uint8Array(out);
  }
  function utf8Decode(bytes) {
    const data = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes || []);
    let out = "";
    let i = 0;
    while (i < data.length) {
      const first = data[i++];
      let code;
      if (first < 128) code = first;
      else if (first >= 192 && first < 224) {
        code = (first & 31) << 6 | (data[i++] || 0) & 63;
      } else if (first >= 224 && first < 240) {
        code = (first & 15) << 12 | ((data[i++] || 0) & 63) << 6 | (data[i++] || 0) & 63;
      } else {
        code = (first & 7) << 18 | ((data[i++] || 0) & 63) << 12 | ((data[i++] || 0) & 63) << 6 | (data[i++] || 0) & 63;
      }
      if (code > 65535) {
        code -= 65536;
        out += String.fromCharCode(55296 | code >> 10, 56320 | code & 1023);
      } else {
        out += String.fromCharCode(code);
      }
    }
    return out;
  }
  function base64Encode(bytes) {
    const data = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes || []);
    let out = "";
    for (let i = 0; i < data.length; i += 3) {
      const a = data[i];
      const b = i + 1 < data.length ? data[i + 1] : 0;
      const c = i + 2 < data.length ? data[i + 2] : 0;
      out += B64_ALPHABET[a >> 2];
      out += B64_ALPHABET[(a & 3) << 4 | b >> 4];
      out += i + 1 < data.length ? B64_ALPHABET[(b & 15) << 2 | c >> 6] : "=";
      out += i + 2 < data.length ? B64_ALPHABET[c & 63] : "=";
    }
    return out;
  }
  function base64Decode(value) {
    let text3 = String(value == null ? "" : value).replace(/\s+/g, "").replace(/-/g, "+").replace(/_/g, "/");
    while (text3.length % 4) text3 += "=";
    const clean = text3.replace(/=+$/g, "");
    const out = [];
    let buffer = 0;
    let bits = 0;
    for (let i = 0; i < clean.length; i++) {
      const index = B64_ALPHABET.indexOf(clean[i]);
      if (index < 0) throw new Error("Invalid base64 input");
      buffer = buffer << 6 | index;
      bits += 6;
      if (bits >= 8) {
        bits -= 8;
        out.push(buffer >> bits & 255);
      }
    }
    return new Uint8Array(out);
  }
  function base64EncodeText(text3) {
    return base64Encode(utf8Encode(text3));
  }
  function base64DecodeText(value) {
    return utf8Decode(base64Decode(value));
  }
  function hexFromBytes(bytes) {
    let out = "";
    const data = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes || []);
    for (let i = 0; i < data.length; i++) out += data[i].toString(16).padStart(2, "0");
    return out;
  }
  function bytesFromHex(value) {
    const text3 = String(value == null ? "" : value).replace(/^0x/i, "");
    if (!/^[0-9a-fA-F]*$/.test(text3) || text3.length % 2) throw new Error("Invalid hex input");
    const out = new Uint8Array(text3.length / 2);
    for (let i = 0; i < out.length; i++) out[i] = parseInt(text3.slice(i * 2, i * 2 + 2), 16);
    return out;
  }
  function concatBytes() {
    let total = 0;
    for (let i = 0; i < arguments.length; i++) total += arguments[i].length;
    const out = new Uint8Array(total);
    let offset = 0;
    for (let i = 0; i < arguments.length; i++) {
      out.set(arguments[i], offset);
      offset += arguments[i].length;
    }
    return out;
  }
  function bytesToBigInt(bytes) {
    let value = 0n;
    for (let i = 0; i < bytes.length; i++) value = value << 8n | BigInt(bytes[i]);
    return value;
  }
  function bigIntToBytes(value, length) {
    let hex = BigInt(value).toString(16);
    if (hex.length > length * 2) throw new Error("Integer does not fit requested length");
    hex = hex.padStart(length * 2, "0");
    return bytesFromHex(hex);
  }

  // src/p256.js
  var curveCache = null;
  function curve() {
    if (curveCache) return curveCache;
    const p = BigInt("0xffffffff00000001000000000000000000000000ffffffffffffffffffffffff");
    const a = p - 3n;
    const b = BigInt("0x5ac635d8aa3a93e7b3ebbd55769886bc651d06b0cc53b0f63bce3c3e27d2604b");
    const gx = BigInt("0x6b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296");
    const gy = BigInt("0x4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5");
    const n = BigInt("0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551");
    curveCache = { p, a, b, gx, gy, n };
    return curveCache;
  }
  function mod(value, modulus) {
    const result = value % modulus;
    return result >= 0n ? result : result + modulus;
  }
  function invert(value, modulus) {
    let oldR = modulus;
    let r = mod(value, modulus);
    let oldT = 0n;
    let t = 1n;
    while (r !== 0n) {
      const q = oldR / r;
      const nextR = oldR - q * r;
      oldR = r;
      r = nextR;
      const nextT = oldT - q * t;
      oldT = t;
      t = nextT;
    }
    if (oldR !== 1n) throw new Error("P-256 value is not invertible");
    return mod(oldT, modulus);
  }
  function pointDouble(point, c) {
    if (!point || point.Y === 0n || point.Z === 0n) return null;
    const p = c.p;
    const xx = mod(point.X * point.X, p);
    const yy = mod(point.Y * point.Y, p);
    const yyyy = mod(yy * yy, p);
    const zz = mod(point.Z * point.Z, p);
    const s = mod(4n * point.X * yy, p);
    const m = mod(3n * xx + c.a * zz * zz, p);
    const x3 = mod(m * m - 2n * s, p);
    const y3 = mod(m * (s - x3) - 8n * yyyy, p);
    const z3 = mod(2n * point.Y * point.Z, p);
    return { X: x3, Y: y3, Z: z3 };
  }
  function pointAddAffine(point, affine, c) {
    if (!point || point.Z === 0n) return { X: affine.x, Y: affine.y, Z: 1n };
    const p = c.p;
    const zz = mod(point.Z * point.Z, p);
    const u2 = mod(affine.x * zz, p);
    const s2 = mod(affine.y * point.Z * zz, p);
    const h = mod(u2 - point.X, p);
    const r = mod(s2 - point.Y, p);
    if (h === 0n) {
      if (r === 0n) return pointDouble(point, c);
      return null;
    }
    const hh = mod(h * h, p);
    const hhh = mod(h * hh, p);
    const v = mod(point.X * hh, p);
    const x3 = mod(r * r - hhh - 2n * v, p);
    const y3 = mod(r * (v - x3) - point.Y * hhh, p);
    const z3 = mod(point.Z * h, p);
    return { X: x3, Y: y3, Z: z3 };
  }
  function scalarMultiply(scalar, x, y) {
    const c = curve();
    let k = mod(scalar, c.n);
    if (k === 0n) return null;
    let result = null;
    const bits = k.toString(2);
    for (let i = 0; i < bits.length; i++) {
      result = pointDouble(result, c);
      if (bits[i] === "1") result = pointAddAffine(result, { x, y }, c);
    }
    if (!result) return null;
    const zInv = invert(result.Z, c.p);
    const z2 = mod(zInv * zInv, c.p);
    const z3 = mod(z2 * zInv, c.p);
    return { x: mod(result.X * z2, c.p), y: mod(result.Y * z3, c.p) };
  }
  function randomScalar(randomBytes) {
    const c = curve();
    for (let attempt = 0; attempt < 64; attempt++) {
      const raw = randomBytes(32);
      const value = bytesToBigInt(raw);
      const scalar = value % (c.n - 1n) + 1n;
      if (scalar > 0n && scalar < c.n) return scalar;
    }
    throw new Error("Unable to generate P-256 scalar");
  }
  function publicKeyFromPrivate(privateKeyHex) {
    const c = curve();
    const d = bytesToBigInt(bytesFromHex(privateKeyHex));
    if (d <= 0n || d >= c.n) throw new Error("Invalid P-256 private key");
    const point = scalarMultiply(d, c.gx, c.gy);
    if (!point) throw new Error("Invalid P-256 public key");
    return {
      x: bigIntToBytes(point.x, 32),
      y: bigIntToBytes(point.y, 32),
      uncompressed: concatBytes(
        new Uint8Array([4]),
        bigIntToBytes(point.x, 32),
        bigIntToBytes(point.y, 32)
      )
    };
  }
  function derLength(length) {
    if (length < 128) return new Uint8Array([length]);
    const bytes = [];
    let value = length;
    while (value > 0) {
      bytes.unshift(value & 255);
      value = Math.floor(value / 256);
    }
    return new Uint8Array([128 | bytes.length].concat(bytes));
  }
  function der(tag) {
    const parts = [];
    for (let i = 1; i < arguments.length; i++) parts.push(arguments[i]);
    const body = concatBytes.apply(null, parts);
    return concatBytes(new Uint8Array([tag]), derLength(body.length), body);
  }
  function derInteger(value) {
    let bytes = value === 0n ? new Uint8Array([0]) : bigIntToBytes(value, Math.ceil(value.toString(16).length / 2));
    if (bytes[0] & 128) bytes = concatBytes(new Uint8Array([0]), bytes);
    return der(2, bytes);
  }
  function derOid(bytes) {
    return der(6, new Uint8Array(bytes));
  }
  function derSignature(r, s) {
    return der(48, derInteger(r), derInteger(s));
  }
  function ecdsaSignDigest(privateKeyHex, digest, randomBytes) {
    const c = curve();
    const d = bytesToBigInt(bytesFromHex(privateKeyHex));
    if (d <= 0n || d >= c.n) throw new Error("Invalid P-256 private key");
    if (!(digest instanceof Uint8Array) || digest.length === 0) throw new Error("Missing digest");
    const z = bytesToBigInt(digest);
    for (let attempt = 0; attempt < 64; attempt++) {
      const k = randomScalar(randomBytes);
      const point = scalarMultiply(k, c.gx, c.gy);
      if (!point) continue;
      const r = mod(point.x, c.n);
      if (r === 0n) continue;
      let s = mod(invert(k, c.n) * (z + r * d), c.n);
      if (s === 0n) continue;
      if (s > c.n / 2n) s = c.n - s;
      return derSignature(r, s);
    }
    throw new Error("Unable to produce P-256 signature");
  }
  function ecdsaSignMessage(privateKeyHex, message, deps) {
    const digest = deps.sha256(message instanceof Uint8Array ? message : utf8Encode(message));
    return ecdsaSignDigest(privateKeyHex, digest, deps.randomBytes);
  }
  var OID_EC_PUBLIC_KEY = [42, 134, 72, 206, 61, 2, 1];
  var OID_PRIME256V1 = [42, 134, 72, 206, 61, 3, 1, 7];
  var OID_ECDSA_SHA256 = [42, 134, 72, 206, 61, 4, 3, 2];
  function subjectAttribute(oid, value) {
    const text3 = String(value);
    const tag = /^[\x20-\x7e]*$/.test(text3) ? 19 : 12;
    return der(
      49,
      der(48, derOid(oid), der(tag, utf8Encode(text3)))
    );
  }
  function createCsr(privateKeyHex, publicKey, deps) {
    const subject = der(
      48,
      subjectAttribute([85, 4, 3], "bd-ticket-guard"),
      subjectAttribute([85, 4, 11], ""),
      subjectAttribute([85, 4, 10], "")
    );
    const algorithm = der(48, derOid(OID_EC_PUBLIC_KEY), derOid(OID_PRIME256V1));
    const spki = der(48, algorithm, der(3, concatBytes(new Uint8Array([0]), publicKey.uncompressed)));
    const info = der(
      48,
      derInteger(0n),
      subject,
      spki,
      new Uint8Array([160, 0])
    );
    const digest = deps.sha256(info);
    const signature = ecdsaSignDigest(privateKeyHex, digest, deps.randomBytes);
    const signatureAlgorithm = der(48, derOid(OID_ECDSA_SHA256));
    const request = der(
      48,
      info,
      signatureAlgorithm,
      der(3, concatBytes(new Uint8Array([0]), signature))
    );
    const pem = "-----BEGIN CERTIFICATE REQUEST-----\n" + wrapBase64(encodeBase64(request)) + "\n-----END CERTIFICATE REQUEST-----\n";
    return { csr: base64EncodeText(pem), publicKey, pem, der: request };
  }
  function encodeBase64(bytes) {
    let out = "";
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    for (let i = 0; i < bytes.length; i += 3) {
      const a = bytes[i];
      const b = i + 1 < bytes.length ? bytes[i + 1] : 0;
      const c = i + 2 < bytes.length ? bytes[i + 2] : 0;
      out += chars[a >> 2];
      out += chars[(a & 3) << 4 | b >> 4];
      out += i + 1 < bytes.length ? chars[(b & 15) << 2 | c >> 6] : "=";
      out += i + 2 < bytes.length ? chars[c & 63] : "=";
    }
    return out;
  }
  function wrapBase64(text3) {
    return text3.match(/.{1,64}/g).join("\n");
  }
  function createGuardKey(deps) {
    const d = randomScalar(deps.randomBytes);
    const privateKey = hexFromBytes(bigIntToBytes(d, 32));
    const publicKey = publicKeyFromPrivate(privateKey);
    const csr = createCsr(privateKey, publicKey, deps);
    return {
      guardKey: privateKey,
      publicKeyHex: hexFromBytes(publicKey.uncompressed),
      csr: csr.csr,
      csrPem: csr.pem
    };
  }

  // src/qishui.js
  var CAR_PREFIX = "/api/luna/v1/platform";
  var CAR_UA = "LunaOpenSDK/1.0.10";
  var CAR_CLIENT_KEY = "aw4bbxfujo741d09";
  var CAR_COMMON = {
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
  var H5_ORIGIN = "https://beta-luna.douyin.com";
  var PC_ORIGIN = "https://api.qishui.com";
  var PC_CHART_FALLBACK_ORIGIN = "https://api5-lf.qishui.com";
  var PC_UA = "LunaPC/3.7.0(452316191)";
  var PC_CHART_DEFINITIONS = [
    {
      id: "7036274230471712007",
      name: "热歌榜",
      coverUrl: "https://p3-luna.douyinpic.com/img/tos-cn-i-b829550vbb/d0d8d48461a62748e84689cdf049b19a.png~tplv-b829550vbb-resize:960:960.png",
      trackCount: 50,
      group: "汽水官方榜",
      updateFrequency: "每周四更新"
    },
    {
      id: "7060812597884869927",
      name: "新歌榜",
      coverUrl: "https://p3-luna.douyinpic.com/img/tos-cn-i-b829550vbb/f12f7eb5b54d0899c7c724df009668a8.png~tplv-b829550vbb-resize:960:960.png",
      trackCount: 50,
      group: "汽水官方榜",
      updateFrequency: "每周四更新"
    },
    {
      id: "7061475546400005410",
      name: "欧美榜",
      coverUrl: "https://p3-luna.douyinpic.com/img/tos-cn-i-b829550vbb/33747550ed5499b58feda42a21748637.png~tplv-b829550vbb-resize:960:960.png",
      trackCount: 50,
      group: "汽水官方榜",
      updateFrequency: "每周四更新"
    },
    {
      id: "7415959718721494311",
      name: "音乐人歌曲榜",
      coverUrl: "https://p3-luna.douyinpic.com/img/tos-cn-v-2774c002/o8FQKiQQBxHWa2hzsBNAgYOX6iEHEAibADAbfB~tplv-b829550vbb-resize:960:960.png",
      trackCount: 25,
      group: "汽水官方榜",
      updateFrequency: "每周四更新"
    }
  ];
  var PC_PLAYLIST_CATEGORIES = [
    { id: "hot", name: "每日推荐", group: "推荐", hot: true },
    { id: "14", name: "流行", group: "曲风" },
    { id: "8", name: "华语", group: "曲风" },
    { id: "9", name: "欧美", group: "曲风" },
    { id: "20", name: "国风", group: "曲风" },
    { id: "18", name: "民谣", group: "曲风" },
    { id: "15", name: "摇滚", group: "曲风" },
    { id: "38", name: "说唱", group: "曲风" },
    { id: "16", name: "电子", group: "曲风" },
    { id: "19", name: "R&B", group: "曲风" },
    { id: "69", name: "治愈", group: "场景" },
    { id: "45", name: "睡前", group: "场景" },
    { id: "40", name: "学习", group: "场景" }
  ];
  var WEB_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36";
  var STORAGE_DEVICE = "soda.device";
  var STORAGE_SESSION = "soda.session";
  var AUTH_CODES = [28001003, 28001007, 28001008, 10007];
  var MEDIA_HOSTS = [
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
    "zjcdn.com",
    "douyinpic.com"
  ];
  var PLAYLIST_SESSION_TTL_MS = 10 * 60 * 1e3;
  var QishuiError = class extends Error {
    constructor(code, message, upstreamCode, options) {
      super(message, options && options.cause ? { cause: options.cause } : void 0);
      this.name = "QishuiError";
      this.code = code;
      this.upstreamCode = upstreamCode;
      if (options && options.stage) this.stage = options.stage;
    }
  };
  function invalid(message) {
    return new QishuiError("invalid-response", message || "汽水音乐返回了无法识别的数据");
  }
  function authRequired(message) {
    return new QishuiError("auth-required", message || "请先登录汽水音乐账号");
  }
  function isObject(value) {
    return !!value && typeof value === "object" && !Array.isArray(value);
  }
  function buildQuery(params) {
    const parts = [];
    const source = params || {};
    for (const key of Object.keys(source)) {
      const value = source[key];
      if (value === void 0) continue;
      if (Array.isArray(value)) {
        for (const item of value) {
          if (item === void 0) continue;
          parts.push(encodeURIComponent(key) + "=" + encodeURIComponent(item === null ? "" : String(item)));
        }
        continue;
      }
      parts.push(
        encodeURIComponent(key) + "=" + encodeURIComponent(value === null ? "" : String(value))
      );
    }
    return parts.join("&");
  }
  function withQuery(url, params) {
    const query = buildQuery(params);
    if (!query) return url;
    return url + (url.indexOf("?") >= 0 ? "&" : "?") + query;
  }
  function headerOf(headers, name) {
    if (!headers) return "";
    const wanted = String(name).toLowerCase();
    for (const key of Object.keys(headers)) {
      if (key.toLowerCase() === wanted) {
        const value = headers[key];
        if (Array.isArray(value)) return value.length ? String(value[0]) : "";
        return value == null ? "" : String(value);
      }
    }
    return "";
  }
  function parsePayload(value) {
    if (typeof value !== "string") return value;
    try {
      return JSON.parse(value);
    } catch (error) {
      return null;
    }
  }
  function randomHex(randomBytes, length) {
    return hexFromBytes(randomBytes(length)).slice(0, length * 2);
  }
  function makeUuid(randomBytes) {
    const bytes = randomBytes(16);
    bytes[6] = bytes[6] & 15 | 64;
    bytes[8] = bytes[8] & 63 | 128;
    const hex = hexFromBytes(bytes);
    return [
      hex.slice(0, 8),
      hex.slice(8, 12),
      hex.slice(12, 16),
      hex.slice(16, 20),
      hex.slice(20)
    ].join("-");
  }
  function createDeviceId(randomBytes) {
    const value = bytesToBigInt(randomBytes(8)) % 9000000000000000000n + 1000000000000000000n;
    return value.toString();
  }
  function isDeviceId(value) {
    return typeof value === "string" && /^\d{19}$/.test(value);
  }
  function guardExpiry(raw) {
    const value = Number(raw || 0);
    const expires = value > 1e12 ? value : value > 1e9 ? value * 1e3 : value > 0 ? Date.now() + value * 1e3 : Date.now() + 6 * 60 * 60 * 1e3;
    if (!Number.isFinite(expires) || expires <= Date.now()) {
      throw invalid("汽水音乐返回的账号有效期无效");
    }
    return expires;
  }
  function readGuardResponse(raw) {
    if (typeof raw !== "string" || !raw || raw.length > 65536) {
      throw new QishuiError("invalid-response", "汽水音乐未返回票据保护数据", void 0, { stage: "ticket" });
    }
    let parsed;
    try {
      parsed = JSON.parse(base64DecodeText(raw));
    } catch (error) {
      throw new QishuiError("invalid-response", "汽水音乐票据保护数据无法解析", void 0, {
        stage: "ticket",
        cause: error
      });
    }
    for (const key of ["ticket", "ts_sign", "client_cert"]) {
      if (typeof parsed[key] !== "string" || !parsed[key] || parsed[key].length > 16384) {
        throw new QishuiError("invalid-response", "汽水音乐票据保护数据不完整", void 0, {
          stage: "ticket"
        });
      }
    }
    const cert = parsed.client_cert;
    return {
      ticket: parsed.ticket,
      guardTsSign: parsed.ts_sign,
      guardCert: cert.includes("-----BEGIN") ? base64EncodeText(cert) : cert
    };
  }
  function trustedMediaUrl(raw) {
    if (typeof raw !== "string" || !raw.startsWith("https://")) return "";
    let host = "";
    const rest = raw.slice("https://".length);
    const slash = rest.search(/[/?#]/);
    host = (slash < 0 ? rest : rest.slice(0, slash)).toLowerCase();
    if (!host || host.includes("@") || host.includes(":")) return "";
    if (!MEDIA_HOSTS.some((suffix) => host === suffix || host.endsWith("." + suffix))) return "";
    return raw;
  }
  function pickImage(value) {
    if (!value) return "";
    if (typeof value === "string") return /^(https?:|data:image\/)/i.test(value) ? value : "";
    if (Array.isArray(value)) {
      for (const item of value) {
        const found = pickImage(item);
        if (found) return found;
      }
      return "";
    }
    if (!isObject(value)) return "";
    const list = Array.isArray(value.url_list) ? value.url_list : Array.isArray(value.urls) ? value.urls : null;
    if (value.uri && list && list.length) {
      const prefix = String(list[0] || "");
      if (/^https?:\/\//i.test(prefix)) {
        const base = prefix + String(value.uri);
        const templatePrefix = typeof value.template_prefix === "string" ? value.template_prefix.trim().replace(/^~+/, "") : "";
        return templatePrefix ? base + "~" + templatePrefix + "-resize:500:500:0:0.jpg" : base + "~c5_500x500.jpg";
      }
    }
    if (value.url) {
      const direct = pickImage(value.url);
      if (direct) return direct;
    }
    if (list) {
      for (const item of list) {
        if (typeof item === "string" && /^https?:\/\//i.test(item)) return item;
      }
    }
    for (const key of ["url_cover", "cover", "cover_url", "image", "avatar", "medium_avatar_url"]) {
      if (value[key]) {
        const found = pickImage(value[key]);
        if (found) return found;
      }
    }
    return "";
  }
  function publicTrack(raw) {
    if (!isObject(raw)) throw invalid("汽水音乐曲目数据为空");
    const track = raw.track_entity || raw.entity?.media?.track_entity || raw.entity?.track || raw.track || raw;
    if (!isObject(track)) throw invalid("汽水音乐曲目数据为空");
    const id = track.base_info?.id ?? track.id;
    if (id === void 0 || id === null || String(id) === "") throw invalid("汽水音乐曲目缺少 ID");
    return {
      id: String(id),
      base_info: track.base_info || {},
      related_info: track.related_info || {},
      display_info: track.display_info || {},
      commerce_info: track.commerce_info || {},
      player_info: track.player_info
    };
  }
  function isEncryptedAudio(item) {
    return Boolean(
      item && (item.encrypt_info?.encrypt || item.encrypt_info?.spade_a || item.PlayAuth || Number(item.Encrypt || 0))
    );
  }
  function qualityLevel(quality) {
    const value = String(quality || "").toLowerCase();
    if (value === "medium" || value === "low") return { id: "64k", rank: 1 };
    if (value === "higher") return { id: "128k", rank: 2 };
    if (value === "highest" || value === "hi_res" || value === "lossless") {
      return { id: "320k", rank: 3 };
    }
    if (value === "standard") return { id: "128k", rank: 2 };
    return { id: "128k", rank: 2 };
  }
  function chooseAudio(candidates, requested) {
    if (!candidates.length) return null;
    const wanted = String(requested || "320k").toLowerCase();
    const maxRank = wanted === "64k" ? 1 : wanted === "128k" ? 2 : 3;
    const allowed = candidates.filter((item) => item.rank <= maxRank);
    const pool = allowed.length ? allowed : candidates;
    return pool.slice().sort((a, b) => b.rank - a.rank || b.bitrate - a.bitrate)[0];
  }
  function parsePlayerInfo(track) {
    const player = track && track.player_info;
    if (!player || typeof player !== "object") return null;
    const variants = [];
    for (const variant of ["full", "preview"]) {
      const info = player[variant]?.video_model_info;
      if (!info) continue;
      const candidates = [];
      if (info.video_model) {
        let model;
        try {
          model = typeof info.video_model === "string" ? JSON.parse(info.video_model) : info.video_model;
        } catch (error) {
          model = null;
        }
        for (const item of model && model.video_list || []) {
          if (isEncryptedAudio(item) || !item.main_url) continue;
          const url = trustedMediaUrl(item.main_url);
          if (!url) continue;
          const level = qualityLevel(item.video_meta?.quality);
          candidates.push({
            url,
            quality: level.id,
            rank: level.rank,
            bitrate: Number(item.video_meta?.bitrate || 0),
            preview: variant === "preview"
          });
        }
      }
      if (candidates.length) {
        variants.push({
          variant,
          candidates,
          expiresAt: Number(info.expire_at || player.expire_at) > Date.now() / 1e3 ? Number(info.expire_at || player.expire_at) * 1e3 : void 0
        });
      }
    }
    return variants;
  }
  function extractH5Audio(body, requested) {
    if (!isObject(body)) return null;
    const player = body.track_player || {};
    const candidates = [];
    let videoDuration = 0;
    let expiresAt;
    if (player.expire_at && Number(player.expire_at) > Date.now() / 1e3) {
      expiresAt = Number(player.expire_at) * 1e3;
    }
    if (player.video_model) {
      let model = null;
      try {
        model = typeof player.video_model === "string" ? JSON.parse(player.video_model) : player.video_model;
      } catch (error) {
        model = null;
      }
      if (model) {
        videoDuration = Number(model.video_duration || 0);
        if (!expiresAt && Number(model.url_expire) > Date.now() / 1e3) {
          expiresAt = Number(model.url_expire) * 1e3;
        }
        for (const item of model.video_list || []) {
          if (isEncryptedAudio(item) || !item.main_url) continue;
          const url = trustedMediaUrl(item.main_url);
          if (!url) continue;
          const level = qualityLevel(item.video_meta?.quality);
          candidates.push({
            url,
            quality: level.id,
            rank: level.rank,
            bitrate: Number(item.video_meta?.bitrate || 0),
            preview: true
          });
        }
      }
    }
    const chosen = chooseAudio(candidates, requested);
    if (!chosen) return null;
    const fullDurationMs = Number(body.seo_track?.track?.duration || 0);
    const actualMs = videoDuration > 0 ? videoDuration * 1e3 : Number(body.track_player?.preview?.duration?.end_ms || 0);
    const preview = actualMs > 0 && fullDurationMs > 0 ? actualMs < fullDurationMs * 0.85 : true;
    return { ...chosen, preview, expiresAt, durationMs: actualMs || void 0 };
  }
  function createQishuiClient(ctx, options) {
    options = options || {};
    const cryptoModule = options.crypto || ctx.modules.require("@ceru/crypto");
    const storage = options.storage || ctx.storage;
    const http = options.http || ctx.http;
    const permissionKey = options.permissionKey || "network";
    const now = options.now || (() => Date.now());
    const log = options.log || ctx && ctx.log || null;
    const deps = {
      sha256(bytes) {
        const value = cryptoModule.createHash("sha256").update(bytes).digest();
        return value instanceof Uint8Array ? new Uint8Array(value) : new Uint8Array(value || []);
      },
      randomBytes(size) {
        const value = cryptoModule.randomBytes(size);
        return value instanceof Uint8Array ? new Uint8Array(value) : new Uint8Array(value || []);
      }
    };
    const md5 = (text3) => cryptoModule.createHash("md5").update(text3).digest("hex");
    let deviceId = "";
    let session = null;
    let revision = 0;
    let loadedPromise = null;
    let refreshPromise = null;
    let publicToken = "";
    let publicTokenPromise = null;
    let pendingLogin = null;
    const playlistSessions = /* @__PURE__ */ new Map();
    function wrapError(stage, error) {
      if (error instanceof QishuiError) {
        if (!error.stage) error.stage = stage;
        return error;
      }
      return new QishuiError("invalid-response", "汽水音乐操作失败", void 0, {
        stage,
        cause: error
      });
    }
    async function storageGet(key) {
      try {
        return await storage.get(key);
      } catch (error) {
        return null;
      }
    }
    async function storageSet(key, value) {
      try {
        await storage.set(key, value);
      } catch (error) {
        throw new QishuiError("unavailable", "无法保存汽水音乐登录状态，请检查插件存储权限", void 0, {
          cause: error
        });
      }
    }
    async function loaded() {
      if (!loadedPromise) {
        loadedPromise = (async () => {
          const storedDevice = await storageGet(STORAGE_DEVICE);
          if (isDeviceId(storedDevice)) deviceId = storedDevice;
          else {
            deviceId = createDeviceId(deps.randomBytes);
            await storageSet(STORAGE_DEVICE, deviceId);
          }
          const storedSession = await storageGet(STORAGE_SESSION);
          if (isObject(storedSession) && storedSession.version === 1 && storedSession.userId) {
            if (storedSession.deviceId === deviceId) session = storedSession;
          }
        })().catch((error) => {
          loadedPromise = null;
          throw error;
        });
      }
      return loadedPromise;
    }
    async function saveSession(value) {
      session = value;
      revision++;
      await storageSet(STORAGE_SESSION, value);
    }
    async function clearSession() {
      session = null;
      revision++;
      try {
        if (typeof storage.delete === "function") await storage.delete(STORAGE_SESSION);
        else await storage.set(STORAGE_SESSION, null);
      } catch (error) {
      }
    }
    async function requestRaw(url, init, operation) {
      let response;
      try {
        response = await http.request({
          url,
          method: init.method || "GET",
          headers: init.headers || {},
          body: init.body,
          timeoutMs: init.timeoutMs || 25e3,
          permissionKey,
          operation
        });
      } catch (error) {
        throw new QishuiError("network", "汽水音乐服务暂时无法连接，请检查网络后重试", void 0, {
          cause: error
        });
      }
      const status = Number(response && response.status) || 0;
      let payload = response && response.data !== void 0 ? response.data : response && response.body !== void 0 ? response.body : response;
      payload = parsePayload(payload);
      if (status === 429) {
        throw new QishuiError("rate-limited", "汽水音乐请求过于频繁，请稍后再试", "429");
      }
      if (status === 401 || status === 403) {
        throw new QishuiError("auth-required", "汽水音乐登录已失效，请重新登录", String(status));
      }
      if (status < 200 || status >= 300) {
        throw new QishuiError("network", "汽水音乐服务返回 HTTP " + status, String(status || "unknown"));
      }
      if (payload === null) throw invalid("汽水音乐返回了无法解析的响应");
      return { payload, headers: response && response.headers || {}, status };
    }
    function checkedCar(payload) {
      if (!isObject(payload)) throw invalid("汽水音乐返回了无法识别的响应");
      const code = Number(payload.err_no ?? payload.data?.error_code ?? 0);
      if (code) {
        if (AUTH_CODES.includes(code)) {
          throw new QishuiError("auth-required", "汽水音乐登录已失效，请重新登录", String(code));
        }
        throw new QishuiError("unavailable", "汽水音乐暂时拒绝了请求（" + code + "）", String(code));
      }
      return payload;
    }
    function carParams(extra) {
      const nonceBytes = deps.randomBytes(2);
      return {
        ...CAR_COMMON,
        device_id: deviceId,
        did: deviceId,
        iid: deviceId,
        vehicle_id: "qishui-" + deviceId,
        _timestamp: String(Math.floor(now() / 1e3)),
        _nonce: String(nonceBytes[0] << 8 | nonceBytes[1]),
        ...extra || {}
      };
    }
    async function carRequest(url, init, operation, stage) {
      try {
        return await requestRaw(url, init, operation);
      } catch (error) {
        throw wrapError(stage || "http", error);
      }
    }
    async function clientToken(operation) {
      if (publicToken) return publicToken;
      if (publicTokenPromise) return publicTokenPromise;
      const task = (async () => {
        const url = withQuery("https://open.qishui.com" + CAR_PREFIX + "/client/token/get/", {
          ...carParams(),
          trigger_type: "cold_start"
        });
        const result = await carRequest(url, { headers: { "user-agent": CAR_UA } }, operation, "token");
        const payload = checkedCar(result.payload);
        const token = payload.client_token || payload.data?.client_token;
        if (typeof token !== "string" || !token) throw invalid("汽水音乐未返回客户端令牌");
        publicToken = token;
        return token;
      })();
      publicTokenPromise = task;
      try {
        return await task;
      } finally {
        if (publicTokenPromise === task) publicTokenPromise = null;
      }
    }
    function guardHeaders(credential, path) {
      const timestamp = Math.floor(now() / 1e3);
      const content = "ticket=" + credential.ticket + "&path=" + CAR_PREFIX + path + "&timestamp=" + timestamp;
      const signature = ecdsaSignMessage(credential.guardKey, content, deps);
      return {
        "access-token": credential.ticket,
        "bd-ticket-guard-version": "1",
        "bd-ticket-guard-client-cert": credential.guardCert,
        "bd-ticket-guard-client-data": base64EncodeText(
          JSON.stringify({
            ts_sign: credential.guardTsSign,
            req_content: "ticket,path,timestamp",
            req_sign: base64Encode(signature),
            timestamp
          })
        )
      };
    }
    async function exchangeTicket(access, guard, targetDeviceId, operation) {
      const url = withQuery(
        "https://open-client.douyin.com/passport/open/get_access_ticket/",
        { aid: "1128", client_key: CAR_CLIENT_KEY, device_platform: "android" }
      );
      const headers = {
        "user-agent": CAR_UA,
        "content-type": "application/x-www-form-urlencoded",
        "bd-ticket-guard-version": "1"
      };
      if (guard.csr) headers["bd-ticket-guard-client-csr"] = guard.csr;
      else headers["bd-ticket-guard-client-cert"] = guard.guardCert;
      const result = await carRequest(
        url,
        {
          method: "POST",
          headers,
          body: buildQuery({
            access_code: String(access.access_code || access.accessCode || ""),
            open_id: String(access.open_id || access.open_uid || access.openId || "")
          })
        },
        operation,
        "ticket"
      );
      const rawHeader = headerOf(result.headers, "bd-ticket-guard-server-data");
      if (!rawHeader) {
        if (log && typeof log.warn === "function") {
          log.warn("汽水票据响应缺少保护头", {
            status: result.status,
            headerNames: Object.keys(result.headers || {}).slice(0, 40).join(",")
          });
        }
        throw new QishuiError("invalid-response", "汽水音乐未返回票据保护数据", void 0, {
          stage: "ticket"
        });
      }
      let guardData;
      try {
        guardData = readGuardResponse(rawHeader);
      } catch (error) {
        throw wrapError("ticket", error);
      }
      return {
        deviceId: targetDeviceId,
        guardKey: guard.guardKey,
        guardCert: guardData.guardCert,
        guardTsSign: guardData.guardTsSign,
        ticket: guardData.ticket,
        accessCode: String(access.access_code || access.accessCode || ""),
        openId: String(access.open_id || access.open_uid || access.openId || ""),
        expiresAt: guardExpiry(access.expires_time)
      };
    }
    async function userInfo(credential, operation) {
      const data = await platform("/me/info/", {}, credential, operation);
      const user = data.my_info;
      if (!isObject(user) || user.id === void 0 || user.id === null || String(user.id) === "") {
        throw new QishuiError("invalid-response", "汽水音乐未返回账号信息", void 0, { stage: "account" });
      }
      return {
        id: String(user.id),
        nickname: String(user.nickname || ""),
        avatar: pickImage(user.medium_avatar_url) || pickImage(user.avatar_url) || pickImage(user.thumb_avatar_url),
        isVip: user.is_vip === true
      };
    }
    async function platform(path, body, credential, operation, retry) {
      await loaded();
      let account2 = null;
      if (credential === true) {
        account2 = await ensureSession(operation);
      } else if (isObject(credential) && credential.ticket) {
        account2 = credential;
      }
      const url = withQuery("https://open.douyin.com" + CAR_PREFIX + path, carParams());
      const payload = {
        ...body || {},
        common_params: { ...account2 && account2.userId ? { user_id: account2.userId } : {} }
      };
      let headers;
      if (account2) headers = { "user-agent": CAR_UA, ...guardHeaders(account2, path) };
      else {
        const token = await clientToken(operation);
        headers = { "user-agent": CAR_UA, "access-token": token };
      }
      headers["content-type"] = "application/json";
      let result;
      try {
        result = await carRequest(
          url,
          { method: "POST", headers, body: JSON.stringify(payload) },
          operation,
          "platform"
        );
      } catch (error) {
        throw wrapError("platform", error);
      }
      let envelope;
      try {
        envelope = checkedCar(result.payload);
      } catch (error) {
        if (!account2 && !retry && error instanceof QishuiError && error.code === "auth-required" && error.upstreamCode === "28001008") {
          publicToken = "";
          return platform(path, body, credential, operation, true);
        }
        throw error;
      }
      const data = envelope.data;
      if (data === void 0 || data === null) {
        if (path === "/feed/mode/" || path === "/feed/song-tab/") return {};
        throw invalid("汽水音乐返回的数据为空");
      }
      if (!isObject(data)) throw invalid("汽水音乐返回的数据格式异常");
      return data;
    }
    async function command(path, body, operation) {
      await loaded();
      const account2 = await ensureSession(operation);
      const url = withQuery("https://open.douyin.com" + CAR_PREFIX + path, carParams());
      const payload = {
        ...body || {},
        common_params: { ...account2.userId ? { user_id: account2.userId } : {} }
      };
      const result = await carRequest(
        url,
        {
          method: "POST",
          headers: {
            "user-agent": CAR_UA,
            "content-type": "application/json",
            ...guardHeaders(account2, path)
          },
          body: JSON.stringify(payload)
        },
        operation,
        "command"
      );
      const envelope = checkedCar(result.payload);
      return isObject(envelope.data) ? envelope.data : {};
    }
    async function ensureSession(operation) {
      await loaded();
      if (!session) throw authRequired();
      if (session.expiresAt > now() + 60 * 60 * 1e3) return session;
      if (refreshPromise) return refreshPromise;
      const old = session;
      const oldRevision = revision;
      const task = (async () => {
        try {
          let candidate = old;
          if (old.expiresAt < now() + 60 * 60 * 1e3) {
            const refreshUrl = withQuery(
              "https://open.qishui.com" + CAR_PREFIX + "/access/code/refresh/",
              { ...carParams(), access_code: old.accessCode }
            );
            const refreshed = await carRequest(
              refreshUrl,
              { headers: { "user-agent": CAR_UA } },
              operation,
              "refresh"
            );
            const envelope = checkedCar(refreshed.payload);
            let access = envelope.data?.data || envelope.data || envelope;
            if (isObject(access) && access.access_code === void 0 && access.accessCode !== void 0) {
              access.access_code = access.accessCode;
            }
            if (!isObject(access) || !access.access_code) throw invalid("汽水音乐未返回续期凭据");
            candidate = await exchangeTicket(
              { ...access, open_id: access.open_id || access.open_uid || old.openId },
              { guardKey: old.guardKey, guardCert: old.guardCert },
              old.deviceId,
              operation
            );
          }
          const user = await userInfo(candidate, operation);
          if (user.id !== old.userId) {
            if (session === old) await clearSession();
            throw authRequired("汽水音乐账号身份发生变化，请重新登录");
          }
          if (revision !== oldRevision || session !== old) return session || candidate;
          await saveSession({ ...candidate, version: 1, userId: user.id, user });
          return session;
        } catch (error) {
          const failure = wrapError("refresh", error);
          if (failure.code === "auth-required" && failure.upstreamCode && session === old && revision === oldRevision) {
            await clearSession();
          }
          throw failure;
        }
      })();
      refreshPromise = task;
      try {
        return await task;
      } finally {
        if (refreshPromise === task) refreshPromise = null;
      }
    }
    async function loginStart(operation) {
      await loaded();
      pendingLogin = null;
      const url = withQuery("https://open.douyin.com/oauth/get_qrcode/", {
        aid: "1128",
        client_key: CAR_CLIENT_KEY,
        scope: "user_info,luna.openapi.platform.interaction,luna.openapi.platform.me_tab,luna.commerce.openapi_platform.vip_info",
        state: "",
        next: "",
        jump_type: "native",
        optional_scope_check: "",
        optional_scope_uncheck: "",
        customize_params: '{"source":"pc_auth","not_skip_confirm":"true"}',
        source_from: "native",
        device_platform: "android",
        app_identity: md5("com.luna.music.car"),
        signature: "cf9024ea72d9c71813238b13ea107a3d"
      });
      const result = await carRequest(
        url,
        { headers: { "user-agent": CAR_UA } },
        operation,
        "qr-create"
      );
      const data = result.payload && result.payload.data;
      if (!isObject(data) || !data.token || !data.qrcode) throw invalid("汽水音乐未返回登录二维码");
      const key = randomHex(deps.randomBytes, 16);
      pendingLogin = {
        key,
        token: data.token,
        image: "data:image/png;base64," + data.qrcode,
        expiresAt: now() + 5 * 60 * 1e3
      };
      return { key, image: pendingLogin.image, expiresInMs: 5 * 60 * 1e3 };
    }
    async function loginPoll(key, operation) {
      await loaded();
      const pending = pendingLogin;
      if (!pending || pending.key !== key || pending.expiresAt <= now()) {
        pendingLogin = null;
        return { status: "expired" };
      }
      const checkUrl = withQuery("https://open.douyin.com/oauth/check_qrcode/", {
        aid: "1128",
        client_key: CAR_CLIENT_KEY,
        scope: "user_info,luna.openapi.platform.interaction,luna.openapi.platform.me_tab,luna.commerce.openapi_platform.vip_info",
        state: "",
        next: "",
        jump_type: "native",
        optional_scope_check: "",
        optional_scope_uncheck: "",
        customize_params: '{"source":"pc_auth","not_skip_confirm":"true"}',
        source_from: "native",
        device_platform: "android",
        app_identity: md5("com.luna.music.car"),
        signature: "cf9024ea72d9c71813238b13ea107a3d",
        token: pending.token,
        timestamp: String(now())
      });
      let result;
      try {
        result = await carRequest(
          checkUrl,
          { headers: { "user-agent": CAR_UA } },
          operation,
          "qr-check"
        );
      } catch (error) {
        if (error instanceof QishuiError && error.code === "network") return { status: "waiting" };
        throw error;
      }
      const data = result.payload && result.payload.data;
      if (!isObject(data) || !["new", "scanned", "confirmed", "expired", "refused"].includes(data.status)) {
        throw invalid("汽水音乐未返回有效的扫码状态");
      }
      if (data.status === "new") return { status: "waiting" };
      if (data.status === "scanned") return { status: "scanned" };
      if (data.status === "expired" || data.status === "refused") {
        pendingLogin = null;
        return { status: "expired" };
      }
      const authCode = data.code || data.auth_code;
      if (!authCode) throw invalid("汽水音乐扫码确认后未返回授权码");
      const myRevision = revision;
      try {
        const accessUrl = withQuery("https://open.qishui.com" + CAR_PREFIX + "/access/code/get/", {
          ...carParams(),
          auth_code: authCode
        });
        const accessResult = await carRequest(
          accessUrl,
          { headers: { "user-agent": CAR_UA } },
          operation,
          "access-code"
        );
        const accessEnvelope = checkedCar(accessResult.payload);
        const access = accessEnvelope.data?.data || accessEnvelope.data || accessEnvelope;
        if (!isObject(access) || !access.access_code) throw invalid("汽水音乐未返回访问凭据");
        const guard = createGuardKey(deps);
        const credential = await exchangeTicket(
          { ...access, open_id: access.open_id || access.open_uid || "" },
          guard,
          deviceId,
          operation
        );
        const user = await userInfo(credential, operation);
        if (pendingLogin !== pending || revision !== myRevision) return { status: "expired" };
        const value = { ...credential, version: 1, userId: user.id, user };
        pendingLogin = null;
        await saveSession(value);
        return { status: "done", credential: user.id, user };
      } catch (error) {
        throw wrapError("login", error);
      }
    }
    async function logout() {
      await loaded();
      pendingLogin = null;
      await clearSession();
    }
    async function account() {
      await loaded();
      if (!session) return null;
      return {
        userId: session.userId,
        user: session.user || { id: session.userId, nickname: "", isVip: false },
        expiresAt: session.expiresAt
      };
    }
    function forgetPlaylistSessions() {
      playlistSessions.clear();
    }
    async function searchTracks(query, limit, offset, operation, useAccount) {
      const text3 = String(query || "").trim();
      const size = Math.max(1, Math.min(100, Number(limit) || 30));
      const start = Math.max(0, Number(offset) || 0);
      if (!text3) return { items: [], hasMore: false };
      const searchId = makeUuid(deps.randomBytes);
      let cursor = start;
      const items = [];
      let more = false;
      for (let round = 0; round < 10 && items.length < size; round++) {
        const data = await platform(
          "/search/",
          {
            q: text3,
            cursor: String(cursor),
            search_id: searchId,
            from_search_id: searchId,
            search_method: "input",
            search_type: "track",
            search_scene: "normal",
            scene_name: "search",
            ab_param: "",
            last_viewed_media: {}
          },
          useAccount === true ? true : void 0,
          operation
        );
        const groups = data.result_groups;
        if (!Array.isArray(groups)) throw invalid("汽水音乐搜索结果缺少分组");
        const group = groups.find((item) => item.id === "tracks") || groups[0];
        if (!group) break;
        const rows = Array.isArray(group.data) ? group.data : [];
        const batch = rows.map((item) => item.entity?.track).filter(Boolean);
        const remaining = size - items.length;
        for (const item of batch.slice(0, remaining)) items.push(publicTrack(item));
        more = batch.length > remaining || group.has_more === true;
        if (!batch.length || !more || items.length === size) break;
        const next = Number(group.next_cursor);
        if (!Number.isSafeInteger(next) || next <= cursor) throw invalid("汽水音乐搜索游标没有前进");
        cursor = next;
      }
      return { items, hasMore: more && items.length > 0, nextOffset: start + items.length };
    }
    async function searchPlaylists(query, limit, offset, operation) {
      const text3 = String(query || "").trim();
      const size = Math.max(1, Math.min(50, Number(limit) || 30));
      const start = Math.max(0, Number(offset) || 0);
      if (!text3) return { items: [], hasMore: false };
      const searchId = makeUuid(deps.randomBytes);
      let cursor = start;
      const items = [];
      let more = false;
      for (let round = 0; round < 10 && items.length < size; round++) {
        const data = await platform(
          "/search/",
          {
            q: text3,
            cursor: String(cursor),
            search_id: searchId,
            from_search_id: searchId,
            search_method: "input",
            search_type: "playlist",
            search_scene: "normal",
            scene_name: "search",
            ab_param: "",
            last_viewed_media: {}
          },
          void 0,
          operation
        );
        const groups = data.result_groups;
        if (!Array.isArray(groups)) throw invalid("汽水音乐歌单搜索缺少分组");
        const group = groups.find((item) => item.id === "playlists") || groups[0];
        if (!group) break;
        const rows = Array.isArray(group.data) ? group.data : [];
        const batch = rows.map((item) => item.entity?.playlist).filter(Boolean);
        const remaining = size - items.length;
        for (const item of batch.slice(0, remaining)) items.push(item);
        more = batch.length > remaining || group.has_more === true;
        if (!batch.length || !more || items.length === size) break;
        const next = Number(group.next_cursor);
        if (!Number.isSafeInteger(next) || next <= cursor) throw invalid("汽水音乐歌单搜索游标没有前进");
        cursor = next;
      }
      return { items, hasMore: more && items.length > 0, nextOffset: start + items.length };
    }
    async function playlistTracks(id, ownerId, cursor, limit, operation) {
      const playlistId = String(id || "");
      if (!/^\d{1,30}$/.test(playlistId)) throw invalid("汽水音乐歌单 ID 无效");
      const size = Math.max(1, Math.min(100, Number(limit) || 50));
      const nowMs = now();
      for (const [key, value] of playlistSessions) {
        if (nowMs - value.at > PLAYLIST_SESSION_TTL_MS) playlistSessions.delete(key);
      }
      let entry = null;
      let pageCursor = "0";
      if (typeof cursor === "string" && cursor.startsWith("s:")) {
        entry = playlistSessions.get(cursor.slice(2)) || null;
        if (!entry || entry.id !== playlistId || (entry.ownerId || "") !== String(ownerId || "")) {
          throw invalid("汽水音乐歌单分页已过期，请重新打开歌单");
        }
      } else if (typeof cursor === "string" && cursor) {
        pageCursor = cursor;
      }
      async function pull() {
        const data = await platform(
          "/playlist/detail/",
          {
            playlist_id: playlistId,
            owner_id: ownerId || "",
            count: 100,
            cursor: pageCursor,
            type: null
          },
          void 0,
          operation
        );
        const rows = data.media_entities || data.media_list;
        if (!Array.isArray(rows)) throw invalid("汽水音乐歌单缺少曲目列表");
        const tracks = rows.map(publicTrack);
        const nextRaw = data.next_cursor === void 0 || data.next_cursor === null ? "" : String(data.next_cursor);
        const hasMore = data.has_more === true && !!nextRaw && nextRaw !== pageCursor;
        return {
          tracks,
          collection: data.playlist || null,
          nextRaw: hasMore ? nextRaw : "",
          hasMore
        };
      }
      if (!entry) {
        const page = await pull();
        if (!page.tracks.length && !page.hasMore) return { tracks: [], collection: page.collection, nextCursor: void 0 };
        const token = randomHex(deps.randomBytes, 8);
        entry = {
          id: playlistId,
          ownerId: String(ownerId || ""),
          rows: page.tracks,
          offset: 0,
          nextRaw: page.nextRaw,
          hasMore: page.hasMore,
          collection: page.collection,
          at: now()
        };
        playlistSessions.set(token, entry);
        entry.token = token;
      }
      const out = [];
      while (out.length < size) {
        if (entry.offset < entry.rows.length) {
          const take = Math.min(entry.rows.length - entry.offset, size - out.length);
          out.push(...entry.rows.slice(entry.offset, entry.offset + take));
          entry.offset += take;
          if (out.length >= size) break;
        }
        if (!entry.hasMore || !entry.nextRaw) break;
        pageCursor = entry.nextRaw;
        entry.nextRaw = "";
        const page = await pull();
        entry.rows = page.tracks;
        entry.offset = 0;
        entry.nextRaw = page.nextRaw;
        entry.hasMore = page.hasMore;
        if (page.collection && !entry.collection) entry.collection = page.collection;
        if (!page.tracks.length && !page.hasMore) break;
      }
      const more = entry.offset < entry.rows.length || entry.hasMore;
      if (!more) playlistSessions.delete(entry.token);
      return {
        tracks: out,
        collection: entry.collection,
        nextCursor: more ? "s:" + entry.token : void 0
      };
    }
    async function userPlaylists(operation) {
      const collected = [];
      for (const spec of [
        { path: "/me/playlist/", fields: ["playlists", "playlist_list"], owned: true },
        { path: "/me/collection/mixed/", fields: ["mixed_collections"], owned: false }
      ]) {
        let cursor = "";
        const seen2 = /* @__PURE__ */ new Set();
        for (let page = 0; page < 20; page++) {
          seen2.add(cursor);
          const data = await platform(
            spec.path,
            {
              count: 100,
              cursor,
              ...spec.path === "/me/collection/mixed/" ? { item_types: ["playlist"] } : {}
            },
            true,
            operation
          );
          let rows;
          for (const field of spec.fields) {
            if (Array.isArray(data[field])) {
              rows = data[field];
              break;
            }
          }
          if (!rows && spec.path === "/me/playlist/" && Array.isArray(data.playlist_list)) {
            rows = data.playlist_list;
          }
          if (!Array.isArray(rows)) rows = [];
          for (const row of rows) {
            const playlist = row?.playlist || row;
            if (!playlist || !playlist.base_info?.id) continue;
            collected.push({ ...playlist, isOwned: spec.owned });
          }
          if (data.has_more !== true) break;
          const next = String(data.next_cursor ?? "");
          if (!next || seen2.has(next)) throw invalid("汽水音乐歌单游标没有前进");
          cursor = next;
        }
      }
      const unique = [];
      const seen = /* @__PURE__ */ new Set();
      for (const item of collected) {
        const id = String(item.base_info.id);
        if (seen.has(id)) continue;
        seen.add(id);
        unique.push(item);
      }
      return unique;
    }
    async function likedPlaylist(operation) {
      const playlists = await userPlaylists(operation);
      const liked = playlists.find((item) => Number(item.base_info?.type) === 1);
      if (!liked) return null;
      return { id: String(liked.base_info.id), ownerId: String(liked.base_info.owner_id || "") };
    }
    async function likedSongIds(operation) {
      const liked = await likedPlaylist(operation);
      if (!liked) throw invalid("未找到汽水音乐「我喜欢的音乐」歌单");
      const ids = [];
      const tracks = [];
      const seenIds = /* @__PURE__ */ new Set();
      let cursor = "";
      const seen = /* @__PURE__ */ new Set();
      let whole = false;
      for (let page = 0; page < 500; page++) {
        seen.add(cursor);
        const data = await platform(
          "/playlist/detail/",
          {
            playlist_id: liked.id,
            owner_id: liked.ownerId,
            count: 100,
            cursor,
            type: 1
          },
          true,
          operation
        );
        const rows = data.media_entities || data.media_list;
        if (!Array.isArray(rows)) throw invalid("汽水音乐「我喜欢的音乐」缺少曲目列表");
        for (const row of rows) {
          const track = publicTrack(row);
          const id = track.id;
          if (!seenIds.has(id)) {
            seenIds.add(id);
            ids.push(id);
            tracks.push(track);
          }
        }
        if (data.has_more !== true) {
          whole = true;
          break;
        }
        const next = String(data.next_cursor ?? "");
        if (!next || seen.has(next)) throw invalid("汽水音乐收藏游标没有前进");
        cursor = next;
      }
      return { ids, tracks, whole, total: ids.length, playlistId: liked.id };
    }
    async function likeSong(id, liked, operation) {
      const trackId = String(id || "");
      if (!/^\d{1,30}$/.test(trackId)) throw invalid("汽水音乐曲目 ID 无效");
      if (liked) {
        await command(
          "/media/collect/",
          { media: [{ id: trackId, type: "track" }], scene: "", collect_action: 1 },
          operation
        );
      } else {
        await command("/media/cancel/collect/", { media: [{ id: trackId, type: "track" }] }, operation);
      }
      forgetPlaylistSessions();
    }
    async function recentTracks(limit, offset, operation) {
      const size = Math.max(1, Math.min(100, Number(limit) || 30));
      const start = Math.max(0, Number(offset) || 0);
      const items = [];
      let cursor = "";
      let consumed = 0;
      let hasMore = false;
      const seen = /* @__PURE__ */ new Set();
      for (let page = 0; page < 100; page++) {
        seen.add(cursor);
        const data = await platform(
          "/me/recent-played/",
          { count: 100, cursor, media_type: "track", scene: "me_tab" },
          true,
          operation
        );
        const rows = Array.isArray(data.media) ? data.media : [];
        if (!Array.isArray(data.media) && data.has_more === true) {
          throw invalid("汽水音乐最近播放缺少曲目列表");
        }
        for (const row of rows) {
          if (!row?.media?.track_entity) continue;
          if (consumed >= start && items.length < size) {
            const track = publicTrack(row.media);
            const played = Number(row.play_start_timestamp);
            items.push({
              ...track,
              playedAt: Number.isFinite(played) && played > 0 ? played > 1e12 ? played : played * 1e3 : void 0
            });
          }
          consumed++;
        }
        const upstreamMore = data.has_more === true;
        hasMore = consumed > start + items.length || upstreamMore;
        if (!upstreamMore || items.length >= size) break;
        const next = String(data.next_cursor ?? "");
        if (!next || seen.has(next)) throw invalid("汽水音乐最近播放游标没有前进");
        cursor = next;
      }
      return { items, hasMore: hasMore && items.length > 0, nextOffset: start + items.length };
    }
    async function feedModes(operation) {
      const data = await platform("/feed/mode/", {}, void 0, operation);
      if (!Array.isArray(data.feed_mode_block)) throw invalid("汽水音乐未返回听歌场景");
      const modes = [];
      for (const block of data.feed_mode_block) {
        for (const item of block.feed_mode || []) {
          const mode = item.entity?.feed_mode;
          const id = mode?.scene_mode?.scene_mode_id;
          if (id === void 0 || id === null) continue;
          modes.push({
            id: String(id),
            name: String(mode.text || item.text || ""),
            group: String(block.title || ""),
            coverUrl: pickImage(mode.url_info || item.url_info)
          });
        }
      }
      return modes;
    }
    async function fetchFeed(options2, operation) {
      const state = options2.state || { count: 0, selectedAt: now(), total: 0 };
      const scene = options2.scene;
      const preference = options2.preference;
      if (scene != null && preference) throw invalid("汽水音乐场景与偏好不能同时指定");
      if (scene != null && !/^\d+$/.test(String(scene))) throw invalid("汽水音乐场景 ID 无效");
      if (preference != null && !/^[a-z][a-z_]{0,31}$/.test(String(preference))) {
        throw invalid("汽水音乐推荐偏好无效");
      }
      const first = options2.first === true || state.count === 0;
      if (first) {
        state.selectedAt = options2.selectedAt || now();
        state.count = 0;
      }
      const requestState = {
        scene_mode_id: scene == null ? null : Number(scene),
        scene_mode_select_time: scene == null ? null : state.selectedAt,
        preference_mode: preference || null,
        total_request_count: (state.total || 0) + 1,
        preference_mode_request_count: state.count + 1,
        current_mode_request_count: state.count + 1
      };
      const count = Math.max(1, Math.min(50, Number(options2.count) || 12));
      const data = await platform(
        "/feed/song-tab/",
        {
          played_media: [],
          is_first_request: first,
          with_client_cache: !first,
          is_did_first_request: false,
          count,
          feed_preference: requestState
        },
        void 0,
        operation
      );
      if (!Array.isArray(data.items)) throw invalid("汽水音乐推荐流缺少曲目列表");
      state.total = (state.total || 0) + 1;
      state.count++;
      return {
        items: data.items.filter((item) => !item.type || item.type === "track").map(publicTrack),
        hasMore: data.has_more === true
      };
    }
    function pcAnonymousParams() {
      const stamp = now();
      return {
        aid: "386088",
        app_name: "luna_pc",
        region: "cn",
        geo_region: "cn",
        os_region: "cn",
        sim_region: "",
        device_id: String(stamp),
        cdid: "",
        iid: String(stamp + 1),
        version_name: "3.7.0",
        version_code: "30070000",
        channel: "official",
        build_mode: "master",
        network_carrier: "",
        ac: "wifi",
        tz_name: "Asia/Shanghai",
        resolution: "",
        device_platform: "windows",
        device_type: "Windows",
        os_version: "Windows 11",
        fp: String(stamp)
      };
    }
    function checkedPc(payload) {
      if (!isObject(payload)) throw invalid("汽水音乐返回了无法识别的数据");
      const code = Number(payload.status_code ?? payload.statusCode ?? 0);
      if (Number.isFinite(code) && code !== 0) {
        throw new QishuiError(
          "unavailable",
          "汽水音乐暂时无法完成请求" + (code ? "（" + code + "）" : ""),
          String(code),
          { stage: "pc" }
        );
      }
      return payload;
    }
    async function pcRequest(path, init, operation, stage, extraParams) {
      const url = withQuery(PC_ORIGIN + path, { ...pcAnonymousParams(), ...extraParams || {} });
      const headers = {
        "user-agent": PC_UA,
        "x-luna-background-type": "foreground",
        "x-luna-is-background-req": "0",
        "x-luna-is-local-user": "1",
        ...init && init.headers || {}
      };
      try {
        const result = await requestRaw(url, { ...init || {}, headers }, operation);
        return checkedPc(result.payload);
      } catch (error) {
        throw wrapError(stage || "pc", error);
      }
    }
    function normalizeLunaTrack(source) {
      if (!isObject(source)) return null;
      const base = isObject(source.base_info) ? source.base_info : {};
      const id = String(source.id ?? base.id ?? "");
      if (!id) return null;
      const rawDuration = Number(source.duration ?? base.duration_ms ?? 0);
      const durationMs = rawDuration > 0 ? Math.round(rawDuration > 1e3 ? rawDuration : rawDuration * 1e3) : void 0;
      const artists = Array.isArray(source.artists) ? source.artists : Array.isArray(source.related_info?.artist_links) ? source.related_info.artist_links : [];
      const album = isObject(source.album) ? source.album : isObject(source.related_info?.album_link) ? source.related_info.album_link : {};
      const albumLink = isObject(source.related_info?.album_link) ? source.related_info.album_link : album;
      return {
        base_info: {
          id,
          name: String(source.name || base.name || "未知歌曲"),
          duration_ms: durationMs
        },
        related_info: {
          artist_links: artists.map((artist) => ({
            name: String(artist?.name || artist?.simple_display_name || "")
          })).filter((artist) => artist.name),
          album_link: {
            id: albumLink.id !== void 0 && albumLink.id !== null ? String(albumLink.id) : "",
            name: String(albumLink.name || ""),
            url_cover: albumLink.url_cover || albumLink.cover
          }
        },
        display_info: {
          cover_url: source.display_info?.cover_url || album.url_cover || album.cover || source.url_cover
        }
      };
    }
    function normalizeChartTrack(entry, index) {
      const source = entry && (entry.track || entry.track_entity || entry.entity?.track_wrapper?.track || entry.entity?.track);
      const normalized = normalizeLunaTrack(source);
      if (!normalized) return null;
      normalized.rank = Number(entry?.rank?.rank ?? index + 1) || index + 1;
      return normalized;
    }
    function normalizeDiscoverPlaylist(raw, channel) {
      if (!isObject(raw)) return null;
      const base = isObject(raw.base_info) ? raw.base_info : {};
      const id = String(raw.id ?? base.id ?? "");
      if (!id) return null;
      const owner = isObject(raw.owner) ? raw.owner : isObject(raw.relation_info?.owner) ? raw.relation_info.owner : {};
      const title = String(
        raw.public_title || raw.title || base.title || raw.name || ""
      ).trim();
      const cover = raw.url_cover || raw.display_info?.url_cover || raw.cover;
      return {
        ...raw,
        base_info: {
          ...base,
          id,
          title: title || "未命名歌单",
          desc: String(raw.desc || base.desc || ""),
          type: raw.type ?? base.type,
          owner_id: owner.id ?? base.owner_id
        },
        display_info: {
          ...isObject(raw.display_info) ? raw.display_info : {},
          url_cover: cover
        },
        relation_info: {
          ...isObject(raw.relation_info) ? raw.relation_info : {},
          owner
        },
        resource_cnt: {
          ...isObject(raw.resource_cnt) ? raw.resource_cnt : {},
          track_cnt: Number(
            raw.count_tracks ?? raw.resource_cnt?.track_cnt ?? base.count_tracks ?? 0
          ) || 0
        },
        ...channel !== void 0 && channel !== null && String(channel) !== "" ? { categoryId: String(channel) } : {}
      };
    }
    function parseDiscoverMix(payload, channel) {
      const blocks = Array.isArray(payload?.inner_block) ? payload.inner_block : [];
      const items = [];
      for (const block of blocks) {
        const resources = Array.isArray(block?.resources) ? block.resources : [];
        for (const resource of resources) {
          const type = String(resource?.type || "");
          if (type && type !== "playlist") continue;
          const playlist = resource?.entity?.playlist;
          const normalized = normalizeDiscoverPlaylist(playlist, channel);
          if (normalized) items.push(normalized);
        }
      }
      return items;
    }
    async function discoverCharts() {
      return PC_CHART_DEFINITIONS.map((chart) => ({ ...chart }));
    }
    async function discoverChartTracks(chartId, operation) {
      const id = String(chartId || "");
      if (!/^\d{1,30}$/.test(id)) throw invalid("汽水音乐榜单 ID 无效");
      let payload;
      try {
        payload = await pcRequest(
          "/luna/pc/charts/" + encodeURIComponent(id),
          { method: "GET" },
          operation,
          "charts"
        );
      } catch (error) {
        try {
          const fallback = await requestRaw(
            withQuery(PC_CHART_FALLBACK_ORIGIN + "/luna/charts/" + encodeURIComponent(id), {
              charge: "0"
            }),
            { headers: { "user-agent": PC_UA } },
            operation
          );
          payload = checkedPc(fallback.payload);
        } catch (fallbackError) {
          throw wrapError("charts", error);
        }
      }
      const chart = isObject(payload?.chart) ? payload.chart : null;
      if (!chart) throw invalid("汽水音乐榜单返回的数据不完整");
      const ranks = Array.isArray(chart.track_ranks) ? chart.track_ranks : [];
      const tracks = [];
      for (let index = 0; index < ranks.length; index++) {
        const normalized = normalizeChartTrack(ranks[index], index);
        if (normalized) tracks.push(normalized);
      }
      if (!tracks.length) throw invalid("汽水音乐榜单暂时没有歌曲");
      return {
        chart: {
          id: String(chart.id || id),
          name: String(chart.title || ""),
          period: String(chart.period || ""),
          releaseTime: Number(chart.release_time || 0) || void 0
        },
        tracks
      };
    }
    async function discoverPlaylistCategories() {
      return PC_PLAYLIST_CATEGORIES.map((category) => ({ ...category }));
    }
    async function discoverCategoryPlaylists(channel, operation) {
      const rawChannel = String(channel === void 0 || channel === null ? "" : channel).trim();
      const alias = !rawChannel || rawChannel === "hot" || rawChannel === "全部" || rawChannel.toLowerCase() === "all";
      const numericChannel = alias ? 0 : Number(rawChannel);
      if (!Number.isSafeInteger(numericChannel) || numericChannel < 0) {
        throw invalid("汽水音乐歌单分类无效");
      }
      const body = JSON.stringify({
        block_type: "discover_playlist_mix",
        feed_discover_extra: {},
        latest_douyin_liked_playlist_show_ts: 0,
        sub_channel_id: numericChannel
      });
      const seen = /* @__PURE__ */ new Set();
      const items = [];
      for (let round = 0; round < 2; round++) {
        const payload = await pcRequest(
          "/luna/pc/discover/mix",
          {
            method: "POST",
            headers: { "content-type": "application/json; charset=utf-8" },
            body
          },
          operation,
          "discover"
        );
        for (const item of parseDiscoverMix(payload, numericChannel)) {
          if (!item || seen.has(item.base_info.id)) continue;
          seen.add(item.base_info.id);
          items.push(item);
        }
      }
      if (!items.length) throw invalid("汽水音乐暂时没有返回推荐歌单");
      return items;
    }
    async function pcPlaylistDetail(playlistId, cursor, operation) {
      const payload = await pcRequest(
        "/luna/pc/playlist/detail",
        { method: "GET" },
        operation,
        "playlist",
        {
          playlist_id: playlistId,
          cursor: String(cursor || ""),
          count: "100"
        }
      );
      const rows = Array.isArray(payload.media_resources) ? payload.media_resources : [];
      const tracks = [];
      const seen = /* @__PURE__ */ new Set();
      for (const row of rows) {
        const type = String(row?.type || row?.resource_type || "");
        if (type && type !== "track") continue;
        const rawTrack = row?.entity?.track_wrapper?.track || row?.entity?.track_wrapper || row?.entity?.track;
        const normalized = normalizeLunaTrack(rawTrack);
        if (!normalized) continue;
        const trackId = normalized.base_info.id;
        if (seen.has(trackId)) continue;
        seen.add(trackId);
        tracks.push(normalized);
      }
      const rawNext = payload.next_cursor === void 0 || payload.next_cursor === null ? "" : String(payload.next_cursor);
      return {
        tracks,
        collection: normalizeDiscoverPlaylist(payload.playlist),
        nextCursor: payload.has_more !== false && rawNext && rawNext !== String(cursor || "") ? rawNext : void 0
      };
    }
    async function discoverPlaylistTracks(playlistId, cursor, limit, operation) {
      const id = String(playlistId || "");
      if (!/^\d{1,30}$/.test(id)) throw invalid("汽水音乐歌单 ID 无效");
      const maxTracks = Math.max(1, Math.min(100, Number(limit) || 100));
      let token = typeof cursor === "string" ? cursor : "";
      let page = null;
      for (let round = 0; round < 4; round++) {
        page = await pcPlaylistDetail(id, token, operation);
        if (page.tracks.length || !page.nextCursor) break;
        token = page.nextCursor;
      }
      return {
        tracks: page.tracks.slice(0, maxTracks),
        collection: page.collection,
        nextCursor: page.nextCursor
      };
    }
    async function carTrack(id, operation) {
      await loaded();
      let credential;
      if (session) {
        try {
          credential = await ensureSession(operation);
        } catch (error) {
          credential = void 0;
        }
      }
      const data = await platform(
        "/media/mget/",
        { media_list: [{ id: String(id), type: "track" }], card_context: {} },
        credential,
        operation
      );
      const rows = data.media_list;
      if (!Array.isArray(rows)) throw invalid("汽水音乐曲目详情缺少列表");
      const row = rows.find(
        (item) => String(item.media_id || item.track_entity?.base_info?.id || "") === String(id)
      );
      if (!row?.track_entity) throw invalid("汽水音乐未返回曲目详情");
      return row.track_entity;
    }
    async function carAudio(track, requestedQuality, operation) {
      const variants = parsePlayerInfo(track);
      if (!variants || !variants.length) return null;
      for (const variant of variants) {
        const chosen = chooseAudio(variant.candidates, requestedQuality);
        if (!chosen) continue;
        return {
          url: chosen.url,
          quality: chosen.quality,
          bitrate: chosen.bitrate,
          preview: variant.preview || chosen.preview,
          expiresAt: variant.expiresAt
        };
      }
      return null;
    }
    async function h5Track(id, operation) {
      const trackId = String(id || "");
      if (!/^\d{1,30}$/.test(trackId)) throw invalid("汽水音乐曲目 ID 无效");
      const url = withQuery(H5_ORIGIN + "/luna/h5/seo_track", {
        track_id: trackId,
        device_platform: "web"
      });
      const result = await requestRaw(
        url,
        {
          headers: {
            "user-agent": WEB_UA,
            "x-requested-with": "XMLHttpRequest",
            accept: "application/json"
          }
        },
        operation
      );
      const body = result.payload;
      const track = body?.seo_track?.track;
      if (!isObject(body) || !isObject(track) || String(track.id ?? trackId) !== trackId) {
        throw invalid("汽水音乐未返回该曲目的详情");
      }
      return body;
    }
    function audioFromH5(body, quality) {
      return extractH5Audio(body, quality);
    }
    async function logoutRemote(operation) {
      await operation?.signal?.throwIfAborted?.();
      await logout();
    }
    async function publicSession() {
      await loaded();
      return session;
    }
    return {
      errorClass: QishuiError,
      loginStart,
      loginPoll,
      logout: logoutRemote,
      account,
      publicSession,
      deviceIdForTest: () => deviceId,
      ensureSession,
      searchTracks,
      searchPlaylists,
      playlistTracks,
      userPlaylists,
      likedPlaylist,
      likedSongIds,
      likeSong,
      recentTracks,
      feedModes,
      fetchFeed,
      discoverCharts,
      discoverChartTracks,
      discoverPlaylistCategories,
      discoverCategoryPlaylists,
      discoverPlaylistTracks,
      pcPlaylistTracks: discoverPlaylistTracks,
      carTrack,
      carAudio,
      h5Track,
      audioFromH5,
      pickImage,
      publicTrack,
      trustedMediaUrl,
      forgetPlaylistSessions
    };
  }

  // src/mappers.js
  var QUALITIES = ["128k", "320k", "flac"];
  function num(value, fallback) {
    const result = Number(value);
    return Number.isFinite(result) ? result : fallback === void 0 ? 0 : fallback;
  }
  function text2(value, fallback) {
    return typeof value === "string" && value.trim() ? value.trim() : fallback === void 0 ? "" : fallback;
  }
  function durationMsOf(raw) {
    const base = raw && raw.base_info ? raw.base_info : {};
    const value = num(
      base.duration_ms !== void 0 ? base.duration_ms : raw && raw.duration_ms !== void 0 ? raw.duration_ms : raw && raw.duration !== void 0 ? raw.duration : raw && raw.base_info && raw.base_info.duration,
      0
    );
    if (value <= 0) return 0;
    return value < 1e4 ? Math.round(value * 1e3) : Math.round(value);
  }
  function artistsOf(raw) {
    const names = [];
    const push = (value) => {
      const name = text2(value);
      if (name && !names.includes(name)) names.push(name);
    };
    const related = raw && raw.related_info ? raw.related_info : {};
    if (Array.isArray(related.artist_links)) {
      for (const artist of related.artist_links) {
        push(artist && (artist.name || artist.simple_display_name || artist.user_info?.nickname));
      }
    }
    if (Array.isArray(raw && raw.artists)) {
      for (const artist of raw.artists) {
        if (typeof artist === "string") push(artist);
        else push(artist && (artist.name || artist.user_info?.nickname));
      }
    }
    if (!names.length && raw) {
      if (typeof raw.artist === "string") {
        for (const name of raw.artist.split(/\s*[/&、]\s*/)) push(name);
      }
      if (typeof raw.singer === "string") push(raw.singer);
    }
    return names;
  }
  function coverOf(raw) {
    const display = raw && raw.display_info ? raw.display_info : {};
    const related = raw && raw.related_info ? raw.related_info : {};
    const album = raw && raw.album ? raw.album : null;
    return pickImage(display.cover_url) || pickImage(display.url_cover) || pickImage(related.album_link && related.album_link.url_cover) || pickImage(album && album.url_cover) || pickImage(album && album.cover) || pickImage(raw && raw.url_cover) || pickImage(raw && raw.pic) || pickImage(display.card_items?.[0]?.entity?.cover?.image) || "";
  }
  function trackData(pluginId, providerId, raw) {
    const input = raw && raw.seo_track && raw.seo_track.track ? raw.seo_track.track : raw;
    const source = input && (input.track_entity || input.track || input) ? input.track_entity || input.track || input : {};
    const base = source.base_info || {};
    const related = source.related_info || {};
    const albumLink = related.album_link || source.album || {};
    const id = String(base.id ?? source.id ?? source.track_id ?? input?.id ?? "");
    if (!id) throw new Error("汽水音乐曲目缺少 ID");
    const artists = artistsOf(source);
    const name = text2(base.name || source.name || source.title, "未知歌曲");
    const albumName = text2(albumLink.name || albumLink.title, "");
    const albumId = albumLink.id !== void 0 && albumLink.id !== null ? String(albumLink.id) : "";
    const durationMs = durationMsOf(source);
    const pic = coverOf(source) || coverOf(input) || albumLink && pickImage(albumLink.url_cover) || "";
    return {
      id,
      name,
      artists: artists.length ? artists : ["未知歌手"],
      artist: (artists.length ? artists : ["未知歌手"]).join(" / "),
      album: albumName,
      albumId,
      durationMs,
      pic
    };
  }
  function trackEntity(pluginId, providerId, raw) {
    const data = trackData(pluginId, providerId, raw);
    const metadata = {
      artists: data.artists,
      durationMs: data.durationMs || void 0,
      artworkUrl: data.pic || void 0,
      qualities: QUALITIES.slice()
    };
    if (data.album || data.albumId) {
      metadata.album = { id: data.albumId, title: data.album || "未知专辑" };
    }
    return {
      ref: {
        pluginId,
        providerId,
        kind: "track",
        id: data.id,
        scope: "provider",
        data
      },
      title: data.name,
      subtitle: data.artist,
      playable: true,
      capabilities: ["music.resolve@1", "music.lyrics@1"],
      durationMs: data.durationMs || void 0,
      metadata,
      extensions: {
        artworkUrl: data.pic || void 0
      }
    };
  }
  function playlistData(raw, options) {
    options = options || {};
    const base = raw && raw.base_info ? raw.base_info : {};
    const display = raw && raw.display_info ? raw.display_info : {};
    const relation = raw && raw.relation_info ? raw.relation_info : {};
    const id = String(base.id ?? raw.id ?? raw.playlist_id ?? "");
    if (!id) throw new Error("汽水音乐歌单缺少 ID");
    const title = text2(base.title || raw.title || raw.name, "未命名歌单");
    const owner = relation.owner || raw.owner || {};
    const count = num(
      raw.resource_cnt?.track_cnt ?? raw.resource_cnt?.media_cnt ?? raw.count_tracks ?? raw.trackCount,
      0
    );
    const isLiked = options.liked === true || Number(base.type) === 1;
    const isOwned = raw.isOwned === true;
    const pic = pickImage(display.url_cover) || pickImage(raw.url_cover) || pickImage(raw.cover) || pickImage(raw.pic) || pickImage(owner.medium_avatar_url) || pickImage(owner.thumb_avatar_url) || "";
    const author = text2(owner.nickname || raw.creatorName || raw.author, "");
    const description = text2(base.desc || raw.description, "");
    return {
      id,
      name: title,
      pic,
      trackCount: count,
      ownerId: String(base.owner_id || owner.id || raw.ownerId || ""),
      author,
      description,
      isLiked,
      isOwned
    };
  }
  function playlistEntity(pluginId, providerId, raw, options) {
    options = options || {};
    const data = playlistData(raw, options);
    const kind = options.kind || (data.isLiked ? "liked" : data.isOwned ? "owned" : "collected");
    return {
      ref: {
        pluginId,
        providerId,
        kind: "playlist",
        id: data.id,
        data
      },
      title: data.name,
      subtitle: data.trackCount ? data.trackCount + " 首" : data.author,
      capabilities: ["music.list@1", "music.playlist@1", "music.playlist.tracks@1"],
      playlist: {
        trackCount: data.trackCount || void 0,
        description: data.description || void 0,
        author: data.author || void 0,
        artworkUrl: data.pic || void 0
      },
      extensions: {
        artworkUrl: data.pic || void 0,
        kind,
        ownerId: data.ownerId,
        isLiked: data.isLiked
      }
    };
  }
  function chartEntity(pluginId, providerId, mode) {
    const id = String(mode.id);
    return {
      ref: { pluginId, providerId, kind: "chart", id },
      title: mode.name || "场景电台",
      subtitle: mode.group || "汽水电台",
      capabilities: ["music.chart.tracks@1"],
      chart: {
        artworkUrl: mode.coverUrl || void 0,
        updateFrequency: mode.updateFrequency || mode.group || "场景电台"
      },
      extensions: {
        artworkUrl: mode.coverUrl || void 0,
        group: mode.group || "",
        ...mode.updateFrequency ? { chartId: id } : {},
        sceneId: id
      }
    };
  }

  // src/lyrics.js
  var MAX_LINES = 2e4;
  function parseTimedBody(content) {
    const rows = [];
    for (const rawLine of String(content || "").replace(/\r\n?/g, "\n").split("\n")) {
      const line = rawLine.trim();
      if (!line) continue;
      const header = /^\[(\d+),(\d+)\]([\s\S]*)$/.exec(line);
      if (!header) continue;
      const start = Number(header[1]);
      const duration = Number(header[2]);
      if (!Number.isFinite(start) || start < 0) continue;
      const words = [];
      const tag = /<(-?\d+),(-?\d+),(-?\d+)>([^<]*)/g;
      let match;
      while (match = tag.exec(header[3] || "")) {
        const offset = Number(match[1]);
        const length = Number(match[2]);
        const text4 = match[4] || "";
        if (!text4) continue;
        const wordStart = start + (Number.isFinite(offset) && offset > 0 ? offset : 0);
        words.push({
          startTimeMs: wordStart,
          endTimeMs: Number.isFinite(length) && length > 0 ? wordStart + length : 0,
          text: text4
        });
      }
      if (!words.length) {
        const text4 = String(header[3] || "").replace(/<[^>]*>/g, "").trim();
        if (!text4) continue;
        words.push({
          startTimeMs: start,
          endTimeMs: start + (Number.isFinite(duration) && duration > 0 ? duration : 1),
          text: text4
        });
      }
      let text3 = "";
      for (const word of words) text3 += word.text;
      text3 = text3.trim();
      if (!text3) continue;
      rows.push({
        startTimeMs: start,
        lineDurationMs: Number.isFinite(duration) && duration > 0 ? duration : 0,
        words,
        text: text3
      });
    }
    rows.sort((a, b) => a.startTimeMs - b.startTimeMs);
    const lines = [];
    for (let index = 0; index < rows.length && lines.length < MAX_LINES; index++) {
      const row = rows[index];
      const next = rows[index + 1];
      let lineEnd = row.lineDurationMs > 0 ? row.startTimeMs + row.lineDurationMs : row.startTimeMs + 5e3;
      if (next && next.startTimeMs > row.startTimeMs) lineEnd = next.startTimeMs;
      if (lineEnd <= row.startTimeMs) lineEnd = row.startTimeMs + 1;
      const words = [];
      for (let i = 0; i < row.words.length; i++) {
        const word = row.words[i];
        const nextWord = row.words[i + 1];
        let wordEnd = word.endTimeMs;
        if (!wordEnd || wordEnd <= word.startTimeMs) {
          wordEnd = nextWord && nextWord.startTimeMs > word.startTimeMs ? nextWord.startTimeMs : lineEnd;
        }
        if (wordEnd <= word.startTimeMs) wordEnd = word.startTimeMs + 1;
        words.push({
          startTimeMs: Math.max(0, Math.round(word.startTimeMs)),
          endTimeMs: Math.max(Math.round(word.startTimeMs) + 1, Math.round(wordEnd)),
          text: word.text
        });
      }
      lines.push({
        startTimeMs: Math.round(row.startTimeMs),
        endTimeMs: Math.max(Math.round(row.startTimeMs) + 1, Math.round(lineEnd)),
        text: row.text,
        words
      });
    }
    return lines;
  }
  function parseLyrics(content, track) {
    const source = String(content || "");
    const lines = parseTimedBody(source);
    if (lines.length) return { format: "crlyric", version: 1, track, offsetMs: 0, lines };
    const plainText = source.replace(/<[^>]*>/g, "").split(/\r?\n/).map((line) => line.trim()).filter(Boolean).join("\n");
    const document = { format: "crlyric", version: 1, track, offsetMs: 0, lines: [] };
    if (plainText) document.plainText = plainText.slice(0, 2e5);
    return document;
  }

  // src/gateway-config.js
  var GATEWAY_STORAGE_KEY = "soda.gateway";
  var MAX_GATEWAY_TOKEN_LENGTH = 512;
  var DEFAULT_GATEWAY_PORT = 8899;
  function isObject2(value) {
    return !!value && typeof value === "object" && !Array.isArray(value);
  }
  function normalizeGatewayBase(value) {
    const raw = String(value || "").trim().replace(/\/+$/, "");
    if (!raw) return "";
    try {
      const parsed = new URL(raw);
      if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return "";
      if (parsed.username || parsed.password || parsed.search || parsed.hash) return "";
      return (parsed.origin + parsed.pathname.replace(/\/+$/, "")).replace(/\/+$/, "");
    } catch (error) {
      return "";
    }
  }
  function normalizeGatewayPort(value) {
    if (value === void 0 || value === null) return 0;
    if (typeof value === "boolean") return null;
    const raw = typeof value === "string" ? value.trim() : value;
    if (raw === "") return 0;
    const port = Number(raw);
    if (!Number.isInteger(port) || port < 0 || port > 65535) return null;
    return port;
  }
  function isPrivateOrLocalHost(hostname) {
    const host = String(hostname || "").toLowerCase().replace(/^\[|\]$/g, "").replace(/\.+$/, "");
    if (!host) return false;
    if (host === "localhost" || host.endsWith(".local") || host.endsWith(".internal")) return true;
    if (host === "::1" || host === "::" || /^f[cd]/.test(host) || /^fe[89ab]/.test(host)) return true;
    if (/^127\./.test(host) || /^10\./.test(host) || /^192\.168\./.test(host)) return true;
    if (/^169\.254\./.test(host)) return true;
    if (/^172\.(1[6-9]|2\d|3[01])\./.test(host)) return true;
    return false;
  }
  function applyLanPort(gatewayUrl, gatewayPort, gatewayLan) {
    if (!gatewayLan || !gatewayUrl || !Number.isInteger(gatewayPort) || gatewayPort <= 0) {
      return gatewayUrl;
    }
    try {
      const parsed = new URL(gatewayUrl);
      if (!isPrivateOrLocalHost(parsed.hostname)) return gatewayUrl;
      parsed.port = String(gatewayPort);
      return (parsed.origin + parsed.pathname.replace(/\/+$/, "")).replace(/\/+$/, "");
    } catch (error) {
      return gatewayUrl;
    }
  }
  function pickConfigSource(raw) {
    if (!isObject2(raw)) return {};
    if (raw.gatewayUrl !== void 0 || raw.gatewayToken !== void 0 || raw.gatewayPort !== void 0 || raw.gatewayLan !== void 0) {
      return raw;
    }
    return isObject2(raw.config) ? raw.config : {};
  }
  function normalizeGatewaySettings(raw) {
    const source = pickConfigSource(raw);
    let gatewayPort = (() => {
      const port = normalizeGatewayPort(source.gatewayPort);
      return port === null ? 0 : port;
    })();
    const gatewayLan = source.gatewayLan === true;
    const gatewayBase = normalizeGatewayBase(source.gatewayUrl);
    if (gatewayBase) {
      try {
        const parsed = new URL(gatewayBase);
        if (parsed.port) gatewayPort = Number(parsed.port);
        else if (!gatewayPort) gatewayPort = DEFAULT_GATEWAY_PORT;
      } catch (error) {
      }
    }
    const gatewayUrl = applyLanPort(
      gatewayBase,
      gatewayPort,
      gatewayLan
    );
    const gatewayToken = typeof source.gatewayToken === "string" ? source.gatewayToken.trim() : "";
    return {
      gatewayUrl,
      gatewayToken,
      gatewayPort,
      gatewayLan,
      enabled: !!(gatewayUrl && gatewayToken)
    };
  }
  async function loadGatewaySettings(ctx) {
    let manifestConfig = {};
    try {
      if (ctx && ctx.config && typeof ctx.config.get === "function") {
        manifestConfig = await ctx.config.get();
      }
    } catch (error) {
      manifestConfig = {};
    }
    let saved = null;
    try {
      if (ctx && ctx.storage && typeof ctx.storage.get === "function") {
        saved = await ctx.storage.get(GATEWAY_STORAGE_KEY);
      }
    } catch (error) {
      saved = null;
    }
    return normalizeGatewaySettings({
      ...pickConfigSource(manifestConfig),
      ...isObject2(saved) ? saved : {}
    });
  }
  function validateGatewayInput(input) {
    const source = isObject2(input) ? input : {};
    const rawUrl = String(source.gatewayUrl || "").trim();
    const rawToken = String(source.gatewayToken || "").trim();
    const gatewayUrl = normalizeGatewayBase(rawUrl);
    if (rawUrl && !gatewayUrl) {
      throw new Error(
        "网关地址需要是有效的 http:// 或 https:// 地址，且不能包含账号信息、查询参数或片段"
      );
    }
    if (rawToken.length > MAX_GATEWAY_TOKEN_LENGTH) {
      throw new Error("访问令牌不能超过 " + MAX_GATEWAY_TOKEN_LENGTH + " 个字符");
    }
    if (/\s/.test(rawToken)) {
      throw new Error("访问令牌不能包含空白字符");
    }
    let gatewayPort = normalizeGatewayPort(source.gatewayPort);
    if (gatewayPort === null) {
      throw new Error("端口需要是 0 到 65535 之间的整数（0 表示不使用固定端口）");
    }
    if (!!gatewayUrl !== !!rawToken) {
      throw new Error(
        gatewayUrl ? "填写网关地址时还需要填写访问令牌" : "填写访问令牌时还需要填写网关地址"
      );
    }
    if (gatewayUrl) {
      const parsed = new URL(gatewayUrl);
      if (parsed.port) gatewayPort = Number(parsed.port);
      else if (!gatewayPort) gatewayPort = DEFAULT_GATEWAY_PORT;
    }
    const gatewayLan = source.gatewayLan === true;
    if (gatewayLan) {
      if (!gatewayUrl) {
        throw new Error("开启局域网访问时需要填写网关地址和访问令牌");
      }
    }
    return {
      gatewayUrl: applyLanPort(gatewayUrl, gatewayPort, gatewayLan),
      gatewayToken: rawToken,
      gatewayPort,
      gatewayLan
    };
  }

  // src/index.js
  var PROVIDER_ID = "qs";
  var ACCOUNT_ID = "qishui";
  var RADIO_REQUEST_COUNT = 20;
  var RADIO_QUEUE_CHUNK = 1e3;
  var MAX_PLAYLIST_PAGE_TRACKS = 1e3;
  function messageOf(error, fallback) {
    if (error instanceof QishuiError && error.message) return error.message;
    if (error && error.fault && error.fault.message) return String(error.fault.message);
    if (error && typeof error.message === "string" && error.message) return error.message;
    return fallback || "操作失败";
  }
  function diagnosticText(value, maxLength) {
    const text3 = String(value == null ? "" : value).replace(/https?:\/\/[^\s"'`<>]+/gi, "[url]").replace(/\bBearer\s+\S+/gi, "Bearer [token]").replace(/\b(token|access_token|gateway_token)=([^&\s]+)/gi, "$1=[redacted]").replace(/\s+/g, " ").trim();
    const limit = Number(maxLength) > 0 ? Math.floor(Number(maxLength)) : 240;
    return text3.length > limit ? text3.slice(0, limit) + "…" : text3;
  }
  var index_default = definePlugin(async (ctx) => {
    const client = createQishuiClient(ctx);
    const playlistCache = /* @__PURE__ */ new Map();
    const trackCache = /* @__PURE__ */ new Map();
    const radio = {
      active: false,
      ids: {},
      seen: {},
      order: [],
      prevId: "",
      pending: false,
      disposers: [],
      batches: 0,
      startedAt: 0,
      title: "",
      artist: "",
      reason: "",
      restore: null
    };
    await Promise.all(
      ["soda.sync.map", "soda.sync.state"].map(
        (key) => Promise.resolve(ctx.storage.delete(key)).catch(() => {
        })
      )
    );
    function logWarn(message, data) {
      try {
        ctx.log.warn(message, data || {});
      } catch (error) {
      }
    }
    function logInfo(message, data) {
      try {
        ctx.log.info(message, data || {});
      } catch (error) {
      }
    }
    async function ensurePermission(key, operation) {
      if (!ctx.permissions) return true;
      try {
        const result = await ctx.permissions.query({ key });
        if (result && result.status === "granted") return true;
        if (result && result.status === "prompt" && typeof ctx.permissions.request === "function") {
          const granted = await ctx.permissions.request({
            key,
            intent: operation && operation.userIntent
          });
          return !!(granted && granted.status === "granted");
        }
      } catch (error) {
        logWarn("申请插件权限失败", { key, message: messageOf(error, "") });
      }
      return false;
    }
    function toPlaylistEntity(raw) {
      const isLiked = Number(raw.base_info && raw.base_info.type) === 1;
      try {
        const entity = playlistEntity(ctx.plugin.id, PROVIDER_ID, raw, {
          liked: isLiked,
          kind: isLiked ? "liked" : raw.isOwned ? "owned" : "collected"
        });
        const data = entity.ref.data || {};
        playlistCache.set(String(entity.ref.id), data);
        if (playlistCache.size > 500) {
          const oldest = playlistCache.keys().next().value;
          if (oldest !== void 0) playlistCache.delete(oldest);
        }
        return entity;
      } catch (error) {
        logWarn("跳过无法识别的汽水歌单", { message: messageOf(error, "") });
        return null;
      }
    }
    async function loadPlaylists(current, operation) {
      if (!await ensurePermission("network", operation)) {
        throw new Error("需要联网权限才能读取汽水音乐歌单，请在插件权限中允许联网");
      }
      const rawPlaylists = await client.userPlaylists(operation);
      const ordered = rawPlaylists.slice().sort((a, b) => {
        const rank = (item) => Number(item.base_info && item.base_info.type) === 1 ? 0 : item.isOwned ? 1 : 2;
        return rank(a) - rank(b);
      });
      const items = [];
      for (const raw of ordered) {
        const entity = toPlaylistEntity(raw);
        if (entity) items.push(entity);
      }
      return { current, items };
    }
    function toDisplayTrack(raw) {
      const entity = trackEntity(ctx.plugin.id, PROVIDER_ID, raw);
      entity.playable = true;
      entity.capabilities = ["music.resolve@1", "music.lyrics@1"];
      const id = String(entity.ref.id);
      trackCache.set(id, entity);
      if (trackCache.size > 1e3) {
        const oldest = trackCache.keys().next().value;
        if (oldest !== void 0) trackCache.delete(oldest);
      }
      return entity;
    }
    function playbackFailure(code, message) {
      const fault = { code, message };
      if (ctx.playback && typeof ctx.playback.failure === "function") {
        return ctx.playback.failure(fault);
      }
      return { ok: false, error: fault };
    }
    function parseResponseData(response) {
      let data = response && response.data !== void 0 ? response.data : response && response.body !== void 0 ? response.body : response;
      if (typeof data === "string") {
        try {
          data = JSON.parse(data);
        } catch (error) {
          data = null;
        }
      }
      return data;
    }
    function serviceFailure(status, data) {
      const fault = data && data.error && typeof data.error === "object" ? data.error : {};
      const serviceCode = String(fault.code || "");
      let code = "NETWORK_ERROR";
      if (serviceCode === "COOKIE_MISSING" || serviceCode === "COOKIE_READ" || status === 401) {
        code = "AUTH_REQUIRED";
      } else if (serviceCode === "PREVIEW_ONLY" || serviceCode === "NO_FULL_AUDIO" || serviceCode === "SIGNER_LOAD" || serviceCode === "SIGNER_INIT" || serviceCode === "SIGNER_MISSING" || serviceCode === "DEVICE_MISSING" || serviceCode === "DEVICE_READ" || status === 403 || status === 413) {
        code = "UNSUPPORTED";
      } else if (status === 404) {
        code = "NOT_FOUND";
      }
      return {
        code,
        message: typeof fault.message === "string" && fault.message ? fault.message : "无法取得完整歌曲"
      };
    }
    async function providerSearch(request, operation) {
      const query = String(request && request.query || "").trim();
      if (!query) return { items: [] };
      if (!await ensurePermission("network", operation)) {
        throw new Error("需要联网权限才能搜索汽水音乐");
      }
      const limit = Math.max(1, Math.min(100, Number(request.limit) || 20));
      const cursor = Number(request.cursor || 0);
      const offset = Number.isSafeInteger(cursor) && cursor > 0 ? cursor : 0;
      const result = await client.searchTracks(query, limit, offset, operation);
      const items = [];
      for (const raw of result.items) {
        try {
          items.push(toDisplayTrack(raw));
        } catch (error) {
          logWarn("跳过无法识别的汽水搜索曲目", { message: messageOf(error, "") });
        }
      }
      const page = { items };
      if (result.hasMore && result.nextOffset !== void 0) page.nextCursor = String(result.nextOffset);
      return page;
    }
    function normalizeQuality(quality) {
      const value = String(quality || "");
      if (value === "flac" || value === "lossless") return "flac";
      if (value === "128k") return "128k";
      return "320k";
    }
    async function readGatewayConfig() {
      try {
        const settings = await loadGatewaySettings(ctx);
        return {
          url: settings.gatewayUrl,
          token: settings.gatewayToken,
          port: settings.gatewayPort,
          lan: settings.gatewayLan === true
        };
      } catch (error) {
        logWarn("读取电脑网关配置失败", { message: messageOf(error, "") });
        return { url: "", token: "", port: 0, lan: false };
      }
    }
    async function readLocalServiceHealth(operation) {
      const base = ctx.server && typeof ctx.server.url === "string" ? ctx.server.url : "";
      if (!/^http:\/\/127\.0\.0\.1:\d+$/.test(base)) return null;
      try {
        const gateway = await readGatewayConfig();
        const response = await ctx.http.request({
          url: base + "/health",
          method: "GET",
          headers: { accept: "application/json", ...gatewayAuthHeaders(gateway.token) },
          timeoutMs: 3e3,
          permissionKey: "network",
          operation
        });
        const data = parseResponseData(response);
        if (!data || data.ok !== true) return null;
        return data;
      } catch (error) {
        return null;
      }
    }
    async function gatewaySettingsState(operation) {
      const settings = await readGatewayConfig();
      const serverPort = ctx.server && typeof ctx.server.port === "number" && ctx.server.port > 0 ? ctx.server.port : 0;
      const health = serverPort > 0 ? await readLocalServiceHealth(operation) : null;
      return {
        settings: {
          gatewayUrl: settings.url,
          gatewayToken: settings.token,
          gatewayPort: settings.port,
          gatewayLan: settings.lan === true
        },
        enabled: !!(settings.url && settings.token),
        serverPort,
        serverRunning: serverPort > 0,
        configuredPort: health && Number(health.configuredPort) > 0 ? Number(health.configuredPort) : settings.port,
        portFallback: !!(health && health.portFallback),
        lanBinding: !!(health && health.lan === true),
        lanUrls: health && Array.isArray(health.lanUrls) ? health.lanUrls.filter((value) => typeof value === "string") : [],
        lanError: health && typeof health.lanError === "string" ? health.lanError : ""
      };
    }
    async function saveGatewaySettings(input, operation) {
      const settings = validateGatewayInput(input);
      if (settings.gatewayLan) {
        if (!await ensurePermission("lan-playback", operation)) {
          throw new Error(
            "需要允许「局域网访问」权限（network.serve.lan）才能在局域网内使用，请在插件权限中开启后重试"
          );
        }
      }
      if (!ctx.storage || typeof ctx.storage.set !== "function") {
        throw new Error("当前环境不支持保存插件设置");
      }
      await ctx.storage.set(GATEWAY_STORAGE_KEY, settings);
      const state = await gatewaySettingsState(operation);
      try {
        if (ctx.ui && ctx.ui.views && typeof ctx.ui.views.setState === "function") {
          await ctx.ui.views.setState("settings", state);
        }
      } catch (error) {
      }
      return state;
    }
    async function gatewaySettingsGet(_input, operation) {
      return gatewaySettingsState(operation);
    }
    async function gatewaySettingsSave(input, operation) {
      return saveGatewaySettings(input || {}, operation);
    }
    async function gatewaySettingsReset(_input, operation) {
      return saveGatewaySettings(
        { gatewayUrl: "", gatewayToken: "", gatewayPort: 0, gatewayLan: false },
        operation
      );
    }
    function gatewayAuthHeaders(token) {
      return token ? { authorization: "Bearer " + token } : {};
    }
    async function playbackServiceGet(pathWithQuery, operation, timeoutMs) {
      const base = ctx.server && typeof ctx.server.url === "string" ? ctx.server.url : "";
      if (!/^http:\/\/127\.0\.0\.1:\d+$/.test(base)) {
        return {
          ok: false,
          fault: {
            code: "UNSUPPORTED",
            message: "当前环境不支持内置完整播放服务：手机版暂不支持；桌面版请在插件管理中允许「完全信任」并重新启用插件"
          }
        };
      }
      if (!await ensurePermission("network", operation)) {
        return {
          ok: false,
          fault: { code: "PERMISSION_DENIED", message: "需要联网权限才能访问本机播放服务" }
        };
      }
      if (!await ensurePermission("playback-service", operation)) {
        return {
          ok: false,
          fault: { code: "PERMISSION_DENIED", message: "需要允许访问本机播放服务，才能播放汽水音乐歌曲" }
        };
      }
      const gateway = await readGatewayConfig();
      let response;
      try {
        response = await ctx.http.request({
          url: base + pathWithQuery,
          method: "GET",
          headers: { accept: "application/json", ...gatewayAuthHeaders(gateway.token) },
          timeoutMs: timeoutMs || 12e4,
          // 宿主的 http.request 桥接始终按 network.request 校验 permissionKey；
          // 访问 127.0.0.1 时宿主还会额外检查已授权的 network.private。
          permissionKey: "network",
          operation
        });
      } catch (error) {
        if (operation && operation.signal && operation.signal.aborted || error && error.name === "AbortError") {
          return { ok: false, fault: { code: "CANCELLED", message: "已取消" } };
        }
        const detail = messageOf(error, "");
        if (detail && detail.includes("权限")) {
          return { ok: false, fault: { code: "PERMISSION_DENIED", message: detail } };
        }
        return {
          ok: false,
          fault: {
            code: "NETWORK_ERROR",
            message: "无法连接插件内置播放服务，请重新启用插件或重启澜音后重试"
          }
        };
      }
      const data = parseResponseData(response);
      const status = Number(response && response.status) || 0;
      if (!data || typeof data !== "object") {
        return {
          ok: false,
          fault: { code: "NETWORK_ERROR", message: "本机播放服务返回了无法识别的响应" }
        };
      }
      if (data.ok !== true) {
        return { ok: false, fault: serviceFailure(status || 502, data) };
      }
      return { ok: true, data, base };
    }
    async function gatewayResolve(trackId, requestedQuality, operation) {
      const gateway = await readGatewayConfig();
      if (!gateway.url || !gateway.token) {
        logWarn("电脑网关未配置", { hasUrl: !!gateway.url, hasToken: !!gateway.token });
        return {
          ok: false,
          fault: {
            code: "UNSUPPORTED",
            message: "当前环境不支持内置完整播放服务：手机端请在插件配置中填写电脑网关地址和访问令牌并保持电脑端插件运行；桌面版请在插件管理中允许「完全信任」并重新启用插件"
          }
        };
      }
      if (!await ensurePermission("network", operation)) {
        logWarn("电脑网关缺少联网权限", { id: trackId });
        return {
          ok: false,
          fault: { code: "PERMISSION_DENIED", message: "需要联网权限才能通过电脑网关播放汽水音乐歌曲" }
        };
      }
      const scheme = (() => {
        try {
          return new URL(gateway.url).protocol === "https:" ? "https" : "http";
        } catch (error) {
          return "invalid";
        }
      })();
      const startedAt = Date.now();
      logInfo("电脑网关解析开始", { id: trackId, quality: requestedQuality, scheme });
      let response;
      try {
        response = await ctx.http.request({
          url: gateway.url + "/resolve?id=" + encodeURIComponent(trackId) + "&quality=" + encodeURIComponent(requestedQuality) + "&gateway=1",
          method: "GET",
          headers: { accept: "application/json", ...gatewayAuthHeaders(gateway.token) },
          timeoutMs: 12e4,
          permissionKey: "network",
          operation
        });
      } catch (error) {
        if (operation && operation.signal && operation.signal.aborted || error && error.name === "AbortError") {
          logWarn("电脑网关解析已取消", { id: trackId, quality: requestedQuality });
          return { ok: false, fault: { code: "CANCELLED", message: "已取消" } };
        }
        const detail = diagnosticText(messageOf(error, ""));
        logWarn("电脑网关请求失败", {
          id: trackId,
          quality: requestedQuality,
          scheme,
          detail: detail || "unknown"
        });
        if (detail && detail.includes("权限")) {
          return { ok: false, fault: { code: "PERMISSION_DENIED", message: detail } };
        }
        return {
          ok: false,
          fault: {
            code: "NETWORK_ERROR",
            message: detail ? "无法连接电脑网关：" + detail + "。请检查网关地址、网络或手机宿主的局域网访问限制" : "无法连接电脑网关，请检查网关地址、HTTPS 隧道和网络后重试"
          }
        };
      }
      const data = parseResponseData(response);
      const status = Number(response && response.status) || 0;
      if (!data || typeof data !== "object") {
        logWarn("电脑网关响应无法解析", { id: trackId, status });
        return {
          ok: false,
          fault: {
            code: "NETWORK_ERROR",
            message: "电脑网关返回了无法识别的响应" + (status ? "（HTTP " + status + "）" : "")
          }
        };
      }
      if (data.ok !== true) {
        logWarn("电脑网关返回失败", {
          id: trackId,
          status,
          code: data.error && data.error.code ? String(data.error.code) : "unknown",
          message: diagnosticText(data.error && data.error.message ? data.error.message : "", 180)
        });
        return { ok: false, fault: serviceFailure(status || 502, data) };
      }
      const url = typeof data.url === "string" ? data.url : "";
      if (!url.startsWith(gateway.url + "/stream/")) {
        logWarn("电脑网关返回地址不匹配", { id: trackId, status, scheme });
        return { ok: false, fault: { code: "NETWORK_ERROR", message: "电脑网关返回了无效的播放地址" } };
      }
      logInfo("电脑网关解析成功", {
        id: trackId,
        quality: requestedQuality,
        scheme,
        elapsedMs: Date.now() - startedAt
      });
      return { ok: true, url };
    }
    async function gatewayServiceGet(pathWithQuery, operation, timeoutMs) {
      const pathOnly = String(pathWithQuery || "").split("?")[0];
      const gateway = await readGatewayConfig();
      if (!gateway.url || !gateway.token) {
        logWarn("电脑网关未配置", { path: pathOnly, hasUrl: !!gateway.url, hasToken: !!gateway.token });
        return {
          ok: false,
          fault: {
            code: "UNSUPPORTED",
            message: "手机端请在插件配置中填写电脑网关地址和访问令牌并保持电脑端插件运行"
          }
        };
      }
      if (!await ensurePermission("network", operation)) {
        logWarn("电脑网关缺少联网权限", { path: pathOnly });
        return {
          ok: false,
          fault: { code: "PERMISSION_DENIED", message: "需要联网权限才能通过电脑网关读取数据" }
        };
      }
      const scheme = (() => {
        try {
          return new URL(gateway.url).protocol === "https:" ? "https" : "http";
        } catch (error) {
          return "invalid";
        }
      })();
      const startedAt = Date.now();
      logInfo("电脑网关请求开始", { path: pathOnly, scheme });
      let response;
      try {
        response = await ctx.http.request({
          url: gateway.url + pathWithQuery,
          method: "GET",
          headers: { accept: "application/json", ...gatewayAuthHeaders(gateway.token) },
          timeoutMs: timeoutMs || 6e4,
          permissionKey: "network",
          operation
        });
      } catch (error) {
        if (operation && operation.signal && operation.signal.aborted || error && error.name === "AbortError") {
          logWarn("电脑网关请求已取消", { path: pathOnly });
          return { ok: false, fault: { code: "CANCELLED", message: "已取消" } };
        }
        const detail = diagnosticText(messageOf(error, ""));
        logWarn("电脑网关请求失败", { path: pathOnly, scheme, detail: detail || "unknown" });
        if (detail && detail.includes("权限")) {
          return { ok: false, fault: { code: "PERMISSION_DENIED", message: detail } };
        }
        return {
          ok: false,
          fault: {
            code: "NETWORK_ERROR",
            message: detail ? "无法连接电脑网关：" + detail + "。请检查网关地址、网络或手机宿主的局域网访问限制" : "无法连接电脑网关，请检查网关地址、HTTPS 隧道和网络后重试"
          }
        };
      }
      const data = parseResponseData(response);
      const status = Number(response && response.status) || 0;
      if (!data || typeof data !== "object") {
        logWarn("电脑网关响应无法解析", { path: pathOnly, status });
        return {
          ok: false,
          fault: {
            code: "NETWORK_ERROR",
            message: "电脑网关返回了无法识别的响应" + (status ? "（HTTP " + status + "）" : "")
          }
        };
      }
      if (data.ok !== true) {
        logWarn("电脑网关返回失败", {
          path: pathOnly,
          status,
          code: data.error && data.error.code ? String(data.error.code) : "unknown",
          message: diagnosticText(data.error && data.error.message ? data.error.message : "", 180)
        });
        return { ok: false, fault: serviceFailure(status || 502, data) };
      }
      logInfo("电脑网关请求成功", {
        path: pathOnly,
        scheme,
        elapsedMs: Date.now() - startedAt
      });
      return { ok: true, data, base: gateway.url };
    }
    async function providerResolve(resource, quality, operation) {
      const id = String(resource && resource.id || "");
      if (!/^\d{1,30}$/.test(id)) {
        return playbackFailure("NOT_FOUND", "汽水音乐曲目 ID 无效");
      }
      const localBase = ctx.server && typeof ctx.server.url === "string" ? ctx.server.url : "";
      if (!/^http:\/\/127\.0\.0\.1:\d+$/.test(localBase)) {
        const gatewayResult = await gatewayResolve(id, normalizeQuality(quality), operation);
        if (!gatewayResult.ok) return playbackFailure(gatewayResult.fault.code, gatewayResult.fault.message);
        return { ok: true, url: gatewayResult.url };
      }
      const result = await playbackServiceGet(
        "/resolve?id=" + encodeURIComponent(id) + "&quality=" + encodeURIComponent(normalizeQuality(quality)),
        operation,
        12e4
      );
      if (!result.ok) return playbackFailure(result.fault.code, result.fault.message);
      const data = result.data;
      const url = typeof data.url === "string" ? data.url : "";
      const gateway = await readGatewayConfig();
      const allowedBases = [result.base];
      if (gateway.url) allowedBases.push(gateway.url);
      if (!allowedBases.some((base) => url.startsWith(base + "/stream/"))) {
        return playbackFailure("NETWORK_ERROR", "本机播放服务返回了无效的播放地址");
      }
      return { ok: true, url };
    }
    async function providerLyrics(resource, operation) {
      const id = String(resource && resource.id || "");
      const ref = {
        pluginId: ctx.plugin.id,
        providerId: PROVIDER_ID,
        kind: "track",
        id,
        scope: "provider"
      };
      const empty = { format: "crlyric", version: 1, track: ref, offsetMs: 0, lines: [] };
      if (!/^\d{1,30}$/.test(id)) return empty;
      try {
        if (!await ensurePermission("network", operation)) return empty;
        const body = await client.h5Track(id, operation);
        const content = body && body.lyric && body.lyric.content;
        if (!content) return empty;
        return parseLyrics(content, ref);
      } catch (error) {
        logWarn("读取汽水歌词失败", { message: messageOf(error, "") });
        return empty;
      }
    }
    async function providerPlaylistsGet(resource, cursor, operation) {
      const id = String(resource && resource.id || "");
      if (!/^\d{1,30}$/.test(id)) throw new Error("汽水音乐歌单 ID 无效");
      if (!await ensurePermission("network", operation)) {
        throw new Error("需要联网权限才能读取汽水音乐歌单");
      }
      const cached = playlistCache.get(id) || {};
      const data = resource && resource.data && typeof resource.data === "object" ? resource.data : {};
      const meta = { ...cached, ...data };
      if (meta.discover !== true) {
        const current = await client.account();
        if (!current) throw new Error("请先登录汽水音乐账号");
      }
      const token = typeof cursor === "string" && cursor && cursor !== "0" ? cursor : void 0;
      const items = [];
      const seenTrackIds = /* @__PURE__ */ new Set();
      let collectionRaw = null;
      let nextToken = token && token.startsWith("s:") ? void 0 : token;
      let nextCursor;
      let pages = 0;
      while (pages < 20 && items.length < MAX_PLAYLIST_PAGE_TRACKS) {
        const startedCursor = nextToken;
        const result = await client.pcPlaylistTracks(id, nextToken, 100, operation);
        pages++;
        if (!collectionRaw && result.collection) collectionRaw = result.collection;
        for (const raw of result.tracks || []) {
          let entity;
          try {
            entity = toDisplayTrack(raw);
          } catch (error) {
            logWarn("跳过无法识别的汽水曲目", { message: messageOf(error, "") });
            continue;
          }
          const trackId = String(entity.ref.id);
          if (seenTrackIds.has(trackId)) continue;
          seenTrackIds.add(trackId);
          items.push(entity);
        }
        nextCursor = result.nextCursor;
        if (!nextCursor) break;
        if (items.length >= MAX_PLAYLIST_PAGE_TRACKS) break;
        if (result.nextCursor === startedCursor) {
          nextCursor = void 0;
          break;
        }
        nextToken = result.nextCursor;
      }
      let pageMeta = null;
      if (collectionRaw) {
        try {
          pageMeta = playlistData(collectionRaw, { liked: meta.isLiked === true });
        } catch (error) {
          pageMeta = null;
        }
      }
      const name = String(pageMeta && pageMeta.name || meta.name || "未命名歌单");
      const cover = String(pageMeta && pageMeta.pic || meta.pic || "");
      const author = String(pageMeta && pageMeta.author || meta.author || "");
      const trackCount = Number(pageMeta && pageMeta.trackCount || meta.trackCount || 0) || 0;
      const resolvedTrackCount = !token && !nextCursor ? items.length : Math.max(trackCount, items.length);
      const page = { items };
      if (nextCursor) page.nextCursor = nextCursor;
      if (resolvedTrackCount > 0) page.totalEstimate = resolvedTrackCount;
      page.name = name;
      page.playlist = {
        trackCount: resolvedTrackCount || void 0,
        description: String(pageMeta && pageMeta.description || meta.description || "") || void 0,
        author: author || void 0,
        artworkUrl: cover || void 0
      };
      return page;
    }
    async function providerChartsList(_operation) {
      const charts = await client.discoverCharts();
      return {
        items: charts.map((chart) => chartEntity(ctx.plugin.id, PROVIDER_ID, chart))
      };
    }
    async function providerChartTracks(resource, _cursor, operation) {
      const id = String(resource && resource.id || "");
      if (!/^\d{1,30}$/.test(id)) throw new Error("汽水音乐榜单 ID 无效");
      if (!await ensurePermission("network", operation)) {
        throw new Error("需要联网权限才能读取汽水音乐排行榜");
      }
      const result = await client.discoverChartTracks(id, operation);
      const items = [];
      for (const raw of result.tracks || []) {
        try {
          items.push(toDisplayTrack(raw));
        } catch (error) {
          logWarn("跳过无法识别的汽水榜单曲目", { message: messageOf(error, "") });
        }
      }
      const page = { items, totalEstimate: items.length };
      return page;
    }
    async function providerPlaylistsCategories(_operation) {
      const categories = await client.discoverPlaylistCategories();
      return {
        items: categories.map((category) => ({
          ref: {
            pluginId: ctx.plugin.id,
            providerId: PROVIDER_ID,
            kind: "playlist-category",
            id: String(category.id),
            data: {
              name: category.name,
              group: category.group,
              categoryId: String(category.id),
              hot: category.hot === true
            }
          },
          title: category.name,
          subtitle: category.group,
          capabilities: ["music.playlist.list@1"],
          extensions: {
            group: category.group,
            hot: category.hot === true
          }
        }))
      };
    }
    async function providerPlaylistsList(resource, _cursor, operation) {
      const id = String(resource && resource.id || "hot");
      if (!await ensurePermission("network", operation)) {
        throw new Error("需要联网权限才能读取汽水音乐歌单");
      }
      const rawPlaylists = await client.discoverCategoryPlaylists(id, operation);
      const items = [];
      for (const raw of rawPlaylists) {
        try {
          const entity = playlistEntity(ctx.plugin.id, PROVIDER_ID, raw, { kind: "discover" });
          entity.ref.data = {
            ...entity.ref.data || {},
            discover: true,
            categoryId: id
          };
          items.push(entity);
        } catch (error) {
          logWarn("跳过无法识别的汽水推荐歌单", { message: messageOf(error, "") });
        }
      }
      return { items, totalEstimate: items.length };
    }
    function songTrackId(song) {
      const ref = song && (song.pluginResource || song.plugin_resource) || null;
      const candidates = [
        ref && ref.id,
        ref && ref.data && ref.data.id,
        song && song.songmid,
        song && song.id
      ];
      for (const value of candidates) {
        if (value === void 0 || value === null || value === "") continue;
        const id = String(value);
        if (/^\d{1,30}$/.test(id)) return id;
      }
      return "";
    }
    async function loadCommentPage(sort, input, operation) {
      const id = songTrackId(input && input.song);
      if (!id) return { comments: [], total: 0, maxPage: 0 };
      const page = Math.max(1, Math.min(1e3, Number(input && input.page) || 1));
      const limit = Math.max(1, Math.min(30, Number(input && input.limit) || 20));
      const path = "/comments?id=" + encodeURIComponent(id) + "&sort=" + (sort === "new" ? "new" : "hot") + "&page=" + page + "&limit=" + limit;
      const localBase = ctx.server && typeof ctx.server.url === "string" ? ctx.server.url : "";
      let result = null;
      if (/^http:\/\/127\.0\.0\.1:\d+$/.test(localBase)) {
        result = await playbackServiceGet(path, operation, 6e4);
      }
      if (!result) {
        const gateway = await readGatewayConfig();
        if (!gateway.url || !gateway.token) {
          throw new Error("手机端请在插件配置中填写电脑网关地址和访问令牌后读取评论");
        }
        result = await gatewayServiceGet(path, operation, 6e4);
      } else if (!result.ok && result.fault.code === "UNSUPPORTED") {
        const gateway = await readGatewayConfig();
        if (gateway.url && gateway.token) {
          result = await gatewayServiceGet(path, operation, 6e4);
        }
      }
      if (!result.ok) throw new Error(result.fault.message || "读取评论失败");
      const data = result.data;
      return {
        comments: Array.isArray(data.comments) ? data.comments : [],
        total: Math.max(0, Number(data.total) || 0),
        maxPage: Math.max(0, Number(data.maxPage) || 0)
      };
    }
    function radioCall() {
      return {
        permissionKey: "playback",
        operation: {
          id: "soda-radio-" + Date.now().toString(36) + "-" + Math.floor(Math.random() * 1e6).toString(36),
          deadlineAt: Date.now() + 36e5,
          signal: new AbortController().signal
        }
      };
    }
    function radioEventCall() {
      const call = radioCall();
      call.permissionKey = "playback-read";
      return call;
    }
    function pushRecommendState(payload) {
      if (!ctx.ui || !ctx.ui.views || typeof ctx.ui.views.setState !== "function") return;
      try {
        Promise.resolve(ctx.ui.views.setState("recommend", payload)).catch(() => {
        });
      } catch (error) {
      }
    }
    function radioSnapshot() {
      return {
        active: !!radio.active,
        count: radio.order.length,
        batches: radio.batches,
        title: radio.title || "",
        artist: radio.artist || "",
        startedAt: radio.startedAt || 0,
        reason: radio.reason || ""
      };
    }
    function publishRadio() {
      pushRecommendState({ radio: radioSnapshot() });
      return Promise.resolve();
    }
    function resetRadio() {
      radio.active = false;
      radio.ids = {};
      radio.order = [];
      radio.prevId = "";
      radio.pending = false;
      radio.startedAt = 0;
      radio.title = "";
      radio.artist = "";
      radio.batches = 0;
      for (const dispose of radio.disposers) {
        try {
          dispose();
        } catch (error) {
        }
      }
      radio.disposers = [];
    }
    function captureRadioRestore(operation) {
      const snapshot = {
        items: [],
        currentIndex: 0,
        playingRef: null,
        positionMs: 0,
        status: "idle",
        repeat: "off",
        shuffle: false
      };
      const call = { permissionKey: "playback-read", operation };
      const readQueue = ctx.queue && typeof ctx.queue.get === "function" ? Promise.resolve(ctx.queue.get(call)).then(
        (state) => {
          if (state && Array.isArray(state.items)) {
            snapshot.items = state.items;
            snapshot.currentIndex = Number(state.currentIndex) || 0;
          }
        },
        (error) => {
          logWarn("读取当前播放队列失败，退出电台后无法还原队列", {
            message: messageOf(error, "")
          });
        }
      ) : Promise.resolve();
      return readQueue.then(() => {
        if (!ctx.player || typeof ctx.player.getState !== "function") return snapshot;
        return Promise.resolve(ctx.player.getState(call)).then(
          (state) => {
            if (!state) return snapshot;
            snapshot.status = String(state.status || "idle");
            snapshot.positionMs = Number(state.positionMs) || 0;
            snapshot.playingRef = state.track && state.track.ref ? state.track.ref : null;
            snapshot.repeat = state.repeat === "one" || state.repeat === "all" ? state.repeat : "off";
            snapshot.shuffle = !!state.shuffle;
            return snapshot;
          },
          () => snapshot
        );
      });
    }
    function snapshotPlaybackMode(snapshot) {
      if (!snapshot) return null;
      const mode = {};
      if (snapshot.repeat) mode.repeat = snapshot.repeat;
      if (typeof snapshot.shuffle === "boolean") mode.shuffle = snapshot.shuffle;
      if (!mode.repeat && typeof mode.shuffle !== "boolean") return null;
      return mode;
    }
    function setPlaybackMode(mode, call) {
      if (!mode || !ctx.player || typeof ctx.player.setMode !== "function") return Promise.resolve(false);
      return Promise.resolve(ctx.player.setMode(mode, call)).then(
        () => true,
        (error) => {
          logWarn("设置播放模式失败", { message: messageOf(error, "") });
          return false;
        }
      );
    }
    function readPlaybackMode(mode, call) {
      if (!mode || !ctx.player || typeof ctx.player.getState !== "function") return Promise.resolve(null);
      const readCall = { permissionKey: "playback-read", operation: call.operation };
      return Promise.resolve(ctx.player.getState(readCall)).then(
        (state) => {
          if (!state) return null;
          if (mode.repeat && state.repeat !== mode.repeat) return false;
          if (typeof mode.shuffle === "boolean" && !!state.shuffle !== mode.shuffle) return false;
          return true;
        },
        () => null
      );
    }
    function applyPlaybackMode(mode, call) {
      if (!mode) return Promise.resolve(false);
      return setPlaybackMode(mode, call).then(
        (applied) => readPlaybackMode(mode, call).then((ok) => {
          if (ok === true) return true;
          if (ok !== false) return applied !== false;
          return setPlaybackMode(mode, call).then(
            (reapplied) => readPlaybackMode(mode, call).then((again) => again === null ? reapplied : again)
          );
        })
      );
    }
    function restoreRadioModeOnly(snapshot) {
      const mode = snapshotPlaybackMode(snapshot);
      if (!mode) return Promise.resolve(false);
      return applyPlaybackMode(mode, radioCall());
    }
    function restoreQueueItems(items, call) {
      let chain = Promise.resolve();
      for (let offset = 0; offset < items.length; offset += RADIO_QUEUE_CHUNK) {
        const chunk = items.slice(offset, offset + RADIO_QUEUE_CHUNK);
        const first = offset === 0;
        chain = chain.then(() => first ? ctx.queue.replace(chunk, call) : ctx.queue.append(chunk, call));
      }
      return chain;
    }
    function restoreRadioQueue(snapshot) {
      if (!snapshot) return Promise.resolve({ queueRestored: false, modeRestored: false });
      const call = radioCall();
      const items = Array.isArray(snapshot.items) ? snapshot.items : [];
      let queueRestored = false;
      const mode = snapshotPlaybackMode(snapshot);
      let chain = Promise.resolve();
      if (items.length) {
        chain = restoreQueueItems(items, call).then(
          () => {
            queueRestored = true;
          },
          (error) => {
            logWarn("还原播放队列失败", {
              message: messageOf(error, ""),
              tracks: items.length
            });
          }
        );
      }
      return chain.then(() => mode ? setPlaybackMode(mode, call) : false).then((applied) => {
        if (!snapshot.playingRef || !ctx.player || typeof ctx.player.play !== "function") return applied;
        return Promise.resolve(ctx.player.play(snapshot.playingRef, call)).then(() => {
          if (snapshot.positionMs > 1e3 && typeof ctx.player.seek === "function") {
            return ctx.player.seek(snapshot.positionMs, call);
          }
          return null;
        }).then(() => {
          if (snapshot.status !== "playing" && typeof ctx.player.pause === "function") {
            return ctx.player.pause(call);
          }
          return null;
        }).catch((error) => {
          logWarn("还原原来播放的歌曲失败", { message: messageOf(error, "") });
        }).then(() => applied);
      }).then((applied) => {
        if (!mode) return { queueRestored, modeRestored: false };
        return readPlaybackMode(mode, call).then((ok) => {
          if (ok === true) return { queueRestored, modeRestored: true };
          if (ok === null) return { queueRestored, modeRestored: applied !== false };
          return applyPlaybackMode(mode, call).then((restored) => ({
            queueRestored,
            modeRestored: restored
          }));
        });
      });
    }
    function stopRadio(reason, restore) {
      const wasActive = !!radio.active;
      const snapshot = radio.restore;
      resetRadio();
      if (wasActive) radio.reason = String(reason || "stop");
      radio.restore = null;
      if (!wasActive || !snapshot) {
        return publishRadio().then(() => ({
          restored: false,
          queueRestored: false,
          modeRestored: false
        }));
      }
      if (!restore) {
        if (String(reason) === "restart") {
          return publishRadio().then(() => ({
            restored: false,
            queueRestored: false,
            modeRestored: false
          }));
        }
        return restoreRadioModeOnly(snapshot).then(
          (modeRestored) => publishRadio().then(() => ({
            restored: false,
            queueRestored: false,
            modeRestored: !!modeRestored
          })),
          () => publishRadio().then(() => ({
            restored: false,
            queueRestored: false,
            modeRestored: false
          }))
        );
      }
      return restoreRadioQueue(snapshot).then(
        (result) => publishRadio().then(() => ({
          restored: !!result.queueRestored,
          queueRestored: !!result.queueRestored,
          modeRestored: !!result.modeRestored
        }))
      );
    }
    function radioKey(ref) {
      return ref && ref.providerId === PROVIDER_ID && ref.id ? PROVIDER_ID + ":" + String(ref.id) : "";
    }
    async function fetchRadioEntities(operation, retried) {
      const result = await playbackServiceGet(
        "/feed?count=" + encodeURIComponent(String(RADIO_REQUEST_COUNT)),
        operation,
        6e4
      );
      if (!result.ok) throw new Error(result.fault.message || "读取私人推荐失败");
      const list = result.data.tracks || [];
      const entities = [];
      for (const raw of list) {
        let entity = null;
        try {
          entity = toDisplayTrack(raw);
        } catch (error) {
          logWarn("跳过无法识别的推荐曲目", { message: messageOf(error, "") });
        }
        if (!entity) continue;
        const key = radioKey(entity.ref);
        if (!key || radio.seen[key]) continue;
        radio.seen[key] = true;
        entities.push(entity);
      }
      if (!entities.length && !retried && list.length) {
        radio.seen = {};
        return fetchRadioEntities(operation, true);
      }
      return entities;
    }
    function applySequentialMode(call) {
      if (!ctx.player || typeof ctx.player.setMode !== "function") return Promise.resolve();
      return Promise.resolve(ctx.player.setMode({ repeat: "off", shuffle: false }, call)).catch((error) => {
        logWarn("切换顺序播放失败", { message: messageOf(error, "") });
      });
    }
    function appendRadioBatch() {
      if (!radio.active || radio.pending) return;
      radio.pending = true;
      const call = radioCall();
      fetchRadioEntities(call.operation, false).then((entities) => {
        if (!entities.length) throw new Error("汽水音乐没有返回新的推荐歌曲");
        for (const entity of entities) {
          const key = radioKey(entity.ref);
          if (!key) continue;
          radio.ids[key] = true;
          radio.order.push(key);
        }
        radio.batches += 1;
        return ctx.queue.append(entities, call);
      }).catch((error) => {
        logWarn("私人推荐追加下一批失败，稍后会重试", { message: messageOf(error, "") });
      }).then(() => {
        radio.pending = false;
        return publishRadio();
      });
    }
    function onRadioPlayerChanged(playerState) {
      if (!radio.active || !playerState) return;
      const track = playerState.track;
      const ref = track && track.ref ? track.ref : null;
      const key = ref ? radioKey(ref) : "";
      const mine = !!(key && radio.ids[key]);
      if (playerState.status === "playing" && ref && !mine) {
        stopRadio("switch", false);
        return;
      }
      if (!mine || playerState.status !== "playing") return;
      if (key === radio.prevId) return;
      radio.prevId = key;
      if (key === radio.order[radio.order.length - 1]) appendRadioBatch();
    }
    function ensureRadioEvents() {
      if (radio.disposers.length) return;
      if (!ctx.events || typeof ctx.events.on !== "function") {
        logWarn("宿主未连接播放事件，私人推荐只会播放首批歌曲");
        return;
      }
      try {
        radio.disposers.push(
          ctx.events.on(
            "player.changed",
            (playerState) => onRadioPlayerChanged(playerState),
            radioEventCall()
          )
        );
      } catch (error) {
        logWarn("私人推荐无法订阅播放心跳，仅播放首批歌曲", { message: messageOf(error, "") });
      }
    }
    function fillRadioQueue(operation) {
      radio.seen = {};
      return fetchRadioEntities(operation).then((entities) => {
        if (!entities.length) throw new Error("汽水音乐没有返回私人推荐歌曲");
        radio.ids = {};
        radio.order = [];
        for (const entity of entities) {
          const key = radioKey(entity.ref);
          if (!key) continue;
          radio.ids[key] = true;
          radio.order.push(key);
        }
        radio.prevId = "";
        radio.batches = 1;
        const call = { permissionKey: "playback", operation };
        return Promise.resolve(ctx.queue.replace(entities, call)).then(() => applySequentialMode(call)).then(() => ctx.player.play(entities[0].ref, call)).then(() => {
          radio.active = true;
          radio.startedAt = Date.now();
          radio.title = String(entities[0].title || "");
          radio.artist = String(entities[0].subtitle || "");
          radio.reason = "";
          ensureRadioEvents();
          return publishRadio();
        }).then(() => ({
          ok: true,
          active: true,
          count: entities.length,
          title: entities[0].title,
          artist: entities[0].subtitle
        }));
      });
    }
    async function startRadio(operation) {
      if (!ctx.queue || !ctx.player) throw new Error("当前环境不支持播放队列控制");
      if (!await ensurePermission("playback", operation)) {
        throw new Error("需要播放控制权限才能开启私人推荐");
      }
      if (!await ensurePermission("playback-read", operation)) {
        throw new Error("需要播放状态读取权限才能开启私人推荐");
      }
      const reuse = !!radio.active;
      const keepRestore = radio.restore || null;
      const hasKeep = !!keepRestore;
      const snapshot = reuse || hasKeep ? null : await captureRadioRestore(operation);
      await stopRadio("restart", false);
      radio.restore = hasKeep ? keepRestore : snapshot;
      return fillRadioQueue(operation);
    }
    async function recommendStatus() {
      return radioSnapshot();
    }
    async function recommendStop(input, _operation) {
      const restore = !(input && input.restore === false);
      if (!radio.active) {
        return { ...radioSnapshot(), ok: true, restored: false, reason: radio.reason || "idle" };
      }
      const result = await stopRadio(restore ? "user" : "user-keep", restore);
      if (restore && (!result.queueRestored || !result.modeRestored)) {
        const missing = [];
        if (!result.queueRestored) missing.push("播放列表");
        if (!result.modeRestored) missing.push("播放模式");
        radio.reason = result.queueRestored ? "user-mode-partial" : "user-partial";
        if (missing.length) logWarn("退出私人推荐未能完整还原", { missing: missing.join("、") });
      }
      return { ...radioSnapshot(), ok: true, ...result };
    }
    function notLoggedInPage() {
      return {
        type: "page",
        title: "汽水音乐",
        description: "请从右上角账号菜单 →「汽水音乐（抖音扫码）」，使用抖音 App 扫码登录。登录后这里会显示账号的「我喜欢的音乐」、自建歌单和收藏歌单。",
        actions: [{ label: "刷新登录状态", action: "library.refresh", primary: true }],
        sections: []
      };
    }
    function listPage(current, items, recentItems) {
      const nickname = current.user && current.user.nickname || "汽水音乐用户";
      const sections = [];
      if (items.length) {
        sections.push({
          id: "soda-playlists",
          title: "我的汽水歌单",
          layout: "grid",
          items,
          onOpen: "library.open"
        });
      }
      if (Array.isArray(recentItems) && recentItems.length) {
        sections.push({
          id: "soda-recent",
          title: "最近播放",
          layout: "list",
          items: recentItems,
          onPlay: "tracks.play"
        });
      }
      return {
        type: "page",
        title: "汽水音乐",
        description: nickname + " · 我的汽水歌单 · 共 " + items.length + " 个",
        actions: [{ label: "刷新歌单", action: "library.refresh", primary: true }],
        sections
      };
    }
    async function renderLibrary(_input, operation) {
      const current = await client.account();
      if (!current) {
        return notLoggedInPage();
      }
      try {
        const data = await loadPlaylists(current, operation);
        const recentItems = [];
        try {
          const recent = await client.recentTracks(20, 0, operation);
          for (const raw of recent.items || []) {
            try {
              recentItems.push(toDisplayTrack(raw));
            } catch (error) {
              logWarn("跳过无法识别的最近播放曲目", { message: messageOf(error, "") });
            }
          }
        } catch (error) {
          logWarn("读取最近播放失败", { message: messageOf(error, "") });
        }
        return listPage(current, data.items, recentItems);
      } catch (error) {
        const message = messageOf(error, "读取汽水歌单失败");
        logWarn("读取汽水歌单列表失败", { message });
        return {
          type: "page",
          title: "汽水音乐",
          description: "读取汽水歌单失败：" + message,
          actions: [{ label: "重试", action: "library.refresh", primary: true }],
          sections: []
        };
      }
    }
    async function libraryRefresh(_input, operation) {
      const current = await client.account();
      if (!current) {
        return { ok: true, loggedIn: false, count: 0 };
      }
      const data = await loadPlaylists(current, operation);
      return { ok: true, loggedIn: true, count: data.items.length };
    }
    async function libraryOpen(input, _operation) {
      const ref = input && input.ref;
      if (!ref || ref.pluginId !== ctx.plugin.id || ref.kind !== "playlist") {
        throw new Error("歌单引用无效");
      }
      const id = String(ref.id || "");
      if (!/^\d{1,30}$/.test(id)) throw new Error("汽水音乐歌单 ID 无效");
      if (!ctx.ui || !ctx.ui.navigation || typeof ctx.ui.navigation.open !== "function") {
        throw new Error("当前澜音版本不支持原生歌单页面");
      }
      await ctx.ui.navigation.open({ page: "playlist", ref });
      return { ok: true, playlistId: id };
    }
    async function tracksPlay(input, operation) {
      const ref = input && input.ref;
      if (!ref || ref.kind !== "track" || ref.providerId && ref.providerId !== PROVIDER_ID) {
        throw new Error("曲目引用无效");
      }
      if (!await ensurePermission("playback", operation)) {
        throw new Error("需要播放控制权限才能播放汽水音乐歌曲");
      }
      const sourceRefs = Array.isArray(input.refs) && input.refs.length ? input.refs : ref ? [ref] : [];
      const items = [];
      const seen = /* @__PURE__ */ new Set();
      for (const itemRef of sourceRefs) {
        if (!itemRef || itemRef.kind !== "track") continue;
        if (itemRef.providerId && itemRef.providerId !== PROVIDER_ID) continue;
        const id = String(itemRef.id || "");
        if (!id || seen.has(id)) continue;
        let entity = trackCache.get(id);
        if (!entity && itemRef.data && typeof itemRef.data === "object") {
          try {
            entity = toDisplayTrack({ ...itemRef.data, id });
          } catch (error) {
            entity = null;
          }
        }
        if (!entity) continue;
        seen.add(id);
        items.push(entity);
      }
      if (!items.length) throw new Error("曲目已失效，请刷新歌单后重试");
      const target = items.find((item) => item.ref.id === String(ref.id)) || items[0];
      const call = { permissionKey: "playback", operation };
      await ctx.queue.replace(items, call);
      await ctx.player.play(target.ref, call);
      return { ok: true, count: items.length };
    }
    const accountImplementation = {
      async login(request, operation) {
        if (!request || request.method !== "qrcode" || !request.auth || typeof request.auth.qrcode !== "function") {
          throw new Error("当前澜音版本不支持二维码登录");
        }
        if (!await ensurePermission("network", operation)) {
          throw new Error("需要联网权限才能登录汽水音乐，请在插件权限中允许联网");
        }
        const qr = await client.loginStart(operation);
        return request.auth.qrcode({
          image: qr.image,
          expiresInMs: qr.expiresInMs,
          async poll(pollOperation) {
            try {
              const result = await client.loginPoll(qr.key, pollOperation);
              if (result.status === "done") {
                try {
                  await stopRadio("login", false);
                } catch (error) {
                }
                playlistCache.clear();
                trackCache.clear();
                return { status: "done", credential: result.credential };
              }
              return { status: result.status };
            } catch (error) {
              logWarn("汽水音乐登录轮询失败", {
                code: error && error.code ? String(error.code) : "",
                stage: error && error.stage ? String(error.stage) : "",
                upstreamCode: error && error.upstreamCode ? String(error.upstreamCode) : "",
                message: messageOf(error, "登录失败")
              });
              throw error;
            }
          }
        });
      },
      async profile(_account, _operation) {
        const current = await client.account();
        if (!current) throw new Error("请先登录汽水音乐账号");
        const user = current.user || {};
        return {
          id: String(current.userId),
          displayName: user.nickname || "汽水音乐用户",
          avatar: user.avatar || void 0,
          vip: !!user.isVip
        };
      },
      async validate() {
        const current = await client.account();
        return { valid: !!current };
      },
      async logout() {
        try {
          await stopRadio("logout", false);
        } catch (error) {
        }
        await client.logout();
        playlistCache.clear();
        trackCache.clear();
      }
    };
    ctx.effects.add(ctx.accounts.register(ACCOUNT_ID, accountImplementation));
    function register(id, handler) {
      ctx.effects.add(ctx.actions.register(id, handler));
    }
    register("render.library", defineNativeView(renderLibrary));
    register("library.refresh", libraryRefresh);
    register("library.open", libraryOpen);
    register("tracks.play", tracksPlay);
    register("recommend.start", (input, operation) => startRadio(operation));
    register("recommend.stop", recommendStop);
    register("recommend.status", recommendStatus);
    register("comments.hot", (input, operation) => loadCommentPage("hot", input, operation));
    register("comments.get", (input, operation) => loadCommentPage("new", input, operation));
    register("settings.state", gatewaySettingsGet);
    register("settings.save", gatewaySettingsSave);
    register("settings.reset", gatewaySettingsReset);
    ctx.effects.add(() => {
      try {
        void stopRadio("unload", false);
      } catch (error) {
      }
    });
    ctx.providers.register(PROVIDER_ID, {
      tracks: {
        search: providerSearch,
        resolve: providerResolve,
        lyrics: providerLyrics
      },
      playlists: {
        categories: providerPlaylistsCategories,
        list: providerPlaylistsList,
        get: providerPlaylistsGet
      },
      charts: {
        list: providerChartsList,
        getTracks: providerChartTracks
      }
    });
  });
  return __toCommonJS(index_exports);
})();

if (typeof __ceru_entry.default !== "function") throw new Error("Entry must default-export a function");
return __ceru_entry.default(ctx);
};

// Visible plugin surface: recommend
const ViewRecommendSurface = /* @ceru-self-contained */ async function ViewRecommendSurface(ctx) {
const __ceru_entry = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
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
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/views/recommend.js
  var recommend_exports = {};
  __export(recommend_exports, {
    default: () => recommend_default
  });

  // node_modules/@shiqianjiang/ceru-plugin-sdk/dist/index.js
  function defineSurface(entry) {
    return entry;
  }

  // src/views/logo.js
  var LOGO_URL = "data:image/webp;base64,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";

  // src/views/recommend.js
  var CSS = [
    ":root{color-scheme:light;--qs-fg:#132621;--qs-fg-muted:#4b5f57;--qs-fg-subtle:#62766e;",
    "--qs-line:rgba(16,40,32,.14);--qs-line-strong:rgba(16,40,32,.26);--qs-field:#f3faf7;--qs-field-hover:#e7f4ee;",
    "--qs-bg:#ffffff;--qs-accent:#0b6f61;--qs-accent-hover:#08584d;--qs-on-accent:#ffffff;--qs-ring:rgba(11,111,97,.30);",
    "--qs-ok:#146c37;--qs-danger:#b3261e;--qs-halo:rgba(34,160,110,.20)}",
    ':root[data-theme="dark"]{color-scheme:dark;--qs-fg:#eef7f3;--qs-fg-muted:#b2c4bd;--qs-fg-subtle:#93a8a1;',
    "--qs-line:rgba(226,246,238,.16);--qs-line-strong:rgba(226,246,238,.28);--qs-field:#16201d;--qs-field-hover:#1d2926;",
    "--qs-bg:#0f1412;--qs-accent:#5eead4;--qs-accent-hover:#99f6e4;--qs-on-accent:#04241f;--qs-ring:rgba(94,234,212,.34);",
    "--qs-ok:#86efac;--qs-danger:#fca5a5;--qs-halo:rgba(134,239,172,.22)}",
    "*,*::before,*::after{box-sizing:border-box}",
    "html,body{margin:0;background:var(--qs-bg)}",
    '.qs-surface{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif;color:var(--qs-fg);background:var(--qs-bg);-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}',
    ".qs-surface :focus-visible{outline:none;box-shadow:0 0 0 3px var(--qs-ring);border-radius:10px}",
    ".qs-rad{padding:34px 22px 28px;text-align:center}",
    ".qs-rad-brand{width:64px;height:64px;border-radius:18px;overflow:hidden;margin:0 auto 18px;display:flex;align-items:center;justify-content:center;background:#fff;box-shadow:0 0 0 1px var(--qs-line),0 16px 32px -22px rgba(5,35,28,.9)}",
    ".qs-rad-brand .qs-rad-logo{width:100%;height:100%;object-fit:cover;display:block}",
    ".qs-rad-title{font-size:15.5px;font-weight:650;letter-spacing:-.012em;line-height:1.35;margin:0 0 8px}",
    ".qs-rad-desc{font-size:12.5px;color:var(--qs-fg-muted);line-height:1.66;margin:0}",
    ".qs-rad-song{margin:14px 0 6px;font-size:13.5px;font-weight:650;line-height:1.5;word-break:break-word}",
    ".qs-rad-song small{display:block;margin-top:3px;font-size:12px;font-weight:400;color:var(--qs-fg-muted)}",
    ".qs-rad-state{display:inline-flex;align-items:center;gap:6px;margin:2px 0 10px;padding:4px 10px;border-radius:999px;background:var(--qs-field);color:var(--qs-fg-muted);font-size:11.5px;font-weight:600;line-height:1.4}",
    ".qs-rad-state i{display:block;width:6px;height:6px;border-radius:50%;background:var(--qs-fg-subtle)}",
    ".qs-rad-state.is-on{color:var(--qs-ok);box-shadow:inset 0 0 0 1px var(--qs-line-strong)}",
    ".qs-rad-state.is-on i{background:var(--qs-ok);box-shadow:0 0 0 3px var(--qs-halo)}",
    ".qs-rad-state.is-note{display:flex;max-width:100%;box-sizing:border-box;text-align:left;align-items:flex-start;border-radius:12px;font-weight:500}",
    ".qs-rad-state.is-note i{flex:0 0 auto;margin-top:5px}",
    ".qs-rad-meta{margin:6px 0 0;font-size:12px;color:var(--qs-fg-muted);line-height:1.6;font-variant-numeric:tabular-nums}",
    ".qs-rad-run{display:flex;align-items:flex-end;justify-content:center;gap:4px;height:24px;margin:0 auto 16px}",
    ".qs-rad-run i{display:block;width:5px;height:8px;border-radius:3px;background:var(--qs-accent);animation:qsbar 1.05s ease-in-out infinite}",
    ".qs-rad-run i:nth-child(2){animation-delay:.16s}.qs-rad-run i:nth-child(3){animation-delay:.32s}.qs-rad-run i:nth-child(4){animation-delay:.12s}",
    "@keyframes qsbar{0%,100%{height:8px;opacity:.5}50%{height:22px;opacity:1}}",
    ".qs-rad-hint{font-size:11.5px;color:var(--qs-fg-subtle);line-height:1.7;margin:14px 0 0}",
    ".qs-rad-err{font-size:12.5px;color:var(--qs-danger);line-height:1.6;margin:10px 0 0;word-break:break-word}",
    ".qs-rad-act{display:flex;flex-direction:column;gap:8px;margin-top:18px}",
    ".qs-btn{height:36px;padding:0 16px;border-radius:10px;border:1px solid var(--qs-line-strong);background:transparent;color:var(--qs-fg);font:inherit;font-size:12.5px;font-weight:650;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;transition:background .16s ease,border-color .16s ease,opacity .16s ease,transform .08s ease}",
    ".qs-btn:hover{background:var(--qs-field-hover)}.qs-btn:active{transform:translateY(1px)}",
    ".qs-btn:disabled{opacity:.55;cursor:default;transform:none}",
    ".qs-primary{background:var(--qs-accent);border-color:transparent;color:var(--qs-on-accent)}",
    ".qs-primary:hover{background:var(--qs-accent-hover)}.qs-block{width:100%}",
    "@media (prefers-reduced-motion: reduce){.qs-rad-run i{animation:none;height:13px;opacity:.85}}"
  ].join("");
  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function stopReasonText(reason) {
    if (reason === "switch") return "已切到其它歌曲，私人推荐自动停止";
    if (reason === "logout" || reason === "login") return "账号状态变化，私人推荐已停止";
    if (reason === "unload") return "插件已卸载，私人推荐已停止";
    if (reason === "user") return "已退出私人推荐，播放列表已还原";
    if (reason === "user-partial") return "已退出私人推荐，但没能还原原来的播放列表";
    if (reason === "user-mode-partial") return "已退出私人推荐，但没能恢复原来的播放模式";
    if (reason === "user-keep") return "已退出私人推荐，当前播放列表保持不变";
    return "";
  }
  var recommend_default = defineSurface((ctx) => {
    let disposed = false;
    const state = {
      busy: "",
      loading: true,
      error: "",
      radio: {
        active: false,
        count: 0,
        batches: 0,
        title: "",
        artist: "",
        startedAt: 0,
        reason: ""
      }
    };
    const root = ctx.root;
    root.replaceChildren();
    const style = document.createElement("style");
    style.textContent = CSS;
    root.appendChild(style);
    const wrap = document.createElement("div");
    wrap.className = "qs-rad qs-surface";
    root.appendChild(wrap);
    const brand = document.createElement("div");
    brand.className = "qs-rad-brand";
    brand.setAttribute("aria-hidden", "true");
    const brandImg = document.createElement("img");
    brandImg.className = "qs-rad-logo";
    brandImg.alt = "";
    brandImg.decoding = "sync";
    brandImg.src = LOGO_URL;
    brand.appendChild(brandImg);
    wrap.appendChild(brand);
    const body = document.createElement("div");
    body.setAttribute("aria-live", "polite");
    wrap.appendChild(body);
    function errorText(error) {
      if (!error) return "操作失败，请稍后重试";
      return String(error.message || error).replace(/^Error:\s*/, "");
    }
    function applyRadio(snapshot) {
      if (!snapshot || typeof snapshot !== "object") return;
      state.loading = false;
      state.radio = {
        active: !!snapshot.active,
        count: Number(snapshot.count || 0),
        batches: Number(snapshot.batches || 0),
        title: String(snapshot.title || ""),
        artist: String(snapshot.artist || ""),
        startedAt: Number(snapshot.startedAt || 0),
        reason: String(snapshot.reason || "")
      };
      if (state.busy === "starting" && state.radio.active) state.busy = "";
      if (state.busy === "stopping" && !state.radio.active) state.busy = "";
    }
    function render() {
      if (disposed) return;
      const radio = state.radio;
      const phase = state.busy || (state.error ? "error" : radio.active ? "active" : "idle");
      const html = [];
      if (state.loading && !state.busy && !state.error) {
        html.push('<div class="qs-rad-run" aria-hidden="true"><i></i><i></i><i></i><i></i></div>');
        html.push('<h2 class="qs-rad-title">正在读取私人推荐状态</h2>');
        html.push('<p class="qs-rad-desc">稍等，马上就好</p>');
      } else if (phase === "starting" || phase === "stopping") {
        html.push('<div class="qs-rad-run" aria-hidden="true"><i></i><i></i><i></i><i></i></div>');
        html.push(
          '<h2 class="qs-rad-title">' + (phase === "starting" ? "正在开启私人推荐" : "正在退出私人推荐") + "</h2>"
        );
        html.push(
          '<p class="qs-rad-desc">' + (phase === "starting" ? "正在获取推荐歌曲并替换播放列表" : "正在还原播放列表与播放模式") + "</p>"
        );
        html.push('<div class="qs-rad-act"><button type="button" class="qs-btn" disabled>请稍候</button></div>');
      } else if (phase === "active") {
        html.push('<p class="qs-rad-state is-on"><i aria-hidden="true"></i>私人推荐进行中</p>');
        if (radio.title) {
          html.push(
            '<p class="qs-rad-song">《' + escapeHtml(radio.title) + "》" + (radio.artist ? "<small>" + escapeHtml(radio.artist) + "</small>" : "") + "</p>"
          );
        }
        html.push('<p class="qs-rad-meta">共 ' + radio.count + " 首 · 第 " + Math.max(1, radio.batches) + " 批</p>");
        html.push('<p class="qs-rad-hint">播到最后一首时会自动补充新推荐；退出会还原开启前的播放列表与播放模式</p>');
        html.push('<div class="qs-rad-act"><button type="button" class="qs-btn qs-primary qs-block" data-act="stop">退出私人推荐</button></div>');
      } else if (phase === "error") {
        const retryAct = radio.active ? "stop" : "start";
        html.push('<h2 class="qs-rad-title">' + (radio.active ? "退出私人推荐失败" : "私人推荐没能开启") + "</h2>");
        html.push('<p class="qs-rad-err">' + escapeHtml(state.error) + "</p>");
        html.push('<div class="qs-rad-act"><button type="button" class="qs-btn qs-primary qs-block" data-act="' + retryAct + '">重试</button></div>');
      } else {
        html.push('<h2 class="qs-rad-title">汽水 · 私人推荐</h2>');
        const stopped = stopReasonText(radio.reason);
        if (stopped) html.push('<p class="qs-rad-state is-note"><i aria-hidden="true"></i>' + escapeHtml(stopped) + "</p>");
        html.push('<p class="qs-rad-desc">开启后会换成汽水音乐的私人推荐歌曲，并保持顺序播放自动续播</p>');
        html.push('<p class="qs-rad-hint">随时可以退出，退出时会把开启前的播放列表和播放模式还原回来</p>');
        html.push('<div class="qs-rad-act"><button type="button" class="qs-btn qs-primary qs-block" data-act="start">开启私人推荐</button></div>');
      }
      body.innerHTML = html.join("");
      for (const button of body.querySelectorAll("[data-act]")) {
        button.addEventListener("click", (event) => {
          const action = event.currentTarget.getAttribute("data-act");
          if (action === "start") start();
          else if (action === "stop") stop();
        });
      }
    }
    function start() {
      if (disposed || state.busy) return;
      state.error = "";
      state.busy = "starting";
      render();
      Promise.resolve(ctx.invoke("recommend.start", {})).then((result) => {
        if (disposed) return;
        state.busy = "";
        applyRadio({
          active: true,
          count: Number(result && result.count || 0),
          batches: 1,
          title: String(result && result.title || ""),
          artist: String(result && result.artist || ""),
          startedAt: Date.now(),
          reason: ""
        });
        render();
      }).catch((error) => {
        if (disposed) return;
        state.busy = "";
        state.error = errorText(error);
        render();
      });
    }
    function stop() {
      if (disposed || state.busy) return;
      state.error = "";
      state.busy = "stopping";
      render();
      Promise.resolve(ctx.invoke("recommend.stop", {})).then((result) => {
        if (disposed) return;
        state.busy = "";
        applyRadio({
          active: !!(result && result.active),
          count: Number(result && result.count || 0),
          batches: Number(result && result.batches || 0),
          title: "",
          artist: "",
          reason: String(result && result.reason || "user")
        });
        render();
      }).catch((error) => {
        if (disposed) return;
        state.busy = "";
        state.error = errorText(error);
        render();
      });
    }
    let unsubscribe = null;
    if (typeof ctx.subscribe === "function") {
      unsubscribe = ctx.subscribe((next) => {
        if (!next) return;
        if (next.radio) {
          applyRadio(next.radio);
          if (!state.busy && !state.radio.active && state.error) state.error = "";
          render();
        }
      });
    }
    Promise.resolve(ctx.invoke("recommend.status", {})).then((result) => {
      if (disposed) return;
      state.loading = false;
      applyRadio(result);
      render();
    }).catch((error) => {
      if (disposed) return;
      state.loading = false;
      state.error = errorText(error);
      render();
    });
    render();
    return function cleanup() {
      disposed = true;
      try {
        if (typeof unsubscribe === "function") unsubscribe();
      } catch (error) {
      }
      root.replaceChildren();
    };
  });
  return __toCommonJS(recommend_exports);
})();

if (typeof __ceru_entry.default !== "function") throw new Error("Entry must default-export a function");
return __ceru_entry.default(ctx);
};

// Visible plugin surface: settings
const ViewSettingsSurface = /* @ceru-self-contained */ function ViewSettingsSurface(__ceruDeps){

var CSS = [
  ".qs-set{color-scheme:light;--qs-fg:#132621;--qs-fg-muted:#4b5f57;--qs-fg-subtle:#62766e;",
  "--qs-line:rgba(16,40,32,.14);--qs-line-strong:rgba(16,40,32,.26);--qs-field:#f3faf7;--qs-field-focus:#e7f4ee;",
  "--qs-bg:#ffffff;--qs-card:#f8fcfa;--qs-accent:#0b6f61;--qs-accent-hover:#08584d;--qs-on-accent:#ffffff;",
  "--qs-ring:rgba(11,111,97,.30);--qs-ok:#146c37;--qs-danger:#b3261e;",
  'font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif;',
  "color:var(--qs-fg);max-width:780px;min-width:0;padding:4px 0 20px;-webkit-font-smoothing:antialiased}",
  '.qs-set[data-theme="dark"]{color-scheme:dark;--qs-fg:#eef7f3;--qs-fg-muted:#b2c4bd;--qs-fg-subtle:#93a8a1;',
  "--qs-line:rgba(226,246,238,.16);--qs-line-strong:rgba(226,246,238,.28);--qs-field:#16201d;--qs-field-focus:#1d2926;",
  "--qs-bg:#0f1412;--qs-card:#121a17;--qs-accent:#5eead4;--qs-accent-hover:#99f6e4;--qs-on-accent:#04241f;",
  "--qs-ring:rgba(94,234,212,.34);--qs-ok:#86efac;--qs-danger:#fca5a5}",
  "*,*::before,*::after{box-sizing:border-box}",
  "[hidden]{display:none!important}",
  ".qs-set-head{display:flex;align-items:flex-start;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-bottom:14px}",
  ".qs-set-title{margin:0;font-size:17px;font-weight:700;letter-spacing:-.02em;line-height:1.35}",
  ".qs-set-desc{margin:6px 0 0;max-width:620px;font-size:12.5px;line-height:1.65;color:var(--qs-fg-muted)}",
  ".qs-set-badge{display:none;align-items:center;gap:6px;padding:5px 10px;border-radius:999px;background:var(--qs-field);",
  "border:1px solid var(--qs-line);font-size:11.5px;font-weight:600;color:var(--qs-fg-muted);white-space:nowrap}",
  ".qs-set-badge.is-visible{display:inline-flex}",
  ".qs-set-badge i{width:6px;height:6px;border-radius:50%;background:var(--qs-ok);box-shadow:0 0 0 3px rgba(20,108,55,.12)}",
  ".qs-set-card{display:flex;flex-direction:column;gap:18px;padding:20px;border-radius:16px;border:1px solid var(--qs-line);",
  "background:var(--qs-card);box-shadow:0 8px 24px -20px rgba(6,32,24,.45)}",
  ".qs-set-field{display:flex;flex-direction:column;gap:7px;min-width:0}",
  ".qs-set-label{font-size:13px;font-weight:650;color:var(--qs-fg);line-height:1.4}",
  ".qs-set-help{font-size:11.8px;line-height:1.55;color:var(--qs-fg-subtle);margin:0}",
  ".qs-set-input{width:100%;height:38px;padding:0 12px;border-radius:10px;border:1px solid var(--qs-line-strong);",
  "background:var(--qs-field);color:var(--qs-fg);font:inherit;font-size:13px;outline:none;transition:border-color .16s ease,box-shadow .16s ease,background .16s ease}",
  ".qs-set-input::placeholder{color:var(--qs-fg-subtle);opacity:.78}",
  ".qs-set-input:focus{background:var(--qs-field-focus);border-color:var(--qs-accent);box-shadow:0 0 0 3px var(--qs-ring)}",
  ".qs-set-input:disabled{opacity:.6}",
  ".qs-set-token-row{display:flex;gap:8px;align-items:stretch;min-width:0}",
  ".qs-set-token-row .qs-set-input{flex:1;min-width:0;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12.5px}",
  ".qs-set-btn{height:36px;padding:0 15px;border-radius:10px;border:1px solid var(--qs-line-strong);background:transparent;",
  "color:var(--qs-fg);font:inherit;font-size:12.5px;font-weight:650;cursor:pointer;display:inline-flex;align-items:center;",
  "justify-content:center;white-space:nowrap;transition:background .16s ease,border-color .16s ease,opacity .16s ease,transform .08s ease}",
  ".qs-set-btn:hover:not(:disabled){background:var(--qs-field-focus)}",
  ".qs-set-btn:active:not(:disabled){transform:translateY(1px)}",
  ".qs-set-btn:disabled{opacity:.55;cursor:default}",
  ".qs-set-btn.primary{background:var(--qs-accent);border-color:transparent;color:var(--qs-on-accent)}",
  ".qs-set-btn.primary:hover:not(:disabled){background:var(--qs-accent-hover)}",
  ".qs-set-token-toggle{min-width:56px;padding:0 11px}",
  ".qs-set-toggle{display:flex;align-items:flex-start;gap:10px;padding:12px 13px;border-radius:12px;border:1px solid var(--qs-line);",
  "background:var(--qs-bg);cursor:pointer}",
  ".qs-set-toggle input{width:16px;height:16px;margin:2px 0 0;accent-color:var(--qs-accent);flex:0 0 auto}",
  ".qs-set-toggle-copy{display:flex;flex-direction:column;gap:3px;min-width:0}",
  ".qs-set-toggle-title{font-size:13px;font-weight:650;color:var(--qs-fg);line-height:1.4}",
  ".qs-set-lan{display:none;flex-direction:column;gap:6px;padding:11px 13px;border-radius:12px;border:1px solid var(--qs-line);",
  "background:var(--qs-field);font-size:12px;line-height:1.6;color:var(--qs-fg-muted)}",
  ".qs-set-lan.is-visible{display:flex}",
  ".qs-set-lan-list{display:flex;flex-direction:column;gap:4px;min-width:0}",
  ".qs-set-lan code{display:inline-block;padding:2px 6px;border-radius:6px;background:var(--qs-bg);border:1px solid var(--qs-line);",
  "font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;color:var(--qs-fg);word-break:break-all}",
  ".qs-set-actions{display:flex;align-items:center;gap:9px;flex-wrap:wrap;padding-top:2px}",
  ".qs-set-msg{margin:0;min-height:18px;font-size:12px;line-height:1.5;color:var(--qs-fg-muted)}",
  ".qs-set-msg.is-ok{color:var(--qs-ok)}",
  ".qs-set-msg.is-error{color:var(--qs-danger)}",
  ".qs-set-note{margin:14px 2px 0;font-size:11.8px;line-height:1.7;color:var(--qs-fg-subtle)}",
  ".qs-set-note strong{color:var(--qs-fg-muted);font-weight:650}",
  "@media (max-width:600px){.qs-set{padding-bottom:14px}.qs-set-card{padding:16px;gap:16px}.qs-set-actions{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr)}",
  ".qs-set-actions .primary{grid-column:1/-1}.qs-set-btn{width:100%}.qs-set-token-row{flex-wrap:wrap}.qs-set-token-row .qs-set-input{flex-basis:180px}.qs-set-token-toggle{flex:1 1 56px}}"
].join("");
function make(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== void 0) node.textContent = text;
  return node;
}
function settingsSurface(ctx) {
  let disposed = false;
  let busy = false;
  const root = ctx.root;
  root.replaceChildren();
  const style = document.createElement("style");
  style.textContent = CSS;
  root.appendChild(style);
  const wrap = make("div", "qs-set");
  function currentTheme() {
    if (document.documentElement.getAttribute("data-theme") === "dark") return "dark";
    if (document.documentElement.getAttribute("theme-mode") === "dark") return "dark";
    return "light";
  }
  wrap.dataset.theme = currentTheme();
  const head = make("div", "qs-set-head");
  const headCopy = make("div");
  headCopy.appendChild(make("h2", "qs-set-title", "\u7535\u8111\u7F51\u5173"));
  headCopy.appendChild(
    make(
      "p",
      "qs-set-desc",
      "\u624B\u673A\u7AEF\u901A\u8FC7\u4F60\u7684\u7535\u8111\u64AD\u653E\u65F6\uFF0C\u9700\u8981\u5728\u624B\u673A\u548C\u7535\u8111\u4E0A\u586B\u5199\u76F8\u540C\u7684\u7F51\u5173\u5730\u5740\u4E0E\u8BBF\u95EE\u4EE4\u724C\u3002"
    )
  );
  head.appendChild(headCopy);
  const badge = make("div", "qs-set-badge");
  const badgeDot = make("i");
  badge.appendChild(badgeDot);
  const badgeText = make("span");
  badge.appendChild(badgeText);
  head.appendChild(badge);
  wrap.appendChild(head);
  const card = make("div", "qs-set-card");
  wrap.appendChild(card);
  function field(labelText, control, helpText) {
    const row = make("label", "qs-set-field");
    row.appendChild(make("span", "qs-set-label", labelText));
    row.appendChild(control);
    row.appendChild(make("small", "qs-set-help", helpText));
    return row;
  }
  const urlInput = document.createElement("input");
  urlInput.className = "qs-set-input";
  urlInput.type = "url";
  urlInput.name = "gatewayUrl";
  urlInput.inputMode = "url";
  urlInput.autocomplete = "off";
  urlInput.spellcheck = false;
  urlInput.placeholder = "https://music.example.com";
  card.appendChild(
    field(
      "\u7F51\u5173\u5730\u5740",
      urlInput,
      "\u624B\u673A\u80FD\u8BBF\u95EE\u7684\u5730\u5740\u3002\u5C40\u57DF\u7F51\u76F4\u8FDE\u5199 http://\u7535\u8111IP:\u7AEF\u53E3\uFF0C\u4F8B\u5982 http://192.168.1.10:8899\uFF1B\u7535\u8111\u4F1A\u76F4\u63A5\u4F7F\u7528\u5730\u5740\u91CC\u7684\u7AEF\u53E3\u76D1\u542C\u3002\u516C\u7F51 HTTPS \u96A7\u9053\u5199 https://\u57DF\u540D\uFF08\u5730\u5740\u4E0D\u5199\u7AEF\u53E3\u65F6\u9ED8\u8BA4\u76D1\u542C 8899\uFF09\u3002\u624B\u673A\u7AEF\u8981\u586B\u5199\u4E0E\u8FD9\u91CC\u5B8C\u5168\u76F8\u540C\u7684\u5730\u5740\u3002"
    )
  );
  const tokenInput = document.createElement("input");
  tokenInput.className = "qs-set-input";
  tokenInput.type = "password";
  tokenInput.name = "gatewayToken";
  tokenInput.autocomplete = "new-password";
  tokenInput.spellcheck = false;
  tokenInput.placeholder = "\u8BBE\u7F6E\u4E00\u4E32\u8F83\u957F\u7684\u968F\u673A\u5B57\u7B26";
  const tokenRow = make("div", "qs-set-token-row");
  const tokenToggle = make("button", "qs-set-btn qs-set-token-toggle", "\u663E\u793A");
  tokenToggle.type = "button";
  tokenToggle.setAttribute("aria-label", "\u663E\u793A\u6216\u9690\u85CF\u8BBF\u95EE\u4EE4\u724C");
  tokenRow.appendChild(tokenInput);
  tokenRow.appendChild(tokenToggle);
  card.appendChild(
    field(
      "\u8BBF\u95EE\u4EE4\u724C",
      tokenRow,
      "\u76F8\u5F53\u4E8E\u8BBF\u95EE\u5BC6\u7801\uFF0C\u8BF7\u8BBE\u7F6E\u4E00\u4E32\u8F83\u957F\u968F\u673A\u5B57\u7B26\u5E76\u59A5\u5584\u4FDD\u7BA1\uFF1B\u624B\u673A\u7AEF\u586B\u5199\u76F8\u540C\u503C\u3002"
    )
  );
  const lanLabel = make("label", "qs-set-toggle");
  const lanInput = document.createElement("input");
  lanInput.type = "checkbox";
  lanInput.name = "gatewayLan";
  const lanCopy = make("span", "qs-set-toggle-copy");
  lanCopy.appendChild(make("span", "qs-set-toggle-title", "\u5141\u8BB8\u5C40\u57DF\u7F51\u8BBF\u95EE\uFF08\u4EC5\u7535\u8111\u7AEF\uFF0CHTTP\uFF09"));
  lanCopy.appendChild(
    make(
      "span",
      "qs-set-help",
      "\u5F00\u542F\u540E\u7535\u8111\u64AD\u653E\u670D\u52A1\u4F1A\u540C\u65F6\u76D1\u542C\u5C40\u57DF\u7F51\u63A5\u53E3\uFF0C\u9002\u5408\u624B\u673A\u548C\u7535\u8111\u5728\u540C\u4E00 Wi-Fi \u4E0B\u76F4\u63A5\u4F7F\u7528\u3002\u9700\u8981\u5141\u8BB8\u300C\u5C40\u57DF\u7F51\u8BBF\u95EE\u300D\u6743\u9650\uFF1B\u4FEE\u6539\u540E\u8BF7\u91CD\u542F\u63D2\u4EF6\u6216\u6F9C\u97F3\u3002\u90E8\u5206\u624B\u673A\u5BBF\u4E3B\u53EF\u80FD\u4E0D\u5141\u8BB8\u8BBF\u95EE\u5C40\u57DF\u7F51\u5730\u5740\uFF0C\u6B64\u65F6\u4ECD\u8BF7\u4F7F\u7528 HTTPS \u7F51\u5173\u5730\u5740\u3002"
    )
  );
  lanLabel.appendChild(lanInput);
  lanLabel.appendChild(lanCopy);
  card.appendChild(lanLabel);
  const lanInfo = make("div", "qs-set-lan");
  card.appendChild(lanInfo);
  const actions = make("div", "qs-set-actions");
  const saveButton = make("button", "qs-set-btn primary", "\u4FDD\u5B58\u8BBE\u7F6E");
  saveButton.type = "submit";
  const resetButton = make("button", "qs-set-btn", "\u6E05\u7A7A\u5E76\u5173\u95ED\u7F51\u5173");
  resetButton.type = "button";
  const reloadButton = make("button", "qs-set-btn", "\u91CD\u65B0\u8BFB\u53D6");
  reloadButton.type = "button";
  actions.appendChild(saveButton);
  actions.appendChild(resetButton);
  actions.appendChild(reloadButton);
  card.appendChild(actions);
  const message = make("p", "qs-set-msg");
  message.setAttribute("aria-live", "polite");
  card.appendChild(message);
  wrap.appendChild(
    make(
      "p",
      "qs-set-note",
      "\u684C\u9762\u7AEF\u53EA\u5728\u672C\u673A\u64AD\u653E\u65F6\u53EF\u5168\u90E8\u7559\u7A7A\u3002\u7F51\u5173\u5730\u5740\u91CC\u7684\u7AEF\u53E3\u5C31\u662F\u7535\u8111\u7AEF\u5B9E\u9645\u76D1\u542C\u7AEF\u53E3\uFF1A\u5C40\u57DF\u7F51\u76F4\u8FDE\u8BF7\u5199 http://\u7535\u8111IP:\u7AEF\u53E3\uFF08\u4F8B\u5982 http://192.168.1.10:8899\uFF09\uFF0C\u7535\u8111\u548C\u624B\u673A\u586B\u5199\u5B8C\u5168\u76F8\u540C\u7684\u5730\u5740\uFF1B\u516C\u7F51 HTTPS \u96A7\u9053\u5199 https://\u57DF\u540D\u5373\u53EF\uFF08\u5730\u5740\u4E0D\u5199\u7AEF\u53E3\u65F6\u9ED8\u8BA4\u76D1\u542C 8899\uFF0C\u8BF7\u8BA9\u96A7\u9053/\u53CD\u5411\u4EE3\u7406\u8F6C\u53D1\u5230\u672C\u673A 8899\uFF09\u3002\u4FDD\u5B58\u540E\u5730\u5740\u548C\u4EE4\u724C\u7ACB\u5373\u751F\u6548\uFF1B\u5982\u4FEE\u6539\u4E86\u7AEF\u53E3\u6216\u5C40\u57DF\u7F51\u5F00\u5173\uFF0C\u8BF7\u5173\u95ED\u518D\u5F00\u542F\u63D2\u4EF6\u6216\u91CD\u542F\u6F9C\u97F3\u3002"
    )
  );
  root.appendChild(wrap);
  function errorText(error) {
    if (!error) return "\u64CD\u4F5C\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5";
    return String(error.message || error).replace(/^Error:\s*/, "");
  }
  function setMessage(text, kind) {
    message.textContent = text || "";
    message.className = "qs-set-msg" + (kind ? " is-" + kind : "");
  }
  function setBusy(value, action) {
    busy = value;
    saveButton.disabled = value;
    resetButton.disabled = value;
    reloadButton.disabled = value;
    urlInput.disabled = value;
    tokenInput.disabled = value;
    lanInput.disabled = value;
    if (value) setMessage(action === "reset" ? "\u6B63\u5728\u6E05\u7A7A\u8BBE\u7F6E\u2026" : action === "reload" ? "\u6B63\u5728\u8BFB\u53D6\u8BBE\u7F6E\u2026" : "\u6B63\u5728\u4FDD\u5B58\u8BBE\u7F6E\u2026");
  }
  function applyState(state) {
    const settings = state && state.settings && typeof state.settings === "object" ? state.settings : {};
    urlInput.value = String(settings.gatewayUrl || "");
    tokenInput.value = String(settings.gatewayToken || "");
    lanInput.checked = settings.gatewayLan === true;
    const serverRunning = !!(state && state.serverRunning);
    const serverPort = state && state.serverPort ? Number(state.serverPort) : 0;
    const lanBinding = !!(state && state.lanBinding);
    const lanUrls = state && Array.isArray(state.lanUrls) ? state.lanUrls.filter((value) => typeof value === "string" && value) : [];
    const lanError = state && typeof state.lanError === "string" ? state.lanError : "";
    lanInfo.replaceChildren();
    if (lanBinding) {
      lanInfo.classList.add("is-visible");
      lanInfo.appendChild(
        make("span", "", "\u5C40\u57DF\u7F51\u6A21\u5F0F\u5DF2\u5F00\u542F\u3002\u624B\u673A\u7AEF\u53EF\u586B\u5199\u4EE5\u4E0B\u4EFB\u4E00\u5730\u5740\uFF08\u4E0D\u542B\u672B\u5C3E\u659C\u6760\uFF09\uFF1A")
      );
      if (lanUrls.length) {
        const list = make("div", "qs-set-lan-list");
        for (const url of lanUrls) list.appendChild(make("code", "", url));
        lanInfo.appendChild(list);
      } else {
        lanInfo.appendChild(make("span", "", "\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u7684\u5C40\u57DF\u7F51 IPv4 \u5730\u5740\uFF0C\u8BF7\u68C0\u67E5\u7535\u8111\u7F51\u7EDC\u8FDE\u63A5\u3002"));
      }
    } else if (settings.gatewayLan === true) {
      lanInfo.classList.add("is-visible");
      lanInfo.appendChild(
        make(
          "span",
          "",
          "\u5DF2\u4FDD\u5B58\u5C40\u57DF\u7F51\u5F00\u5173\uFF0C\u91CD\u542F\u63D2\u4EF6\u6216\u6F9C\u97F3\u540E\u4F1A\u5F00\u59CB\u5C40\u57DF\u7F51\u76D1\u542C\u5E76\u663E\u793A\u8BBF\u95EE\u5730\u5740\u3002"
        )
      );
    }
    if (lanError) {
      lanInfo.classList.add("is-visible");
      lanInfo.appendChild(make("span", "", lanError));
    }
    if (state && state.portFallback) {
      lanInfo.classList.add("is-visible");
      const configured = state.configuredPort ? Number(state.configuredPort) : 0;
      lanInfo.appendChild(
        make(
          "span",
          "",
          "\u914D\u7F6E\u7684\u7AEF\u53E3 " + (configured || "") + " \u672A\u80FD\u76D1\u542C\uFF0C\u5F53\u524D\u5B9E\u9645\u76D1\u542C\u7AEF\u53E3\u4E3A " + serverPort + "\u3002\u8BF7\u91CA\u653E\u8BE5\u7AEF\u53E3\u540E\u91CD\u542F\u63D2\u4EF6\uFF0C\u6216\u5C06\u7535\u8111\u548C\u624B\u673A\u7AEF\u7684\u7F51\u5173\u5730\u5740\u7AEF\u53E3\u90FD\u6539\u4E3A " + serverPort + "\u3002"
        )
      );
    }
    if (serverRunning && serverPort > 0) {
      badgeText.textContent = "\u7535\u8111\u7AEF\u670D\u52A1\u8FD0\u884C\u4E2D \xB7 \u5B9E\u9645\u7AEF\u53E3 " + serverPort;
      badge.classList.add("is-visible");
    } else {
      badge.classList.remove("is-visible");
    }
  }
  function readForm() {
    return {
      gatewayUrl: urlInput.value.trim(),
      gatewayToken: tokenInput.value.trim(),
      gatewayPort: 0,
      gatewayLan: lanInput.checked
    };
  }
  function run(action, pendingText) {
    if (disposed || busy) return;
    setBusy(true, action);
    if (pendingText) setMessage(pendingText);
    Promise.resolve().then(() => {
      if (action === "save") return ctx.invoke("settings.save", readForm());
      if (action === "reset") return ctx.invoke("settings.reset", {});
      return ctx.invoke("settings.state", {});
    }).then((state) => {
      if (disposed) return;
      busy = false;
      setBusy(false);
      applyState(state);
      if (action === "save") {
        const enabled = !!(state && state.enabled);
        if (enabled && state.lanBinding) {
          setMessage("\u5DF2\u4FDD\u5B58\uFF0C\u7535\u8111\u7F51\u5173\u5DF2\u5F00\u542F\uFF08\u5C40\u57DF\u7F51\u6A21\u5F0F\uFF09\u3002", "ok");
        } else if (enabled && state.settings && state.settings.gatewayLan) {
          setMessage("\u5DF2\u4FDD\u5B58\uFF1B\u5C40\u57DF\u7F51\u76D1\u542C\u5C06\u5728\u91CD\u542F\u63D2\u4EF6\u6216\u6F9C\u97F3\u540E\u751F\u6548\u3002", "ok");
        } else {
          setMessage(enabled ? "\u5DF2\u4FDD\u5B58\uFF0C\u7535\u8111\u7F51\u5173\u5DF2\u5F00\u542F\u3002" : "\u5DF2\u4FDD\u5B58\uFF0C\u7535\u8111\u7F51\u5173\u5DF2\u5173\u95ED\u3002", "ok");
        }
      } else if (action === "reset") {
        setMessage("\u5DF2\u6E05\u7A7A\u5E76\u5173\u95ED\u7535\u8111\u7F51\u5173\u3002", "ok");
      } else {
        setMessage("\u5DF2\u91CD\u65B0\u8BFB\u53D6\u8BBE\u7F6E\u3002", "ok");
      }
    }).catch((error) => {
      if (disposed) return;
      busy = false;
      setBusy(false);
      setMessage(errorText(error), "error");
    });
  }
  saveButton.addEventListener("click", (event) => {
    event.preventDefault();
    run("save");
  });
  resetButton.addEventListener("click", () => run("reset"));
  reloadButton.addEventListener("click", () => run("reload"));
  tokenToggle.addEventListener("click", () => {
    const visible = tokenInput.type === "text";
    tokenInput.type = visible ? "password" : "text";
    tokenToggle.textContent = visible ? "\u663E\u793A" : "\u9690\u85CF";
  });
  urlInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      run("save");
    }
  });
  setBusy(true, "reload");
  Promise.resolve(ctx.invoke("settings.state", {})).then((state) => {
    if (disposed) return;
    busy = false;
    setBusy(false);
    applyState(state);
    setMessage("");
  }).catch((error) => {
    if (disposed) return;
    busy = false;
    setBusy(false);
    setMessage(errorText(error), "error");
  });
  const themeObserver = typeof MutationObserver === "function" ? new MutationObserver(() => {
    wrap.dataset.theme = currentTheme();
  }) : null;
  themeObserver?.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme", "theme-mode"]
  });
  return function cleanup() {
    disposed = true;
    themeObserver?.disconnect();
    root.replaceChildren();
  };
}
return function(bridge){return typeof settingsSurface === "function" ? settingsSurface(bridge) : __ceruDeps.sdk.mountComponent(settingsSurface,bridge);};};

const surfaces = {
"recommend": ViewRecommendSurface,
"settings": ViewSettingsSurface
};

// Additional plugin module: server.main
const ServerMainModule = /* @ceru-self-contained */ async function ServerMainModule(ctx) {
"use strict";
const __ceru_entry = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
    get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
  }) : x)(function(x) {
    if (typeof require !== "undefined") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + x + '" is not supported');
  });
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

  // src/playback-server.js
  var playback_server_exports = {};
  __export(playback_server_exports, {
    default: () => playback_server_default
  });
  var import_node_fs = __toESM(__require("node:fs"), 1);
  var import_node_os = __toESM(__require("node:os"), 1);
  var import_node_path = __toESM(__require("node:path"), 1);
  var import_node_zlib = __toESM(__require("node:zlib"), 1);
  var import_node_crypto2 = __toESM(__require("node:crypto"), 1);
  var import_node_module = __require("node:module");
  var import_node_sqlite = __require("node:sqlite");

  // node_modules/@shiqianjiang/ceru-plugin-sdk/dist/server.js
  function defineServer(entry) {
    return entry;
  }

  // src/audioDecryptor.js
  var import_node_crypto = __toESM(__require("node:crypto"), 1);
  var ValidationError = class extends Error {
    constructor(message) {
      super(message);
      this.name = "ValidationError";
    }
  };
  var encryptedBoxTypes = /* @__PURE__ */ new Set(["senc", "saio", "saiz", "sinf", "schi", "tenc", "schm", "frma"]);
  var containerBoxTypes = /* @__PURE__ */ new Set(["moov", "trak", "mdia", "minf", "stbl", "stsd"]);
  var maxSampleCount = 2e5;
  var maxChunkCount = 2e5;
  var maxStscEntryCount = 2e4;
  function decodeBase36(codePoint) {
    if (codePoint >= 48 && codePoint <= 57) return codePoint - 48;
    if (codePoint >= 97 && codePoint <= 122) return codePoint - 97 + 10;
    return 255;
  }
  function bitCount(number) {
    let value = number - (number >> 1 & 1431655765);
    value = (value & 858993459) + (value >> 2 & 858993459);
    return (value + (value >> 4) & 252645135) * 16843009 >> 24;
  }
  function decryptSpadeInner(spadeKey) {
    const result = new Uint8Array(spadeKey);
    const buffer = new Uint8Array(2 + spadeKey.length);
    buffer.set([250, 85], 0);
    buffer.set(spadeKey, 2);
    for (let index = 0; index < result.length; index += 1) {
      let value = (spadeKey[index] ^ buffer[index]) - bitCount(index) - 21;
      while (value < 0) value += 255;
      result[index] = value;
    }
    return result;
  }
  function decryptSpade(spadeKeyBytes) {
    const spadeKeyLength = spadeKeyBytes.length;
    if (spadeKeyLength < 3) return "";
    const paddingLength = (spadeKeyBytes[0] ^ spadeKeyBytes[1] ^ spadeKeyBytes[2]) - 48;
    if (spadeKeyLength < paddingLength + 2) return "";
    const innerInput = spadeKeyBytes.slice(1, spadeKeyLength - paddingLength);
    const decodedBuffer = decryptSpadeInner(innerInput);
    if (decodedBuffer.length === 0) return "";
    const skipBytes = decodeBase36(decodedBuffer[0]);
    const decodedMessageLength = spadeKeyLength - paddingLength - 2;
    const endIndex = 1 + decodedMessageLength - skipBytes;
    if (endIndex > decodedBuffer.length) return "";
    return Buffer.from(decodedBuffer.slice(1, endIndex)).toString("utf8");
  }
  function decryptSpadeA(spadeA) {
    try {
      return decryptSpade(new Uint8Array(Buffer.from(String(spadeA || "").trim(), "base64")));
    } catch (_) {
      return "";
    }
  }
  function isHexKey(value) {
    return typeof value === "string" && /^[a-f0-9]{32}$/i.test(value.trim());
  }
  function hexToBytes(hex) {
    if (!isHexKey(hex)) throw new ValidationError("hex_key 必须是 32 位十六进制 AES-128 密钥");
    return Buffer.from(hex, "hex");
  }
  function asUint8Array(input) {
    if (input instanceof Uint8Array) return input;
    if (Buffer.isBuffer(input)) return new Uint8Array(input.buffer, input.byteOffset, input.byteLength);
    if (input instanceof ArrayBuffer) return new Uint8Array(input);
    throw new ValidationError("音频数据必须是 Buffer、Uint8Array 或 ArrayBuffer");
  }
  function concatUint8Arrays(arrays) {
    const totalLength = arrays.reduce((sum, array) => sum + array.length, 0);
    const result = new Uint8Array(totalLength);
    let offset = 0;
    for (const array of arrays) {
      result.set(array, offset);
      offset += array.length;
    }
    return result;
  }
  function readUint32BE(fileData, offset) {
    if (!Number.isInteger(offset) || offset < 0 || offset + 4 > fileData.length) {
      throw new ValidationError("音频容器结构无效");
    }
    return new DataView(fileData.buffer, fileData.byteOffset, fileData.byteLength).getUint32(offset, false);
  }
  function writeUint32BE(value) {
    const output = new Uint8Array(4);
    new DataView(output.buffer).setUint32(0, value, false);
    return output;
  }
  function readAscii(fileData, start, end) {
    return Buffer.from(fileData.subarray(start, end)).toString("ascii");
  }
  var MP4Box = class _MP4Box {
    constructor(fileData, offset) {
      this.offset = offset;
      this.size = readUint32BE(fileData, offset);
      this.type = readAscii(fileData, offset + 4, offset + 8);
      this.data = fileData.subarray(offset + 8, offset + this.size);
    }
    static findBox(fileData, boxType, offset = 0, end = null) {
      const searchEnd = end === null ? fileData.length : end;
      let position = offset;
      while (position < searchEnd) {
        if (position + 8 > searchEnd) break;
        const boxSize = readUint32BE(fileData, position);
        if (boxSize === 0 || boxSize > searchEnd - position || boxSize < 8) break;
        const currentType = readAscii(fileData, position + 4, position + 8);
        if (currentType === boxType) return new _MP4Box(fileData, position);
        position += boxSize;
      }
      return null;
    }
  };
  function requireBox(box, name) {
    if (!box) throw new ValidationError(`音频容器缺少 ${name} box`);
    return box;
  }
  function parseStsz(stszData) {
    const sampleSize = readUint32BE(stszData, 4);
    const sampleCount = readUint32BE(stszData, 8);
    if (sampleCount > maxSampleCount) throw new ValidationError("音频样本数量超过限制");
    if (sampleSize !== 0) return new Array(sampleCount).fill(sampleSize);
    const requiredLength = 12 + sampleCount * 4;
    if (requiredLength > stszData.length) throw new ValidationError("stsz box 样本大小数据不完整");
    const sampleSizes = [];
    for (let index = 0; index < sampleCount; index += 1) {
      sampleSizes.push(readUint32BE(stszData, 12 + index * 4));
    }
    return sampleSizes;
  }
  function parseStsc(stscData) {
    const entryCount = readUint32BE(stscData, 4);
    if (entryCount > maxStscEntryCount) throw new ValidationError("stsc entry 数量超过限制");
    const requiredLength = 8 + entryCount * 12;
    if (requiredLength > stscData.length) throw new ValidationError("stsc box 数据不完整");
    const entries = [];
    for (let index = 0; index < entryCount; index += 1) {
      const baseOffset = 8 + index * 12;
      entries.push({
        firstChunk: readUint32BE(stscData, baseOffset),
        samplesPerChunk: readUint32BE(stscData, baseOffset + 4),
        id: readUint32BE(stscData, baseOffset + 8)
      });
    }
    return entries;
  }
  function parseSenc(sencData) {
    const sampleCount = readUint32BE(sencData, 4);
    if (sampleCount > maxSampleCount) throw new ValidationError("senc 样本数量超过限制");
    const requiredLength = 8 + sampleCount * 8;
    if (requiredLength > sencData.length) throw new ValidationError("senc box IV 数据不完整");
    const ivs = [];
    let position = 8;
    for (let index = 0; index < sampleCount; index += 1) {
      const iv = new Uint8Array(16);
      iv.set(sencData.subarray(position, position + 8));
      ivs.push(iv);
      position += 8;
    }
    return ivs;
  }
  function calculateChunkOffsets(sampleSizes, stscEntries, chunkCount, baseOffset) {
    const offsets = [];
    let currentOffset = baseOffset;
    let sampleIndex = 0;
    for (let chunkIndex = 1; chunkIndex <= chunkCount; chunkIndex += 1) {
      offsets.push(currentOffset);
      let samplesPerChunk = 0;
      for (let entryIndex = 0; entryIndex < stscEntries.length; entryIndex += 1) {
        const currentEntry = stscEntries[entryIndex];
        const nextEntry = stscEntries[entryIndex + 1];
        if (chunkIndex >= currentEntry.firstChunk && (!nextEntry || chunkIndex < nextEntry.firstChunk)) {
          samplesPerChunk = currentEntry.samplesPerChunk;
          break;
        }
      }
      for (let sampleOffset = 0; sampleOffset < samplesPerChunk; sampleOffset += 1) {
        if (sampleIndex < sampleSizes.length) currentOffset += sampleSizes[sampleIndex];
        sampleIndex += 1;
      }
    }
    return offsets;
  }
  function updateStco(stcoData, offsets) {
    const chunkCount = readUint32BE(stcoData, 4);
    if (offsets.length < chunkCount) throw new ValidationError("stco 偏移数量不足");
    const header = stcoData.subarray(0, 8);
    const body = new Uint8Array(chunkCount * 4);
    const view = new DataView(body.buffer);
    for (let index = 0; index < chunkCount; index += 1) view.setUint32(index * 4, offsets[index], false);
    return concatUint8Arrays([header, body]);
  }
  function processBoxTree(fileData, offset, size, newMdatOffset, context) {
    const parts = [];
    let position = offset + 8;
    const end = offset + size;
    while (position < end) {
      if (position + 8 > end) {
        parts.push(fileData.subarray(position, end));
        break;
      }
      const boxSize = readUint32BE(fileData, position);
      if (boxSize < 8 || boxSize > end - position) {
        parts.push(fileData.subarray(position, end));
        break;
      }
      const type = readAscii(fileData, position + 4, position + 8);
      if (encryptedBoxTypes.has(type)) {
        position += boxSize;
        continue;
      }
      if (type === "enca") {
        const inner = processBoxTree(fileData, position, boxSize, newMdatOffset, context);
        parts.push(writeUint32BE(inner.length + 8), Buffer.from("mp4a"), inner);
        position += boxSize;
        continue;
      }
      if (type === "stco") {
        const offsets = calculateChunkOffsets(context.sampleSizes, context.stscEntries, context.chunkCount, newMdatOffset);
        const updatedBody = updateStco(fileData.subarray(position + 8, position + boxSize), offsets);
        parts.push(writeUint32BE(updatedBody.length + 8), Buffer.from("stco"), updatedBody);
        position += boxSize;
        continue;
      }
      if (containerBoxTypes.has(type)) {
        const inner = processBoxTree(fileData, position, boxSize, newMdatOffset, context);
        parts.push(writeUint32BE(inner.length + 8), Buffer.from(type), inner);
        position += boxSize;
        continue;
      }
      parts.push(fileData.subarray(position, position + boxSize));
      position += boxSize;
    }
    return concatUint8Arrays(parts);
  }
  function scanForFlacMetadata(stsdData) {
    const marker = Buffer.from("dfLa");
    for (let index = 4; index < stsdData.length - 4; index += 1) {
      if (stsdData[index] === marker[0] && stsdData[index + 1] === marker[1] && stsdData[index + 2] === marker[2] && stsdData[index + 3] === marker[3]) {
        const boxSize = readUint32BE(stsdData, index - 4);
        if (boxSize >= 8 && index - 4 + boxSize <= stsdData.length) {
          return stsdData.subarray(index + 4, index - 4 + boxSize);
        }
      }
    }
    return null;
  }
  function decryptCtr(encryptedSample, keyBytes, iv) {
    const decipher = import_node_crypto.default.createDecipheriv(`aes-${keyBytes.length * 8}-ctr`, keyBytes, Buffer.from(iv));
    decipher.setAutoPadding(false);
    return Buffer.concat([decipher.update(Buffer.from(encryptedSample)), decipher.final()]);
  }
  function decryptAudioBuffer(input, hexKey) {
    const fileData = asUint8Array(input);
    const keyBytes = hexToBytes(hexKey);
    const ftyp = MP4Box.findBox(fileData, "ftyp");
    const moov = requireBox(MP4Box.findBox(fileData, "moov"), "moov");
    const trak = requireBox(MP4Box.findBox(fileData, "trak", moov.offset + 8, moov.offset + moov.size), "trak");
    const mdia = requireBox(MP4Box.findBox(fileData, "mdia", trak.offset + 8, trak.offset + trak.size), "mdia");
    const minf = requireBox(MP4Box.findBox(fileData, "minf", mdia.offset + 8, mdia.offset + mdia.size), "minf");
    const stbl = requireBox(MP4Box.findBox(fileData, "stbl", minf.offset + 8, minf.offset + minf.size), "stbl");
    const stsd = requireBox(MP4Box.findBox(fileData, "stsd", stbl.offset + 8, stbl.offset + stbl.size), "stsd");
    const stsz = requireBox(MP4Box.findBox(fileData, "stsz", stbl.offset + 8, stbl.offset + stbl.size), "stsz");
    const stsc = requireBox(MP4Box.findBox(fileData, "stsc", stbl.offset + 8, stbl.offset + stbl.size), "stsc");
    const stco = requireBox(MP4Box.findBox(fileData, "stco", stbl.offset + 8, stbl.offset + stbl.size), "stco");
    const mdat = requireBox(MP4Box.findBox(fileData, "mdat"), "mdat");
    let senc = MP4Box.findBox(fileData, "senc", stbl.offset + 8, stbl.offset + stbl.size);
    if (!senc) senc = MP4Box.findBox(fileData, "senc", moov.offset + 8, moov.offset + moov.size);
    requireBox(senc, "senc");
    const sampleSizes = parseStsz(stsz.data);
    const stscEntries = parseStsc(stsc.data);
    const chunkCount = readUint32BE(stco.data, 4);
    if (chunkCount > maxChunkCount) throw new ValidationError("音频 chunk 数量超过限制");
    if (8 + chunkCount * 4 > stco.data.length) throw new ValidationError("stco box 数据不完整");
    const ivs = parseSenc(senc.data);
    if (ivs.length < sampleSizes.length) throw new ValidationError("senc IV 数量少于样本数量");
    const encryptedPayloadSize = sampleSizes.reduce((sum, sampleSize) => sum + sampleSize, 0);
    if (encryptedPayloadSize > mdat.size - 8) throw new ValidationError("样本总大小超过 mdat 数据范围");
    const decryptedSamples = [];
    let sampleOffset = mdat.offset + 8;
    for (let index = 0; index < sampleSizes.length; index += 1) {
      const sampleSize = sampleSizes[index];
      if (sampleOffset + sampleSize > fileData.length) throw new ValidationError("音频样本数据不完整");
      decryptedSamples.push(decryptCtr(fileData.subarray(sampleOffset, sampleOffset + sampleSize), keyBytes, ivs[index]));
      sampleOffset += sampleSize;
    }
    const flacMetadata = scanForFlacMetadata(stsd.data);
    if (flacMetadata) {
      const metadataStart = flacMetadata.length > 4 ? 4 : 0;
      const outputBuffer = Buffer.from(concatUint8Arrays([Buffer.from("fLaC"), flacMetadata.subarray(metadataStart), ...decryptedSamples]));
      return {
        buffer: outputBuffer,
        extension: ".flac",
        content_type: "audio/flac",
        codec: "flac",
        sample_count: sampleSizes.length
      };
    }
    const context = { sampleSizes, stscEntries, chunkCount };
    const ftypSize = ftyp ? ftyp.size : 0;
    const dummyMoov = processBoxTree(fileData, moov.offset, moov.size, 0, context);
    const newMdatOffset = ftypSize + dummyMoov.length + 16;
    const cleanMoovData = processBoxTree(fileData, moov.offset, moov.size, newMdatOffset, context);
    const cleanMoov = concatUint8Arrays([writeUint32BE(cleanMoovData.length + 8), Buffer.from("moov"), cleanMoovData]);
    const mdatData = concatUint8Arrays(decryptedSamples);
    const newMdat = concatUint8Arrays([writeUint32BE(mdatData.length + 8), Buffer.from("mdat"), mdatData]);
    const finalParts = [];
    if (ftyp) finalParts.push(fileData.subarray(ftyp.offset, ftyp.offset + ftyp.size));
    finalParts.push(cleanMoov, newMdat);
    return {
      buffer: Buffer.from(concatUint8Arrays(finalParts)),
      extension: ".m4a",
      content_type: "audio/mp4",
      codec: "mp4",
      sample_count: sampleSizes.length
    };
  }

  // src/gateway-config.js
  var GATEWAY_STORAGE_KEY = "soda.gateway";
  var DEFAULT_GATEWAY_PORT = 8899;
  function isObject(value) {
    return !!value && typeof value === "object" && !Array.isArray(value);
  }
  function normalizeGatewayBase(value) {
    const raw = String(value || "").trim().replace(/\/+$/, "");
    if (!raw) return "";
    try {
      const parsed = new URL(raw);
      if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return "";
      if (parsed.username || parsed.password || parsed.search || parsed.hash) return "";
      return (parsed.origin + parsed.pathname.replace(/\/+$/, "")).replace(/\/+$/, "");
    } catch (error) {
      return "";
    }
  }
  function normalizeGatewayPort(value) {
    if (value === void 0 || value === null) return 0;
    if (typeof value === "boolean") return null;
    const raw = typeof value === "string" ? value.trim() : value;
    if (raw === "") return 0;
    const port = Number(raw);
    if (!Number.isInteger(port) || port < 0 || port > 65535) return null;
    return port;
  }
  function isPrivateOrLocalHost(hostname) {
    const host = String(hostname || "").toLowerCase().replace(/^\[|\]$/g, "").replace(/\.+$/, "");
    if (!host) return false;
    if (host === "localhost" || host.endsWith(".local") || host.endsWith(".internal")) return true;
    if (host === "::1" || host === "::" || /^f[cd]/.test(host) || /^fe[89ab]/.test(host)) return true;
    if (/^127\./.test(host) || /^10\./.test(host) || /^192\.168\./.test(host)) return true;
    if (/^169\.254\./.test(host)) return true;
    if (/^172\.(1[6-9]|2\d|3[01])\./.test(host)) return true;
    return false;
  }
  function applyLanPort(gatewayUrl, gatewayPort, gatewayLan) {
    if (!gatewayLan || !gatewayUrl || !Number.isInteger(gatewayPort) || gatewayPort <= 0) {
      return gatewayUrl;
    }
    try {
      const parsed = new URL(gatewayUrl);
      if (!isPrivateOrLocalHost(parsed.hostname)) return gatewayUrl;
      parsed.port = String(gatewayPort);
      return (parsed.origin + parsed.pathname.replace(/\/+$/, "")).replace(/\/+$/, "");
    } catch (error) {
      return gatewayUrl;
    }
  }
  function pickConfigSource(raw) {
    if (!isObject(raw)) return {};
    if (raw.gatewayUrl !== void 0 || raw.gatewayToken !== void 0 || raw.gatewayPort !== void 0 || raw.gatewayLan !== void 0) {
      return raw;
    }
    return isObject(raw.config) ? raw.config : {};
  }
  function normalizeGatewaySettings(raw) {
    const source = pickConfigSource(raw);
    let gatewayPort = (() => {
      const port = normalizeGatewayPort(source.gatewayPort);
      return port === null ? 0 : port;
    })();
    const gatewayLan = source.gatewayLan === true;
    const gatewayBase2 = normalizeGatewayBase(source.gatewayUrl);
    if (gatewayBase2) {
      try {
        const parsed = new URL(gatewayBase2);
        if (parsed.port) gatewayPort = Number(parsed.port);
        else if (!gatewayPort) gatewayPort = DEFAULT_GATEWAY_PORT;
      } catch (error) {
      }
    }
    const gatewayUrl = applyLanPort(
      gatewayBase2,
      gatewayPort,
      gatewayLan
    );
    const gatewayToken2 = typeof source.gatewayToken === "string" ? source.gatewayToken.trim() : "";
    return {
      gatewayUrl,
      gatewayToken: gatewayToken2,
      gatewayPort,
      gatewayLan,
      enabled: !!(gatewayUrl && gatewayToken2)
    };
  }
  async function loadGatewaySettings(ctx) {
    let manifestConfig = {};
    try {
      if (ctx && ctx.config && typeof ctx.config.get === "function") {
        manifestConfig = await ctx.config.get();
      }
    } catch (error) {
      manifestConfig = {};
    }
    let saved = null;
    try {
      if (ctx && ctx.storage && typeof ctx.storage.get === "function") {
        saved = await ctx.storage.get(GATEWAY_STORAGE_KEY);
      }
    } catch (error) {
      saved = null;
    }
    return normalizeGatewaySettings({
      ...pickConfigSource(manifestConfig),
      ...isObject(saved) ? saved : {}
    });
  }

  // src/playback-server.js
  var SERVICE_VERSION = "1.7.2";
  var publicBase = "";
  var gatewayBase = "";
  var gatewayToken = "";
  var gatewayContext = null;
  var serverPort = 0;
  var serverLan = false;
  var serverLanError = "";
  var configuredPort = 0;
  var portFallback = false;
  var logInfo = () => {
  };
  var logError = () => {
  };
  var PC_UA = "LunaPC/3.7.0(452316191)";
  var PC_VERSION_NAME = "3.7.0";
  var PC_VERSION_CODE = "30070000";
  var TRACK_V2 = "https://api.qishui.com/luna/pc/track_v2";
  var CACHE_TTL_MS = 10 * 60 * 1e3;
  var CACHE_MAX_ENTRIES = 4;
  var CACHE_MAX_BYTES = 96 * 1024 * 1024;
  var MAX_AUDIO_BYTES = 80 * 1024 * 1024;
  var requireLocal = (0, import_node_module.createRequire)(import_node_path.default.join(process.cwd(), "soda-playback.cjs"));
  var ServiceError = class extends Error {
    constructor(code, message, status = 500) {
      super(message);
      this.name = "ServiceError";
      this.code = code;
      this.status = status;
    }
  };
  function profileDir() {
    return (process.env.SODA_PROFILE_DIR || "").trim() || import_node_path.default.join(process.env.APPDATA || import_node_path.default.join(import_node_os.default.homedir(), "AppData", "Roaming"), "SodaMusic");
  }
  function clientVersionDir() {
    const explicit = (process.env.SODA_CLIENT_DIR || "").trim();
    if (explicit) return explicit;
    const root = import_node_path.default.join(
      process.env.LOCALAPPDATA || import_node_path.default.join(import_node_os.default.homedir(), "AppData", "Local"),
      "Programs",
      "Soda Music"
    );
    if (!import_node_fs.default.existsSync(root)) return "";
    const dirs = import_node_fs.default.readdirSync(root).filter((name) => /^\d+\.\d+\.\d+/.test(name)).sort((a, b) => a.localeCompare(b, void 0, { numeric: true }));
    return dirs.length ? import_node_path.default.join(root, dirs[dirs.length - 1]) : root;
  }
  function bdmsPath() {
    const explicit = (process.env.QISHUI_BDMS_PATH || "").trim();
    if (explicit) return explicit;
    const dir = clientVersionDir();
    if (!dir) return "";
    for (const candidate of [
      import_node_path.default.join(dir, "resources", "app.asar.unpacked", "bdms.node"),
      import_node_path.default.join(dir, "resources", "app.asar.unpacked", "mssdk", "bdms.node")
    ]) {
      if (import_node_fs.default.existsSync(candidate)) return candidate;
    }
    return "";
  }
  function cookieDbPath() {
    return (process.env.SODA_COOKIE_DB || "").trim() || import_node_path.default.join(profileDir(), "Network", "Cookies");
  }
  var cachedCookieHeader = "";
  var cachedCookieAt = 0;
  function loadCookieHeader() {
    if (process.env.SODA_COOKIE && process.env.SODA_COOKIE.trim()) {
      return process.env.SODA_COOKIE.trim();
    }
    if (cachedCookieHeader && Date.now() - cachedCookieAt < 3e4) return cachedCookieHeader;
    const source = cookieDbPath();
    if (!import_node_fs.default.existsSync(source)) {
      throw new ServiceError(
        "COOKIE_MISSING",
        "未找到汽水音乐客户端登录态。请先安装并登录官方汽水音乐 PC 客户端，或设置 SODA_COOKIE。",
        503
      );
    }
    const temp = import_node_path.default.join(import_node_os.default.tmpdir(), "soda-playback-cookies-" + process.pid + ".sqlite");
    let db;
    try {
      import_node_fs.default.copyFileSync(source, temp);
      db = new import_node_sqlite.DatabaseSync(temp);
      const rows = db.prepare(
        "SELECT host_key, name, value FROM cookies WHERE host_key LIKE '%qishui.com%' AND length(value) > 0"
      ).all();
      const cookies = /* @__PURE__ */ new Map();
      for (const row of rows) {
        if (row && typeof row.name === "string" && typeof row.value === "string") {
          cookies.set(row.name, row.value);
        }
      }
      if (!cookies.has("sessionid") && !cookies.has("sessionid_ss")) {
        throw new ServiceError(
          "COOKIE_MISSING",
          "汽水音乐 PC 客户端尚未登录。请先在官方客户端完成登录。",
          503
        );
      }
      const header = Array.from(cookies.entries()).map(([key, value]) => key + "=" + value).join("; ");
      cachedCookieHeader = header;
      cachedCookieAt = Date.now();
      return header;
    } catch (error) {
      if (error instanceof ServiceError) throw error;
      throw new ServiceError("COOKIE_READ", "读取汽水音乐客户端登录态失败：" + error.message, 503);
    } finally {
      try {
        if (db) db.close();
      } catch (error) {
      }
      try {
        import_node_fs.default.unlinkSync(temp);
      } catch (error) {
      }
    }
  }
  function loadDevice() {
    const envDid = (process.env.SODA_DEVICE_ID || "").trim();
    const envIid = (process.env.SODA_INSTALL_ID || "").trim();
    if (envDid) return { did: envDid, iid: envIid || envDid };
    const file = import_node_path.default.join(profileDir(), "DeviceV1");
    if (!import_node_fs.default.existsSync(file)) {
      throw new ServiceError(
        "DEVICE_MISSING",
        "未找到官方汽水客户端的设备身份（DeviceV1）。请先启动一次官方客户端，或设置 SODA_DEVICE_ID / SODA_INSTALL_ID。",
        503
      );
    }
    try {
      const info = JSON.parse(import_node_zlib.default.gunzipSync(import_node_fs.default.readFileSync(file)).toString("utf8"));
      if (!info || typeof info.did !== "string" || !info.did) throw new Error("did 缺失");
      return { did: info.did, iid: typeof info.iid === "string" && info.iid ? info.iid : info.did };
    } catch (error) {
      throw new ServiceError("DEVICE_READ", "读取官方客户端设备身份失败：" + error.message, 503);
    }
  }
  var bdms = null;
  var bdmsDeviceId = "";
  function loadBdms(deviceId) {
    if (!bdms) {
      const file = bdmsPath();
      if (!file || !import_node_fs.default.existsSync(file)) {
        throw new ServiceError(
          "SIGNER_MISSING",
          "未找到官方汽水 PC 客户端的签名组件 bdms.node。请安装官方客户端，或设置 QISHUI_BDMS_PATH。",
          503
        );
      }
      try {
        bdms = requireLocal(file);
      } catch (error) {
        throw new ServiceError("SIGNER_LOAD", "加载官方签名组件失败：" + error.message, 503);
      }
    }
    if (bdmsDeviceId !== deviceId) {
      try {
        bdms.init({ deviceId });
        bdmsDeviceId = deviceId;
      } catch (error) {
        throw new ServiceError("SIGNER_INIT", "初始化官方签名组件失败：" + error.message, 503);
      }
    }
    return bdms;
  }
  function signRequest(url, headers, body) {
    const device = loadDevice();
    const signer = loadBdms(device.did);
    const headerLines = Object.entries(headers).filter(([name, value]) => name && value !== void 0 && value !== null).flatMap(([name, value]) => [name + "\r\n" + String(value)]).join("\r\n");
    const raw = signer.generateHttpSignatureHeaders(url, headerLines) || "";
    const fields = raw.split("\r\n").filter((item) => item.trim());
    const signed = {};
    for (let index = 0; index + 1 < fields.length; index += 2) signed[fields[index]] = fields[index + 1];
    if (!signed["X-Helios"] || !signed["X-Medusa"]) {
      throw new ServiceError("SIGN_FAILED", "官方签名组件未返回完整签名头", 502);
    }
    return signed;
  }
  function pcCommonParams(device) {
    return {
      aid: "386088",
      app_name: "luna_pc",
      region: "cn",
      geo_region: "cn",
      os_region: "cn",
      sim_region: "",
      device_id: device.did,
      cdid: "",
      iid: device.iid,
      version_name: PC_VERSION_NAME,
      version_code: PC_VERSION_CODE,
      channel: "official",
      build_mode: "master",
      network_carrier: "",
      ac: "wifi",
      tz_name: "Asia/Shanghai",
      resolution: "",
      device_platform: "windows",
      device_type: "Windows",
      os_version: "Windows 11",
      fp: device.did
    };
  }
  function imageUrl(value) {
    if (!value) return "";
    if (typeof value === "string") return /^(https?:|data:image\/)/i.test(value) ? value : "";
    if (Array.isArray(value)) {
      for (const item of value) {
        const found = imageUrl(item);
        if (found) return found;
      }
      return "";
    }
    if (typeof value !== "object") return "";
    const list = Array.isArray(value.url_list) ? value.url_list : Array.isArray(value.urls) ? value.urls : null;
    if (value.uri && list && list.length) {
      const prefix = String(list[0] || "");
      if (/^https?:\/\//i.test(prefix)) {
        const base = prefix + String(value.uri);
        const templatePrefix = typeof value.template_prefix === "string" ? value.template_prefix.trim().replace(/^~+/, "") : "";
        return templatePrefix ? base + "~" + templatePrefix + "-resize:500:500:0:0.jpg" : base + "~c5_500x500.jpg";
      }
    }
    if (value.url) {
      const direct = imageUrl(value.url);
      if (direct) return direct;
    }
    if (list) {
      for (const item of list) {
        if (typeof item === "string" && /^https?:\/\//i.test(item)) return item;
      }
    }
    for (const key of ["url_cover", "cover", "cover_url", "image", "avatar", "medium_avatar_url"]) {
      if (value[key]) {
        const found = imageUrl(value[key]);
        if (found) return found;
      }
    }
    return "";
  }
  function unixTimeText(value) {
    const n = Number(value);
    if (!Number.isFinite(n) || n <= 0) return "";
    const ms = n > 1e12 ? n : n * 1e3;
    const date = new Date(ms);
    if (Number.isNaN(date.getTime())) return "";
    const pad = (v) => String(v).padStart(2, "0");
    return date.getFullYear() + "-" + pad(date.getMonth() + 1) + "-" + pad(date.getDate()) + " " + pad(date.getHours()) + ":" + pad(date.getMinutes());
  }
  function pcUrl(pathname, params) {
    const url = new URL("https://api.qishui.com" + pathname);
    for (const [key, value] of Object.entries(params || {})) {
      if (value !== void 0 && value !== null) url.searchParams.set(key, String(value));
    }
    const device = loadDevice();
    for (const [key, value] of Object.entries(pcCommonParams(device))) {
      if (!url.searchParams.has(key)) url.searchParams.set(key, String(value));
    }
    return url;
  }
  async function pcApi(method, pathname, params, bodyObj) {
    const cookie = loadCookieHeader();
    const url = pcUrl(pathname, params);
    const body = bodyObj === void 0 ? void 0 : JSON.stringify(bodyObj);
    const headers = {
      "content-type": "application/json; charset=utf-8",
      "user-agent": PC_UA,
      "x-luna-background-type": "foreground",
      "x-luna-is-background-req": "0",
      "x-luna-is-local-user": "0",
      "x-tt-trace-id": "00-" + import_node_crypto2.default.randomBytes(8).toString("hex") + "-" + import_node_crypto2.default.randomBytes(8).toString("hex") + "-01",
      cookie
    };
    if (body !== void 0) {
      headers["x-ss-stub"] = import_node_crypto2.default.createHash("md5").update(body).digest("hex").toUpperCase();
    }
    const signed = signRequest(url.href, headers, body);
    let response;
    try {
      response = await fetch(url.href, {
        method,
        headers: { ...headers, ...signed },
        body,
        redirect: "error",
        signal: AbortSignal.timeout(3e4)
      });
    } catch (error) {
      throw new ServiceError("UPSTREAM_NETWORK", "请求汽水音乐接口失败：" + error.message, 502);
    }
    const text = await response.text();
    if (!response.ok) {
      throw new ServiceError(
        "UPSTREAM_HTTP",
        "汽水音乐接口返回 HTTP " + response.status,
        response.status === 401 || response.status === 403 ? 401 : 502
      );
    }
    if (!text) throw new ServiceError("UPSTREAM_EMPTY", "汽水音乐未返回数据", 502);
    let payload;
    try {
      payload = JSON.parse(text);
    } catch (error) {
      throw new ServiceError("UPSTREAM_JSON", "汽水音乐接口返回了无法解析的数据", 502);
    }
    const code = payload && payload.status_info && payload.status_info.status_code;
    if (code !== void 0 && code !== null && Number(code) !== 0) {
      throw new ServiceError("UPSTREAM_BUSINESS", "汽水音乐拒绝请求（" + code + "）", 502);
    }
    return payload;
  }
  function normalizeRequestedQuality(value) {
    const q = String(value || "320k").toLowerCase();
    if (q.includes("flac") || q.includes("loss") || q === "best" || q === "auto") return "flac";
    if (q === "128k" || q === "64k" || q === "low" || q === "medium") return "128k";
    return "320k";
  }
  function qualityPreference(requested) {
    if (requested === "flac") return ["lossless", "hi_res", "highest", "higher", "medium"];
    if (requested === "128k") return ["higher", "medium"];
    return ["hi_res", "highest", "higher", "medium"];
  }
  function pickCandidate(videoModel, requested) {
    const list = Array.isArray(videoModel && videoModel.video_list) ? videoModel.video_list : [];
    const encrypted = list.filter(
      (item) => item && typeof item.main_url === "string" && item.main_url.startsWith("https://") && item.encrypt_info && typeof item.encrypt_info.spade_a === "string"
    );
    for (const quality of qualityPreference(requested)) {
      const matches = encrypted.filter((item) => String(item.video_meta && item.video_meta.quality) === quality);
      if (!matches.length) continue;
      matches.sort((a, b) => Number(b.video_meta?.bitrate || 0) - Number(a.video_meta?.bitrate || 0));
      return { item: matches[0], quality };
    }
    return null;
  }
  async function fetchTrackPlayer(trackId, requested) {
    const cookie = loadCookieHeader();
    const device = loadDevice();
    const url = TRACK_V2 + "?" + new URLSearchParams(pcCommonParams(device)).toString();
    const body = JSON.stringify({
      track_id: trackId,
      media_type: "track",
      queue_type: "search_one_track",
      scene_name: "search"
    });
    const headers = {
      "content-type": "application/json; charset=utf-8",
      "user-agent": PC_UA,
      "x-luna-background-type": "foreground",
      "x-luna-is-background-req": "0",
      "x-luna-is-local-user": "0",
      "x-tt-trace-id": "00-" + import_node_crypto2.default.randomBytes(8).toString("hex") + "-" + import_node_crypto2.default.randomBytes(8).toString("hex") + "-01",
      "x-ss-stub": import_node_crypto2.default.createHash("md5").update(body).digest("hex").toUpperCase(),
      cookie
    };
    const signed = signRequest(url, headers, body);
    let response;
    try {
      response = await fetch(url, {
        method: "POST",
        headers: { ...headers, ...signed },
        body,
        redirect: "error",
        signal: AbortSignal.timeout(3e4)
      });
    } catch (error) {
      throw new ServiceError("UPSTREAM_NETWORK", "请求汽水音乐完整播放接口失败：" + error.message, 502);
    }
    const text = await response.text();
    if (!response.ok) {
      throw new ServiceError(
        "UPSTREAM_HTTP",
        "汽水音乐完整播放接口返回 HTTP " + response.status,
        response.status === 401 || response.status === 403 ? 401 : 502
      );
    }
    if (!text) {
      throw new ServiceError(
        "UPSTREAM_EMPTY",
        "汽水音乐未返回完整播放数据。请确认官方客户端登录态有效，且账号有该歌曲的播放权益。",
        502
      );
    }
    let payload;
    try {
      payload = JSON.parse(text);
    } catch (error) {
      throw new ServiceError("UPSTREAM_JSON", "汽水音乐完整播放接口返回了无法解析的数据", 502);
    }
    const code = payload && payload.status_info && payload.status_info.status_code;
    if (code !== void 0 && code !== null && Number(code) !== 0) {
      throw new ServiceError("UPSTREAM_BUSINESS", "汽水音乐拒绝完整播放请求（" + code + "）", 502);
    }
    if (!payload || !payload.track_player) {
      throw new ServiceError("UPSTREAM_EMPTY", "汽水音乐未返回完整播放信息", 502);
    }
    let videoModel;
    try {
      videoModel = typeof payload.track_player.video_model === "string" ? JSON.parse(payload.track_player.video_model) : payload.track_player.video_model;
    } catch (error) {
      throw new ServiceError("UPSTREAM_JSON", "汽水音乐播放信息无法解析", 502);
    }
    const trackDurationMs = Number(payload.track && payload.track.duration) || 0;
    const videoDurationMs = Number(videoModel && videoModel.video_duration) * 1e3 || 0;
    if (trackDurationMs > 2e4 && videoDurationMs > 0 && videoDurationMs < trackDurationMs * 0.85) {
      throw new ServiceError(
        "PREVIEW_ONLY",
        "当前账号或曲目只返回试听片段，未取得整曲。请确认官方客户端账号拥有该曲目的完整播放权益。",
        403
      );
    }
    const picked = pickCandidate(videoModel, requested);
    if (!picked) {
      throw new ServiceError(
        "NO_FULL_AUDIO",
        "汽水音乐没有返回可解密的整曲资源（可能需要会员权益或该曲目仅提供试听）",
        404
      );
    }
    const candidate = picked.item;
    const spade = String(candidate.encrypt_info.spade_a);
    if (!isHexKey(decryptSpadeA(spade))) {
      throw new ServiceError("DECRYPT_KEY", "汽水音乐返回的解密密钥无效", 502);
    }
    return {
      candidate,
      quality: picked.quality,
      videoModel,
      durationMs: videoDurationMs || trackDurationMs || void 0
    };
  }
  function commentUserName(user) {
    return String(
      user && (user.nickname || user.public_name || user.unique_id || user.short_id) || "汽水用户"
    );
  }
  function commentAvatar(user) {
    if (!user) return "";
    return imageUrl(user.medium_avatar_url) || imageUrl(user.thumb_avatar_url) || imageUrl(user.avatar_medium) || imageUrl(user.avatar_thumb) || imageUrl(user.avatar) || "";
  }
  function collectCommentImages(comment) {
    const out = [];
    for (const key of ["image_list", "images", "image_infos", "image_info"]) {
      const value = comment && comment[key];
      if (!value) continue;
      const rows = Array.isArray(value) ? value : [value];
      for (const row of rows) {
        const url = imageUrl(row) || imageUrl(row && (row.origin_url || row.url_list || row.url || row.image || row.medium_url));
        if (url && !out.includes(url)) out.push(url);
        if (out.length >= 9) return out;
      }
    }
    return out;
  }
  function mapReply(raw) {
    const user = raw && raw.user || {};
    return {
      id: String(raw && raw.id || ""),
      userId: String(user.id || ""),
      userName: commentUserName(user),
      avatar: commentAvatar(user),
      text: String(raw && raw.content || "").trim(),
      timeStr: unixTimeText(raw && raw.time_created)
    };
  }
  function mapComment(raw) {
    const user = raw && raw.user || {};
    const mapped = {
      id: String(raw && raw.id || ""),
      userId: String(user.id || ""),
      userName: commentUserName(user),
      avatar: commentAvatar(user),
      timeStr: unixTimeText(raw && raw.time_created),
      location: typeof (raw && raw.ip_label) === "string" ? raw.ip_label : "",
      text: String(raw && raw.content || "").trim(),
      images: collectCommentImages(raw),
      likedCount: Math.max(0, Number(raw && raw.count_digged || 0)),
      reply: []
    };
    return mapped;
  }
  async function fetchComments(trackId, sort, page, count) {
    const cursor = String((page - 1) * count);
    const payload = await pcApi("GET", "/luna/pc/comments", {
      group_id: trackId,
      cursor,
      count: String(count),
      group_type: "0",
      sort_type: sort === "new" ? "time" : "hot"
    });
    const rawComments = Array.isArray(payload && payload.comments) ? payload.comments : [];
    const comments = [];
    const rawById = /* @__PURE__ */ new Map();
    for (const raw of rawComments) {
      const mapped = mapComment(raw);
      if (!mapped.id) continue;
      if (!mapped.text && !mapped.images.length) continue;
      comments.push(mapped);
      rawById.set(mapped.id, raw);
    }
    if (page === 1) {
      let embedded = 0;
      for (const comment of comments) {
        if (embedded >= 2) break;
        const raw = rawById.get(comment.id);
        if (!raw || Number(raw.count_reply || 0) <= 0) continue;
        embedded++;
        try {
          const replies = await pcApi(
            "GET",
            "/luna/pc/comments/" + encodeURIComponent(comment.id) + "/replies",
            { cursor: "0", count: "2", group_id: trackId, group_type: "0" }
          );
          const list = Array.isArray(replies && replies.reply_infos) ? replies.reply_infos : [];
          comment.reply = list.map(mapReply).filter((item) => item.id && item.text);
        } catch (error) {
        }
      }
    }
    const total = Math.max(0, Number(payload && payload.count || 0) || comments.length);
    return {
      comments,
      total,
      maxPage: total > 0 ? Math.ceil(total / count) : comments.length ? 1 : 0
    };
  }
  function pcFeedTrackToPublic(item) {
    const entity = item && item.entity || {};
    const wrapper = entity.track_wrapper || entity.trackWrapper || entity.media && entity.media.track_wrapper || null;
    const track = wrapper && (wrapper.track || wrapper.track_entity) || entity.track || entity.media && entity.media.track_entity || null;
    if (!track || typeof track !== "object") return null;
    if (track.base_info) {
      const id2 = String(track.base_info.id || track.id || "");
      return id2 ? { ...track, id: id2 } : null;
    }
    const id = String(track.id || track.track_id || "");
    if (!/^\d{1,30}$/.test(id)) return null;
    const album = track.album && typeof track.album === "object" && track.album || {};
    const rawArtists = Array.isArray(track.artists) ? track.artists : Array.isArray(track.artist_list) ? track.artist_list : Array.isArray(track.singer_list) ? track.singer_list : [];
    const artistLinks = [];
    for (const artist of rawArtists) {
      const name = typeof artist === "string" ? artist : String(artist && (artist.name || artist.nickname || artist.simple_display_name) || "");
      if (name) artistLinks.push({ id: String(artist && artist.id || ""), name });
    }
    const rawDuration = Number(track.duration ?? track.duration_ms ?? 0);
    const durationMs = Number.isFinite(rawDuration) && rawDuration > 0 ? rawDuration < 1e4 ? Math.round(rawDuration * 1e3) : Math.round(rawDuration) : 0;
    const cover = imageUrl(track.url_cover) || imageUrl(track.cover) || imageUrl(album.url_cover) || imageUrl(album.cover) || imageUrl(entity.url_cover) || imageUrl(entity.cover) || "";
    return {
      id,
      base_info: {
        id,
        name: String(track.name || track.title || "未知歌曲"),
        duration_ms: durationMs
      },
      related_info: {
        artist_links: artistLinks,
        album_link: album.id || album.name ? { id: String(album.id || ""), name: String(album.name || ""), url_cover: album.url_cover || album.cover } : void 0
      },
      display_info: { cover_url: cover || void 0 }
    };
  }
  async function fetchFeedTracks(count) {
    const payload = await pcApi("POST", "/luna/pc/feed/song-tab", {}, {
      is_first_request: true,
      count,
      with_client_cache: false,
      is_did_first_request: false
    });
    const items = Array.isArray(payload && payload.items) ? payload.items : [];
    const tracks = [];
    const seen = /* @__PURE__ */ new Set();
    for (const item of items) {
      if (item && item.type && item.type !== "track") continue;
      const track = pcFeedTrackToPublic(item);
      const id = track && String(track.id || "");
      if (!id || seen.has(id)) continue;
      seen.add(id);
      tracks.push(track);
    }
    return { tracks, hasMore: payload && payload.has_more === true };
  }
  async function downloadAndDecrypt(candidate) {
    let response;
    try {
      response = await fetch(candidate.main_url, {
        headers: {
          "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36"
        },
        redirect: "follow",
        signal: AbortSignal.timeout(12e4)
      });
    } catch (error) {
      throw new ServiceError("AUDIO_NETWORK", "下载汽水音乐音频失败：" + error.message, 502);
    }
    if (!response.ok) {
      throw new ServiceError("AUDIO_HTTP", "下载汽水音乐音频返回 HTTP " + response.status, 502);
    }
    const length = Number(response.headers.get("content-length") || 0);
    if (length > MAX_AUDIO_BYTES) {
      throw new ServiceError("AUDIO_TOO_LARGE", "音频文件超过本机服务大小限制", 413);
    }
    const encrypted = Buffer.from(await response.arrayBuffer());
    if (!encrypted.length || encrypted.length > MAX_AUDIO_BYTES) {
      throw new ServiceError("AUDIO_TOO_LARGE", "音频文件为空或超过本机服务大小限制", 413);
    }
    const hexKey = decryptSpadeA(candidate.encrypt_info.spade_a);
    let decrypted;
    try {
      decrypted = decryptAudioBuffer(encrypted, hexKey);
    } catch (error) {
      throw new ServiceError("AUDIO_DECRYPT", "整曲解密失败：" + error.message, 502);
    }
    return {
      buffer: decrypted.buffer,
      contentType: decrypted.content_type || "audio/mp4",
      codec: decrypted.codec || "mp4",
      extension: decrypted.extension || ".m4a"
    };
  }
  var streams = /* @__PURE__ */ new Map();
  var trackTokens = /* @__PURE__ */ new Map();
  var cachedBytes = 0;
  function evictCache() {
    while (streams.size > CACHE_MAX_ENTRIES || cachedBytes > CACHE_MAX_BYTES && streams.size > 1) {
      const oldest = streams.keys().next().value;
      if (oldest === void 0) break;
      const entry = streams.get(oldest);
      streams.delete(oldest);
      cachedBytes -= entry.buffer.length;
    }
  }
  function cleanExpired() {
    const now = Date.now();
    for (const [token, entry] of streams) {
      if (entry.expiresAt <= now) {
        streams.delete(token);
        cachedBytes -= entry.buffer.length;
      }
    }
    for (const [key, token] of trackTokens) {
      if (!streams.has(token)) trackTokens.delete(key);
    }
  }
  async function resolveTrack(trackId, requestedQuality, urlBase = publicBase) {
    const requested = normalizeRequestedQuality(requestedQuality);
    const key = trackId + ":" + requested;
    cleanExpired();
    const existing = trackTokens.get(key);
    if (existing && streams.has(existing)) {
      const entry2 = streams.get(existing);
      return {
        ok: true,
        url: urlBase + "/stream/" + existing + entry2.extension,
        quality: entry2.quality,
        requestedQuality: requested,
        preview: false,
        codec: entry2.codec,
        bytes: entry2.buffer.length,
        durationMs: entry2.durationMs || void 0
      };
    }
    const started = Date.now();
    const info = await fetchTrackPlayer(trackId, requested);
    const audio = await downloadAndDecrypt(info.candidate);
    const token = import_node_crypto2.default.randomBytes(18).toString("base64url");
    const entry = {
      buffer: audio.buffer,
      contentType: audio.contentType,
      codec: audio.codec,
      extension: audio.extension,
      quality: info.quality,
      durationMs: info.durationMs,
      expiresAt: Date.now() + CACHE_TTL_MS
    };
    streams.set(token, entry);
    cachedBytes += entry.buffer.length;
    trackTokens.set(key, token);
    evictCache();
    logInfo(
      "[resolve] id=" + trackId + " quality=" + info.quality + " codec=" + entry.codec + " bytes=" + entry.buffer.length + " elapsedMs=" + (Date.now() - started)
    );
    return {
      ok: true,
      url: urlBase + "/stream/" + token + entry.extension,
      quality: info.quality,
      requestedQuality: requested,
      preview: false,
      codec: entry.codec,
      bytes: entry.buffer.length,
      durationMs: entry.durationMs || void 0
    };
  }
  function sendJson(res, status, value) {
    const body = Buffer.from(JSON.stringify(value), "utf8");
    res.writeHead(status, {
      "content-type": "application/json; charset=utf-8",
      "content-length": body.length,
      "cache-control": "no-store"
    });
    res.end(body);
  }
  function serveStream(req, res, token) {
    const entry = streams.get(token);
    if (!entry) {
      sendJson(res, 404, { ok: false, error: { code: "STREAM_NOT_FOUND", message: "播放地址已过期，请重新点播" } });
      return;
    }
    const buffer = entry.buffer;
    const total = buffer.length;
    const range = req.headers.range;
    let start = 0;
    let end = total - 1;
    let status = 200;
    const headers = {
      "content-type": entry.contentType,
      "accept-ranges": "bytes",
      "cache-control": "no-store"
    };
    if (range) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(String(range).trim());
      if (!match) {
        res.writeHead(416, { "content-range": "bytes */" + total });
        res.end();
        return;
      }
      if (match[1] === "" && match[2] !== "") {
        start = Math.max(0, total - Number(match[2]));
        end = total - 1;
      } else {
        start = match[1] === "" ? 0 : Number(match[1]);
        end = match[2] === "" ? total - 1 : Number(match[2]);
      }
      if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start < 0 || start >= total || end < start) {
        res.writeHead(416, { "content-range": "bytes */" + total });
        res.end();
        return;
      }
      end = Math.min(end, total - 1);
      status = 206;
      headers["content-range"] = "bytes " + start + "-" + end + "/" + total;
    }
    headers["content-length"] = end - start + 1;
    res.writeHead(status, headers);
    if (req.method === "HEAD") {
      res.end();
      return;
    }
    res.end(buffer.subarray(start, end + 1));
  }
  async function handleRequest(req, res) {
    try {
      if (!req.url || req.method !== "GET" && req.method !== "HEAD") {
        sendJson(res, 405, { ok: false, error: { code: "METHOD", message: "只支持 GET / HEAD" } });
        return;
      }
      const url = new URL(req.url, publicBase || "http://127.0.0.1");
      if (!url.pathname.startsWith("/stream/")) {
        await refreshGatewayRuntime();
      }
      const gatewayPath = url.pathname === "/resolve" || url.pathname === "/comments" || url.pathname === "/feed";
      const authRequired = !!gatewayToken && gatewayPath;
      const authorized = !authRequired || gatewayAuthorized(req);
      if (gatewayPath) {
        logInfo(
          "[gateway] path=" + url.pathname + " auth=" + (authRequired ? authorized ? "ok" : "invalid" : "open")
        );
      }
      if (!authorized) {
        logError("[gateway] unauthorized path=" + url.pathname);
        sendJson(res, 401, {
          ok: false,
          error: { code: "UNAUTHORIZED", message: "网关访问令牌无效" }
        });
        return;
      }
      if (url.pathname === "/health") {
        const signer = bdmsPath();
        const cookies = cookieDbPath();
        sendJson(res, 200, {
          ok: true,
          service: "soda-playback",
          version: SERVICE_VERSION,
          officialClient: !!signer && import_node_fs.default.existsSync(signer),
          signerAvailable: !!signer && import_node_fs.default.existsSync(signer),
          profileAvailable: !!cookies && import_node_fs.default.existsSync(cookies),
          lan: serverLan,
          lanUrls: serverLan ? lanUrlsFor(serverPort) : [],
          configuredPort,
          portFallback,
          ...serverLanError ? { lanError: serverLanError } : {}
        });
        return;
      }
      if (url.pathname === "/resolve") {
        const id = String(url.searchParams.get("id") || "");
        const quality = url.searchParams.get("quality") || "320k";
        logInfo(
          "[resolve:request] id=" + id + " quality=" + quality + " gateway=" + (url.searchParams.get("gateway") === "1" ? "1" : "0")
        );
        if (!/^\d{1,30}$/.test(id)) {
          sendJson(res, 400, { ok: false, error: { code: "BAD_ID", message: "曲目 ID 无效" } });
          return;
        }
        const requestBase = url.searchParams.get("gateway") === "1" && gatewayBase ? gatewayBase : publicBase;
        const result = await resolveTrack(id, quality, requestBase);
        sendJson(res, 200, result);
        return;
      }
      if (url.pathname === "/comments") {
        const id = String(url.searchParams.get("id") || "");
        if (!/^\d{1,30}$/.test(id)) {
          sendJson(res, 400, { ok: false, error: { code: "BAD_ID", message: "曲目 ID 无效" } });
          return;
        }
        const sort = url.searchParams.get("sort") === "new" ? "new" : "hot";
        const page = Math.max(1, Math.min(1e3, Number(url.searchParams.get("page")) || 1));
        const count = Math.max(1, Math.min(30, Number(url.searchParams.get("limit")) || 20));
        const result = await fetchComments(id, sort, page, count);
        sendJson(res, 200, { ok: true, ...result });
        return;
      }
      if (url.pathname === "/feed") {
        const count = Math.max(1, Math.min(30, Number(url.searchParams.get("count")) || 20));
        const result = await fetchFeedTracks(count);
        sendJson(res, 200, { ok: true, ...result });
        return;
      }
      if (url.pathname.startsWith("/stream/")) {
        const token = url.pathname.slice("/stream/".length).replace(/\.[a-z0-9]+$/i, "");
        serveStream(req, res, token);
        return;
      }
      sendJson(res, 404, { ok: false, error: { code: "NOT_FOUND", message: "接口不存在" } });
    } catch (error) {
      const serviceError = error instanceof ServiceError ? error : new ServiceError("INTERNAL", error && error.message ? error.message : "本机播放服务内部错误", 500);
      logError("[error] " + serviceError.code + ": " + serviceError.message);
      if (!res.headersSent) {
        sendJson(res, serviceError.status, {
          ok: false,
          error: { code: serviceError.code, message: serviceError.message }
        });
      } else {
        res.end();
      }
    }
  }
  function normalizePublicBase(value) {
    return normalizeGatewayBase(value);
  }
  function gatewayAuthorized(req) {
    const supplied = String(req.headers && req.headers.authorization || "");
    const expected = "Bearer " + gatewayToken;
    const left = Buffer.from(supplied);
    const right = Buffer.from(expected);
    return left.length === right.length && import_node_crypto2.default.timingSafeEqual(left, right);
  }
  function applyGatewayRuntime(settings) {
    const token = String(settings.gatewayToken || process.env.SODA_GATEWAY_TOKEN || "").trim();
    const base = normalizePublicBase(settings.gatewayUrl || process.env.SODA_GATEWAY_URL || "");
    const configuredPort2 = normalizeGatewayPort(settings.gatewayPort);
    const envPort = normalizeGatewayPort(process.env.SODA_GATEWAY_PORT);
    const port = configuredPort2 && configuredPort2 > 0 ? configuredPort2 : envPort || 0;
    if (base && !token) {
      logError("启用网关模式需要设置访问令牌，已忽略网关地址");
    }
    gatewayToken = token;
    gatewayBase = base && token ? base : "";
    return { port, lan: settings.gatewayLan === true };
  }
  async function refreshGatewayRuntime() {
    if (!gatewayContext) return { port: 0, lan: false };
    const settings = await loadGatewaySettings(gatewayContext);
    return applyGatewayRuntime(settings);
  }
  function lanUrlsFor(port) {
    if (!Number.isInteger(port) || port <= 0) return [];
    const urls = [];
    try {
      const interfaces = import_node_os.default.networkInterfaces();
      for (const rows of Object.values(interfaces)) {
        for (const item of rows || []) {
          if (!item || item.internal) continue;
          if (item.family !== "IPv4" && item.family !== 4) continue;
          if (!item.address) continue;
          urls.push("http://" + item.address + ":" + port);
        }
      }
    } catch (error) {
      return [];
    }
    return [...new Set(urls)].sort();
  }
  var playback_server_default = defineServer(async (ctx) => {
    logInfo = (message, data) => {
      try {
        ctx.log.info(message, data);
      } catch (error) {
      }
    };
    logError = (message, data) => {
      try {
        ctx.log.error(message, data);
      } catch (error) {
      }
    };
    gatewayContext = ctx;
    const runtime = await refreshGatewayRuntime();
    const portValue = runtime.port;
    configuredPort = Number.isInteger(portValue) && portValue > 0 && portValue <= 65535 ? portValue : 0;
    const listenOptions = { permissionKey: "local-playback" };
    if (Number.isInteger(portValue) && portValue > 0 && portValue <= 65535) listenOptions.port = portValue;
    let server;
    if (runtime.lan === true) {
      try {
        server = await ctx.server.listen(handleRequest, {
          ...listenOptions,
          lan: true,
          lanPermissionKey: "lan-playback"
        });
        serverLan = true;
      } catch (error) {
        serverLanError = "局域网监听启动失败（权限或端口不可用），已回退为仅本机模式；请确认已允许「局域网访问」权限并在重启插件后重试。";
        logError("局域网监听启动失败，回退本机模式: " + (error && error.message ? error.message : "unknown"));
      }
    }
    if (!server) {
      try {
        server = await ctx.server.listen(handleRequest, listenOptions);
      } catch (error) {
        if (!listenOptions.port) throw error;
        logError("固定网关端口启动失败，回退随机端口");
        server = await ctx.server.listen(handleRequest, { permissionKey: "local-playback" });
      }
    }
    serverPort = server.port;
    if (configuredPort > 0 && server.port !== configuredPort) {
      portFallback = true;
      const mismatch = "固定端口 " + configuredPort + " 未能监听，当前实际端口为 " + server.port + "；请释放该端口后重启插件，或将电脑和手机的网关地址端口都改为 " + server.port;
      logError("[port] " + mismatch);
    }
    publicBase = server.url;
    ctx.effects.add(() => {
      publicBase = "";
      gatewayBase = "";
      gatewayToken = "";
      gatewayContext = null;
      serverPort = 0;
      serverLan = false;
      serverLanError = "";
      configuredPort = 0;
      portFallback = false;
      return server.close();
    });
    logInfo(
      "汽水完整播放服务已启动（" + (serverLan ? "局域网模式" : gatewayBase ? "网关模式" : "本机模式") + "，端口 " + server.port + "）"
    );
  });
  return __toCommonJS(playback_server_exports);
})();

if (typeof __ceru_entry.default !== "function") throw new Error("Entry must default-export a function");
return __ceru_entry.default(ctx);
};

const modules = {
"server.main": ServerMainModule
};

// Embedded static resources
const resources = {"soda.icon":{"type":"base64","value":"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","mime":"image/webp"}};

// Public plugin exports

exports.activate = LogicMain;

exports.surfaces = surfaces;

exports.modules = modules;

exports.resources = resources;
