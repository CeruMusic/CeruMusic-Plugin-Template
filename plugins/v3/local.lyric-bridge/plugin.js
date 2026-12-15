exports.manifest = {
  manifestVersion: 3,
  id: "local.lyric-bridge",
  name: "麻匪壁纸驱动器",
  version: "1.0.4",
  publisher: "时迁酱",
  description: "为 Wallpaper Engine「麻匪 CD光盘磁带四合一 媒体识别」提供第三方联动。无需另开潮汐歌词，直接同步澜音的封面、进度和歌词，减少同名歌曲错配。支持壁纸暂停、切歌、拖动进度和随澜音启动。兼容 LyricBridge。",
  engines: {
    hostApi: "^3.0.0",
    logicRuntime: "ceru-js@1"
  },
  entry: {
    logic: {
      module: "logic.main"
    },
    server: {
      module: "server.main",
      runtime: "node"
    },
    views: [
      {
        id: "bridge",
        kind: "component",
        module: "view.bridge"
      }
    ]
  },
  provides: {
    actions: [
      {
        id: "configure",
        title: "管理壁纸联动"
      }
    ]
  },
  uses: {
    permissions: [
      {
        key: "trusted",
        name: "runtime.trusted",
        reason: "在独立 Node 进程中为本机壁纸提供 WebSocket 双向通信"
      },
      {
        key: "serve",
        name: "network.serve",
        reason: "仅在本机从 8765、18765、28765、38765、48765 中选择一个可用端口，为壁纸提供歌词和控制服务"
      },
      {
        key: "read",
        name: "player.read",
        reason: "同步当前歌曲、歌词和播放进度"
      },
      {
        key: "control",
        name: "player.control",
        reason: "允许壁纸暂停、继续、切歌和跳转进度"
      },
      {
        key: "lyrics",
        name: "music.read",
        reason: "补取当前歌曲的时间轴歌词"
      },
      {
        key: "cover",
        name: "network.request",
        reason: "读取当前歌曲的网络封面并转换为壁纸图片"
      }
    ]
  },
  ui: {
    pages: [
      {
        id: "bridge",
        title: "麻匪壁纸驱动器",
        mount: "settings",
        view: "bridge"
      }
    ]
  }
};
exports.package = {
  formatVersion: 2,
  syntax: "js",
  signature: {
    mode: "single@1",
    algorithm: "ed25519",
    keyId: "sha256:71c30cb298ed2b87ee302803876633d2486599ec7520dcf520e88492eadb6813",
    publicKey: "MCowBQYDK2VwAyEAEpiA+AZJHPWm+0ocZIfSR/c/YTbRPbCjf3MoxSyNasc=",
    value: "No1wVgnl0wr0vLx11hGjDutf9f0CPgeJu9WFmm3BjOiBcgNOMNCSf0S9j79Mqg+45V2je8TKcXTlX3uSehZ4Dg=="
  }
};
// Invisible plugin logic
const LogicMain = /* @ceru-self-contained */ async function LogicMain(ctx) {
"use strict";
const __ceru_entry = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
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

  // node_modules/base64-js/index.js
  var require_base64_js = __commonJS({
    "node_modules/base64-js/index.js"(exports) {
      "use strict";
      exports.byteLength = byteLength;
      exports.toByteArray = toByteArray;
      exports.fromByteArray = fromByteArray2;
      var lookup = [];
      var revLookup = [];
      var Arr = typeof Uint8Array !== "undefined" ? Uint8Array : Array;
      var code = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
      for (i = 0, len = code.length; i < len; ++i) {
        lookup[i] = code[i];
        revLookup[code.charCodeAt(i)] = i;
      }
      var i;
      var len;
      revLookup["-".charCodeAt(0)] = 62;
      revLookup["_".charCodeAt(0)] = 63;
      function getLens(b64) {
        var len2 = b64.length;
        if (len2 % 4 > 0) {
          throw new Error("Invalid string. Length must be a multiple of 4");
        }
        var validLen = b64.indexOf("=");
        if (validLen === -1) validLen = len2;
        var placeHoldersLen = validLen === len2 ? 0 : 4 - validLen % 4;
        return [validLen, placeHoldersLen];
      }
      function byteLength(b64) {
        var lens = getLens(b64);
        var validLen = lens[0];
        var placeHoldersLen = lens[1];
        return (validLen + placeHoldersLen) * 3 / 4 - placeHoldersLen;
      }
      function _byteLength(b64, validLen, placeHoldersLen) {
        return (validLen + placeHoldersLen) * 3 / 4 - placeHoldersLen;
      }
      function toByteArray(b64) {
        var tmp;
        var lens = getLens(b64);
        var validLen = lens[0];
        var placeHoldersLen = lens[1];
        var arr = new Arr(_byteLength(b64, validLen, placeHoldersLen));
        var curByte = 0;
        var len2 = placeHoldersLen > 0 ? validLen - 4 : validLen;
        var i2;
        for (i2 = 0; i2 < len2; i2 += 4) {
          tmp = revLookup[b64.charCodeAt(i2)] << 18 | revLookup[b64.charCodeAt(i2 + 1)] << 12 | revLookup[b64.charCodeAt(i2 + 2)] << 6 | revLookup[b64.charCodeAt(i2 + 3)];
          arr[curByte++] = tmp >> 16 & 255;
          arr[curByte++] = tmp >> 8 & 255;
          arr[curByte++] = tmp & 255;
        }
        if (placeHoldersLen === 2) {
          tmp = revLookup[b64.charCodeAt(i2)] << 2 | revLookup[b64.charCodeAt(i2 + 1)] >> 4;
          arr[curByte++] = tmp & 255;
        }
        if (placeHoldersLen === 1) {
          tmp = revLookup[b64.charCodeAt(i2)] << 10 | revLookup[b64.charCodeAt(i2 + 1)] << 4 | revLookup[b64.charCodeAt(i2 + 2)] >> 2;
          arr[curByte++] = tmp >> 8 & 255;
          arr[curByte++] = tmp & 255;
        }
        return arr;
      }
      function tripletToBase64(num) {
        return lookup[num >> 18 & 63] + lookup[num >> 12 & 63] + lookup[num >> 6 & 63] + lookup[num & 63];
      }
      function encodeChunk(uint8, start, end) {
        var tmp;
        var output = [];
        for (var i2 = start; i2 < end; i2 += 3) {
          tmp = (uint8[i2] << 16 & 16711680) + (uint8[i2 + 1] << 8 & 65280) + (uint8[i2 + 2] & 255);
          output.push(tripletToBase64(tmp));
        }
        return output.join("");
      }
      function fromByteArray2(uint8) {
        var tmp;
        var len2 = uint8.length;
        var extraBytes = len2 % 3;
        var parts = [];
        var maxChunkLength = 16383;
        for (var i2 = 0, len22 = len2 - extraBytes; i2 < len22; i2 += maxChunkLength) {
          parts.push(encodeChunk(uint8, i2, i2 + maxChunkLength > len22 ? len22 : i2 + maxChunkLength));
        }
        if (extraBytes === 1) {
          tmp = uint8[len2 - 1];
          parts.push(
            lookup[tmp >> 2] + lookup[tmp << 4 & 63] + "=="
          );
        } else if (extraBytes === 2) {
          tmp = (uint8[len2 - 2] << 8) + uint8[len2 - 1];
          parts.push(
            lookup[tmp >> 10] + lookup[tmp >> 4 & 63] + lookup[tmp << 2 & 63] + "="
          );
        }
        return parts.join("");
      }
    }
  });

  // src/index.js
  var index_exports = {};
  __export(index_exports, {
    default: () => index_default
  });

  // src/art.js
  var import_base64_js = __toESM(require_base64_js(), 1);
  function candidates(url) {
    if (!/^https?:\/\/p\d+\.music\.126\.net\//i.test(url)) return [url];
    const base = url.split("#")[0];
    const sizes = [800, 500, 320].map((size) => {
      const param = "param=" + size + "y" + size;
      return /[?&]param=/i.test(base) ? base.replace(/([?&])param=[^&]*/i, "$1" + param) : base + (base.includes("?") ? "&" : "?") + param;
    });
    return [.../* @__PURE__ */ new Set([base, ...sizes])];
  }
  function imageData(result) {
    if (result.status !== 200 || !result.body?.byteLength || result.body.byteLength > 1024 * 1024)
      return;
    const bytes = new Uint8Array(result.body);
    const type = bytes[0] === 255 && bytes[1] === 216 ? "jpeg" : bytes[0] === 137 && bytes[1] === 80 ? "png" : bytes[0] === 82 && bytes[8] === 87 ? "webp" : bytes[0] === 71 && bytes[1] === 73 ? "gif" : "";
    if (type) return "data:image/" + type + ";base64," + (0, import_base64_js.fromByteArray)(bytes);
  }
  function watchArt(ctx, prefs) {
    let active, timer, sequence = 0;
    function reset() {
      clearTimeout(timer);
      active = void 0;
    }
    async function download(job) {
      for (const url of candidates(job.source)) {
        if (active !== job || !prefs().enabled) return;
        if ((await ctx.permissions.query({ key: "cover" })).status !== "granted") return false;
        if (active !== job) return;
        const written = [];
        let committed = false;
        try {
          const data = imageData(
            await ctx.http.request({
              url,
              permissionKey: "cover",
              responseType: "arraybuffer",
              timeoutMs: 6e3
            })
          );
          if (active !== job || !prefs().enabled) return;
          if (!data) continue;
          const encoded = data.slice(data.indexOf(",") + 1);
          const chunks = encoded.match(/.{1,400000}/g) || [];
          const previous = await ctx.storage.get("art");
          const version = prefs().session + "-" + ++sequence;
          for (let i = 0; i < chunks.length; i++) {
            if (active !== job || !prefs().enabled) return;
            const key = "art:" + version + ":" + i;
            written.push(key);
            await ctx.storage.set(key, chunks[i]);
          }
          if (active !== job || !prefs().enabled) return;
          await ctx.storage.set("art", {
            session: prefs().session,
            track: job.ref,
            source: job.source,
            type: data.slice(5, data.indexOf(";")),
            version,
            parts: chunks.length
          });
          committed = true;
          if (previous?.parts && previous.version !== version)
            for (let i = 0; i < previous.parts; i++)
              await ctx.storage.delete("art:" + previous.version + ":" + i).catch(() => {
              });
          return true;
        } catch {
        } finally {
          if (!committed) for (const key of written) await ctx.storage.delete(key).catch(() => {
          });
        }
      }
      return false;
    }
    function retry(job) {
      if (active !== job || job.retries >= 2 || !prefs().enabled) return;
      timer = setTimeout(() => void refresh(job), ++job.retries * 2e3);
    }
    async function update(state, retrying = false) {
      if (!prefs().enabled) return;
      const ref = state?.track?.ref;
      const source = state?.track?.metadata?.artworkUrl || "";
      const id = JSON.stringify([ref, source]);
      if (id !== active?.id) {
        reset();
        active = { id, ref, source, retries: 0 };
      } else if (!retrying) return;
      const job = active;
      if (!ref) return;
      if (!source) return retry(job);
      if (!/^https?:\/\//i.test(source)) return;
      if (await download(job).catch(() => false) === false) retry(job);
    }
    async function refresh(job) {
      try {
        const state = await ctx.player.getState({ permissionKey: "read" });
        if (active === job) await update(state, true);
      } catch {
        if (job) retry(job);
      }
    }
    ctx.effects.add(reset);
    ctx.effects.add(
      ctx.events.on(
        "player.changed",
        (state) => {
          void update(state);
        },
        { permissionKey: "read" }
      )
    );
    return () => {
      reset();
      if (prefs().enabled) void refresh();
      else void ctx.storage.delete("art").catch(() => {
      });
    };
  }

  // node_modules/@shiqianjiang/ceru-plugin-sdk/dist/lifecycle.js
  var LIFECYCLE_NAMES = ["onAppReady", "onInstall", "onUninstall", "onEnable", "onDisable", "onUpdate", "onOnline", "onOffline", "onLocaleChange", "onBeforeQuit", "onWindowShow", "onWindowHide", "onWindowFocus", "onWindowBlur", "onSuspend", "onResume", "onLock", "onUnlock", "onThemeChange", "onConfigChange", "onPermissionChange"];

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
        const { milliseconds, handler } = entry.onIdle;
        ctx.lifecycle.onIdle(milliseconds, () => handler(ctx));
      }
      return entry.setup(ctx);
    };
  }

  // src/index.js
  var index_default = definePlugin(async (ctx) => {
    if (ctx.lifecycleOnly) return;
    const saved = await ctx.storage.get("preferences");
    let prefs = { enabled: true, control: true, translation: false, auto: true, ...saved };
    prefs.enabled = prefs.auto && (prefs.enabled || saved?.change == null);
    const session = Date.now().toString(36) + Math.random().toString(36).slice(2);
    const save = async (next) => {
      await ctx.storage.set("preferences", { ...next, session });
      prefs = { ...next, session };
    };
    await save(prefs);
    async function requestAccess(key, operation) {
      let { status } = await ctx.permissions.query({ key });
      if (status === "prompt" || status === "expired")
        status = (await ctx.permissions.request({ key, intent: operation?.userIntent })).status;
      return status === "granted";
    }
    const refresh = watchArt(ctx, () => prefs);
    async function requestStartupAccess() {
      if (!await requestAccess("serve") || !prefs.enabled) return;
      if (!await requestAccess("read") || !prefs.enabled) return;
      refresh();
      if (prefs.control) await requestAccess("control");
    }
    if (prefs.enabled)
      void requestStartupAccess().catch(() => ctx.log.warn("请在插件配置中检查壁纸联动权限"));
    else refresh();
    let latest;
    const publish = async () => {
      if (!prefs.enabled) return;
      if (!latest?.track) return ctx.storage.delete("currentLyrics");
      const { track, lines, offsetMs, plainText } = latest;
      await ctx.storage.set("currentLyrics", {
        session,
        track,
        offsetMs,
        plainText,
        lines: lines?.map(({ startTimeMs, text, translation }) => ({
          startTimeMs,
          text,
          translation
        }))
      });
    };
    const off = ctx.events.on(
      "lyrics.changed",
      (doc) => {
        latest = doc;
        void publish().catch(() => ctx.log.warn("歌词同步暂时不可用"));
      },
      { permissionKey: "read" }
    );
    ctx.effects.add(off);
    ctx.actions.register("configure", async (input, operation) => {
      if (input?.key === "offset" && Number.isFinite(input.value)) {
        await ctx.storage.set("offset", Math.round(Math.max(-5e3, Math.min(5e3, input.value))));
        return prefs;
      }
      if (!input || !["enabled", "control", "translation", "auto"].includes(input.key)) return prefs;
      const next = { ...prefs, [input.key]: !!input.value };
      if (next.enabled && (input.key === "enabled" || input.key === "control")) {
        for (const key of [
          "serve",
          "read",
          "lyrics",
          "cover",
          ...next.control ? ["control"] : []
        ]) {
          if (!await requestAccess(key, operation)) {
            if (key === "serve" || key === "read")
              throw Error("请在插件权限中允许本机服务和读取播放状态");
            if (key === "control") next.control = false;
          }
        }
      }
      await save({ ...next, change: Date.now() });
      if (input.key === "enabled") refresh();
      if (!next.enabled) await ctx.storage.delete("currentLyrics");
      else if (latest) await publish();
      return prefs;
    });
  });
  return __toCommonJS(index_exports);
})();

if (typeof __ceru_entry.default !== "function") throw new Error("Entry must default-export a function");
return __ceru_entry.default(ctx);
};

// Visible plugin surface: bridge
const ViewBridgeSurface = /* @ceru-self-contained */ function ViewBridgeSurface(__ceruDeps){
const _createElementVNode = __ceruDeps.vue["createElementVNode"];
const _normalizeClass = __ceruDeps.vue["normalizeClass"];
const _toDisplayString = __ceruDeps.vue["toDisplayString"];
const _createTextVNode = __ceruDeps.vue["createTextVNode"];
const _openBlock = __ceruDeps.vue["openBlock"];
const _createElementBlock = __ceruDeps.vue["createElementBlock"];
const _createCommentVNode = __ceruDeps.vue["createCommentVNode"];
const _renderList = __ceruDeps.vue["renderList"];
const _Fragment = __ceruDeps.vue["Fragment"];
const ref = __ceruDeps.vue["ref"];
const computed = __ceruDeps.vue["computed"];
const onMounted = __ceruDeps.vue["onMounted"];
const watch = __ceruDeps.vue["watch"];
const useAction = __ceruDeps.sdk["useAction"];
const useViewState = __ceruDeps.sdk["useViewState"];
var _hoisted_1 = { class: "driver" };
var _hoisted_2 = { class: "stage" };
var _hoisted_3 = { class: "copy" };
var _hoisted_4 = { class: "signal" };
var _hoisted_5 = { class: "row main" };
var _hoisted_6 = ["disabled", "aria-checked"];
var _hoisted_7 = {
  key: 0,
  class: "warning",
  role: "alert"
};
var _hoisted_8 = ["disabled"];
var _hoisted_9 = {
  key: 1,
  class: "now"
};
var _hoisted_10 = ["aria-label", "disabled", "aria-checked", "onClick"];
var _hoisted_11 = {
  key: 2,
  class: "row"
};
var _hoisted_12 = { class: "offset" };
var _hoisted_13 = ["disabled"];
var _hoisted_14 = ["disabled"];
var _hoisted_15 = ["disabled"];
var _hoisted_16 = {
  key: 3,
  class: "warning"
};
var __ceru_component = {
  __name: "Bridge",
  setup(__props) {
    const configure = useAction("configure");
    const live = useViewState();
    const status = computed(() => live.value || {});
    const offset = ref(0);
    watch(
      () => status.value.off,
      (n) => {
        offset.value = n || 0;
      },
      { immediate: true }
    );
    const prefs = ref({}), pending = ref(false), error = ref("");
    const rows = [
      ["auto", "\u968F\u6F9C\u97F3\u542F\u52A8", "\u4E0B\u6B21\u6253\u5F00\u6F9C\u97F3\u65F6\uFF0C\u6062\u590D\u4E0A\u6B21\u5F00\u542F\u7684\u8054\u52A8\u3002"],
      ["control", "\u5141\u8BB8\u58C1\u7EB8\u63A7\u5236\u64AD\u653E", "\u5141\u8BB8\u672C\u673A\u5BA2\u6237\u7AEF\u6682\u505C\u3001\u5207\u6B4C\u3001\u8DF3\u8F6C\u8FDB\u5EA6\u548C\u6821\u51C6\u6B4C\u8BCD\u3002"],
      ["translation", "\u540C\u65F6\u663E\u793A\u8BD1\u6587", "\u539F\u6587\u4E0B\u65B9\u663E\u793A\u6F9C\u97F3\u5DF2\u6709\u7684\u7FFB\u8BD1\uFF0C\u9002\u5408\u53CC\u884C\u5E03\u5C40\u3002"]
    ];
    async function change(key, value) {
      if (pending.value) return;
      pending.value = true;
      error.value = "";
      try {
        prefs.value = await configure(key ? { key, value } : {});
        if (key === "offset") offset.value = value;
      } catch (e) {
        error.value = e.message || String(e);
      } finally {
        pending.value = false;
      }
    }
    onMounted(() => change());
    return (_ctx, _cache) => {
      return _openBlock(), _createElementBlock("section", _hoisted_1, [
        _createElementVNode("div", _hoisted_2, [
          _createElementVNode(
            "div",
            {
              class: _normalizeClass(["record", { spin: status.value.playing }])
            },
            [..._cache[5] || (_cache[5] = [
              _createElementVNode(
                "i",
                null,
                null,
                -1
                /* CACHED */
              )
            ])],
            2
            /* CLASS */
          ),
          _createElementVNode("div", _hoisted_3, [
            _cache[6] || (_cache[6] = _createElementVNode(
              "small",
              null,
              "WALLPAPER ENGINE\u3000/\u3000\u7B2C\u4E09\u65B9\u9002\u914D",
              -1
              /* CACHED */
            )),
            _cache[7] || (_cache[7] = _createElementVNode(
              "h2",
              null,
              "\u9EBB\u532A\u58C1\u7EB8\u9A71\u52A8\u5668",
              -1
              /* CACHED */
            )),
            _cache[8] || (_cache[8] = _createElementVNode(
              "p",
              null,
              "CD\u5149\u76D8\u78C1\u5E26\u56DB\u5408\u4E00 \xB7 \u5A92\u4F53\u8BC6\u522B",
              -1
              /* CACHED */
            )),
            _createElementVNode("div", _hoisted_4, [
              _createElementVNode(
                "i",
                {
                  class: _normalizeClass({ lit: status.value.running })
                },
                null,
                2
                /* CLASS */
              ),
              _createTextVNode(
                _toDisplayString(status.value.running ? "\u670D\u52A1\u8FD0\u884C\u4E2D" : status.value.error ? "\u8FDE\u63A5\u5F02\u5E38" : prefs.value.enabled ? "\u6B63\u5728\u542F\u52A8" : "\u670D\u52A1\u5DF2\u5173\u95ED") + "\u3000\xB7\u3000" + _toDisplayString(status.value.clients || 0) + " \u4E2A\u8FDE\u63A5 ",
                1
                /* TEXT */
              )
            ])
          ])
        ]),
        _createElementVNode("div", _hoisted_5, [
          _cache[10] || (_cache[10] = _createElementVNode(
            "div",
            null,
            [
              _createElementVNode("strong", null, "\u58C1\u7EB8\u8054\u52A8"),
              _createElementVNode("p", null, "\u65E0\u9700\u53E6\u5F00\u6F6E\u6C50\u6B4C\u8BCD\u3002\u6253\u5F00\u9002\u914D\u7684\u9EBB\u532A\u58C1\u7EB8\uFF0C\u5373\u53EF\u540C\u6B65\u5C01\u9762\u3001\u8FDB\u5EA6\u548C\u6B4C\u8BCD\u3002")
            ],
            -1
            /* CACHED */
          )),
          _createElementVNode("button", {
            role: "switch",
            "aria-label": "\u58C1\u7EB8\u8054\u52A8",
            disabled: pending.value,
            "aria-checked": !!prefs.value.enabled,
            onClick: _cache[0] || (_cache[0] = ($event) => change("enabled", !prefs.value.enabled))
          }, [..._cache[9] || (_cache[9] = [
            _createElementVNode(
              "i",
              null,
              null,
              -1
              /* CACHED */
            )
          ])], 8, _hoisted_6)
        ]),
        error.value || status.value.error ? (_openBlock(), _createElementBlock("div", _hoisted_7, [
          _createTextVNode(
            _toDisplayString(error.value || status.value.error) + " ",
            1
            /* TEXT */
          ),
          prefs.value.enabled ? (_openBlock(), _createElementBlock("button", {
            key: 0,
            disabled: pending.value,
            onClick: _cache[1] || (_cache[1] = ($event) => change("enabled", true))
          }, " \u91CD\u8BD5 ", 8, _hoisted_8)) : _createCommentVNode("v-if", true)
        ])) : _createCommentVNode("v-if", true),
        status.value.running ? (_openBlock(), _createElementBlock("div", _hoisted_9, [
          _createElementVNode(
            "span",
            null,
            _toDisplayString(status.value.count || 0) + " \u884C\u6B4C\u8BCD",
            1
            /* TEXT */
          ),
          _createElementVNode(
            "strong",
            null,
            _toDisplayString(status.value.title || "\u7B49\u5F85\u64AD\u653E") + _toDisplayString(status.value.artist ? " \xB7 " + status.value.artist : "") + _toDisplayString(status.value.album ? " \u2014 " + status.value.album : ""),
            1
            /* TEXT */
          ),
          _createElementVNode(
            "p",
            null,
            _toDisplayString(status.value.line || (status.value.title ? "\u7B49\u5F85\u540C\u6B65\u6B4C\u8BCD" : "\u5728\u6F9C\u97F3\u64AD\u653E\u4E00\u9996\u6B4C\uFF0C\u68C0\u67E5\u58C1\u7EB8\u540C\u6B65\u6548\u679C\u3002")),
            1
            /* TEXT */
          )
        ])) : _createCommentVNode("v-if", true),
        (_openBlock(), _createElementBlock(
          _Fragment,
          null,
          _renderList(rows, ([key, label, hint]) => {
            return _createElementVNode("div", {
              key,
              class: "row"
            }, [
              _createElementVNode("div", null, [
                _createElementVNode(
                  "strong",
                  null,
                  _toDisplayString(label),
                  1
                  /* TEXT */
                ),
                _createElementVNode(
                  "p",
                  null,
                  _toDisplayString(hint),
                  1
                  /* TEXT */
                )
              ]),
              _createElementVNode("button", {
                role: "switch",
                "aria-label": label,
                disabled: pending.value,
                "aria-checked": !!prefs.value[key],
                onClick: ($event) => change(key, !prefs.value[key])
              }, [..._cache[11] || (_cache[11] = [
                _createElementVNode(
                  "i",
                  null,
                  null,
                  -1
                  /* CACHED */
                )
              ])], 8, _hoisted_10)
            ]);
          }),
          64
          /* STABLE_FRAGMENT */
        )),
        status.value.running ? (_openBlock(), _createElementBlock("div", _hoisted_11, [
          _cache[12] || (_cache[12] = _createElementVNode(
            "div",
            null,
            [
              _createElementVNode("strong", null, "\u6B4C\u8BCD\u6821\u51C6"),
              _createElementVNode("p", null, "\u4EC5\u5F71\u54CD\u58C1\u7EB8\uFF0C\u6B63\u503C\u63D0\u524D\u663E\u793A\u3002")
            ],
            -1
            /* CACHED */
          )),
          _createElementVNode("div", _hoisted_12, [
            _createElementVNode("button", {
              "aria-label": "\u5EF6\u540E 100 \u6BEB\u79D2",
              disabled: pending.value || offset.value <= -5e3,
              onClick: _cache[2] || (_cache[2] = ($event) => change("offset", offset.value - 100))
            }, " \u2212 ", 8, _hoisted_13),
            _createElementVNode("button", {
              title: "\u70B9\u6309\u5F52\u96F6",
              disabled: pending.value,
              onClick: _cache[3] || (_cache[3] = ($event) => change("offset", 0))
            }, _toDisplayString(offset.value > 0 ? "+" : "") + _toDisplayString(offset.value || 0) + " ms ", 9, _hoisted_14),
            _createElementVNode("button", {
              "aria-label": "\u63D0\u524D 100 \u6BEB\u79D2",
              disabled: pending.value || offset.value >= 5e3,
              onClick: _cache[4] || (_cache[4] = ($event) => change("offset", offset.value + 100))
            }, " + ", 8, _hoisted_15)
          ])
        ])) : _createCommentVNode("v-if", true),
        status.value.running && prefs.value.control && !status.value.control ? (_openBlock(), _createElementBlock("p", _hoisted_16, " \u64AD\u653E\u63A7\u5236\u5C1A\u672A\u6388\u6743\uFF0C\u5F53\u524D\u4EC5\u540C\u6B65\u663E\u793A\u3002\u8BF7\u5728\u63D2\u4EF6\u6743\u9650\u4E2D\u5141\u8BB8\u63A7\u5236\u64AD\u653E\u3002 ")) : _createCommentVNode("v-if", true),
        _createElementVNode("footer", null, [
          _cache[16] || (_cache[16] = _createTextVNode(
            " \u4EC5\u9650\u672C\u673A \xB7 \u517C\u5BB9 LyricBridge",
            -1
            /* CACHED */
          )),
          _cache[17] || (_cache[17] = _createElementVNode(
            "br",
            null,
            null,
            -1
            /* CACHED */
          )),
          status.value.running && status.value.port ? (_openBlock(), _createElementBlock(
            _Fragment,
            { key: 0 },
            [
              _cache[13] || (_cache[13] = _createTextVNode(
                " \u8054\u52A8\u9884\u89C8\u3000",
                -1
                /* CACHED */
              )),
              _createElementVNode(
                "code",
                null,
                "http://127.0.0.1:" + _toDisplayString(status.value.port) + "/",
                1
                /* TEXT */
              ),
              _cache[14] || (_cache[14] = _createElementVNode(
                "br",
                null,
                null,
                -1
                /* CACHED */
              )),
              _cache[15] || (_cache[15] = _createTextVNode(
                "\u8FDE\u63A5\u6570\u5305\u542B\u9884\u89C8\u9875\u3002 ",
                -1
                /* CACHED */
              ))
            ],
            64
            /* STABLE_FRAGMENT */
          )) : (_openBlock(), _createElementBlock(
            _Fragment,
            { key: 1 },
            [
              _createTextVNode("\u542F\u52A8\u65F6\u81EA\u52A8\u9009\u62E9\u53EF\u7528\u7AEF\u53E3\u3002")
            ],
            64
            /* STABLE_FRAGMENT */
          ))
        ])
      ]);
    };
  }
};
__ceru_component.__scopeId = "data-v-f3622d8f18e1";
var Bridge_default = __ceru_component;
return function(bridge){const style=bridge.root.ownerDocument.createElement("style");style.textContent="/* <stdin> */\n.offset[data-v-f3622d8f18e1] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.offset button[data-v-f3622d8f18e1] {\n  color: inherit;\n  background: #8882;\n  border: 0;\n  min-width: 30px;\n  height: 30px;\n  border-radius: 9px;\n  white-space: nowrap;\n}\n.offset button[data-v-f3622d8f18e1]:nth-child(2) {\n  min-width: 72px;\n  font-variant-numeric: tabular-nums;\n}\n.offset button[data-v-f3622d8f18e1]:hover {\n  background: #8884;\n}\n.driver[data-v-f3622d8f18e1] {\n  max-width: 800px;\n  margin: auto;\n  padding: 16px 18px 32px;\n  color: var(--td-text-color-primary, inherit);\n  font-size: 14px;\n  line-height: 1.6;\n}\n.stage[data-v-f3622d8f18e1] {\n  position: relative;\n  overflow: hidden;\n  border-radius: 18px;\n  background:\n    linear-gradient(\n      115deg,\n      #191929,\n      #38304b 67%,\n      #915b52);\n  color: #fff7ec;\n  isolation: isolate;\n}\n.copy[data-v-f3622d8f18e1] {\n  padding: 26px 7%;\n  background:\n    linear-gradient(\n      90deg,\n      #201d32 5%,\n      #211d32b0 53%,\n      transparent);\n}\nsmall[data-v-f3622d8f18e1] {\n  font-size: 10px;\n  letter-spacing: 1.7px;\n  color: #ffd69e;\n}\nh2[data-v-f3622d8f18e1] {\n  font-size: clamp(22px, 3vw, 29px);\n  line-height: 1.3;\n  margin: 10px 0 4px;\n  letter-spacing: 0.5px;\n}\np[data-v-f3622d8f18e1] {\n  margin: 3px 0 0;\n  font-size: 13px;\n  opacity: 0.72;\n}\n.signal[data-v-f3622d8f18e1] {\n  margin-top: 22px;\n  font-size: 12px;\n  display: flex;\n  align-items: center;\n  gap: 9px;\n}\n.signal i[data-v-f3622d8f18e1] {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: #bcb6c0;\n}\n.signal .lit[data-v-f3622d8f18e1] {\n  background: #94ebbf;\n  box-shadow: 0 0 10px #70dba7;\n}\n.record[data-v-f3622d8f18e1],\n.record i[data-v-f3622d8f18e1],\n.record[data-v-f3622d8f18e1]:after {\n  position: absolute;\n  border-radius: 50%;\n}\n.record[data-v-f3622d8f18e1] {\n  width: 260px;\n  height: 260px;\n  top: calc(50% - 130px);\n  right: -42px;\n  z-index: -1;\n  background:\n    repeating-radial-gradient(#0000 0 2px, #ffffff17 2px 3px),\n    conic-gradient(\n      #16131c,\n      #625663,\n      #18151f 24%,\n      #100f17 51%,\n      #857070,\n      #171520 76%,\n      #16131c);\n  box-shadow: 0 8px 35px #160d20a0;\n  border: 3px solid #181722;\n}\n.record i[data-v-f3622d8f18e1] {\n  inset: 33%;\n  background:\n    linear-gradient(\n      40deg,\n      #dc7758,\n      #ffe8a8);\n  box-shadow: 0 0 0 5px #14131d;\n}\n.record[data-v-f3622d8f18e1]:after {\n  content: \"\";\n  inset: 48%;\n  background: #352736;\n}\n@media (prefers-reduced-motion: no-preference) {\n  .spin[data-v-f3622d8f18e1] {\n    animation: rotate-f3622d8f18e1 18s linear infinite;\n  }\n}\n@keyframes rotate-f3622d8f18e1 {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.row[data-v-f3622d8f18e1] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 14px;\n  padding: 18px 4px;\n  border-bottom: 1px solid var(--td-component-stroke, #8883);\n}\nstrong[data-v-f3622d8f18e1] {\n  font-weight: 600;\n}\nbutton[data-v-f3622d8f18e1] {\n  cursor: pointer;\n}\nbutton[role=switch][data-v-f3622d8f18e1] {\n  flex: none;\n  width: 42px;\n  height: 24px;\n  border-radius: 20px;\n  padding: 3px;\n  background: #85859480;\n  border: 0;\n  transition: background 0.2s;\n}\nbutton[role=switch] i[data-v-f3622d8f18e1] {\n  display: block;\n  width: 18px;\n  height: 18px;\n  background: white;\n  box-shadow: 0 1px 4px #0003;\n  border-radius: 50%;\n  transition: transform 0.2s;\n}\nbutton[aria-checked=true][data-v-f3622d8f18e1] {\n  background: var(--td-brand-color, #635ada);\n}\nbutton[aria-checked=true] i[data-v-f3622d8f18e1] {\n  transform: translateX(18px);\n}\nbutton[data-v-f3622d8f18e1]:disabled {\n  opacity: 0.5;\n}\n.now[data-v-f3622d8f18e1],\n.warning[data-v-f3622d8f18e1] {\n  padding: 14px 16px;\n  border-radius: 12px;\n  background: #8472ce16;\n  overflow-wrap: anywhere;\n  margin: 10px 0;\n}\n.now span[data-v-f3622d8f18e1] {\n  float: right;\n  font-size: 12px;\n  opacity: 0.75;\n}\n.now p[data-v-f3622d8f18e1] {\n  white-space: pre-line;\n}\n.warning[data-v-f3622d8f18e1] {\n  background: #e8922120;\n}\n.warning button[data-v-f3622d8f18e1] {\n  background: none;\n  border: none;\n  color: inherit;\n  text-decoration: underline;\n}\nfooter[data-v-f3622d8f18e1] {\n  font-size: 12px;\n  opacity: 0.68;\n  margin: 20px 4px;\n  line-height: 2;\n  user-select: text;\n}\n@media (max-width: 530px) {\n  .record[data-v-f3622d8f18e1] {\n    right: -125px;\n  }\n  .driver[data-v-f3622d8f18e1] {\n    padding: 8px;\n  }\n  .copy[data-v-f3622d8f18e1] {\n    padding: 20px;\n  }\n}\n";bridge.root.append(style);bridge.onDispose(()=>style.remove());return __ceruDeps.sdk.mountComponent(Bridge_default,bridge);};};

const surfaces = {
"bridge": ViewBridgeSurface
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
  var __commonJS = (cb, mod) => function __require2() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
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

  // node_modules/ws/lib/constants.js
  var require_constants = __commonJS({
    "node_modules/ws/lib/constants.js"(exports, module) {
      "use strict";
      var BINARY_TYPES = ["nodebuffer", "arraybuffer", "fragments"];
      var hasBlob = typeof Blob !== "undefined";
      if (hasBlob) BINARY_TYPES.push("blob");
      module.exports = {
        BINARY_TYPES,
        CLOSE_TIMEOUT: 3e4,
        EMPTY_BUFFER: Buffer.alloc(0),
        GUID: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
        hasBlob,
        kForOnEventAttribute: /* @__PURE__ */ Symbol("kIsForOnEventAttribute"),
        kListener: /* @__PURE__ */ Symbol("kListener"),
        kStatusCode: /* @__PURE__ */ Symbol("status-code"),
        kWebSocket: /* @__PURE__ */ Symbol("websocket"),
        NOOP: () => {
        }
      };
    }
  });

  // ceru-missing-optional:bufferutil
  var require_bufferutil = __commonJS({
    "ceru-missing-optional:bufferutil"() {
      "use strict";
      var error = new Error("Cannot find module bufferutil");
      error.code = "MODULE_NOT_FOUND";
      throw error;
    }
  });

  // node_modules/ws/lib/buffer-util.js
  var require_buffer_util = __commonJS({
    "node_modules/ws/lib/buffer-util.js"(exports, module) {
      "use strict";
      var { EMPTY_BUFFER } = require_constants();
      var FastBuffer = Buffer[Symbol.species];
      function concat(list, totalLength) {
        if (list.length === 0) return EMPTY_BUFFER;
        if (list.length === 1) return list[0];
        const target = Buffer.allocUnsafe(totalLength);
        let offset = 0;
        for (let i = 0; i < list.length; i++) {
          const buf = list[i];
          target.set(buf, offset);
          offset += buf.length;
        }
        if (offset < totalLength) {
          return new FastBuffer(target.buffer, target.byteOffset, offset);
        }
        return target;
      }
      function _mask(source, mask, output, offset, length) {
        for (let i = 0; i < length; i++) {
          output[offset + i] = source[i] ^ mask[i & 3];
        }
      }
      function _unmask(buffer, mask) {
        for (let i = 0; i < buffer.length; i++) {
          buffer[i] ^= mask[i & 3];
        }
      }
      function toArrayBuffer(buf) {
        if (buf.length === buf.buffer.byteLength) {
          return buf.buffer;
        }
        return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length);
      }
      function toBuffer(data) {
        toBuffer.readOnly = true;
        if (Buffer.isBuffer(data)) return data;
        let buf;
        if (data instanceof ArrayBuffer) {
          buf = new FastBuffer(data);
        } else if (ArrayBuffer.isView(data)) {
          buf = new FastBuffer(data.buffer, data.byteOffset, data.byteLength);
        } else {
          buf = Buffer.from(data);
          toBuffer.readOnly = false;
        }
        return buf;
      }
      module.exports = {
        concat,
        mask: _mask,
        toArrayBuffer,
        toBuffer,
        unmask: _unmask
      };
      if (!process.env.WS_NO_BUFFER_UTIL) {
        try {
          const bufferUtil = require_bufferutil();
          module.exports.mask = function(source, mask, output, offset, length) {
            if (length < 48) _mask(source, mask, output, offset, length);
            else bufferUtil.mask(source, mask, output, offset, length);
          };
          module.exports.unmask = function(buffer, mask) {
            if (buffer.length < 32) _unmask(buffer, mask);
            else bufferUtil.unmask(buffer, mask);
          };
        } catch (e) {
        }
      }
    }
  });

  // node_modules/ws/lib/limiter.js
  var require_limiter = __commonJS({
    "node_modules/ws/lib/limiter.js"(exports, module) {
      "use strict";
      var kDone = /* @__PURE__ */ Symbol("kDone");
      var kRun = /* @__PURE__ */ Symbol("kRun");
      var Limiter = class {
        /**
         * Creates a new `Limiter`.
         *
         * @param {Number} [concurrency=Infinity] The maximum number of jobs allowed
         *     to run concurrently
         */
        constructor(concurrency) {
          this[kDone] = () => {
            this.pending--;
            this[kRun]();
          };
          this.concurrency = concurrency || Infinity;
          this.jobs = [];
          this.pending = 0;
        }
        /**
         * Adds a job to the queue.
         *
         * @param {Function} job The job to run
         * @public
         */
        add(job) {
          this.jobs.push(job);
          this[kRun]();
        }
        /**
         * Removes a job from the queue and runs it if possible.
         *
         * @private
         */
        [kRun]() {
          if (this.pending === this.concurrency) return;
          if (this.jobs.length) {
            const job = this.jobs.shift();
            this.pending++;
            job(this[kDone]);
          }
        }
      };
      module.exports = Limiter;
    }
  });

  // node_modules/ws/lib/permessage-deflate.js
  var require_permessage_deflate = __commonJS({
    "node_modules/ws/lib/permessage-deflate.js"(exports, module) {
      "use strict";
      var zlib = __require("zlib");
      var bufferUtil = require_buffer_util();
      var Limiter = require_limiter();
      var { kStatusCode } = require_constants();
      var FastBuffer = Buffer[Symbol.species];
      var TRAILER = Buffer.from([0, 0, 255, 255]);
      var kPerMessageDeflate = /* @__PURE__ */ Symbol("permessage-deflate");
      var kTotalLength = /* @__PURE__ */ Symbol("total-length");
      var kCallback = /* @__PURE__ */ Symbol("callback");
      var kBuffers = /* @__PURE__ */ Symbol("buffers");
      var kError = /* @__PURE__ */ Symbol("error");
      var zlibLimiter;
      var PerMessageDeflate2 = class {
        /**
         * Creates a PerMessageDeflate instance.
         *
         * @param {Object} [options] Configuration options
         * @param {(Boolean|Number)} [options.clientMaxWindowBits] Advertise support
         *     for, or request, a custom client window size
         * @param {Boolean} [options.clientNoContextTakeover=false] Advertise/
         *     acknowledge disabling of client context takeover
         * @param {Number} [options.concurrencyLimit=10] The number of concurrent
         *     calls to zlib
         * @param {Boolean} [options.isServer=false] Create the instance in either
         *     server or client mode
         * @param {Number} [options.maxPayload=0] The maximum allowed message length
         * @param {(Boolean|Number)} [options.serverMaxWindowBits] Request/confirm the
         *     use of a custom server window size
         * @param {Boolean} [options.serverNoContextTakeover=false] Request/accept
         *     disabling of server context takeover
         * @param {Number} [options.threshold=1024] Size (in bytes) below which
         *     messages should not be compressed if context takeover is disabled
         * @param {Object} [options.zlibDeflateOptions] Options to pass to zlib on
         *     deflate
         * @param {Object} [options.zlibInflateOptions] Options to pass to zlib on
         *     inflate
         */
        constructor(options) {
          this._options = options || {};
          this._threshold = this._options.threshold !== void 0 ? this._options.threshold : 1024;
          this._maxPayload = this._options.maxPayload | 0;
          this._isServer = !!this._options.isServer;
          this._deflate = null;
          this._inflate = null;
          this.params = null;
          if (!zlibLimiter) {
            const concurrency = this._options.concurrencyLimit !== void 0 ? this._options.concurrencyLimit : 10;
            zlibLimiter = new Limiter(concurrency);
          }
        }
        /**
         * @type {String}
         */
        static get extensionName() {
          return "permessage-deflate";
        }
        /**
         * Create an extension negotiation offer.
         *
         * @return {Object} Extension parameters
         * @public
         */
        offer() {
          const params = {};
          if (this._options.serverNoContextTakeover) {
            params.server_no_context_takeover = true;
          }
          if (this._options.clientNoContextTakeover) {
            params.client_no_context_takeover = true;
          }
          if (this._options.serverMaxWindowBits) {
            params.server_max_window_bits = this._options.serverMaxWindowBits;
          }
          if (this._options.clientMaxWindowBits) {
            params.client_max_window_bits = this._options.clientMaxWindowBits;
          } else if (this._options.clientMaxWindowBits == null) {
            params.client_max_window_bits = true;
          }
          return params;
        }
        /**
         * Accept an extension negotiation offer/response.
         *
         * @param {Array} configurations The extension negotiation offers/reponse
         * @return {Object} Accepted configuration
         * @public
         */
        accept(configurations) {
          configurations = this.normalizeParams(configurations);
          this.params = this._isServer ? this.acceptAsServer(configurations) : this.acceptAsClient(configurations);
          return this.params;
        }
        /**
         * Releases all resources used by the extension.
         *
         * @public
         */
        cleanup() {
          if (this._inflate) {
            this._inflate.close();
            this._inflate = null;
          }
          if (this._deflate) {
            const callback = this._deflate[kCallback];
            this._deflate.close();
            this._deflate = null;
            if (callback) {
              callback(
                new Error(
                  "The deflate stream was closed while data was being processed"
                )
              );
            }
          }
        }
        /**
         *  Accept an extension negotiation offer.
         *
         * @param {Array} offers The extension negotiation offers
         * @return {Object} Accepted configuration
         * @private
         */
        acceptAsServer(offers) {
          const opts = this._options;
          const accepted = offers.find((params) => {
            if (opts.serverNoContextTakeover === false && params.server_no_context_takeover || params.server_max_window_bits && (opts.serverMaxWindowBits === false || typeof opts.serverMaxWindowBits === "number" && opts.serverMaxWindowBits > params.server_max_window_bits) || typeof opts.clientMaxWindowBits === "number" && (typeof params.client_max_window_bits === "number" ? opts.clientMaxWindowBits > params.client_max_window_bits : !params.client_max_window_bits)) {
              return false;
            }
            return true;
          });
          if (!accepted) {
            throw new Error("None of the extension offers can be accepted");
          }
          if (opts.serverNoContextTakeover) {
            accepted.server_no_context_takeover = true;
          }
          if (opts.clientNoContextTakeover) {
            accepted.client_no_context_takeover = true;
          }
          if (typeof opts.serverMaxWindowBits === "number") {
            accepted.server_max_window_bits = opts.serverMaxWindowBits;
          }
          if (typeof opts.clientMaxWindowBits === "number") {
            accepted.client_max_window_bits = opts.clientMaxWindowBits;
          } else if (accepted.client_max_window_bits === true || opts.clientMaxWindowBits === false) {
            delete accepted.client_max_window_bits;
          }
          return accepted;
        }
        /**
         * Accept the extension negotiation response.
         *
         * @param {Array} response The extension negotiation response
         * @return {Object} Accepted configuration
         * @private
         */
        acceptAsClient(response) {
          const params = response[0];
          if (this._options.clientNoContextTakeover === false && params.client_no_context_takeover) {
            throw new Error('Unexpected parameter "client_no_context_takeover"');
          }
          if (!params.client_max_window_bits) {
            if (typeof this._options.clientMaxWindowBits === "number") {
              params.client_max_window_bits = this._options.clientMaxWindowBits;
            }
          } else if (this._options.clientMaxWindowBits === false || typeof this._options.clientMaxWindowBits === "number" && params.client_max_window_bits > this._options.clientMaxWindowBits) {
            throw new Error(
              'Unexpected or invalid parameter "client_max_window_bits"'
            );
          }
          return params;
        }
        /**
         * Normalize parameters.
         *
         * @param {Array} configurations The extension negotiation offers/reponse
         * @return {Array} The offers/response with normalized parameters
         * @private
         */
        normalizeParams(configurations) {
          configurations.forEach((params) => {
            Object.keys(params).forEach((key) => {
              let value = params[key];
              if (value.length > 1) {
                throw new Error(`Parameter "${key}" must have only a single value`);
              }
              value = value[0];
              if (key === "client_max_window_bits") {
                if (value !== true) {
                  const num = +value;
                  if (!Number.isInteger(num) || num < 8 || num > 15) {
                    throw new TypeError(
                      `Invalid value for parameter "${key}": ${value}`
                    );
                  }
                  value = num;
                } else if (!this._isServer) {
                  throw new TypeError(
                    `Invalid value for parameter "${key}": ${value}`
                  );
                }
              } else if (key === "server_max_window_bits") {
                const num = +value;
                if (!Number.isInteger(num) || num < 8 || num > 15) {
                  throw new TypeError(
                    `Invalid value for parameter "${key}": ${value}`
                  );
                }
                value = num;
              } else if (key === "client_no_context_takeover" || key === "server_no_context_takeover") {
                if (value !== true) {
                  throw new TypeError(
                    `Invalid value for parameter "${key}": ${value}`
                  );
                }
              } else {
                throw new Error(`Unknown parameter "${key}"`);
              }
              params[key] = value;
            });
          });
          return configurations;
        }
        /**
         * Decompress data. Concurrency limited.
         *
         * @param {Buffer} data Compressed data
         * @param {Boolean} fin Specifies whether or not this is the last fragment
         * @param {Function} callback Callback
         * @public
         */
        decompress(data, fin, callback) {
          zlibLimiter.add((done) => {
            this._decompress(data, fin, (err, result) => {
              done();
              callback(err, result);
            });
          });
        }
        /**
         * Compress data. Concurrency limited.
         *
         * @param {(Buffer|String)} data Data to compress
         * @param {Boolean} fin Specifies whether or not this is the last fragment
         * @param {Function} callback Callback
         * @public
         */
        compress(data, fin, callback) {
          zlibLimiter.add((done) => {
            this._compress(data, fin, (err, result) => {
              done();
              callback(err, result);
            });
          });
        }
        /**
         * Decompress data.
         *
         * @param {Buffer} data Compressed data
         * @param {Boolean} fin Specifies whether or not this is the last fragment
         * @param {Function} callback Callback
         * @private
         */
        _decompress(data, fin, callback) {
          const endpoint = this._isServer ? "client" : "server";
          if (!this._inflate) {
            const key = `${endpoint}_max_window_bits`;
            const windowBits = typeof this.params[key] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key];
            this._inflate = zlib.createInflateRaw({
              ...this._options.zlibInflateOptions,
              windowBits
            });
            this._inflate[kPerMessageDeflate] = this;
            this._inflate[kTotalLength] = 0;
            this._inflate[kBuffers] = [];
            this._inflate.on("error", inflateOnError);
            this._inflate.on("data", inflateOnData);
          }
          this._inflate[kCallback] = callback;
          this._inflate.write(data);
          if (fin) this._inflate.write(TRAILER);
          this._inflate.flush(() => {
            const err = this._inflate[kError];
            if (err) {
              this._inflate.close();
              this._inflate = null;
              callback(err);
              return;
            }
            const data2 = bufferUtil.concat(
              this._inflate[kBuffers],
              this._inflate[kTotalLength]
            );
            if (this._inflate._readableState.endEmitted) {
              this._inflate.close();
              this._inflate = null;
            } else {
              this._inflate[kTotalLength] = 0;
              this._inflate[kBuffers] = [];
              if (fin && this.params[`${endpoint}_no_context_takeover`]) {
                this._inflate.reset();
              }
            }
            callback(null, data2);
          });
        }
        /**
         * Compress data.
         *
         * @param {(Buffer|String)} data Data to compress
         * @param {Boolean} fin Specifies whether or not this is the last fragment
         * @param {Function} callback Callback
         * @private
         */
        _compress(data, fin, callback) {
          const endpoint = this._isServer ? "server" : "client";
          if (!this._deflate) {
            const key = `${endpoint}_max_window_bits`;
            const windowBits = typeof this.params[key] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key];
            this._deflate = zlib.createDeflateRaw({
              ...this._options.zlibDeflateOptions,
              windowBits
            });
            this._deflate[kTotalLength] = 0;
            this._deflate[kBuffers] = [];
            this._deflate.on("data", deflateOnData);
          }
          this._deflate[kCallback] = callback;
          this._deflate.write(data);
          this._deflate.flush(zlib.Z_SYNC_FLUSH, () => {
            if (!this._deflate) {
              return;
            }
            let data2 = bufferUtil.concat(
              this._deflate[kBuffers],
              this._deflate[kTotalLength]
            );
            if (fin) {
              data2 = new FastBuffer(data2.buffer, data2.byteOffset, data2.length - 4);
            }
            this._deflate[kCallback] = null;
            this._deflate[kTotalLength] = 0;
            this._deflate[kBuffers] = [];
            if (fin && this.params[`${endpoint}_no_context_takeover`]) {
              this._deflate.reset();
            }
            callback(null, data2);
          });
        }
      };
      module.exports = PerMessageDeflate2;
      function deflateOnData(chunk) {
        this[kBuffers].push(chunk);
        this[kTotalLength] += chunk.length;
      }
      function inflateOnData(chunk) {
        this[kTotalLength] += chunk.length;
        if (this[kPerMessageDeflate]._maxPayload < 1 || this[kTotalLength] <= this[kPerMessageDeflate]._maxPayload) {
          this[kBuffers].push(chunk);
          return;
        }
        this[kError] = new RangeError("Max payload size exceeded");
        this[kError].code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH";
        this[kError][kStatusCode] = 1009;
        this.removeListener("data", inflateOnData);
        this.reset();
      }
      function inflateOnError(err) {
        this[kPerMessageDeflate]._inflate = null;
        if (this[kError]) {
          this[kCallback](this[kError]);
          return;
        }
        err[kStatusCode] = 1007;
        this[kCallback](err);
      }
    }
  });

  // ceru-missing-optional:utf-8-validate
  var require_utf_8_validate = __commonJS({
    "ceru-missing-optional:utf-8-validate"() {
      "use strict";
      var error = new Error("Cannot find module utf-8-validate");
      error.code = "MODULE_NOT_FOUND";
      throw error;
    }
  });

  // node_modules/ws/lib/validation.js
  var require_validation = __commonJS({
    "node_modules/ws/lib/validation.js"(exports, module) {
      "use strict";
      var { isUtf8 } = __require("buffer");
      var { hasBlob } = require_constants();
      var tokenChars = [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        // 0 - 15
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        // 16 - 31
        0,
        1,
        0,
        1,
        1,
        1,
        1,
        1,
        0,
        0,
        1,
        1,
        0,
        1,
        1,
        0,
        // 32 - 47
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        0,
        0,
        0,
        0,
        0,
        0,
        // 48 - 63
        0,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        // 64 - 79
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        0,
        0,
        0,
        1,
        1,
        // 80 - 95
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        // 96 - 111
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        0,
        1,
        0,
        1,
        0
        // 112 - 127
      ];
      function isValidStatusCode(code) {
        return code >= 1e3 && code <= 1014 && code !== 1004 && code !== 1005 && code !== 1006 || code >= 3e3 && code <= 4999;
      }
      function _isValidUTF8(buf) {
        const len = buf.length;
        let i = 0;
        while (i < len) {
          if ((buf[i] & 128) === 0) {
            i++;
          } else if ((buf[i] & 224) === 192) {
            if (i + 1 === len || (buf[i + 1] & 192) !== 128 || (buf[i] & 254) === 192) {
              return false;
            }
            i += 2;
          } else if ((buf[i] & 240) === 224) {
            if (i + 2 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || buf[i] === 224 && (buf[i + 1] & 224) === 128 || // Overlong
            buf[i] === 237 && (buf[i + 1] & 224) === 160) {
              return false;
            }
            i += 3;
          } else if ((buf[i] & 248) === 240) {
            if (i + 3 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || (buf[i + 3] & 192) !== 128 || buf[i] === 240 && (buf[i + 1] & 240) === 128 || // Overlong
            buf[i] === 244 && buf[i + 1] > 143 || buf[i] > 244) {
              return false;
            }
            i += 4;
          } else {
            return false;
          }
        }
        return true;
      }
      function isBlob(value) {
        return hasBlob && typeof value === "object" && typeof value.arrayBuffer === "function" && typeof value.type === "string" && typeof value.stream === "function" && (value[Symbol.toStringTag] === "Blob" || value[Symbol.toStringTag] === "File");
      }
      module.exports = {
        isBlob,
        isValidStatusCode,
        isValidUTF8: _isValidUTF8,
        tokenChars
      };
      if (isUtf8) {
        module.exports.isValidUTF8 = function(buf) {
          return buf.length < 24 ? _isValidUTF8(buf) : isUtf8(buf);
        };
      } else if (!process.env.WS_NO_UTF_8_VALIDATE) {
        try {
          const isValidUTF8 = require_utf_8_validate();
          module.exports.isValidUTF8 = function(buf) {
            return buf.length < 32 ? _isValidUTF8(buf) : isValidUTF8(buf);
          };
        } catch (e) {
        }
      }
    }
  });

  // node_modules/ws/lib/receiver.js
  var require_receiver = __commonJS({
    "node_modules/ws/lib/receiver.js"(exports, module) {
      "use strict";
      var { Writable } = __require("stream");
      var PerMessageDeflate2 = require_permessage_deflate();
      var {
        BINARY_TYPES,
        EMPTY_BUFFER,
        kStatusCode,
        kWebSocket
      } = require_constants();
      var { concat, toArrayBuffer, unmask } = require_buffer_util();
      var { isValidStatusCode, isValidUTF8 } = require_validation();
      var FastBuffer = Buffer[Symbol.species];
      var GET_INFO = 0;
      var GET_PAYLOAD_LENGTH_16 = 1;
      var GET_PAYLOAD_LENGTH_64 = 2;
      var GET_MASK = 3;
      var GET_DATA = 4;
      var INFLATING = 5;
      var DEFER_EVENT = 6;
      var Receiver2 = class extends Writable {
        /**
         * Creates a Receiver instance.
         *
         * @param {Object} [options] Options object
         * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
         *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
         *     multiple times in the same tick
         * @param {String} [options.binaryType=nodebuffer] The type for binary data
         * @param {Object} [options.extensions] An object containing the negotiated
         *     extensions
         * @param {Boolean} [options.isServer=false] Specifies whether to operate in
         *     client or server mode
         * @param {Number} [options.maxBufferedChunks=0] The maximum number of
         *     buffered data chunks
         * @param {Number} [options.maxFragments=0] The maximum number of message
         *     fragments
         * @param {Number} [options.maxPayload=0] The maximum allowed message length
         * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
         *     not to skip UTF-8 validation for text and close messages
         */
        constructor(options = {}) {
          super();
          this._allowSynchronousEvents = options.allowSynchronousEvents !== void 0 ? options.allowSynchronousEvents : true;
          this._binaryType = options.binaryType || BINARY_TYPES[0];
          this._extensions = options.extensions || {};
          this._isServer = !!options.isServer;
          this._maxBufferedChunks = options.maxBufferedChunks | 0;
          this._maxFragments = options.maxFragments | 0;
          this._maxPayload = options.maxPayload | 0;
          this._skipUTF8Validation = !!options.skipUTF8Validation;
          this[kWebSocket] = void 0;
          this._bufferedBytes = 0;
          this._buffers = [];
          this._compressed = false;
          this._payloadLength = 0;
          this._mask = void 0;
          this._fragmented = 0;
          this._masked = false;
          this._fin = false;
          this._opcode = 0;
          this._totalPayloadLength = 0;
          this._messageLength = 0;
          this._numFragments = 0;
          this._fragments = [];
          this._errored = false;
          this._loop = false;
          this._state = GET_INFO;
        }
        /**
         * Implements `Writable.prototype._write()`.
         *
         * @param {Buffer} chunk The chunk of data to write
         * @param {String} encoding The character encoding of `chunk`
         * @param {Function} cb Callback
         * @private
         */
        _write(chunk, encoding, cb) {
          if (this._opcode === 8 && this._state == GET_INFO) return cb();
          if (this._maxBufferedChunks > 0 && this._buffers.length >= this._maxBufferedChunks) {
            cb(
              this.createError(
                RangeError,
                "Too many buffered chunks",
                false,
                1008,
                "WS_ERR_TOO_MANY_BUFFERED_PARTS"
              )
            );
            return;
          }
          this._bufferedBytes += chunk.length;
          this._buffers.push(chunk);
          this.startLoop(cb);
        }
        /**
         * Consumes `n` bytes from the buffered data.
         *
         * @param {Number} n The number of bytes to consume
         * @return {Buffer} The consumed bytes
         * @private
         */
        consume(n) {
          this._bufferedBytes -= n;
          if (n === this._buffers[0].length) return this._buffers.shift();
          if (n < this._buffers[0].length) {
            const buf = this._buffers[0];
            this._buffers[0] = new FastBuffer(
              buf.buffer,
              buf.byteOffset + n,
              buf.length - n
            );
            return new FastBuffer(buf.buffer, buf.byteOffset, n);
          }
          const dst = Buffer.allocUnsafe(n);
          do {
            const buf = this._buffers[0];
            const offset = dst.length - n;
            if (n >= buf.length) {
              dst.set(this._buffers.shift(), offset);
            } else {
              dst.set(new Uint8Array(buf.buffer, buf.byteOffset, n), offset);
              this._buffers[0] = new FastBuffer(
                buf.buffer,
                buf.byteOffset + n,
                buf.length - n
              );
            }
            n -= buf.length;
          } while (n > 0);
          return dst;
        }
        /**
         * Starts the parsing loop.
         *
         * @param {Function} cb Callback
         * @private
         */
        startLoop(cb) {
          this._loop = true;
          do {
            switch (this._state) {
              case GET_INFO:
                this.getInfo(cb);
                break;
              case GET_PAYLOAD_LENGTH_16:
                this.getPayloadLength16(cb);
                break;
              case GET_PAYLOAD_LENGTH_64:
                this.getPayloadLength64(cb);
                break;
              case GET_MASK:
                this.getMask();
                break;
              case GET_DATA:
                this.getData(cb);
                break;
              case INFLATING:
              case DEFER_EVENT:
                this._loop = false;
                return;
            }
          } while (this._loop);
          if (!this._errored) cb();
        }
        /**
         * Reads the first two bytes of a frame.
         *
         * @param {Function} cb Callback
         * @private
         */
        getInfo(cb) {
          if (this._bufferedBytes < 2) {
            this._loop = false;
            return;
          }
          const buf = this.consume(2);
          if ((buf[0] & 48) !== 0) {
            const error = this.createError(
              RangeError,
              "RSV2 and RSV3 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_2_3"
            );
            cb(error);
            return;
          }
          const compressed = (buf[0] & 64) === 64;
          if (compressed && !this._extensions[PerMessageDeflate2.extensionName]) {
            const error = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error);
            return;
          }
          this._fin = (buf[0] & 128) === 128;
          this._opcode = buf[0] & 15;
          this._payloadLength = buf[1] & 127;
          if (this._opcode === 0) {
            if (compressed) {
              const error = this.createError(
                RangeError,
                "RSV1 must be clear",
                true,
                1002,
                "WS_ERR_UNEXPECTED_RSV_1"
              );
              cb(error);
              return;
            }
            if (!this._fragmented) {
              const error = this.createError(
                RangeError,
                "invalid opcode 0",
                true,
                1002,
                "WS_ERR_INVALID_OPCODE"
              );
              cb(error);
              return;
            }
            this._opcode = this._fragmented;
          } else if (this._opcode === 1 || this._opcode === 2) {
            if (this._fragmented) {
              const error = this.createError(
                RangeError,
                `invalid opcode ${this._opcode}`,
                true,
                1002,
                "WS_ERR_INVALID_OPCODE"
              );
              cb(error);
              return;
            }
            this._compressed = compressed;
          } else if (this._opcode > 7 && this._opcode < 11) {
            if (!this._fin) {
              const error = this.createError(
                RangeError,
                "FIN must be set",
                true,
                1002,
                "WS_ERR_EXPECTED_FIN"
              );
              cb(error);
              return;
            }
            if (compressed) {
              const error = this.createError(
                RangeError,
                "RSV1 must be clear",
                true,
                1002,
                "WS_ERR_UNEXPECTED_RSV_1"
              );
              cb(error);
              return;
            }
            if (this._payloadLength > 125 || this._opcode === 8 && this._payloadLength === 1) {
              const error = this.createError(
                RangeError,
                `invalid payload length ${this._payloadLength}`,
                true,
                1002,
                "WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH"
              );
              cb(error);
              return;
            }
          } else {
            const error = this.createError(
              RangeError,
              `invalid opcode ${this._opcode}`,
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error);
            return;
          }
          if (!this._fin && !this._fragmented) this._fragmented = this._opcode;
          this._masked = (buf[1] & 128) === 128;
          if (this._isServer) {
            if (!this._masked) {
              const error = this.createError(
                RangeError,
                "MASK must be set",
                true,
                1002,
                "WS_ERR_EXPECTED_MASK"
              );
              cb(error);
              return;
            }
          } else if (this._masked) {
            const error = this.createError(
              RangeError,
              "MASK must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_MASK"
            );
            cb(error);
            return;
          }
          if (this._payloadLength === 126) this._state = GET_PAYLOAD_LENGTH_16;
          else if (this._payloadLength === 127) this._state = GET_PAYLOAD_LENGTH_64;
          else this.haveLength(cb);
        }
        /**
         * Gets extended payload length (7+16).
         *
         * @param {Function} cb Callback
         * @private
         */
        getPayloadLength16(cb) {
          if (this._bufferedBytes < 2) {
            this._loop = false;
            return;
          }
          this._payloadLength = this.consume(2).readUInt16BE(0);
          this.haveLength(cb);
        }
        /**
         * Gets extended payload length (7+64).
         *
         * @param {Function} cb Callback
         * @private
         */
        getPayloadLength64(cb) {
          if (this._bufferedBytes < 8) {
            this._loop = false;
            return;
          }
          const buf = this.consume(8);
          const num = buf.readUInt32BE(0);
          if (num > Math.pow(2, 53 - 32) - 1) {
            const error = this.createError(
              RangeError,
              "Unsupported WebSocket frame: payload length > 2^53 - 1",
              false,
              1009,
              "WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH"
            );
            cb(error);
            return;
          }
          this._payloadLength = num * Math.pow(2, 32) + buf.readUInt32BE(4);
          this.haveLength(cb);
        }
        /**
         * Payload length has been read.
         *
         * @param {Function} cb Callback
         * @private
         */
        haveLength(cb) {
          if (this._payloadLength && this._opcode < 8) {
            this._totalPayloadLength += this._payloadLength;
            if (this._totalPayloadLength > this._maxPayload && this._maxPayload > 0) {
              const error = this.createError(
                RangeError,
                "Max payload size exceeded",
                false,
                1009,
                "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
              );
              cb(error);
              return;
            }
          }
          if (this._masked) this._state = GET_MASK;
          else this._state = GET_DATA;
        }
        /**
         * Reads mask bytes.
         *
         * @private
         */
        getMask() {
          if (this._bufferedBytes < 4) {
            this._loop = false;
            return;
          }
          this._mask = this.consume(4);
          this._state = GET_DATA;
        }
        /**
         * Reads data bytes.
         *
         * @param {Function} cb Callback
         * @private
         */
        getData(cb) {
          let data = EMPTY_BUFFER;
          if (this._payloadLength) {
            if (this._bufferedBytes < this._payloadLength) {
              this._loop = false;
              return;
            }
            data = this.consume(this._payloadLength);
            if (this._masked && (this._mask[0] | this._mask[1] | this._mask[2] | this._mask[3]) !== 0) {
              unmask(data, this._mask);
            }
          }
          if (this._opcode > 7) {
            this.controlMessage(data, cb);
            return;
          }
          if (this._maxFragments > 0 && ++this._numFragments > this._maxFragments) {
            const error = this.createError(
              RangeError,
              "Too many message fragments",
              false,
              1008,
              "WS_ERR_TOO_MANY_BUFFERED_PARTS"
            );
            cb(error);
            return;
          }
          if (this._compressed) {
            this._state = INFLATING;
            this.decompress(data, cb);
            return;
          }
          if (data.length) {
            this._messageLength = this._totalPayloadLength;
            this._fragments.push(data);
          }
          this.dataMessage(cb);
        }
        /**
         * Decompresses data.
         *
         * @param {Buffer} data Compressed data
         * @param {Function} cb Callback
         * @private
         */
        decompress(data, cb) {
          const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
          perMessageDeflate.decompress(data, this._fin, (err, buf) => {
            if (err) return cb(err);
            if (buf.length) {
              this._messageLength += buf.length;
              if (this._messageLength > this._maxPayload && this._maxPayload > 0) {
                const error = this.createError(
                  RangeError,
                  "Max payload size exceeded",
                  false,
                  1009,
                  "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
                );
                cb(error);
                return;
              }
              this._fragments.push(buf);
            }
            this.dataMessage(cb);
            if (this._state === GET_INFO) this.startLoop(cb);
          });
        }
        /**
         * Handles a data message.
         *
         * @param {Function} cb Callback
         * @private
         */
        dataMessage(cb) {
          if (!this._fin) {
            this._state = GET_INFO;
            return;
          }
          const messageLength = this._messageLength;
          const fragments = this._fragments;
          this._totalPayloadLength = 0;
          this._messageLength = 0;
          this._fragmented = 0;
          this._numFragments = 0;
          this._fragments = [];
          if (this._opcode === 2) {
            let data;
            if (this._binaryType === "nodebuffer") {
              data = concat(fragments, messageLength);
            } else if (this._binaryType === "arraybuffer") {
              data = toArrayBuffer(concat(fragments, messageLength));
            } else if (this._binaryType === "blob") {
              data = new Blob(fragments);
            } else {
              data = fragments;
            }
            if (this._allowSynchronousEvents) {
              this.emit("message", data, true);
              this._state = GET_INFO;
            } else {
              this._state = DEFER_EVENT;
              setImmediate(() => {
                this.emit("message", data, true);
                this._state = GET_INFO;
                this.startLoop(cb);
              });
            }
          } else {
            const buf = concat(fragments, messageLength);
            if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
              const error = this.createError(
                Error,
                "invalid UTF-8 sequence",
                true,
                1007,
                "WS_ERR_INVALID_UTF8"
              );
              cb(error);
              return;
            }
            if (this._state === INFLATING || this._allowSynchronousEvents) {
              this.emit("message", buf, false);
              this._state = GET_INFO;
            } else {
              this._state = DEFER_EVENT;
              setImmediate(() => {
                this.emit("message", buf, false);
                this._state = GET_INFO;
                this.startLoop(cb);
              });
            }
          }
        }
        /**
         * Handles a control message.
         *
         * @param {Buffer} data Data to handle
         * @return {(Error|RangeError|undefined)} A possible error
         * @private
         */
        controlMessage(data, cb) {
          if (this._opcode === 8) {
            if (data.length === 0) {
              this._loop = false;
              this.emit("conclude", 1005, EMPTY_BUFFER);
              this.end();
            } else {
              const code = data.readUInt16BE(0);
              if (!isValidStatusCode(code)) {
                const error = this.createError(
                  RangeError,
                  `invalid status code ${code}`,
                  true,
                  1002,
                  "WS_ERR_INVALID_CLOSE_CODE"
                );
                cb(error);
                return;
              }
              const buf = new FastBuffer(
                data.buffer,
                data.byteOffset + 2,
                data.length - 2
              );
              if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
                const error = this.createError(
                  Error,
                  "invalid UTF-8 sequence",
                  true,
                  1007,
                  "WS_ERR_INVALID_UTF8"
                );
                cb(error);
                return;
              }
              this._loop = false;
              this.emit("conclude", code, buf);
              this.end();
            }
            this._state = GET_INFO;
            return;
          }
          if (this._allowSynchronousEvents) {
            this.emit(this._opcode === 9 ? "ping" : "pong", data);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit(this._opcode === 9 ? "ping" : "pong", data);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        }
        /**
         * Builds an error object.
         *
         * @param {function(new:Error|RangeError)} ErrorCtor The error constructor
         * @param {String} message The error message
         * @param {Boolean} prefix Specifies whether or not to add a default prefix to
         *     `message`
         * @param {Number} statusCode The status code
         * @param {String} errorCode The exposed error code
         * @return {(Error|RangeError)} The error
         * @private
         */
        createError(ErrorCtor, message, prefix, statusCode, errorCode) {
          this._loop = false;
          this._errored = true;
          const err = new ErrorCtor(
            prefix ? `Invalid WebSocket frame: ${message}` : message
          );
          Error.captureStackTrace(err, this.createError);
          err.code = errorCode;
          err[kStatusCode] = statusCode;
          return err;
        }
      };
      module.exports = Receiver2;
    }
  });

  // node_modules/ws/lib/sender.js
  var require_sender = __commonJS({
    "node_modules/ws/lib/sender.js"(exports, module) {
      "use strict";
      var { Duplex } = __require("stream");
      var { randomFillSync } = __require("crypto");
      var {
        types: { isUint8Array }
      } = __require("util");
      var PerMessageDeflate2 = require_permessage_deflate();
      var { EMPTY_BUFFER, kWebSocket, NOOP } = require_constants();
      var { isBlob, isValidStatusCode } = require_validation();
      var { mask: applyMask, toBuffer } = require_buffer_util();
      var kByteLength = /* @__PURE__ */ Symbol("kByteLength");
      var maskBuffer = Buffer.alloc(4);
      var RANDOM_POOL_SIZE = 8 * 1024;
      var randomPool;
      var randomPoolPointer = RANDOM_POOL_SIZE;
      var DEFAULT = 0;
      var DEFLATING = 1;
      var GET_BLOB_DATA = 2;
      var Sender2 = class _Sender {
        /**
         * Creates a Sender instance.
         *
         * @param {Duplex} socket The connection socket
         * @param {Object} [extensions] An object containing the negotiated extensions
         * @param {Function} [generateMask] The function used to generate the masking
         *     key
         */
        constructor(socket, extensions, generateMask) {
          this._extensions = extensions || {};
          if (generateMask) {
            this._generateMask = generateMask;
            this._maskBuffer = Buffer.alloc(4);
          }
          this._socket = socket;
          this._firstFragment = true;
          this._compress = false;
          this._bufferedBytes = 0;
          this._queue = [];
          this._state = DEFAULT;
          this.onerror = NOOP;
          this[kWebSocket] = void 0;
        }
        /**
         * Frames a piece of data according to the HyBi WebSocket protocol.
         *
         * @param {(Buffer|String)} data The data to frame
         * @param {Object} options Options object
         * @param {Boolean} [options.fin=false] Specifies whether or not to set the
         *     FIN bit
         * @param {Function} [options.generateMask] The function used to generate the
         *     masking key
         * @param {Boolean} [options.mask=false] Specifies whether or not to mask
         *     `data`
         * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
         *     key
         * @param {Number} options.opcode The opcode
         * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
         *     modified
         * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
         *     RSV1 bit
         * @return {(Buffer|String)[]} The framed data
         * @public
         */
        static frame(data, options) {
          let mask;
          let merge = false;
          let offset = 2;
          let skipMasking = false;
          if (options.mask) {
            mask = options.maskBuffer || maskBuffer;
            if (options.generateMask) {
              options.generateMask(mask);
            } else {
              if (randomPoolPointer === RANDOM_POOL_SIZE) {
                if (randomPool === void 0) {
                  randomPool = Buffer.alloc(RANDOM_POOL_SIZE);
                }
                randomFillSync(randomPool, 0, RANDOM_POOL_SIZE);
                randomPoolPointer = 0;
              }
              mask[0] = randomPool[randomPoolPointer++];
              mask[1] = randomPool[randomPoolPointer++];
              mask[2] = randomPool[randomPoolPointer++];
              mask[3] = randomPool[randomPoolPointer++];
            }
            skipMasking = (mask[0] | mask[1] | mask[2] | mask[3]) === 0;
            offset = 6;
          }
          let dataLength;
          if (typeof data === "string") {
            if ((!options.mask || skipMasking) && options[kByteLength] !== void 0) {
              dataLength = options[kByteLength];
            } else {
              data = Buffer.from(data);
              dataLength = data.length;
            }
          } else {
            dataLength = data.length;
            merge = options.mask && options.readOnly && !skipMasking;
          }
          let payloadLength = dataLength;
          if (dataLength >= 65536) {
            offset += 8;
            payloadLength = 127;
          } else if (dataLength > 125) {
            offset += 2;
            payloadLength = 126;
          }
          const target = Buffer.allocUnsafe(merge ? dataLength + offset : offset);
          target[0] = options.fin ? options.opcode | 128 : options.opcode;
          if (options.rsv1) target[0] |= 64;
          target[1] = payloadLength;
          if (payloadLength === 126) {
            target.writeUInt16BE(dataLength, 2);
          } else if (payloadLength === 127) {
            target[2] = target[3] = 0;
            target.writeUIntBE(dataLength, 4, 6);
          }
          if (!options.mask) return [target, data];
          target[1] |= 128;
          target[offset - 4] = mask[0];
          target[offset - 3] = mask[1];
          target[offset - 2] = mask[2];
          target[offset - 1] = mask[3];
          if (skipMasking) return [target, data];
          if (merge) {
            applyMask(data, mask, target, offset, dataLength);
            return [target];
          }
          applyMask(data, mask, data, 0, dataLength);
          return [target, data];
        }
        /**
         * Sends a close message to the other peer.
         *
         * @param {Number} [code] The status code component of the body
         * @param {(String|Buffer)} [data] The message component of the body
         * @param {Boolean} [mask=false] Specifies whether or not to mask the message
         * @param {Function} [cb] Callback
         * @public
         */
        close(code, data, mask, cb) {
          let buf;
          if (code === void 0) {
            buf = EMPTY_BUFFER;
          } else if (typeof code !== "number" || !isValidStatusCode(code)) {
            throw new TypeError("First argument must be a valid error code number");
          } else if (data === void 0 || !data.length) {
            buf = Buffer.allocUnsafe(2);
            buf.writeUInt16BE(code, 0);
          } else {
            const length = Buffer.byteLength(data);
            if (length > 123) {
              throw new RangeError("The message must not be greater than 123 bytes");
            }
            buf = Buffer.allocUnsafe(2 + length);
            buf.writeUInt16BE(code, 0);
            if (typeof data === "string") {
              buf.write(data, 2);
            } else if (isUint8Array(data)) {
              buf.set(data, 2);
            } else {
              throw new TypeError("Second argument must be a string or a Uint8Array");
            }
          }
          const options = {
            [kByteLength]: buf.length,
            fin: true,
            generateMask: this._generateMask,
            mask,
            maskBuffer: this._maskBuffer,
            opcode: 8,
            readOnly: false,
            rsv1: false
          };
          if (this._state !== DEFAULT) {
            this.enqueue([this.dispatch, buf, false, options, cb]);
          } else {
            this.sendFrame(_Sender.frame(buf, options), cb);
          }
        }
        /**
         * Sends a ping message to the other peer.
         *
         * @param {*} data The message to send
         * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
         * @param {Function} [cb] Callback
         * @public
         */
        ping(data, mask, cb) {
          let byteLength;
          let readOnly;
          if (typeof data === "string") {
            byteLength = Buffer.byteLength(data);
            readOnly = false;
          } else if (isBlob(data)) {
            byteLength = data.size;
            readOnly = false;
          } else {
            data = toBuffer(data);
            byteLength = data.length;
            readOnly = toBuffer.readOnly;
          }
          if (byteLength > 125) {
            throw new RangeError("The data size must not be greater than 125 bytes");
          }
          const options = {
            [kByteLength]: byteLength,
            fin: true,
            generateMask: this._generateMask,
            mask,
            maskBuffer: this._maskBuffer,
            opcode: 9,
            readOnly,
            rsv1: false
          };
          if (isBlob(data)) {
            if (this._state !== DEFAULT) {
              this.enqueue([this.getBlobData, data, false, options, cb]);
            } else {
              this.getBlobData(data, false, options, cb);
            }
          } else if (this._state !== DEFAULT) {
            this.enqueue([this.dispatch, data, false, options, cb]);
          } else {
            this.sendFrame(_Sender.frame(data, options), cb);
          }
        }
        /**
         * Sends a pong message to the other peer.
         *
         * @param {*} data The message to send
         * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
         * @param {Function} [cb] Callback
         * @public
         */
        pong(data, mask, cb) {
          let byteLength;
          let readOnly;
          if (typeof data === "string") {
            byteLength = Buffer.byteLength(data);
            readOnly = false;
          } else if (isBlob(data)) {
            byteLength = data.size;
            readOnly = false;
          } else {
            data = toBuffer(data);
            byteLength = data.length;
            readOnly = toBuffer.readOnly;
          }
          if (byteLength > 125) {
            throw new RangeError("The data size must not be greater than 125 bytes");
          }
          const options = {
            [kByteLength]: byteLength,
            fin: true,
            generateMask: this._generateMask,
            mask,
            maskBuffer: this._maskBuffer,
            opcode: 10,
            readOnly,
            rsv1: false
          };
          if (isBlob(data)) {
            if (this._state !== DEFAULT) {
              this.enqueue([this.getBlobData, data, false, options, cb]);
            } else {
              this.getBlobData(data, false, options, cb);
            }
          } else if (this._state !== DEFAULT) {
            this.enqueue([this.dispatch, data, false, options, cb]);
          } else {
            this.sendFrame(_Sender.frame(data, options), cb);
          }
        }
        /**
         * Sends a data message to the other peer.
         *
         * @param {*} data The message to send
         * @param {Object} options Options object
         * @param {Boolean} [options.binary=false] Specifies whether `data` is binary
         *     or text
         * @param {Boolean} [options.compress=false] Specifies whether or not to
         *     compress `data`
         * @param {Boolean} [options.fin=false] Specifies whether the fragment is the
         *     last one
         * @param {Boolean} [options.mask=false] Specifies whether or not to mask
         *     `data`
         * @param {Function} [cb] Callback
         * @public
         */
        send(data, options, cb) {
          const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
          let opcode = options.binary ? 2 : 1;
          let rsv1 = options.compress;
          let byteLength;
          let readOnly;
          if (typeof data === "string") {
            byteLength = Buffer.byteLength(data);
            readOnly = false;
          } else if (isBlob(data)) {
            byteLength = data.size;
            readOnly = false;
          } else {
            data = toBuffer(data);
            byteLength = data.length;
            readOnly = toBuffer.readOnly;
          }
          if (this._firstFragment) {
            this._firstFragment = false;
            if (rsv1 && perMessageDeflate && perMessageDeflate.params[perMessageDeflate._isServer ? "server_no_context_takeover" : "client_no_context_takeover"]) {
              rsv1 = byteLength >= perMessageDeflate._threshold;
            }
            this._compress = rsv1;
          } else {
            rsv1 = false;
            opcode = 0;
          }
          if (options.fin) this._firstFragment = true;
          const opts = {
            [kByteLength]: byteLength,
            fin: options.fin,
            generateMask: this._generateMask,
            mask: options.mask,
            maskBuffer: this._maskBuffer,
            opcode,
            readOnly,
            rsv1
          };
          if (isBlob(data)) {
            if (this._state !== DEFAULT) {
              this.enqueue([this.getBlobData, data, this._compress, opts, cb]);
            } else {
              this.getBlobData(data, this._compress, opts, cb);
            }
          } else if (this._state !== DEFAULT) {
            this.enqueue([this.dispatch, data, this._compress, opts, cb]);
          } else {
            this.dispatch(data, this._compress, opts, cb);
          }
        }
        /**
         * Gets the contents of a blob as binary data.
         *
         * @param {Blob} blob The blob
         * @param {Boolean} [compress=false] Specifies whether or not to compress
         *     the data
         * @param {Object} options Options object
         * @param {Boolean} [options.fin=false] Specifies whether or not to set the
         *     FIN bit
         * @param {Function} [options.generateMask] The function used to generate the
         *     masking key
         * @param {Boolean} [options.mask=false] Specifies whether or not to mask
         *     `data`
         * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
         *     key
         * @param {Number} options.opcode The opcode
         * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
         *     modified
         * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
         *     RSV1 bit
         * @param {Function} [cb] Callback
         * @private
         */
        getBlobData(blob, compress, options, cb) {
          this._bufferedBytes += options[kByteLength];
          this._state = GET_BLOB_DATA;
          blob.arrayBuffer().then((arrayBuffer) => {
            if (this._socket.destroyed) {
              const err = new Error(
                "The socket was closed while the blob was being read"
              );
              process.nextTick(callCallbacks, this, err, cb);
              return;
            }
            this._bufferedBytes -= options[kByteLength];
            const data = toBuffer(arrayBuffer);
            if (!compress) {
              this._state = DEFAULT;
              this.sendFrame(_Sender.frame(data, options), cb);
              this.dequeue();
            } else {
              this.dispatch(data, compress, options, cb);
            }
          }).catch((err) => {
            process.nextTick(onError, this, err, cb);
          });
        }
        /**
         * Dispatches a message.
         *
         * @param {(Buffer|String)} data The message to send
         * @param {Boolean} [compress=false] Specifies whether or not to compress
         *     `data`
         * @param {Object} options Options object
         * @param {Boolean} [options.fin=false] Specifies whether or not to set the
         *     FIN bit
         * @param {Function} [options.generateMask] The function used to generate the
         *     masking key
         * @param {Boolean} [options.mask=false] Specifies whether or not to mask
         *     `data`
         * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
         *     key
         * @param {Number} options.opcode The opcode
         * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
         *     modified
         * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
         *     RSV1 bit
         * @param {Function} [cb] Callback
         * @private
         */
        dispatch(data, compress, options, cb) {
          if (!compress) {
            this.sendFrame(_Sender.frame(data, options), cb);
            return;
          }
          const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
          this._bufferedBytes += options[kByteLength];
          this._state = DEFLATING;
          perMessageDeflate.compress(data, options.fin, (_, buf) => {
            if (this._socket.destroyed) {
              const err = new Error(
                "The socket was closed while data was being compressed"
              );
              callCallbacks(this, err, cb);
              return;
            }
            this._bufferedBytes -= options[kByteLength];
            this._state = DEFAULT;
            options.readOnly = false;
            this.sendFrame(_Sender.frame(buf, options), cb);
            this.dequeue();
          });
        }
        /**
         * Executes queued send operations.
         *
         * @private
         */
        dequeue() {
          while (this._state === DEFAULT && this._queue.length) {
            const params = this._queue.shift();
            this._bufferedBytes -= params[3][kByteLength];
            Reflect.apply(params[0], this, params.slice(1));
          }
        }
        /**
         * Enqueues a send operation.
         *
         * @param {Array} params Send operation parameters.
         * @private
         */
        enqueue(params) {
          this._bufferedBytes += params[3][kByteLength];
          this._queue.push(params);
        }
        /**
         * Sends a frame.
         *
         * @param {(Buffer | String)[]} list The frame to send
         * @param {Function} [cb] Callback
         * @private
         */
        sendFrame(list, cb) {
          if (list.length === 2) {
            this._socket.cork();
            this._socket.write(list[0]);
            this._socket.write(list[1], cb);
            this._socket.uncork();
          } else {
            this._socket.write(list[0], cb);
          }
        }
      };
      module.exports = Sender2;
      function callCallbacks(sender, err, cb) {
        if (typeof cb === "function") cb(err);
        for (let i = 0; i < sender._queue.length; i++) {
          const params = sender._queue[i];
          const callback = params[params.length - 1];
          if (typeof callback === "function") callback(err);
        }
      }
      function onError(sender, err, cb) {
        callCallbacks(sender, err, cb);
        sender.onerror(err);
      }
    }
  });

  // node_modules/ws/lib/event-target.js
  var require_event_target = __commonJS({
    "node_modules/ws/lib/event-target.js"(exports, module) {
      "use strict";
      var { kForOnEventAttribute, kListener } = require_constants();
      var kCode = /* @__PURE__ */ Symbol("kCode");
      var kData = /* @__PURE__ */ Symbol("kData");
      var kError = /* @__PURE__ */ Symbol("kError");
      var kMessage = /* @__PURE__ */ Symbol("kMessage");
      var kReason = /* @__PURE__ */ Symbol("kReason");
      var kTarget = /* @__PURE__ */ Symbol("kTarget");
      var kType = /* @__PURE__ */ Symbol("kType");
      var kWasClean = /* @__PURE__ */ Symbol("kWasClean");
      var Event = class {
        /**
         * Create a new `Event`.
         *
         * @param {String} type The name of the event
         * @throws {TypeError} If the `type` argument is not specified
         */
        constructor(type) {
          this[kTarget] = null;
          this[kType] = type;
        }
        /**
         * @type {*}
         */
        get target() {
          return this[kTarget];
        }
        /**
         * @type {String}
         */
        get type() {
          return this[kType];
        }
      };
      Object.defineProperty(Event.prototype, "target", { enumerable: true });
      Object.defineProperty(Event.prototype, "type", { enumerable: true });
      var CloseEvent = class extends Event {
        /**
         * Create a new `CloseEvent`.
         *
         * @param {String} type The name of the event
         * @param {Object} [options] A dictionary object that allows for setting
         *     attributes via object members of the same name
         * @param {Number} [options.code=0] The status code explaining why the
         *     connection was closed
         * @param {String} [options.reason=''] A human-readable string explaining why
         *     the connection was closed
         * @param {Boolean} [options.wasClean=false] Indicates whether or not the
         *     connection was cleanly closed
         */
        constructor(type, options = {}) {
          super(type);
          this[kCode] = options.code === void 0 ? 0 : options.code;
          this[kReason] = options.reason === void 0 ? "" : options.reason;
          this[kWasClean] = options.wasClean === void 0 ? false : options.wasClean;
        }
        /**
         * @type {Number}
         */
        get code() {
          return this[kCode];
        }
        /**
         * @type {String}
         */
        get reason() {
          return this[kReason];
        }
        /**
         * @type {Boolean}
         */
        get wasClean() {
          return this[kWasClean];
        }
      };
      Object.defineProperty(CloseEvent.prototype, "code", { enumerable: true });
      Object.defineProperty(CloseEvent.prototype, "reason", { enumerable: true });
      Object.defineProperty(CloseEvent.prototype, "wasClean", { enumerable: true });
      var ErrorEvent = class extends Event {
        /**
         * Create a new `ErrorEvent`.
         *
         * @param {String} type The name of the event
         * @param {Object} [options] A dictionary object that allows for setting
         *     attributes via object members of the same name
         * @param {*} [options.error=null] The error that generated this event
         * @param {String} [options.message=''] The error message
         */
        constructor(type, options = {}) {
          super(type);
          this[kError] = options.error === void 0 ? null : options.error;
          this[kMessage] = options.message === void 0 ? "" : options.message;
        }
        /**
         * @type {*}
         */
        get error() {
          return this[kError];
        }
        /**
         * @type {String}
         */
        get message() {
          return this[kMessage];
        }
      };
      Object.defineProperty(ErrorEvent.prototype, "error", { enumerable: true });
      Object.defineProperty(ErrorEvent.prototype, "message", { enumerable: true });
      var MessageEvent = class extends Event {
        /**
         * Create a new `MessageEvent`.
         *
         * @param {String} type The name of the event
         * @param {Object} [options] A dictionary object that allows for setting
         *     attributes via object members of the same name
         * @param {*} [options.data=null] The message content
         */
        constructor(type, options = {}) {
          super(type);
          this[kData] = options.data === void 0 ? null : options.data;
        }
        /**
         * @type {*}
         */
        get data() {
          return this[kData];
        }
      };
      Object.defineProperty(MessageEvent.prototype, "data", { enumerable: true });
      var EventTarget = {
        /**
         * Register an event listener.
         *
         * @param {String} type A string representing the event type to listen for
         * @param {(Function|Object)} handler The listener to add
         * @param {Object} [options] An options object specifies characteristics about
         *     the event listener
         * @param {Boolean} [options.once=false] A `Boolean` indicating that the
         *     listener should be invoked at most once after being added. If `true`,
         *     the listener would be automatically removed when invoked.
         * @public
         */
        addEventListener(type, handler, options = {}) {
          for (const listener of this.listeners(type)) {
            if (!options[kForOnEventAttribute] && listener[kListener] === handler && !listener[kForOnEventAttribute]) {
              return;
            }
          }
          let wrapper;
          if (type === "message") {
            wrapper = function onMessage(data, isBinary) {
              const event = new MessageEvent("message", {
                data: isBinary ? data : data.toString()
              });
              event[kTarget] = this;
              callListener(handler, this, event);
            };
          } else if (type === "close") {
            wrapper = function onClose(code, message) {
              const event = new CloseEvent("close", {
                code,
                reason: message.toString(),
                wasClean: this._closeFrameReceived && this._closeFrameSent
              });
              event[kTarget] = this;
              callListener(handler, this, event);
            };
          } else if (type === "error") {
            wrapper = function onError(error) {
              const event = new ErrorEvent("error", {
                error,
                message: error.message
              });
              event[kTarget] = this;
              callListener(handler, this, event);
            };
          } else if (type === "open") {
            wrapper = function onOpen() {
              const event = new Event("open");
              event[kTarget] = this;
              callListener(handler, this, event);
            };
          } else {
            return;
          }
          wrapper[kForOnEventAttribute] = !!options[kForOnEventAttribute];
          wrapper[kListener] = handler;
          if (options.once) {
            this.once(type, wrapper);
          } else {
            this.on(type, wrapper);
          }
        },
        /**
         * Remove an event listener.
         *
         * @param {String} type A string representing the event type to remove
         * @param {(Function|Object)} handler The listener to remove
         * @public
         */
        removeEventListener(type, handler) {
          for (const listener of this.listeners(type)) {
            if (listener[kListener] === handler && !listener[kForOnEventAttribute]) {
              this.removeListener(type, listener);
              break;
            }
          }
        }
      };
      module.exports = {
        CloseEvent,
        ErrorEvent,
        Event,
        EventTarget,
        MessageEvent
      };
      function callListener(listener, thisArg, event) {
        if (typeof listener === "object" && listener.handleEvent) {
          listener.handleEvent.call(listener, event);
        } else {
          listener.call(thisArg, event);
        }
      }
    }
  });

  // node_modules/ws/lib/extension.js
  var require_extension = __commonJS({
    "node_modules/ws/lib/extension.js"(exports, module) {
      "use strict";
      var { tokenChars } = require_validation();
      function push(dest, name, elem) {
        if (dest[name] === void 0) dest[name] = [elem];
        else dest[name].push(elem);
      }
      function parse(header) {
        const offers = /* @__PURE__ */ Object.create(null);
        let params = /* @__PURE__ */ Object.create(null);
        let mustUnescape = false;
        let isEscaping = false;
        let inQuotes = false;
        let extensionName;
        let paramName;
        let start = -1;
        let code = -1;
        let end = -1;
        let i = 0;
        for (; i < header.length; i++) {
          code = header.charCodeAt(i);
          if (extensionName === void 0) {
            if (end === -1 && tokenChars[code] === 1) {
              if (start === -1) start = i;
            } else if (i !== 0 && (code === 32 || code === 9)) {
              if (end === -1 && start !== -1) end = i;
            } else if (code === 59 || code === 44) {
              if (start === -1) {
                throw new SyntaxError(`Unexpected character at index ${i}`);
              }
              if (end === -1) end = i;
              const name = header.slice(start, end);
              if (code === 44) {
                push(offers, name, params);
                params = /* @__PURE__ */ Object.create(null);
              } else {
                extensionName = name;
              }
              start = end = -1;
            } else {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
          } else if (paramName === void 0) {
            if (end === -1 && tokenChars[code] === 1) {
              if (start === -1) start = i;
            } else if (code === 32 || code === 9) {
              if (end === -1 && start !== -1) end = i;
            } else if (code === 59 || code === 44) {
              if (start === -1) {
                throw new SyntaxError(`Unexpected character at index ${i}`);
              }
              if (end === -1) end = i;
              push(params, header.slice(start, end), true);
              if (code === 44) {
                push(offers, extensionName, params);
                params = /* @__PURE__ */ Object.create(null);
                extensionName = void 0;
              }
              start = end = -1;
            } else if (code === 61 && start !== -1 && end === -1) {
              paramName = header.slice(start, i);
              start = end = -1;
            } else {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
          } else {
            if (isEscaping) {
              if (tokenChars[code] !== 1) {
                throw new SyntaxError(`Unexpected character at index ${i}`);
              }
              if (start === -1) start = i;
              else if (!mustUnescape) mustUnescape = true;
              isEscaping = false;
            } else if (inQuotes) {
              if (tokenChars[code] === 1) {
                if (start === -1) start = i;
              } else if (code === 34 && start !== -1) {
                inQuotes = false;
                end = i;
              } else if (code === 92) {
                isEscaping = true;
              } else {
                throw new SyntaxError(`Unexpected character at index ${i}`);
              }
            } else if (code === 34 && header.charCodeAt(i - 1) === 61) {
              inQuotes = true;
            } else if (end === -1 && tokenChars[code] === 1) {
              if (start === -1) start = i;
            } else if (start !== -1 && (code === 32 || code === 9)) {
              if (end === -1) end = i;
            } else if (code === 59 || code === 44) {
              if (start === -1) {
                throw new SyntaxError(`Unexpected character at index ${i}`);
              }
              if (end === -1) end = i;
              let value = header.slice(start, end);
              if (mustUnescape) {
                value = value.replace(/\\/g, "");
                mustUnescape = false;
              }
              push(params, paramName, value);
              if (code === 44) {
                push(offers, extensionName, params);
                params = /* @__PURE__ */ Object.create(null);
                extensionName = void 0;
              }
              paramName = void 0;
              start = end = -1;
            } else {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
          }
        }
        if (start === -1 || inQuotes || code === 32 || code === 9) {
          throw new SyntaxError("Unexpected end of input");
        }
        if (end === -1) end = i;
        const token = header.slice(start, end);
        if (extensionName === void 0) {
          push(offers, token, params);
        } else {
          if (paramName === void 0) {
            push(params, token, true);
          } else if (mustUnescape) {
            push(params, paramName, token.replace(/\\/g, ""));
          } else {
            push(params, paramName, token);
          }
          push(offers, extensionName, params);
        }
        return offers;
      }
      function format(extensions) {
        return Object.keys(extensions).map((extension2) => {
          let configurations = extensions[extension2];
          if (!Array.isArray(configurations)) configurations = [configurations];
          return configurations.map((params) => {
            return [extension2].concat(
              Object.keys(params).map((k) => {
                let values = params[k];
                if (!Array.isArray(values)) values = [values];
                return values.map((v) => v === true ? k : `${k}=${v}`).join("; ");
              })
            ).join("; ");
          }).join(", ");
        }).join(", ");
      }
      module.exports = { format, parse };
    }
  });

  // node_modules/ws/lib/websocket.js
  var require_websocket = __commonJS({
    "node_modules/ws/lib/websocket.js"(exports, module) {
      "use strict";
      var EventEmitter = __require("events");
      var https = __require("https");
      var http = __require("http");
      var net = __require("net");
      var tls = __require("tls");
      var { randomBytes, createHash: createHash2 } = __require("crypto");
      var { Duplex, Readable } = __require("stream");
      var { URL: URL2 } = __require("url");
      var PerMessageDeflate2 = require_permessage_deflate();
      var Receiver2 = require_receiver();
      var Sender2 = require_sender();
      var { isBlob } = require_validation();
      var {
        BINARY_TYPES,
        CLOSE_TIMEOUT,
        EMPTY_BUFFER,
        GUID,
        kForOnEventAttribute,
        kListener,
        kStatusCode,
        kWebSocket,
        NOOP
      } = require_constants();
      var {
        EventTarget: { addEventListener, removeEventListener }
      } = require_event_target();
      var { format, parse } = require_extension();
      var { toBuffer } = require_buffer_util();
      var kAborted = /* @__PURE__ */ Symbol("kAborted");
      var protocolVersions = [8, 13];
      var readyStates = ["CONNECTING", "OPEN", "CLOSING", "CLOSED"];
      var subprotocolRegex = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/;
      var WebSocket2 = class _WebSocket extends EventEmitter {
        /**
         * Create a new `WebSocket`.
         *
         * @param {(String|URL)} address The URL to which to connect
         * @param {(String|String[])} [protocols] The subprotocols
         * @param {Object} [options] Connection options
         */
        constructor(address, protocols, options) {
          super();
          this._binaryType = BINARY_TYPES[0];
          this._closeCode = 1006;
          this._closeFrameReceived = false;
          this._closeFrameSent = false;
          this._closeMessage = EMPTY_BUFFER;
          this._closeTimer = null;
          this._errorEmitted = false;
          this._extensions = {};
          this._paused = false;
          this._protocol = "";
          this._readyState = _WebSocket.CONNECTING;
          this._receiver = null;
          this._sender = null;
          this._socket = null;
          if (address !== null) {
            this._bufferedAmount = 0;
            this._isServer = false;
            this._redirects = 0;
            if (protocols === void 0) {
              protocols = [];
            } else if (!Array.isArray(protocols)) {
              if (typeof protocols === "object" && protocols !== null) {
                options = protocols;
                protocols = [];
              } else {
                protocols = [protocols];
              }
            }
            initAsClient(this, address, protocols, options);
          } else {
            this._autoPong = options.autoPong;
            this._closeTimeout = options.closeTimeout;
            this._isServer = true;
          }
        }
        /**
         * For historical reasons, the custom "nodebuffer" type is used by the default
         * instead of "blob".
         *
         * @type {String}
         */
        get binaryType() {
          return this._binaryType;
        }
        set binaryType(type) {
          if (!BINARY_TYPES.includes(type)) return;
          this._binaryType = type;
          if (this._receiver) this._receiver._binaryType = type;
        }
        /**
         * @type {Number}
         */
        get bufferedAmount() {
          if (!this._socket) return this._bufferedAmount;
          return this._socket._writableState.length + this._sender._bufferedBytes;
        }
        /**
         * @type {String}
         */
        get extensions() {
          return Object.keys(this._extensions).join();
        }
        /**
         * @type {Boolean}
         */
        get isPaused() {
          return this._paused;
        }
        /**
         * @type {Function}
         */
        /* istanbul ignore next */
        get onclose() {
          return null;
        }
        /**
         * @type {Function}
         */
        /* istanbul ignore next */
        get onerror() {
          return null;
        }
        /**
         * @type {Function}
         */
        /* istanbul ignore next */
        get onopen() {
          return null;
        }
        /**
         * @type {Function}
         */
        /* istanbul ignore next */
        get onmessage() {
          return null;
        }
        /**
         * @type {String}
         */
        get protocol() {
          return this._protocol;
        }
        /**
         * @type {Number}
         */
        get readyState() {
          return this._readyState;
        }
        /**
         * @type {String}
         */
        get url() {
          return this._url;
        }
        /**
         * Set up the socket and the internal resources.
         *
         * @param {Duplex} socket The network socket between the server and client
         * @param {Buffer} head The first packet of the upgraded stream
         * @param {Object} options Options object
         * @param {Boolean} [options.allowSynchronousEvents=false] Specifies whether
         *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
         *     multiple times in the same tick
         * @param {Function} [options.generateMask] The function used to generate the
         *     masking key
         * @param {Number} [options.maxBufferedChunks=0] The maximum number of
         *     buffered data chunks
         * @param {Number} [options.maxFragments=0] The maximum number of message
         *     fragments
         * @param {Number} [options.maxPayload=0] The maximum allowed message size
         * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
         *     not to skip UTF-8 validation for text and close messages
         * @private
         */
        setSocket(socket, head, options) {
          const receiver = new Receiver2({
            allowSynchronousEvents: options.allowSynchronousEvents,
            binaryType: this.binaryType,
            extensions: this._extensions,
            isServer: this._isServer,
            maxBufferedChunks: options.maxBufferedChunks,
            maxFragments: options.maxFragments,
            maxPayload: options.maxPayload,
            skipUTF8Validation: options.skipUTF8Validation
          });
          const sender = new Sender2(socket, this._extensions, options.generateMask);
          this._receiver = receiver;
          this._sender = sender;
          this._socket = socket;
          receiver[kWebSocket] = this;
          sender[kWebSocket] = this;
          socket[kWebSocket] = this;
          receiver.on("conclude", receiverOnConclude);
          receiver.on("drain", receiverOnDrain);
          receiver.on("error", receiverOnError);
          receiver.on("message", receiverOnMessage);
          receiver.on("ping", receiverOnPing);
          receiver.on("pong", receiverOnPong);
          sender.onerror = senderOnError;
          if (socket.setTimeout) socket.setTimeout(0);
          if (socket.setNoDelay) socket.setNoDelay();
          if (head.length > 0) socket.unshift(head);
          socket.on("close", socketOnClose);
          socket.on("data", socketOnData);
          socket.on("end", socketOnEnd);
          socket.on("error", socketOnError);
          this._readyState = _WebSocket.OPEN;
          this.emit("open");
        }
        /**
         * Emit the `'close'` event.
         *
         * @private
         */
        emitClose() {
          if (!this._socket) {
            this._readyState = _WebSocket.CLOSED;
            this.emit("close", this._closeCode, this._closeMessage);
            return;
          }
          if (this._extensions[PerMessageDeflate2.extensionName]) {
            this._extensions[PerMessageDeflate2.extensionName].cleanup();
          }
          this._receiver.removeAllListeners();
          this._readyState = _WebSocket.CLOSED;
          this.emit("close", this._closeCode, this._closeMessage);
        }
        /**
         * Start a closing handshake.
         *
         *          +----------+   +-----------+   +----------+
         *     - - -|ws.close()|-->|close frame|-->|ws.close()|- - -
         *    |     +----------+   +-----------+   +----------+     |
         *          +----------+   +-----------+         |
         * CLOSING  |ws.close()|<--|close frame|<--+-----+       CLOSING
         *          +----------+   +-----------+   |
         *    |           |                        |   +---+        |
         *                +------------------------+-->|fin| - - - -
         *    |         +---+                      |   +---+
         *     - - - - -|fin|<---------------------+
         *              +---+
         *
         * @param {Number} [code] Status code explaining why the connection is closing
         * @param {(String|Buffer)} [data] The reason why the connection is
         *     closing
         * @public
         */
        close(code, data) {
          if (this.readyState === _WebSocket.CLOSED) return;
          if (this.readyState === _WebSocket.CONNECTING) {
            const msg = "WebSocket was closed before the connection was established";
            abortHandshake(this, this._req, msg);
            return;
          }
          if (this.readyState === _WebSocket.CLOSING) {
            if (this._closeFrameSent && (this._closeFrameReceived || this._receiver._writableState.errorEmitted)) {
              this._socket.end();
            }
            return;
          }
          this._readyState = _WebSocket.CLOSING;
          this._sender.close(code, data, !this._isServer, (err) => {
            if (err) return;
            this._closeFrameSent = true;
            if (this._closeFrameReceived || this._receiver._writableState.errorEmitted) {
              this._socket.end();
            }
          });
          setCloseTimer(this);
        }
        /**
         * Pause the socket.
         *
         * @public
         */
        pause() {
          if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
            return;
          }
          this._paused = true;
          this._socket.pause();
        }
        /**
         * Send a ping.
         *
         * @param {*} [data] The data to send
         * @param {Boolean} [mask] Indicates whether or not to mask `data`
         * @param {Function} [cb] Callback which is executed when the ping is sent
         * @public
         */
        ping(data, mask, cb) {
          if (this.readyState === _WebSocket.CONNECTING) {
            throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
          }
          if (typeof data === "function") {
            cb = data;
            data = mask = void 0;
          } else if (typeof mask === "function") {
            cb = mask;
            mask = void 0;
          }
          if (typeof data === "number") data = data.toString();
          if (this.readyState !== _WebSocket.OPEN) {
            sendAfterClose(this, data, cb);
            return;
          }
          if (mask === void 0) mask = !this._isServer;
          this._sender.ping(data || EMPTY_BUFFER, mask, cb);
        }
        /**
         * Send a pong.
         *
         * @param {*} [data] The data to send
         * @param {Boolean} [mask] Indicates whether or not to mask `data`
         * @param {Function} [cb] Callback which is executed when the pong is sent
         * @public
         */
        pong(data, mask, cb) {
          if (this.readyState === _WebSocket.CONNECTING) {
            throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
          }
          if (typeof data === "function") {
            cb = data;
            data = mask = void 0;
          } else if (typeof mask === "function") {
            cb = mask;
            mask = void 0;
          }
          if (typeof data === "number") data = data.toString();
          if (this.readyState !== _WebSocket.OPEN) {
            sendAfterClose(this, data, cb);
            return;
          }
          if (mask === void 0) mask = !this._isServer;
          this._sender.pong(data || EMPTY_BUFFER, mask, cb);
        }
        /**
         * Resume the socket.
         *
         * @public
         */
        resume() {
          if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
            return;
          }
          this._paused = false;
          if (!this._receiver._writableState.needDrain) this._socket.resume();
        }
        /**
         * Send a data message.
         *
         * @param {*} data The message to send
         * @param {Object} [options] Options object
         * @param {Boolean} [options.binary] Specifies whether `data` is binary or
         *     text
         * @param {Boolean} [options.compress] Specifies whether or not to compress
         *     `data`
         * @param {Boolean} [options.fin=true] Specifies whether the fragment is the
         *     last one
         * @param {Boolean} [options.mask] Specifies whether or not to mask `data`
         * @param {Function} [cb] Callback which is executed when data is written out
         * @public
         */
        send(data, options, cb) {
          if (this.readyState === _WebSocket.CONNECTING) {
            throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
          }
          if (typeof options === "function") {
            cb = options;
            options = {};
          }
          if (typeof data === "number") data = data.toString();
          if (this.readyState !== _WebSocket.OPEN) {
            sendAfterClose(this, data, cb);
            return;
          }
          const opts = {
            binary: typeof data !== "string",
            mask: !this._isServer,
            compress: true,
            fin: true,
            ...options
          };
          if (!this._extensions[PerMessageDeflate2.extensionName]) {
            opts.compress = false;
          }
          this._sender.send(data || EMPTY_BUFFER, opts, cb);
        }
        /**
         * Forcibly close the connection.
         *
         * @public
         */
        terminate() {
          if (this.readyState === _WebSocket.CLOSED) return;
          if (this.readyState === _WebSocket.CONNECTING) {
            const msg = "WebSocket was closed before the connection was established";
            abortHandshake(this, this._req, msg);
            return;
          }
          if (this._socket) {
            this._readyState = _WebSocket.CLOSING;
            this._socket.destroy();
          }
        }
      };
      Object.defineProperty(WebSocket2, "CONNECTING", {
        enumerable: true,
        value: readyStates.indexOf("CONNECTING")
      });
      Object.defineProperty(WebSocket2.prototype, "CONNECTING", {
        enumerable: true,
        value: readyStates.indexOf("CONNECTING")
      });
      Object.defineProperty(WebSocket2, "OPEN", {
        enumerable: true,
        value: readyStates.indexOf("OPEN")
      });
      Object.defineProperty(WebSocket2.prototype, "OPEN", {
        enumerable: true,
        value: readyStates.indexOf("OPEN")
      });
      Object.defineProperty(WebSocket2, "CLOSING", {
        enumerable: true,
        value: readyStates.indexOf("CLOSING")
      });
      Object.defineProperty(WebSocket2.prototype, "CLOSING", {
        enumerable: true,
        value: readyStates.indexOf("CLOSING")
      });
      Object.defineProperty(WebSocket2, "CLOSED", {
        enumerable: true,
        value: readyStates.indexOf("CLOSED")
      });
      Object.defineProperty(WebSocket2.prototype, "CLOSED", {
        enumerable: true,
        value: readyStates.indexOf("CLOSED")
      });
      [
        "binaryType",
        "bufferedAmount",
        "extensions",
        "isPaused",
        "protocol",
        "readyState",
        "url"
      ].forEach((property) => {
        Object.defineProperty(WebSocket2.prototype, property, { enumerable: true });
      });
      ["open", "error", "close", "message"].forEach((method) => {
        Object.defineProperty(WebSocket2.prototype, `on${method}`, {
          enumerable: true,
          get() {
            for (const listener of this.listeners(method)) {
              if (listener[kForOnEventAttribute]) return listener[kListener];
            }
            return null;
          },
          set(handler) {
            for (const listener of this.listeners(method)) {
              if (listener[kForOnEventAttribute]) {
                this.removeListener(method, listener);
                break;
              }
            }
            if (typeof handler !== "function") return;
            this.addEventListener(method, handler, {
              [kForOnEventAttribute]: true
            });
          }
        });
      });
      WebSocket2.prototype.addEventListener = addEventListener;
      WebSocket2.prototype.removeEventListener = removeEventListener;
      module.exports = WebSocket2;
      function initAsClient(websocket, address, protocols, options) {
        const opts = {
          allowSynchronousEvents: true,
          autoPong: true,
          closeTimeout: CLOSE_TIMEOUT,
          protocolVersion: protocolVersions[1],
          maxBufferedChunks: 256 * 1024,
          maxFragments: 16 * 1024,
          maxPayload: 100 * 1024 * 1024,
          skipUTF8Validation: false,
          perMessageDeflate: true,
          followRedirects: false,
          maxRedirects: 10,
          ...options,
          socketPath: void 0,
          hostname: void 0,
          protocol: void 0,
          timeout: void 0,
          method: "GET",
          host: void 0,
          path: void 0,
          port: void 0
        };
        websocket._autoPong = opts.autoPong;
        websocket._closeTimeout = opts.closeTimeout;
        if (!protocolVersions.includes(opts.protocolVersion)) {
          throw new RangeError(
            `Unsupported protocol version: ${opts.protocolVersion} (supported versions: ${protocolVersions.join(", ")})`
          );
        }
        let parsedUrl;
        if (address instanceof URL2) {
          parsedUrl = address;
        } else {
          try {
            parsedUrl = new URL2(address);
          } catch {
            throw new SyntaxError(`Invalid URL: ${address}`);
          }
        }
        if (parsedUrl.protocol === "http:") {
          parsedUrl.protocol = "ws:";
        } else if (parsedUrl.protocol === "https:") {
          parsedUrl.protocol = "wss:";
        }
        websocket._url = parsedUrl.href;
        const isSecure = parsedUrl.protocol === "wss:";
        const isIpcUrl = parsedUrl.protocol === "ws+unix:";
        let invalidUrlMessage;
        if (parsedUrl.protocol !== "ws:" && !isSecure && !isIpcUrl) {
          invalidUrlMessage = `The URL's protocol must be one of "ws:", "wss:", "http:", "https:", or "ws+unix:"`;
        } else if (isIpcUrl && !parsedUrl.pathname) {
          invalidUrlMessage = "The URL's pathname is empty";
        } else if (parsedUrl.hash) {
          invalidUrlMessage = "The URL contains a fragment identifier";
        }
        if (invalidUrlMessage) {
          const err = new SyntaxError(invalidUrlMessage);
          if (websocket._redirects === 0) {
            throw err;
          } else {
            emitErrorAndClose(websocket, err);
            return;
          }
        }
        const defaultPort = isSecure ? 443 : 80;
        const key = randomBytes(16).toString("base64");
        const request = isSecure ? https.request : http.request;
        const protocolSet = /* @__PURE__ */ new Set();
        let perMessageDeflate;
        opts.createConnection = opts.createConnection || (isSecure ? tlsConnect : netConnect);
        opts.defaultPort = opts.defaultPort || defaultPort;
        opts.port = parsedUrl.port || defaultPort;
        opts.host = parsedUrl.hostname.startsWith("[") ? parsedUrl.hostname.slice(1, -1) : parsedUrl.hostname;
        opts.headers = {
          ...opts.headers,
          "Sec-WebSocket-Version": opts.protocolVersion,
          "Sec-WebSocket-Key": key,
          Connection: "Upgrade",
          Upgrade: "websocket"
        };
        opts.path = parsedUrl.pathname + parsedUrl.search;
        opts.timeout = opts.handshakeTimeout;
        if (opts.perMessageDeflate) {
          perMessageDeflate = new PerMessageDeflate2({
            ...opts.perMessageDeflate,
            isServer: false,
            maxPayload: opts.maxPayload
          });
          opts.headers["Sec-WebSocket-Extensions"] = format({
            [PerMessageDeflate2.extensionName]: perMessageDeflate.offer()
          });
        }
        if (protocols.length) {
          for (const protocol of protocols) {
            if (typeof protocol !== "string" || !subprotocolRegex.test(protocol) || protocolSet.has(protocol)) {
              throw new SyntaxError(
                "An invalid or duplicated subprotocol was specified"
              );
            }
            protocolSet.add(protocol);
          }
          opts.headers["Sec-WebSocket-Protocol"] = protocols.join(",");
        }
        if (opts.origin) {
          if (opts.protocolVersion < 13) {
            opts.headers["Sec-WebSocket-Origin"] = opts.origin;
          } else {
            opts.headers.Origin = opts.origin;
          }
        }
        if (parsedUrl.username || parsedUrl.password) {
          opts.auth = `${parsedUrl.username}:${parsedUrl.password}`;
        }
        if (isIpcUrl) {
          const parts = opts.path.split(":");
          opts.socketPath = parts[0];
          opts.path = parts[1];
        }
        let req;
        if (opts.followRedirects) {
          if (websocket._redirects === 0) {
            websocket._originalIpc = isIpcUrl;
            websocket._originalSecure = isSecure;
            websocket._originalHostOrSocketPath = isIpcUrl ? opts.socketPath : parsedUrl.host;
            const headers = options && options.headers;
            options = { ...options, headers: {} };
            if (headers) {
              for (const [key2, value] of Object.entries(headers)) {
                options.headers[key2.toLowerCase()] = value;
              }
            }
          } else if (websocket.listenerCount("redirect") === 0) {
            const isSameHost = isIpcUrl ? websocket._originalIpc ? opts.socketPath === websocket._originalHostOrSocketPath : false : websocket._originalIpc ? false : parsedUrl.host === websocket._originalHostOrSocketPath;
            if (!isSameHost || websocket._originalSecure && !isSecure) {
              delete opts.headers.authorization;
              delete opts.headers.cookie;
              if (!isSameHost) delete opts.headers.host;
              opts.auth = void 0;
            }
          }
          if (opts.auth && !options.headers.authorization) {
            options.headers.authorization = "Basic " + Buffer.from(opts.auth).toString("base64");
          }
          req = websocket._req = request(opts);
          if (websocket._redirects) {
            websocket.emit("redirect", websocket.url, req);
          }
        } else {
          req = websocket._req = request(opts);
        }
        if (opts.timeout) {
          req.on("timeout", () => {
            abortHandshake(websocket, req, "Opening handshake has timed out");
          });
        }
        req.on("error", (err) => {
          if (req === null || req[kAborted]) return;
          req = websocket._req = null;
          emitErrorAndClose(websocket, err);
        });
        req.on("response", (res) => {
          const location = res.headers.location;
          const statusCode = res.statusCode;
          if (location && opts.followRedirects && statusCode >= 300 && statusCode < 400) {
            if (++websocket._redirects > opts.maxRedirects) {
              abortHandshake(websocket, req, "Maximum redirects exceeded");
              return;
            }
            req.abort();
            let addr;
            try {
              addr = new URL2(location, address);
            } catch (e) {
              const err = new SyntaxError(`Invalid URL: ${location}`);
              emitErrorAndClose(websocket, err);
              return;
            }
            initAsClient(websocket, addr, protocols, options);
          } else if (!websocket.emit("unexpected-response", req, res)) {
            abortHandshake(
              websocket,
              req,
              `Unexpected server response: ${res.statusCode}`
            );
          }
        });
        req.on("upgrade", (res, socket, head) => {
          websocket.emit("upgrade", res);
          if (websocket.readyState !== WebSocket2.CONNECTING) return;
          req = websocket._req = null;
          const upgrade = res.headers.upgrade;
          if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
            abortHandshake(websocket, socket, "Invalid Upgrade header");
            return;
          }
          const digest = createHash2("sha1").update(key + GUID).digest("base64");
          if (res.headers["sec-websocket-accept"] !== digest) {
            abortHandshake(websocket, socket, "Invalid Sec-WebSocket-Accept header");
            return;
          }
          const serverProt = res.headers["sec-websocket-protocol"];
          let protError;
          if (serverProt !== void 0) {
            if (!protocolSet.size) {
              protError = "Server sent a subprotocol but none was requested";
            } else if (!protocolSet.has(serverProt)) {
              protError = "Server sent an invalid subprotocol";
            }
          } else if (protocolSet.size) {
            protError = "Server sent no subprotocol";
          }
          if (protError) {
            abortHandshake(websocket, socket, protError);
            return;
          }
          if (serverProt) websocket._protocol = serverProt;
          const secWebSocketExtensions = res.headers["sec-websocket-extensions"];
          if (secWebSocketExtensions !== void 0) {
            if (!perMessageDeflate) {
              const message = "Server sent a Sec-WebSocket-Extensions header but no extension was requested";
              abortHandshake(websocket, socket, message);
              return;
            }
            let extensions;
            try {
              extensions = parse(secWebSocketExtensions);
            } catch (err) {
              const message = "Invalid Sec-WebSocket-Extensions header";
              abortHandshake(websocket, socket, message);
              return;
            }
            const extensionNames = Object.keys(extensions);
            if (extensionNames.length !== 1 || extensionNames[0] !== PerMessageDeflate2.extensionName) {
              const message = "Server indicated an extension that was not requested";
              abortHandshake(websocket, socket, message);
              return;
            }
            try {
              perMessageDeflate.accept(extensions[PerMessageDeflate2.extensionName]);
            } catch (err) {
              const message = "Invalid Sec-WebSocket-Extensions header";
              abortHandshake(websocket, socket, message);
              return;
            }
            websocket._extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
          }
          websocket.setSocket(socket, head, {
            allowSynchronousEvents: opts.allowSynchronousEvents,
            generateMask: opts.generateMask,
            maxBufferedChunks: opts.maxBufferedChunks,
            maxFragments: opts.maxFragments,
            maxPayload: opts.maxPayload,
            skipUTF8Validation: opts.skipUTF8Validation
          });
        });
        if (opts.finishRequest) {
          opts.finishRequest(req, websocket);
        } else {
          req.end();
        }
      }
      function emitErrorAndClose(websocket, err) {
        websocket._readyState = WebSocket2.CLOSING;
        websocket._errorEmitted = true;
        websocket.emit("error", err);
        websocket.emitClose();
      }
      function netConnect(options) {
        options.path = options.socketPath;
        return net.connect(options);
      }
      function tlsConnect(options) {
        options.path = void 0;
        if (!options.servername && options.servername !== "") {
          options.servername = net.isIP(options.host) ? "" : options.host;
        }
        return tls.connect(options);
      }
      function abortHandshake(websocket, stream, message) {
        websocket._readyState = WebSocket2.CLOSING;
        const err = new Error(message);
        Error.captureStackTrace(err, abortHandshake);
        if (stream.setHeader) {
          stream[kAborted] = true;
          stream.abort();
          if (stream.socket && !stream.socket.destroyed) {
            stream.socket.destroy();
          }
          process.nextTick(emitErrorAndClose, websocket, err);
        } else {
          stream.destroy(err);
          stream.once("error", websocket.emit.bind(websocket, "error"));
          stream.once("close", websocket.emitClose.bind(websocket));
        }
      }
      function sendAfterClose(websocket, data, cb) {
        if (data) {
          const length = isBlob(data) ? data.size : toBuffer(data).length;
          if (websocket._socket) websocket._sender._bufferedBytes += length;
          else websocket._bufferedAmount += length;
        }
        if (cb) {
          const err = new Error(
            `WebSocket is not open: readyState ${websocket.readyState} (${readyStates[websocket.readyState]})`
          );
          process.nextTick(cb, err);
        }
      }
      function receiverOnConclude(code, reason) {
        const websocket = this[kWebSocket];
        websocket._closeFrameReceived = true;
        websocket._closeMessage = reason;
        websocket._closeCode = code;
        if (websocket._socket[kWebSocket] === void 0) return;
        websocket._socket.removeListener("data", socketOnData);
        process.nextTick(resume, websocket._socket);
        if (code === 1005) websocket.close();
        else websocket.close(code, reason);
      }
      function receiverOnDrain() {
        const websocket = this[kWebSocket];
        if (!websocket.isPaused) websocket._socket.resume();
      }
      function receiverOnError(err) {
        const websocket = this[kWebSocket];
        if (websocket._socket[kWebSocket] !== void 0) {
          websocket._socket.removeListener("data", socketOnData);
          process.nextTick(resume, websocket._socket);
          websocket.close(err[kStatusCode]);
        }
        if (!websocket._errorEmitted) {
          websocket._errorEmitted = true;
          websocket.emit("error", err);
        }
      }
      function receiverOnFinish() {
        this[kWebSocket].emitClose();
      }
      function receiverOnMessage(data, isBinary) {
        this[kWebSocket].emit("message", data, isBinary);
      }
      function receiverOnPing(data) {
        const websocket = this[kWebSocket];
        if (websocket._autoPong) websocket.pong(data, !this._isServer, NOOP);
        websocket.emit("ping", data);
      }
      function receiverOnPong(data) {
        this[kWebSocket].emit("pong", data);
      }
      function resume(stream) {
        stream.resume();
      }
      function senderOnError(err) {
        const websocket = this[kWebSocket];
        if (websocket.readyState === WebSocket2.CLOSED) return;
        if (websocket.readyState === WebSocket2.OPEN) {
          websocket._readyState = WebSocket2.CLOSING;
          setCloseTimer(websocket);
        }
        this._socket.end();
        if (!websocket._errorEmitted) {
          websocket._errorEmitted = true;
          websocket.emit("error", err);
        }
      }
      function setCloseTimer(websocket) {
        websocket._closeTimer = setTimeout(
          websocket._socket.destroy.bind(websocket._socket),
          websocket._closeTimeout
        );
      }
      function socketOnClose() {
        const websocket = this[kWebSocket];
        this.removeListener("close", socketOnClose);
        this.removeListener("data", socketOnData);
        this.removeListener("end", socketOnEnd);
        websocket._readyState = WebSocket2.CLOSING;
        if (!this._readableState.endEmitted && !websocket._closeFrameReceived && !websocket._receiver._writableState.errorEmitted && this._readableState.length !== 0) {
          const chunk = this.read(this._readableState.length);
          websocket._receiver.write(chunk);
        }
        websocket._receiver.end();
        this[kWebSocket] = void 0;
        clearTimeout(websocket._closeTimer);
        if (websocket._receiver._writableState.finished || websocket._receiver._writableState.errorEmitted) {
          websocket.emitClose();
        } else {
          websocket._receiver.on("error", receiverOnFinish);
          websocket._receiver.on("finish", receiverOnFinish);
        }
      }
      function socketOnData(chunk) {
        if (!this[kWebSocket]._receiver.write(chunk)) {
          this.pause();
        }
      }
      function socketOnEnd() {
        const websocket = this[kWebSocket];
        websocket._readyState = WebSocket2.CLOSING;
        websocket._receiver.end();
        this.end();
      }
      function socketOnError() {
        const websocket = this[kWebSocket];
        this.removeListener("error", socketOnError);
        this.on("error", NOOP);
        if (websocket) {
          websocket._readyState = WebSocket2.CLOSING;
          this.destroy();
        }
      }
    }
  });

  // node_modules/ws/lib/stream.js
  var require_stream = __commonJS({
    "node_modules/ws/lib/stream.js"(exports, module) {
      "use strict";
      var WebSocket2 = require_websocket();
      var { Duplex } = __require("stream");
      function emitClose(stream) {
        stream.emit("close");
      }
      function duplexOnEnd() {
        if (!this.destroyed && this._writableState.finished) {
          this.destroy();
        }
      }
      function duplexOnError(err) {
        this.removeListener("error", duplexOnError);
        this.destroy();
        if (this.listenerCount("error") === 0) {
          this.emit("error", err);
        }
      }
      function createWebSocketStream2(ws, options) {
        let terminateOnDestroy = true;
        const duplex = new Duplex({
          ...options,
          autoDestroy: false,
          emitClose: false,
          objectMode: false,
          writableObjectMode: false
        });
        ws.on("message", function message(msg, isBinary) {
          const data = !isBinary && duplex._readableState.objectMode ? msg.toString() : msg;
          if (!duplex.push(data)) ws.pause();
        });
        ws.once("error", function error(err) {
          if (duplex.destroyed) return;
          terminateOnDestroy = false;
          duplex.destroy(err);
        });
        ws.once("close", function close() {
          if (duplex.destroyed) return;
          duplex.push(null);
        });
        duplex._destroy = function(err, callback) {
          if (ws.readyState === ws.CLOSED) {
            callback(err);
            process.nextTick(emitClose, duplex);
            return;
          }
          let called = false;
          ws.once("error", function error(err2) {
            called = true;
            callback(err2);
          });
          ws.once("close", function close() {
            if (!called) callback(err);
            process.nextTick(emitClose, duplex);
          });
          if (terminateOnDestroy) ws.terminate();
        };
        duplex._final = function(callback) {
          if (ws.readyState === ws.CONNECTING) {
            ws.once("open", function open() {
              duplex._final(callback);
            });
            return;
          }
          if (ws._socket === null) return;
          if (ws._socket._writableState.finished) {
            callback();
            if (duplex._readableState.endEmitted) duplex.destroy();
          } else {
            ws._socket.once("finish", function finish() {
              callback();
            });
            ws.close();
          }
        };
        duplex._read = function() {
          if (ws.isPaused) ws.resume();
        };
        duplex._write = function(chunk, encoding, callback) {
          if (ws.readyState === ws.CONNECTING) {
            ws.once("open", function open() {
              duplex._write(chunk, encoding, callback);
            });
            return;
          }
          ws.send(chunk, callback);
        };
        duplex.on("end", duplexOnEnd);
        duplex.on("error", duplexOnError);
        return duplex;
      }
      module.exports = createWebSocketStream2;
    }
  });

  // node_modules/ws/lib/subprotocol.js
  var require_subprotocol = __commonJS({
    "node_modules/ws/lib/subprotocol.js"(exports, module) {
      "use strict";
      var { tokenChars } = require_validation();
      function parse(header) {
        const protocols = /* @__PURE__ */ new Set();
        let start = -1;
        let end = -1;
        let i = 0;
        for (i; i < header.length; i++) {
          const code = header.charCodeAt(i);
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (i !== 0 && (code === 32 || code === 9)) {
            if (end === -1 && start !== -1) end = i;
          } else if (code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            const protocol2 = header.slice(start, end);
            if (protocols.has(protocol2)) {
              throw new SyntaxError(`The "${protocol2}" subprotocol is duplicated`);
            }
            protocols.add(protocol2);
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        }
        if (start === -1 || end !== -1) {
          throw new SyntaxError("Unexpected end of input");
        }
        const protocol = header.slice(start, i);
        if (protocols.has(protocol)) {
          throw new SyntaxError(`The "${protocol}" subprotocol is duplicated`);
        }
        protocols.add(protocol);
        return protocols;
      }
      module.exports = { parse };
    }
  });

  // node_modules/ws/lib/websocket-server.js
  var require_websocket_server = __commonJS({
    "node_modules/ws/lib/websocket-server.js"(exports, module) {
      "use strict";
      var EventEmitter = __require("events");
      var http = __require("http");
      var { Duplex } = __require("stream");
      var { createHash: createHash2 } = __require("crypto");
      var extension2 = require_extension();
      var PerMessageDeflate2 = require_permessage_deflate();
      var subprotocol2 = require_subprotocol();
      var WebSocket2 = require_websocket();
      var { CLOSE_TIMEOUT, GUID, kWebSocket } = require_constants();
      var keyRegex = /^[+/0-9A-Za-z]{22}==$/;
      var RUNNING = 0;
      var CLOSING = 1;
      var CLOSED = 2;
      var WebSocketServer2 = class extends EventEmitter {
        /**
         * Create a `WebSocketServer` instance.
         *
         * @param {Object} options Configuration options
         * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
         *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
         *     multiple times in the same tick
         * @param {Boolean} [options.autoPong=true] Specifies whether or not to
         *     automatically send a pong in response to a ping
         * @param {Number} [options.backlog=511] The maximum length of the queue of
         *     pending connections
         * @param {Boolean} [options.clientTracking=true] Specifies whether or not to
         *     track clients
         * @param {Number} [options.closeTimeout=30000] Duration in milliseconds to
         *     wait for the closing handshake to finish after `websocket.close()` is
         *     called
         * @param {Function} [options.handleProtocols] A hook to handle protocols
         * @param {String} [options.host] The hostname where to bind the server
         * @param {Number} [options.maxBufferedChunks=262144] The maximum number of
         *     buffered data chunks
         * @param {Number} [options.maxFragments=16384] The maximum number of message
         *     fragments
         * @param {Number} [options.maxPayload=104857600] The maximum allowed message
         *     size
         * @param {Boolean} [options.noServer=false] Enable no server mode
         * @param {String} [options.path] Accept only connections matching this path
         * @param {(Boolean|Object)} [options.perMessageDeflate=false] Enable/disable
         *     permessage-deflate
         * @param {Number} [options.port] The port where to bind the server
         * @param {(http.Server|https.Server)} [options.server] A pre-created HTTP/S
         *     server to use
         * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
         *     not to skip UTF-8 validation for text and close messages
         * @param {Function} [options.verifyClient] A hook to reject connections
         * @param {Function} [options.WebSocket=WebSocket] Specifies the `WebSocket`
         *     class to use. It must be the `WebSocket` class or class that extends it
         * @param {Function} [callback] A listener for the `listening` event
         */
        constructor(options, callback) {
          super();
          options = {
            allowSynchronousEvents: true,
            autoPong: true,
            maxBufferedChunks: 256 * 1024,
            maxFragments: 16 * 1024,
            maxPayload: 100 * 1024 * 1024,
            skipUTF8Validation: false,
            perMessageDeflate: false,
            handleProtocols: null,
            clientTracking: true,
            closeTimeout: CLOSE_TIMEOUT,
            verifyClient: null,
            noServer: false,
            backlog: null,
            // use default (511 as implemented in net.js)
            server: null,
            host: null,
            path: null,
            port: null,
            WebSocket: WebSocket2,
            ...options
          };
          if (options.port == null && !options.server && !options.noServer || options.port != null && (options.server || options.noServer) || options.server && options.noServer) {
            throw new TypeError(
              'One and only one of the "port", "server", or "noServer" options must be specified'
            );
          }
          if (options.port != null) {
            this._server = http.createServer((req, res) => {
              const body = http.STATUS_CODES[426];
              res.writeHead(426, {
                "Content-Length": body.length,
                "Content-Type": "text/plain"
              });
              res.end(body);
            });
            this._server.listen(
              options.port,
              options.host,
              options.backlog,
              callback
            );
          } else if (options.server) {
            this._server = options.server;
          }
          if (this._server) {
            const emitConnection = this.emit.bind(this, "connection");
            this._removeListeners = addListeners(this._server, {
              listening: this.emit.bind(this, "listening"),
              error: this.emit.bind(this, "error"),
              upgrade: (req, socket, head) => {
                this.handleUpgrade(req, socket, head, emitConnection);
              }
            });
          }
          if (options.perMessageDeflate === true) options.perMessageDeflate = {};
          if (options.clientTracking) {
            this.clients = /* @__PURE__ */ new Set();
            this._shouldEmitClose = false;
          }
          this.options = options;
          this._state = RUNNING;
        }
        /**
         * Returns the bound address, the address family name, and port of the server
         * as reported by the operating system if listening on an IP socket.
         * If the server is listening on a pipe or UNIX domain socket, the name is
         * returned as a string.
         *
         * @return {(Object|String|null)} The address of the server
         * @public
         */
        address() {
          if (this.options.noServer) {
            throw new Error('The server is operating in "noServer" mode');
          }
          if (!this._server) return null;
          return this._server.address();
        }
        /**
         * Stop the server from accepting new connections and emit the `'close'` event
         * when all existing connections are closed.
         *
         * @param {Function} [cb] A one-time listener for the `'close'` event
         * @public
         */
        close(cb) {
          if (this._state === CLOSED) {
            if (cb) {
              this.once("close", () => {
                cb(new Error("The server is not running"));
              });
            }
            process.nextTick(emitClose, this);
            return;
          }
          if (cb) this.once("close", cb);
          if (this._state === CLOSING) return;
          this._state = CLOSING;
          if (this.options.noServer || this.options.server) {
            if (this._server) {
              this._removeListeners();
              this._removeListeners = this._server = null;
            }
            if (this.clients) {
              if (!this.clients.size) {
                process.nextTick(emitClose, this);
              } else {
                this._shouldEmitClose = true;
              }
            } else {
              process.nextTick(emitClose, this);
            }
          } else {
            const server = this._server;
            this._removeListeners();
            this._removeListeners = this._server = null;
            server.close(() => {
              emitClose(this);
            });
          }
        }
        /**
         * See if a given request should be handled by this server instance.
         *
         * @param {http.IncomingMessage} req Request object to inspect
         * @return {Boolean} `true` if the request is valid, else `false`
         * @public
         */
        shouldHandle(req) {
          if (this.options.path) {
            const index = req.url.indexOf("?");
            const pathname = index !== -1 ? req.url.slice(0, index) : req.url;
            if (pathname !== this.options.path) return false;
          }
          return true;
        }
        /**
         * Handle a HTTP Upgrade request.
         *
         * @param {http.IncomingMessage} req The request object
         * @param {Duplex} socket The network socket between the server and client
         * @param {Buffer} head The first packet of the upgraded stream
         * @param {Function} cb Callback
         * @public
         */
        handleUpgrade(req, socket, head, cb) {
          socket.on("error", socketOnError);
          const key = req.headers["sec-websocket-key"];
          const upgrade = req.headers.upgrade;
          const version = +req.headers["sec-websocket-version"];
          if (req.method !== "GET") {
            const message = "Invalid HTTP method";
            abortHandshakeOrEmitwsClientError(this, req, socket, 405, message);
            return;
          }
          if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
            const message = "Invalid Upgrade header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
          if (key === void 0 || !keyRegex.test(key)) {
            const message = "Missing or invalid Sec-WebSocket-Key header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
          if (version !== 13 && version !== 8) {
            const message = "Missing or invalid Sec-WebSocket-Version header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message, {
              "Sec-WebSocket-Version": "13, 8"
            });
            return;
          }
          if (!this.shouldHandle(req)) {
            abortHandshake(socket, 400);
            return;
          }
          const secWebSocketProtocol = req.headers["sec-websocket-protocol"];
          let protocols = /* @__PURE__ */ new Set();
          if (secWebSocketProtocol !== void 0) {
            try {
              protocols = subprotocol2.parse(secWebSocketProtocol);
            } catch (err) {
              const message = "Invalid Sec-WebSocket-Protocol header";
              abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
              return;
            }
          }
          const secWebSocketExtensions = req.headers["sec-websocket-extensions"];
          const extensions = {};
          if (this.options.perMessageDeflate && secWebSocketExtensions !== void 0) {
            const perMessageDeflate = new PerMessageDeflate2({
              ...this.options.perMessageDeflate,
              isServer: true,
              maxPayload: this.options.maxPayload
            });
            try {
              const offers = extension2.parse(secWebSocketExtensions);
              if (offers[PerMessageDeflate2.extensionName]) {
                perMessageDeflate.accept(offers[PerMessageDeflate2.extensionName]);
                extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
              }
            } catch (err) {
              const message = "Invalid or unacceptable Sec-WebSocket-Extensions header";
              abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
              return;
            }
          }
          if (this.options.verifyClient) {
            const info = {
              origin: req.headers[`${version === 8 ? "sec-websocket-origin" : "origin"}`],
              secure: !!(req.socket.authorized || req.socket.encrypted),
              req
            };
            if (this.options.verifyClient.length === 2) {
              this.options.verifyClient(info, (verified, code, message, headers) => {
                if (!verified) {
                  return abortHandshake(socket, code || 401, message, headers);
                }
                this.completeUpgrade(
                  extensions,
                  key,
                  protocols,
                  req,
                  socket,
                  head,
                  cb
                );
              });
              return;
            }
            if (!this.options.verifyClient(info)) return abortHandshake(socket, 401);
          }
          this.completeUpgrade(extensions, key, protocols, req, socket, head, cb);
        }
        /**
         * Upgrade the connection to WebSocket.
         *
         * @param {Object} extensions The accepted extensions
         * @param {String} key The value of the `Sec-WebSocket-Key` header
         * @param {Set} protocols The subprotocols
         * @param {http.IncomingMessage} req The request object
         * @param {Duplex} socket The network socket between the server and client
         * @param {Buffer} head The first packet of the upgraded stream
         * @param {Function} cb Callback
         * @throws {Error} If called more than once with the same socket
         * @private
         */
        completeUpgrade(extensions, key, protocols, req, socket, head, cb) {
          if (!socket.readable || !socket.writable) return socket.destroy();
          if (socket[kWebSocket]) {
            throw new Error(
              "server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration"
            );
          }
          if (this._state > RUNNING) return abortHandshake(socket, 503);
          const digest = createHash2("sha1").update(key + GUID).digest("base64");
          const headers = [
            "HTTP/1.1 101 Switching Protocols",
            "Upgrade: websocket",
            "Connection: Upgrade",
            `Sec-WebSocket-Accept: ${digest}`
          ];
          const ws = new this.options.WebSocket(null, void 0, this.options);
          if (protocols.size) {
            const protocol = this.options.handleProtocols ? this.options.handleProtocols(protocols, req) : protocols.values().next().value;
            if (protocol) {
              headers.push(`Sec-WebSocket-Protocol: ${protocol}`);
              ws._protocol = protocol;
            }
          }
          if (extensions[PerMessageDeflate2.extensionName]) {
            const params = extensions[PerMessageDeflate2.extensionName].params;
            const value = extension2.format({
              [PerMessageDeflate2.extensionName]: [params]
            });
            headers.push(`Sec-WebSocket-Extensions: ${value}`);
            ws._extensions = extensions;
          }
          this.emit("headers", headers, req);
          socket.write(headers.concat("\r\n").join("\r\n"));
          socket.removeListener("error", socketOnError);
          ws.setSocket(socket, head, {
            allowSynchronousEvents: this.options.allowSynchronousEvents,
            maxBufferedChunks: this.options.maxBufferedChunks,
            maxFragments: this.options.maxFragments,
            maxPayload: this.options.maxPayload,
            skipUTF8Validation: this.options.skipUTF8Validation
          });
          if (this.clients) {
            this.clients.add(ws);
            ws.on("close", () => {
              this.clients.delete(ws);
              if (this._shouldEmitClose && !this.clients.size) {
                process.nextTick(emitClose, this);
              }
            });
          }
          cb(ws, req);
        }
      };
      module.exports = WebSocketServer2;
      function addListeners(server, map) {
        for (const event of Object.keys(map)) server.on(event, map[event]);
        return function removeListeners() {
          for (const event of Object.keys(map)) {
            server.removeListener(event, map[event]);
          }
        };
      }
      function emitClose(server) {
        server._state = CLOSED;
        server.emit("close");
      }
      function socketOnError() {
        this.destroy();
      }
      function abortHandshake(socket, code, message, headers) {
        message = message || http.STATUS_CODES[code];
        headers = {
          Connection: "close",
          "Content-Type": "text/html",
          "Content-Length": Buffer.byteLength(message),
          ...headers
        };
        socket.once("finish", socket.destroy);
        socket.end(
          `HTTP/1.1 ${code} ${http.STATUS_CODES[code]}\r
` + Object.keys(headers).map((h) => `${h}: ${headers[h]}`).join("\r\n") + "\r\n\r\n" + message
        );
      }
      function abortHandshakeOrEmitwsClientError(server, req, socket, code, message, headers) {
        if (server.listenerCount("wsClientError")) {
          const err = new Error(message);
          Error.captureStackTrace(err, abortHandshakeOrEmitwsClientError);
          server.emit("wsClientError", err, socket, req);
        } else {
          abortHandshake(socket, code, message, headers);
        }
      }
    }
  });

  // src/server.js
  var server_exports = {};
  __export(server_exports, {
    default: () => server_default
  });

  // node_modules/@shiqianjiang/ceru-plugin-sdk/dist/server.js
  function defineServer(entry) {
    return entry;
  }

  // src/server.js
  var import_node_http = __require("node:http");

  // node_modules/ws/wrapper.mjs
  var import_stream = __toESM(require_stream(), 1);
  var import_extension = __toESM(require_extension(), 1);
  var import_permessage_deflate = __toESM(require_permessage_deflate(), 1);
  var import_receiver = __toESM(require_receiver(), 1);
  var import_sender = __toESM(require_sender(), 1);
  var import_subprotocol = __toESM(require_subprotocol(), 1);
  var import_websocket = __toESM(require_websocket(), 1);
  var import_websocket_server = __toESM(require_websocket_server(), 1);

  // src/protocol.js
  var import_node_crypto = __require("node:crypto");
  function keyOf(ref) {
    return ref?.id == null ? "" : (0, import_node_crypto.createHash)("sha256").update(JSON.stringify([ref.providerId, String(ref.id), ref.connectionId || ""])).digest("hex").slice(0, 24);
  }
  function lyric(doc, translation) {
    const lines = (doc?.lines || []).filter((l) => Number.isFinite(l.startTimeMs) && l.text?.trim()).map((l) => ({
      t: Math.max(0, l.startTimeMs + (Number(doc.offsetMs) || 0)) / 1e3,
      x: translation && l.translation ? l.text + "\n" + l.translation : l.text
    })).sort((a, b) => a.t - b.t);
    return {
      source: doc ? "CeruMusic" : "none",
      synced: !!lines.length,
      plain: doc?.plainText || "",
      instrumental: false,
      score: doc ? 1 : 0,
      durDiff: 0,
      note: "",
      trace: [],
      n: lines.length,
      lines
    };
  }
  var STALL_MS = 2200;
  var JITTER_MS = 300;
  var SEEK_BACK_MS = 80;
  var SEEK_AHEAD_MS = 1600;
  var SLEW_WINDOW_MS = 1800;
  function createClock() {
    let key = "", playing = false, anchorMs = 0, anchorAt = 0, rate = 1, lastRawMs = -1, prevDistinctMs = -1, lastDistinctAt = 0;
    function positionMs(now) {
      if (!playing) return anchorMs;
      const cap = lastDistinctAt + STALL_MS;
      const effectiveNow = now > cap ? cap : now;
      return anchorMs + Math.max(0, effectiveNow - anchorAt) * rate;
    }
    return {
      observe(player, nextKey, now = performance.now()) {
        const rawMs = Math.max(0, Number(player.positionMs) || 0);
        const nextPlaying = player.status === "playing";
        if (!nextKey || nextKey !== key || lastRawMs < 0) {
          key = nextKey || "";
          playing = nextPlaying;
          anchorMs = rawMs;
          anchorAt = lastDistinctAt = now;
          rate = 1;
          lastRawMs = prevDistinctMs = rawMs;
          return;
        }
        if (!nextPlaying) {
          if (playing) anchorMs = rawMs !== lastRawMs ? rawMs : positionMs(now);
          else if (rawMs !== lastRawMs) anchorMs = rawMs;
          playing = false;
          anchorAt = lastDistinctAt = now;
          rate = 1;
          lastRawMs = prevDistinctMs = rawMs;
          return;
        }
        if (!playing) {
          if (rawMs !== lastRawMs) anchorMs = rawMs;
          playing = true;
          anchorAt = lastDistinctAt = now;
          rate = 1;
          lastRawMs = prevDistinctMs = rawMs;
          return;
        }
        if (rawMs === lastRawMs) return;
        const predicted = positionMs(now);
        const drift = predicted - rawMs;
        const seekedBack = rawMs < prevDistinctMs - SEEK_BACK_MS;
        lastRawMs = prevDistinctMs = rawMs;
        lastDistinctAt = now;
        if (seekedBack || drift < -SEEK_BACK_MS || drift > SEEK_AHEAD_MS) {
          anchorMs = rawMs;
          anchorAt = now;
          rate = 1;
          return;
        }
        anchorMs = predicted;
        anchorAt = now;
        rate = drift > JITTER_MS ? Math.max(0.75, Math.round((1 - (drift - 150) / SLEW_WINDOW_MS) * 1e3) / 1e3) : drift < 0 ? Math.min(1.15, Math.round((1 - drift / 1e3) * 1e3) / 1e3) : 1;
      },
      seek(targetMs, now = performance.now()) {
        const clamped = Math.max(0, Number(targetMs) || 0);
        anchorMs = prevDistinctMs = clamped;
        anchorAt = lastDistinctAt = now;
        rate = 1;
      },
      reset() {
        key = "";
        playing = false;
        lastRawMs = prevDistinctMs = -1;
        rate = 1;
      },
      at(now = performance.now()) {
        return {
          positionMs: positionMs(now),
          rate: playing ? rate : 1,
          staleMs: playing && lastDistinctAt ? Math.max(0, Math.round(now - lastDistinctAt)) : 0
        };
      }
    };
  }
  function frame(player, media, control, off, timing) {
    const track = player.track, meta = track?.metadata || {};
    const dur = (player.durationMs || track?.durationMs || meta.durationMs || 0) / 1e3;
    const raw = Math.max(0, player.positionMs || 0) / 1e3;
    const baseMs = Number.isFinite(timing?.positionMs) ? timing.positionMs : raw * 1e3;
    const pos = Math.min(dur || Infinity, Math.max(0, Math.round(baseMs + off) / 1e3));
    const play = !!(control && track);
    const lyr = media.lyr;
    const rawAlbum = (typeof meta.album === "string" ? meta.album : meta.album?.title || "").trim();
    const albumInfo = media.albumInfo || null;
    const artistInfo = media.artistInfo || null;
    return {
      t: performance.now() / 1e3,
      key: media.key,
      revision: media.revision,
      online: false,
      preferredPlayer: "CeruMusic",
      playerOptions: [{ id: "CeruMusic", name: "澜音" }],
      fixedLyricSource: "CeruMusic",
      language: "zh-CN",
      sessions: [],
      timelineKnown: dur > 0,
      player: "CeruMusic",
      playerName: "澜音",
      title: track?.title || "",
      artist: meta.artists?.join?.(" / ") || track?.subtitle || "",
      album: rawAlbum || albumInfo?.title || "",
      albumInfo,
      artistInfo,
      cover: media.cover,
      capabilities: { play, seek: play && dur > 0, previous: play, next: play },
      dur,
      durEstimated: false,
      pos,
      playing: player.status === "playing",
      raw,
      rate: timing?.rate ?? 1,
      mode: "timeline",
      gapAvg: 0,
      gapMax: 0,
      stale: timing?.staleMs ?? 0,
      lag: 0,
      off,
      idx: lyr.lines.findLastIndex((l) => l.t <= pos),
      errMae: 0,
      errMax: 0,
      errN: 0,
      lyr
    };
  }
  var norm = (s) => String(s || "").toLowerCase().replace(/[\p{P}\p{S}\s]/gu, "");
  async function controlPlayer(ctx, d, f, trackRevision = f?.revision) {
    const cmd = d.cmd;
    const sameTrackRevision = (cmd === "toggle" || cmd === "previous" || cmd === "next") && d.key === f?.key && Number.isSafeInteger(d.revision) && d.revision >= trackRevision && d.revision < f?.revision;
    if (!f?.key || typeof d.title !== "string" || norm(d.title) !== norm(f.title) || d.artist && f.artist && norm(d.artist) !== norm(f.artist) || "key" in d && d.key !== f.key || "revision" in d && d.revision !== f.revision && !sameTrackRevision)
      return false;
    const p = ctx.player, opts = { permissionKey: "control" };
    if (cmd === "toggle" && f.capabilities.play) {
      if (f.playing) await p.pause(opts);
      else await p.play(void 0, opts);
    } else if ((cmd === "next" || cmd === "previous") && f.capabilities[cmd]) await p[cmd](opts);
    else if (cmd === "seek" && f.capabilities.seek && Number.isFinite(d.seconds) && d.seconds >= 0 && d.seconds <= f.dur)
      await p.seek(Math.round(d.seconds * 1e3), opts);
    else return false;
    return true;
  }

  // src/catalog.js
  var ALBUM_CACHE_MAX = 128;
  var ARTIST_CACHE_MAX = 64;
  var ARTIST_TTL_MS = 6 * 3600 * 1e3;
  var normText = (s) => String(s || "").toLowerCase().replace(/[\p{P}\p{S}\s]/gu, "");
  var clip = (s, max = 300) => String(s || "").trim().slice(0, max);
  var positiveNum = (v) => {
    const n = Number(v);
    return Number.isFinite(n) && n > 0 ? n : 0;
  };
  var isDigits = (s) => /^[1-9]\d*$/.test(String(s || ""));
  var isMid = (s) => {
    const v = String(s || "");
    return v !== "0" && /^[0-9A-Za-z]{6,36}$/.test(v);
  };
  function artistMatches(a, b) {
    const na = normText(a), nb = normText(b);
    return na.length > 0 && nb.length > 0 && (na === nb || na.includes(nb) || nb.includes(na));
  }
  function trackMatches(track, title, artist) {
    if (normText(track?.title) !== normText(title)) return false;
    return !normText(track?.artist) || !normText(artist) || artistMatches(track.artist, artist);
  }
  function matchesAlbum(info, title, artist, expectedAlbum) {
    if (!info || !Array.isArray(info.tracks) || !info.tracks.length) return false;
    if (expectedAlbum && normText(info.title) !== normText(expectedAlbum)) return false;
    if (!title) return true;
    return info.tracks.some((t) => trackMatches(t, title, artist));
  }
  function durationDelta(info, title, artist, durSec) {
    if (!(durSec > 0) || !info?.tracks?.length) return 0;
    const hit = info.tracks.find((t) => trackMatches(t, title, artist) && t.duration > 0);
    return hit ? Math.abs(hit.duration - durSec) : 999;
  }
  function uniqueTracks(list) {
    const seen = /* @__PURE__ */ new Set();
    const out = [];
    for (const item of list) {
      const t = clip(item?.title);
      const key = normText(t);
      if (!key || seen.has(key)) continue;
      seen.add(key);
      out.push({
        number: out.length + 1,
        title: t,
        artist: clip(item?.artist),
        duration: Math.round(positiveNum(item?.duration) * 1e3) / 1e3
      });
    }
    return out;
  }
  function wyArtists(obj) {
    const arr = Array.isArray(obj?.artists) ? obj.artists : Array.isArray(obj?.ar) ? obj.ar : [];
    return arr.map((x) => clip(x?.name)).filter(Boolean).join(" / ");
  }
  function parseWyAlbum(root, fallbackTitle = "", fallbackArtist = "", trackTitle = "") {
    const meta = root?.album && typeof root.album === "object" ? root.album : {};
    const rawSongs = Array.isArray(root?.songs) ? root.songs : Array.isArray(meta.songs) ? meta.songs : null;
    if (!rawSongs?.length) return null;
    const title = clip(meta.name) || clip(fallbackTitle);
    if (!title) return null;
    const artist = wyArtists(meta) || clip(meta.artist?.name) || clip(fallbackArtist);
    const tracks = rawSongs.slice(0, 100).map((s, i) => ({
      number: i + 1,
      title: clip(s?.name),
      artist: wyArtists(s),
      duration: Math.round(Math.max(positiveNum(s?.duration), positiveNum(s?.dt)) / 1e3 * 1e3) / 1e3
    }));
    const matched = trackTitle && rawSongs.find((s) => normText(s?.name) === normText(trackTitle));
    const trackAr = matched?.artists?.[0] || matched?.ar?.[0];
    const albumAr = meta.artists?.[0] || meta.artist;
    const primary = clip(fallbackArtist.split(/[/、;；&]|\s+feat\.?\s+/i)[0]);
    const artistId = positiveNum(trackAr?.id) || (albumAr && (!primary || artistMatches(albumAr.name, primary)) ? positiveNum(albumAr.id) : 0);
    return {
      info: { title, artist, source: "网易云音乐", tracks },
      artistId
    };
  }
  function parseTxAlbum(data, fallbackTitle = "", fallbackArtist = "", trackTitle = "") {
    const list = Array.isArray(data?.list) ? data.list : null;
    if (!list?.length) return null;
    const title = clip(data?.name) || clip(fallbackTitle);
    if (!title) return null;
    const artist = clip(data?.singername) || clip(fallbackArtist);
    const tracks = list.slice(0, 100).map((s, i) => ({
      number: i + 1,
      title: clip(s?.songname || s?.name),
      artist: Array.isArray(s?.singer) ? s.singer.map((x) => clip(x?.name)).filter(Boolean).join(" / ") : artist,
      duration: positiveNum(s?.interval)
    }));
    const matched = trackTitle && list.find((s) => normText(s?.songname || s?.name) === normText(trackTitle));
    const primary = clip(fallbackArtist.split(/[/、;；&]|\s+feat\.?\s+/i)[0]);
    const singerMid = clip(
      matched?.singer?.[0]?.mid || (!primary || artistMatches(data?.singername, primary) ? data?.singermid : ""),
      64
    );
    return {
      info: { title, artist, source: "QQ 音乐", tracks },
      singerMid
    };
  }
  function createCatalog(ctx, permissionKey = "cover") {
    const albumCache = /* @__PURE__ */ new Map();
    const artistCache = /* @__PURE__ */ new Map();
    function rememberAlbum(key, value) {
      if (!key || !value) return;
      if (albumCache.size >= ALBUM_CACHE_MAX) albumCache.clear();
      albumCache.set(key, value);
    }
    function rememberArtist(key, value) {
      if (!key || !value) return;
      if (artistCache.size >= ARTIST_CACHE_MAX) artistCache.clear();
      artistCache.set(key, { info: value, at: Date.now() });
    }
    async function requestJson(url, opts = {}) {
      const res = await ctx.http.request({
        url,
        method: opts.method || "GET",
        headers: opts.headers,
        body: opts.body,
        permissionKey,
        timeoutMs: opts.timeoutMs || 8e3
      });
      if (res.status < 200 || res.status >= 300) throw Error("HTTP " + res.status);
      const data = typeof res.body === "string" ? JSON.parse(res.body) : res.body;
      if (!data || typeof data !== "object") throw Error("Invalid JSON");
      return data;
    }
    async function wyGet(url) {
      const data = await requestJson(url, {
        headers: { "User-Agent": "TidalRoom/2.0", Referer: "https://music.163.com/" }
      });
      if (typeof data.code === "number" && data.code !== 200) throw Error("wy code " + data.code);
      return data;
    }
    async function txGet(url) {
      const data = await requestJson(url, {
        headers: { Referer: "https://y.qq.com/" }
      });
      if (typeof data.code === "number" && data.code !== 0) throw Error("tx code " + data.code);
      return data;
    }
    async function txMusicu(payload) {
      const data = await requestJson("https://u.y.qq.com/cgi-bin/musicu.fcg", {
        method: "POST",
        headers: { "Content-Type": "application/json", Referer: "https://y.qq.com/" },
        body: JSON.stringify(payload)
      });
      if (typeof data.code === "number" && data.code !== 0) throw Error("tx musicu " + data.code);
      return data;
    }
    async function wyAlbumById(id, fallbackTitle = "", fallbackArtist = "", trackTitle = "") {
      const cacheKey = "wy:id:" + id;
      if (albumCache.has(cacheKey)) return { info: albumCache.get(cacheKey), artistId: 0 };
      const detail = await wyGet("https://music.163.com/api/v1/album/" + id);
      const parsed = parseWyAlbum(detail, fallbackTitle, fallbackArtist, trackTitle);
      if (parsed?.info) rememberAlbum(cacheKey, parsed.info);
      return parsed;
    }
    async function txAlbumByKey(param, value, fallbackTitle = "", fallbackArtist = "", trackTitle = "") {
      const cacheKey = `tx:${param}:${value}`;
      if (albumCache.has(cacheKey)) return { info: albumCache.get(cacheKey), singerMid: "" };
      const detail = await txGet(
        `https://c.y.qq.com/v8/fcg-bin/fcg_v8_album_info_cp.fcg?${param}=${encodeURIComponent(value)}&format=json&inCharset=utf8&outCharset=utf-8`
      );
      const parsed = parseTxAlbum(detail?.data, fallbackTitle, fallbackArtist, trackTitle);
      if (parsed?.info) rememberAlbum(cacheKey, parsed.info);
      return parsed;
    }
    async function resolveExactByProvider(providerId, songId, albumId, album, artist, title) {
      if (providerId === "wy") {
        if (isDigits(albumId)) {
          const res = await wyAlbumById(albumId, album, artist, title);
          if (res?.info) return { albumInfo: res.info, wyArtistId: res.artistId };
        }
        if (isDigits(songId)) {
          const detail = await wyGet(
            `https://music.163.com/api/song/detail/?ids=%5B${encodeURIComponent(songId)}%5D`
          );
          const song = detail?.songs?.[0];
          const exactAlbumId = song?.album?.id || song?.al?.id;
          const exactArtistId = positiveNum(song?.artists?.[0]?.id || song?.ar?.[0]?.id);
          if (isDigits(exactAlbumId)) {
            const res = await wyAlbumById(
              String(exactAlbumId),
              song?.album?.name || song?.al?.name || album,
              artist,
              title
            );
            if (res?.info)
              return { albumInfo: res.info, wyArtistId: exactArtistId || res.artistId };
          }
        }
      } else if (providerId === "tx") {
        if (isDigits(albumId)) {
          const res = await txAlbumByKey("albumid", albumId, album, artist, title);
          if (res?.info) return { albumInfo: res.info, txSingerMid: res.singerMid };
        } else if (isMid(albumId)) {
          const res = await txAlbumByKey("albummid", albumId, album, artist, title);
          if (res?.info) return { albumInfo: res.info, txSingerMid: res.singerMid };
        }
        if (isMid(songId)) {
          const param = isDigits(songId) ? { song_id: Number(songId) } : { song_mid: songId };
          const detail = await txMusicu({
            songinfo: {
              method: "get_song_detail_yqq",
              module: "music.pf_song_detail_svr",
              param
            }
          });
          const ti = detail?.songinfo?.data?.track_info;
          const mid = ti?.album?.mid;
          const id = ti?.album?.id;
          const singerMid = clip(ti?.singer?.[0]?.mid, 64);
          if (isMid(mid)) {
            const res = await txAlbumByKey("albummid", mid, ti?.album?.name || album, artist, title);
            if (res?.info)
              return { albumInfo: res.info, txSingerMid: singerMid || res.singerMid };
          } else if (isDigits(id)) {
            const res = await txAlbumByKey(
              "albumid",
              String(id),
              ti?.album?.name || album,
              artist,
              title
            );
            if (res?.info)
              return { albumInfo: res.info, txSingerMid: singerMid || res.singerMid };
          }
        }
      }
      return null;
    }
    async function searchWyAlbum(title, artist, album, durSec) {
      const search = await wyGet(
        "https://music.163.com/api/search/get?s=" + encodeURIComponent(album + " " + artist) + "&type=10&limit=8"
      );
      const albums = search?.result?.albums;
      let best = null, bestDelta = Infinity;
      if (Array.isArray(albums)) {
        for (const candidate of albums.slice(0, 8)) {
          const name = clip(candidate?.name);
          if (normText(name) !== normText(album)) continue;
          const id = positiveNum(candidate?.id);
          if (!id) continue;
          const singer = wyArtists(candidate) || clip(candidate?.artist?.name);
          const parsed = await wyAlbumById(String(Math.trunc(id)), name, singer, title);
          if (!parsed?.info || !matchesAlbum(parsed.info, title, artist, album)) continue;
          const delta = durationDelta(parsed.info, title, artist, durSec);
          if (delta < bestDelta) {
            best = parsed;
            bestDelta = delta;
            if (delta <= 3) break;
          }
        }
      }
      if (best) return { albumInfo: best.info, wyArtistId: best.artistId };
      return searchWyBySong(title, artist, album, durSec);
    }
    async function searchWyBySong(title, artist, expectedAlbum, durSec) {
      if (!title || !artist) return null;
      const search = await wyGet(
        "https://music.163.com/api/search/get?s=" + encodeURIComponent(title + " " + artist) + "&type=1&limit=10"
      );
      const songs = search?.result?.songs;
      if (!Array.isArray(songs)) return null;
      for (const song of songs.slice(0, 10)) {
        if (normText(song?.name) !== normText(title)) continue;
        const credit = wyArtists(song);
        if (!artistMatches(credit, artist)) continue;
        const songDur = Math.max(positiveNum(song?.duration), positiveNum(song?.dt)) / 1e3;
        if (!expectedAlbum && durSec > 0 && songDur > 0 && Math.abs(songDur - durSec) > 4) continue;
        const release = song?.album || song?.al;
        const name = clip(release?.name);
        const id = positiveNum(release?.id);
        if (!id || !name) continue;
        if (expectedAlbum && normText(name) !== normText(expectedAlbum)) continue;
        const parsed = await wyAlbumById(String(Math.trunc(id)), name, credit, title);
        if (parsed?.info && matchesAlbum(parsed.info, title, artist, expectedAlbum || name)) {
          const arId = positiveNum(song?.artists?.[0]?.id || song?.ar?.[0]?.id) || parsed.artistId;
          return { albumInfo: parsed.info, wyArtistId: arId };
        }
      }
      return null;
    }
    async function searchItunesAlbum(title, artist, expectedAlbum, durSec) {
      if (!title || !artist) return null;
      if (expectedAlbum) {
        const search2 = await requestJson(
          "https://itunes.apple.com/search?entity=album&limit=8&term=" + encodeURIComponent(expectedAlbum + " " + artist)
        );
        const results2 = Array.isArray(search2?.results) ? search2.results : [];
        for (const candidate of results2.slice(0, 8)) {
          const name = clip(candidate?.collectionName);
          if (normText(name) !== normText(expectedAlbum)) continue;
          const id = positiveNum(candidate?.collectionId);
          if (!id) continue;
          const detail = await requestJson(
            "https://itunes.apple.com/lookup?entity=song&id=" + Math.trunc(id)
          );
          const items = Array.isArray(detail?.results) ? detail.results : [];
          const tracks = items.filter((s) => s?.wrapperType === "track").slice(0, 100).map((s, i) => ({
            number: Math.trunc(positiveNum(s?.trackNumber)) || i + 1,
            title: clip(s?.trackName),
            artist: clip(s?.artistName),
            duration: Math.round(positiveNum(s?.trackTimeMillis) / 1e3 * 1e3) / 1e3
          }));
          const info = {
            title: name,
            artist: clip(candidate?.artistName),
            source: "Apple Music",
            tracks
          };
          if (matchesAlbum(info, title, artist, expectedAlbum)) return { albumInfo: info };
        }
        return null;
      }
      const search = await requestJson(
        "https://itunes.apple.com/search?entity=song&limit=8&term=" + encodeURIComponent(title + " " + artist)
      );
      const results = Array.isArray(search?.results) ? search.results : [];
      for (const song of results.slice(0, 8)) {
        if (normText(song?.trackName) !== normText(title)) continue;
        if (!artistMatches(song?.artistName, artist)) continue;
        const songDur = positiveNum(song?.trackTimeMillis) / 1e3;
        if (durSec > 0 && songDur > 0 && Math.abs(songDur - durSec) > 4) continue;
        const id = positiveNum(song?.collectionId);
        const name = clip(song?.collectionName);
        if (!id || !name) continue;
        const detail = await requestJson(
          "https://itunes.apple.com/lookup?entity=song&id=" + Math.trunc(id)
        );
        const items = Array.isArray(detail?.results) ? detail.results : [];
        const tracks = items.filter((s) => s?.wrapperType === "track").slice(0, 100).map((s, i) => ({
          number: Math.trunc(positiveNum(s?.trackNumber)) || i + 1,
          title: clip(s?.trackName),
          artist: clip(s?.artistName),
          duration: Math.round(positiveNum(s?.trackTimeMillis) / 1e3 * 1e3) / 1e3
        }));
        const info = {
          title: name,
          artist: clip(items[0]?.artistName || song?.artistName),
          source: "Apple Music",
          tracks
        };
        if (matchesAlbum(info, title, artist, name)) return { albumInfo: info };
      }
      return null;
    }
    async function resolveAlbum(track) {
      const providerId = String(track?.ref?.providerId || "");
      const songId = String(track?.ref?.id ?? "");
      const meta = track?.metadata || {};
      const albumId = typeof meta.album === "object" && meta.album ? String(meta.album.id ?? "") : "";
      const album = clip(typeof meta.album === "string" ? meta.album : meta.album?.title || "");
      const title = clip(track?.title);
      const artist = clip(meta.artists?.join?.(" / ") || track?.subtitle || "");
      const durSec = Math.max(0, (Number(meta.durationMs || track?.durationMs) || 0) / 1e3);
      let networkError = false;
      try {
        const exact = await resolveExactByProvider(providerId, songId, albumId, album, artist, title);
        if (exact?.albumInfo) return { ...exact, transientError: false };
      } catch {
        networkError = true;
      }
      if (!title || !artist) return { albumInfo: null, transientError: networkError };
      const cacheKey = album ? `q:${normText(artist)}|${normText(album)}` : `s:${normText(artist)}|${normText(title)}|${Math.round(durSec)}`;
      if (albumCache.has(cacheKey)) {
        const cached = albumCache.get(cacheKey);
        if (matchesAlbum(cached, title, artist, album))
          return { albumInfo: cached, transientError: false };
      }
      for (const fn of [
        () => album ? searchWyAlbum(title, artist, album, durSec) : searchWyBySong(title, artist, "", durSec),
        () => searchItunesAlbum(title, artist, album, durSec)
      ]) {
        try {
          const found = await fn();
          if (found?.albumInfo) {
            rememberAlbum(cacheKey, found.albumInfo);
            return { ...found, transientError: false };
          }
        } catch {
          networkError = true;
        }
      }
      return { albumInfo: null, transientError: networkError };
    }
    async function wyArtistById(credit, id, fallbackName = "") {
      const raw = [];
      const ids = /* @__PURE__ */ new Set();
      let more = true;
      let artistName = "";
      for (let offset = 0; offset < 300 && more; offset += 100) {
        const page = await wyGet(
          `https://music.163.com/api/v1/artist/songs?id=${Math.trunc(id)}&order=hot&limit=100&offset=${offset}`
        );
        const songs = page?.songs;
        if (!Array.isArray(songs) || !songs.length) break;
        let added = 0;
        for (const song of songs) {
          const songId = positiveNum(song?.id);
          if (!songId || ids.has(songId)) continue;
          ids.add(songId);
          const performers = Array.isArray(song?.artists) ? song.artists : Array.isArray(song?.ar) ? song.ar : [];
          const self = performers.find((a) => positiveNum(a?.id) === id);
          if (performers.length && !self) continue;
          if (!artistName && self?.name) artistName = clip(self.name);
          raw.push({
            title: song?.name,
            artist: artistName || clip(fallbackName) || credit,
            duration: Math.max(positiveNum(song?.duration), positiveNum(song?.dt)) / 1e3
          });
          added++;
        }
        more = page?.more === true;
        if (!added) break;
      }
      const tracks = uniqueTracks(raw);
      if (!tracks.length) return null;
      return {
        artist: credit,
        name: artistName || clip(fallbackName) || credit,
        source: "NETEASE MUSIC",
        complete: !more,
        tracks
      };
    }
    async function txArtistByMid(credit, singerMid, fallbackName = "") {
      const data = await txMusicu({
        singerSongList: {
          method: "GetSingerSongList",
          module: "musichall.song_list_server",
          param: { singerMid, begin: 0, num: 100, order: 1 }
        }
      });
      const res = data?.singerSongList?.data;
      const list = Array.isArray(res?.songList) ? res.songList : [];
      if (!list.length) return null;
      let singerName = clip(fallbackName);
      const raw = list.map((entry) => {
        const s = entry?.songInfo || entry;
        if (!singerName) {
          const hit = Array.isArray(s?.singer) ? s.singer.find((x) => x?.mid === singerMid) || s.singer[0] : null;
          if (hit?.name) singerName = clip(hit.name);
        }
        return {
          title: s?.name || s?.title,
          artist: singerName || credit,
          duration: positiveNum(s?.interval)
        };
      });
      const tracks = uniqueTracks(raw);
      if (!tracks.length) return null;
      const total = positiveNum(res?.totalNum);
      return {
        artist: credit,
        name: singerName || credit,
        source: "QQ MUSIC",
        complete: total > 0 ? list.length >= total : true,
        tracks
      };
    }
    async function searchWyArtist(credit, name) {
      const search = await wyGet(
        "https://music.163.com/api/search/get?s=" + encodeURIComponent(name) + "&type=100&limit=8"
      );
      const artists = Array.isArray(search?.result?.artists) ? search.result.artists : [];
      for (const item of artists) {
        if (normText(item?.name) !== normText(name)) continue;
        const id = positiveNum(item?.id);
        if (!id) continue;
        const info = await wyArtistById(credit, Math.trunc(id), item?.name);
        if (info?.tracks?.length) return info;
      }
      return null;
    }
    async function searchItunesArtist(credit, name) {
      const search = await requestJson(
        "https://itunes.apple.com/search?entity=musicArtist&limit=8&term=" + encodeURIComponent(name)
      );
      const artists = Array.isArray(search?.results) ? search.results : [];
      for (const item of artists) {
        if (normText(item?.artistName) !== normText(name)) continue;
        const id = positiveNum(item?.artistId);
        if (!id) continue;
        const detail = await requestJson(
          `https://itunes.apple.com/lookup?id=${Math.trunc(id)}&entity=song&limit=200`
        );
        const songs = Array.isArray(detail?.results) ? detail.results : [];
        const tracks = uniqueTracks(
          songs.filter((s) => s?.kind === "song" && positiveNum(s?.artistId) === id).map((s) => ({
            title: s?.trackName,
            artist: s?.artistName,
            duration: positiveNum(s?.trackTimeMillis) / 1e3
          }))
        );
        if (tracks.length) {
          return {
            artist: credit,
            name: clip(item?.artistName),
            source: "APPLE MUSIC",
            complete: false,
            tracks
          };
        }
      }
      return null;
    }
    async function resolveArtist(track, hints = {}) {
      const meta = track?.metadata || {};
      const credit = clip(meta.artists?.join?.(" / ") || track?.subtitle || "");
      const key = normText(credit);
      if (!key) return null;
      const cached = artistCache.get(key);
      if (cached && Date.now() - cached.at < ARTIST_TTL_MS) {
        return { ...cached.info, artist: credit };
      }
      const primary = clip(credit.split(/[/、;；&]|\s+feat\.?\s+/i)[0]);
      const names = [...new Set([credit, primary].filter(Boolean))];
      if (hints.wyArtistId > 0) {
        try {
          const info = await wyArtistById(credit, hints.wyArtistId, primary || credit);
          if (info) {
            rememberArtist(key, info);
            return info;
          }
        } catch {
        }
      }
      if (hints.txSingerMid) {
        try {
          const info = await txArtistByMid(credit, hints.txSingerMid, primary || credit);
          if (info) {
            rememberArtist(key, info);
            return info;
          }
        } catch {
        }
      }
      for (const name of names) {
        for (const fn of [() => searchWyArtist(credit, name), () => searchItunesArtist(credit, name)]) {
          try {
            const info = await fn();
            if (info?.tracks?.length) {
              rememberArtist(key, info);
              return info;
            }
          } catch {
          }
        }
      }
      return null;
    }
    return { resolveAlbum, resolveArtist };
  }

  // src/preview.js
  var preview = `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>麻匪壁纸驱动器 · 联动预览</title>
<style>body{color:#fcf5e6;background:#171921;display:grid;min-height:95vh;place-items:center;font:16px system-ui;text-align:center}main{width:min(92vw,480px)}img{width:190px;height:190px;object-fit:cover;border-radius:50%;border:12px solid #30303a}small,p{color:#c5bcae}h2{min-height:3em;white-space:pre-line;color:#ffca83}input{width:100%;accent-color:#ffca83}button{background:#343640;border:0;border-radius:20px;color:inherit;padding:10px 20px;margin:16px 4px}button:disabled{opacity:.45}</style>
<main><small>麻匪壁纸驱动器　 /　 联动预览</small><p><img hidden alt="封面"></p><h1>正在连接</h1><p id="artist"></p><h2></h2><input type="range" min="0" step=".1" value="0" aria-label="播放进度" disabled><div><button disabled data-cmd="previous">上一首</button><button disabled data-cmd="toggle">播放</button><button disabled data-cmd="next">下一首</button></div></main>
<script>
const q=s=>document.querySelector(s),range=q('input'),buttons=document.querySelectorAll('button')
let state,drag=false,ws
function command(cmd,seconds){if(ws.readyState===1&&state){const {key,revision,title,artist}=state;ws.send(JSON.stringify({key,revision,title,artist,cmd,seconds}))}}
buttons.forEach(b=>b.onclick=()=>command(b.dataset.cmd))
range.oninput=()=>drag=true
range.onchange=()=>{command('seek',+range.value);drag=false}
function connect(){
 ws=new WebSocket('ws://'+location.host,'tidal-lyrics')
 ws.onclose=()=>{q('h1').textContent='连接已断开';buttons.forEach(b=>b.disabled=true);range.disabled=true;setTimeout(connect,1800)}
 ws.onmessage=e=>{
 const f=JSON.parse(e.data);if(!f.lyr)return
 state=f;q('h1').textContent=f.title||'等待澜音播放';q('#artist').textContent=[f.artist,f.album].filter(Boolean).join(' · ')
 q('h2').textContent=f.lyr.lines[f.idx]?.x||''
 if(f.cover!==null){q('img').hidden=!f.cover;if(f.cover)q('img').src=f.cover}
 range.max=f.dur;if(!drag)range.value=f.pos;range.disabled=!f.capabilities.seek
 buttons[1].textContent=f.playing?'暂停':'播放'
 buttons.forEach(b=>b.disabled=!f.capabilities[b.dataset.cmd==='toggle'?'play':b.dataset.cmd])
 }}
connect()</script></html>`;

  // src/server.js
  var PORTS = [8765, 18765, 28765, 38765, 48765];
  function allowed({ headers: { host, origin } }, port) {
    if (host !== "localhost:" + port && host !== "127.0.0.1:" + port) return false;
    if (!origin || origin === "null" || origin.startsWith("file://")) return true;
    return /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i.test(origin);
  }
  var server_default = defineServer(async (ctx) => {
    const read = (k) => ctx.storage.get(k);
    const previous = (await read("preferences"))?.session;
    const granted = async (key) => (await ctx.permissions.query({ key })).status === "granted";
    let prefs = {}, running, media, current, revision = 0, control = false, off = Number(await read("offset")) || 0;
    let error = "", attempt, retryAt = Infinity, lastStatus = "", dead = false, busy = false, tickNo = 0, commandTail = Promise.resolve(), pendingCommands = 0;
    const clients = /* @__PURE__ */ new Set(), clock = createClock(), catalog = createCatalog(ctx, "cover");
    function send(ws, value) {
      if (ws.readyState !== 1) return;
      if (ws.bufferedAmount > 2 * 1024 * 1024) {
        ws.terminate();
        return;
      }
      ws.send(JSON.stringify(value));
    }
    function snapshot(ws, full = false) {
      if (!current) {
        ws.lastCover = "";
        const idle = { key: "", revision, cover: "", lyr: lyric() };
        return send(ws, frame({ status: "idle" }, idle, false, off));
      }
      const identity = JSON.stringify([current.key, current.title, current.artist, current.album]);
      const cover = full || ws.coverIdentity !== identity || ws.lastCover !== current.cover ? current.cover : null;
      ws.coverIdentity = identity;
      ws.lastCover = current.cover;
      send(ws, { ...current, cover });
    }
    let sampling;
    async function sample() {
      const startedAt = performance.now();
      const p = await (sampling ??= ctx.player.getState({ permissionKey: "read" }).finally(() => {
        sampling = void 0;
      }));
      const now = performance.now();
      const key = keyOf(p.track?.ref);
      if (!media || media.key !== key) {
        media = {
          key,
          revision: ++revision,
          trackRevision: revision,
          cover: "",
          lyr: lyric(),
          retries: 0,
          albumInfo: null,
          artistInfo: null,
          catalogTries: 0
        };
      }
      clock.observe(p, key, (startedAt + now) / 2);
      current = frame(p, media, control, off, clock.at(now));
      return p;
    }
    async function extras(p) {
      const m = media;
      if (!m?.key) return;
      const doc = await read("currentLyrics").catch(() => null);
      if (doc?.session === prefs.session && keyOf(doc.track) === m.key && (doc.lines?.length || doc.plainText)) {
        m.host = true;
        updateLyrics(m, doc);
      } else if (ctx.music?.tracks?.lyrics && !m.host && !m.pending && !m.lyr.n && m.retries < 3 && await granted("lyrics")) {
        m.pending = true;
        m.retries++;
        void ctx.music.tracks.lyrics(p.track.ref, { permissionKey: "lyrics" }).then((result) => {
          if (result && !m.host && m === media) updateLyrics(m, result);
        }).catch(() => {
        }).finally(() => {
          m.pending = false;
        });
      }
      const url = p.track?.metadata?.artworkUrl;
      if (m.url !== url) {
        m.cover = "";
        m.url = url;
      }
      if (url && !m.cover) {
        if (/^data:image\/(png|jpeg|webp|gif);base64,/.test(url) && url.length < 14e5)
          m.cover = url;
        else {
          const art = await read("art");
          if (art?.session === prefs.session && keyOf(art.track) === m.key && art.source === url) {
            if (typeof art.data === "string") m.cover = art.data;
            else if (Number.isSafeInteger(art.parts) && art.parts > 0 && art.parts <= 4) {
              const chunks = await Promise.all(
                Array.from({ length: art.parts }, (_, i) => read("art:" + art.version + ":" + i))
              );
              if (m === media && chunks.every((chunk) => typeof chunk === "string"))
                m.cover = "data:" + art.type + ";base64," + chunks.join("");
            }
          }
        }
      }
      if (ctx.http?.request && !m.catalogDone && !m.catalogPending && m.catalogTries < 3 && Date.now() >= (m.catalogNextAt || 0) && p.track?.title && await granted("cover")) {
        m.catalogPending = true;
        m.catalogTries++;
        void (async () => {
          const albumRes = await catalog.resolveAlbum(p.track);
          if (m !== media) return;
          if (albumRes?.albumInfo) m.albumInfo = albumRes.albumInfo;
          const artistInfo = await catalog.resolveArtist(p.track, albumRes || {});
          if (m !== media) return;
          if (artistInfo) m.artistInfo = artistInfo;
          if (!albumRes?.transientError || m.albumInfo) m.catalogDone = true;
          else m.catalogNextAt = Date.now() + 1e4;
        })().catch(() => {
          if (m === media) m.catalogNextAt = Date.now() + 1e4;
        }).finally(() => {
          m.catalogPending = false;
        });
      }
    }
    function updateLyrics(m, doc) {
      const next = lyric(doc, prefs.translation);
      if (JSON.stringify(next) !== JSON.stringify(m.lyr)) {
        m.lyr = next;
        m.revision = ++revision;
      }
    }
    async function command(ws, data) {
      let d;
      try {
        d = JSON.parse(data.toString());
      } catch {
        return;
      }
      if (!d || typeof d.cmd !== "string") return;
      if (d.cmd === "snapshot") return snapshot(ws, true);
      if (d.cmd === "diagnostics")
        return send(ws, {
          type: "diagnostics-result",
          requestId: d.requestId,
          player: "CeruMusic",
          sessions: [],
          clients: clients.size
        });
      const button = ["toggle", "previous", "next"].includes(d.cmd);
      if (!control || !clients.has(ws) || pendingCommands >= (button ? 2 : 1))
        return send(ws, { type: "command-result", ok: false });
      const queuedAt = Date.now();
      pendingCommands++;
      commandTail = commandTail.then(async () => {
        let ok = false;
        try {
          if (!clients.has(ws) || !control || Date.now() - queuedAt > 5e3) return;
          const active = await read("preferences");
          if (!active?.enabled || !active.control || !await granted("control") || !clients.has(ws))
            return;
          if (d.cmd === "reset" || d.cmd === "offset" && Number.isFinite(d.ms)) {
            off = d.cmd === "reset" ? 0 : Math.max(-5e3, Math.min(5e3, off + d.ms));
            await ctx.storage.set("offset", off);
            ok = true;
          } else if (button || d.cmd === "seek") {
            await sample();
            if (clients.has(ws)) ok = await controlPlayer(ctx, d, current, media.trackRevision);
            if (ok && d.cmd === "seek") clock.seek(Math.round(d.seconds * 1e3));
          } else if (d.cmd === "retry" && media) {
            media = void 0;
            ok = true;
          }
        } catch {
        } finally {
          pendingCommands--;
          send(ws, { type: "command-result", ok });
        }
      }).catch(() => {
      });
      return commandTail;
    }
    async function open() {
      for (const port of PORTS) {
        if (dead) return;
        try {
          if (await openPort(port)) return;
        } catch (e) {
          if (e.code !== "EADDRINUSE") throw e;
        }
      }
      throw Error("本机端口 " + PORTS.join("、") + " 均被占用，5 秒后自动重试。");
    }
    async function openPort(port) {
      function upgrade(req, socket, head) {
        socket.on("error", () => socket.destroy());
        if (!running || running.wss !== wss || !allowed(req, port) || clients.size >= 12) {
          socket.destroy();
          return;
        }
        wss.handleUpgrade(req, socket, head, (ws) => {
          clients.add(ws);
          ws.on("error", () => ws.terminate());
          ws.on("close", () => clients.delete(ws));
          ws.on("message", (data, binary) => {
            if (!binary) void command(ws, data).catch(() => {
            });
          });
          snapshot(ws, true);
        });
      }
      let attached = false;
      const handle = await ctx.server.listen(
        function(req, res) {
          if (!attached) {
            this.on("upgrade", upgrade);
            attached = true;
          }
          if (!allowed(req, port)) {
            res.writeHead(403);
            res.end();
            return;
          }
          res.writeHead(200, {
            "content-type": "text/html; charset=utf-8",
            "cache-control": "no-store",
            "x-frame-options": "DENY"
          });
          res.end(preview);
        },
        { permissionKey: "serve", port, lan: false }
      );
      if (handle.port !== port || dead) {
        await handle.close();
        return false;
      }
      const wss = new import_websocket_server.default({
        noServer: true,
        maxPayload: 16384,
        perMessageDeflate: false,
        handleProtocols: (set) => set.has("tidal-lyrics") ? "tidal-lyrics" : false
      });
      try {
        await new Promise((resolve, reject) => {
          const req = (0, import_node_http.get)(handle.url, { agent: false }, (res) => {
            res.resume();
            res.on("end", resolve);
          });
          req.setTimeout(2e3, () => req.destroy(Error("本机服务响应超时")));
          req.on("error", reject);
        });
        if (!attached || dead) throw Error("无法启动 WebSocket");
        running = { handle, wss };
        return true;
      } catch (e) {
        wss.close();
        await handle.close();
        throw e;
      }
    }
    async function stop() {
      const old = running;
      running = void 0;
      for (const ws of clients) ws.terminate();
      clients.clear();
      old?.wss.close();
      clock.reset();
      current = media = void 0;
      await old?.handle.close();
    }
    async function sync() {
      const cfg = await read("preferences");
      if (!cfg || cfg.session === previous) {
        if (running) await stop();
        return;
      }
      if (cfg.translation !== prefs.translation) media = void 0;
      prefs = cfg;
      if (!prefs.enabled) {
        if (running) await stop();
        attempt = void 0;
        error = "";
        return;
      }
      const missing = !await granted("serve") ? "本机服务" : !await granted("read") ? "播放状态读取" : "";
      if (missing) {
        await stop();
        error = "缺少「" + missing + "」权限，请在插件管理 → 麻匪壁纸驱动器 → 权限中允许。";
        attempt = void 0;
        return;
      }
      off = Number(await read("offset")) || 0;
      control = prefs.control && await granted("control");
      if (!running && (attempt !== (cfg.change || cfg.session) || Date.now() >= retryAt)) {
        attempt = cfg.change || cfg.session;
        retryAt = Infinity;
        try {
          await open();
          error = "";
        } catch (e) {
          retryAt = Date.now() + 5e3;
          error = e.message;
        }
      }
    }
    async function tick() {
      if (dead || busy) return;
      busy = true;
      try {
        const slow = tickNo++ % 4 === 0;
        if (slow || !running && tickNo % 2 === 0) await sync();
        if (running && (slow || clients.size || !current)) {
          const p = await sample();
          if (slow) await extras(p).catch(() => {
          });
          if (!running || !media) return;
          if (keyOf(p.track?.ref) !== media.key) return;
          current = frame(p, media, control, off, clock.at());
          for (const ws of clients) snapshot(ws);
          error = "";
        }
      } catch (e) {
        error = e.message || "等待澜音播放器就绪";
        current = null;
        if (running) for (const ws of clients) snapshot(ws);
      } finally {
        const status = {
          running: !!running,
          port: running?.handle.port || null,
          clients: clients.size,
          error,
          title: current?.title || "",
          artist: current?.artist || "",
          album: current?.album || "",
          count: current?.lyr.n || 0,
          line: current?.lyr.lines[current.idx]?.x || "",
          playing: !!current?.playing,
          control,
          off
        };
        const id = JSON.stringify(status);
        if (id !== lastStatus) {
          try {
            await ctx.ui.views.setState("bridge", status);
            lastStatus = id;
          } catch {
          }
        }
        busy = false;
      }
    }
    const timer = setInterval(() => void tick(), 250);
    ctx.effects.add(async () => {
      dead = true;
      clearInterval(timer);
      await stop();
    });
  });
  return __toCommonJS(server_exports);
})();

if (typeof __ceru_entry.default !== "function") throw new Error("Entry must default-export a function");
return __ceru_entry.default(ctx);
};

const modules = {
"server.main": ServerMainModule
};

// Embedded static resources
const resources = {};

// Public plugin exports

exports.activate = LogicMain;

exports.surfaces = surfaces;

exports.modules = modules;

exports.resources = resources;
