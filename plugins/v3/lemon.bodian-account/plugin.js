exports.manifest = {
  manifestVersion: 3,
  id: "lemon.bodian-account",
  name: "波点音乐",
  version: "2.4.13",
  author: "lemon",
  license: "MIT",
  description: "澜音 v3 插件：波点音乐账号（扫码 / 手机号）与音源，支持搜索、播放、歌词、歌单同步、歌曲收藏 / 取消收藏、私人推荐电台、发现页歌单 / 排行榜 / 个性化推荐、听歌时长与最近播放回传",
  homepage: "https://github.com/CeruMusic/CeruMusic-Plugin-Template/tree/main/plugins/v3/lemon.bodian-account",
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
    share: {
      module: "share.main"
    },
    views: [
      {
        id: "login",
        kind: "web",
        module: "view.login",
        title: "波点音乐账号",
        presentation: {
          kind: "modal",
          size: 400
        }
      },
      {
        id: "recommend",
        kind: "web",
        module: "view.recommend",
        title: "波点 · 私人推荐",
        presentation: {
          kind: "drawer",
          placement: "right",
          size: 320
        }
      },
      {
        id: "library",
        kind: "native",
        module: "render.library"
      },
      {
        id: "discover",
        kind: "native",
        module: "render.discover"
      }
    ]
  },
  provides: {
    providers: [
      {
        id: "bd",
        name: "波点音乐",
        protocols: [
          "music.search@1",
          "music.resolve@1",
          "music.lyrics@1",
          "music.list@1",
          "music.playlists@1",
          "music.playlist@1",
          "music.playlist.list@1",
          "music.chart.tracks@1",
          "music.share@1"
        ],
        qualities: [
          "128k",
          "192k",
          "320k",
          "flac"
        ],
        icon: {
          kind: "asset",
          resource: "bodian.icon"
        },
        connectionMode: "single"
      }
    ],
    accounts: [
      {
        id: "bodian",
        title: "波点音乐",
        icon: {
          kind: "asset",
          resource: "bodian.icon"
        },
        multiple: false,
        loginMethods: [
          "qrcode"
        ],
        capabilities: [
          "profile"
        ],
        providers: [
          "bd"
        ],
        view: "login"
      }
    ],
    importers: [
      {
        id: "bodian-playlist",
        title: "波点音乐",
        providerId: "bd",
        description: "使用登录账号读取波点音乐歌单（我喜欢的音乐 / 自建歌单 / 收藏歌单）",
        instructions: [
          "粘贴波点音乐歌单 ID 或歌单链接",
          "需要先登录波点音乐账号"
        ],
        examples: [
          {
            label: "歌单 ID",
            value: "1000001"
          },
          {
            label: "歌单链接",
            value: "https://www.bodianmusic.com/playlist/1000001"
          }
        ]
      }
    ],
    actions: [
      {
        id: "render.library",
        title: "我的波点音乐歌单"
      },
      {
        id: "library.refresh",
        title: "刷新波点音乐歌单"
      },
      {
        id: "library.syncFavorites",
        title: "同步波点收藏状态"
      },
      {
        id: "library.open",
        title: "打开波点音乐歌单"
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
        id: "render.discover",
        title: "波点发现"
      },
      {
        id: "discover.refresh",
        title: "换一批发现内容"
      },
      {
        id: "discover.play",
        title: "播放发现歌曲"
      },
      {
        id: "track.download",
        title: "下载歌曲"
      },
      {
        id: "track.share",
        title: "分享歌曲"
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
        id: "login.sendCode",
        title: "发送短信验证码"
      },
      {
        id: "login.submit",
        title: "手机号验证码登录"
      },
      {
        id: "ui.theme",
        title: "读取界面主题"
      },
      {
        id: "report.status",
        title: "查询播放上报状态"
      },
      {
        id: "report.configure",
        title: "开关播放上报"
      },
      {
        id: "report.flush",
        title: "立即上报听歌时长 / 最近播放"
      },
      {
        id: "user.stats",
        title: "我的听歌数据"
      }
    ]
  },
  uses: {
    permissions: [
      {
        key: "network",
        name: "network.request",
        reason: "访问 bd-api.kuwo.cn 与 mlyric.kuwo.cn，完成登录、歌单同步、搜索、歌词与播放地址解析"
      },
      {
        key: "playback",
        name: "player.control",
        reason: "私人推荐电台需要替换播放队列、切换顺序播放并把下一批推荐追加到列表末尾；退出时还原原队列与播放模式"
      },
      {
        key: "playback-read",
        name: "player.read",
        reason: "私人推荐电台需要读取当前播放歌曲以判断是否播到列表末尾自动续播，并在开启前快照原队列与原曲目，供退出时还原"
      },
      {
        key: "like-intercept",
        name: "library.intercept",
        reason: "拦截宿主红心操作：先委托宿主更新本地红心，再把波点歌曲同步写入或移出波点「我喜欢」"
      },
      {
        key: "library-read",
        name: "library.read",
        reason: "读取本地「我的喜欢」以对齐波点收藏状态"
      },
      {
        key: "library-write",
        name: "library.write",
        reason: "把波点喜欢的歌曲补进本地「我的喜欢」"
      },
      {
        key: "library-delete",
        name: "library.delete",
        reason: "移除本地已不在波点「我喜欢」中的波点歌曲"
      },
      {
        key: "downloads-create",
        name: "downloads.create",
        optional: true,
        reason: "把用户选择的波点歌曲加入澜音下载队列"
      },
      {
        key: "sharing-publish",
        name: "sharing.publish",
        optional: true,
        reason: "为用户选择的波点歌曲生成分享链接"
      }
    ]
  },
  ui: {
    pages: [
      {
        id: "bodian-recommend",
        title: "波点 · 私人推荐",
        mount: "sidebar",
        view: "recommend",
        icon: {
          kind: "asset",
          resource: "bodian.icon"
        },
        order: 30
      },
      {
        id: "bodian-library",
        title: "波点音乐",
        mount: "playlist-section",
        view: "library",
        order: 0
      },
      {
        id: "bodian-discover",
        title: "发现",
        mount: "home-tab",
        view: "discover",
        icon: {
          kind: "asset",
          resource: "bodian.icon"
        },
        order: 50,
        when: {
          selectedSource: "bd"
        }
      }
    ],
    homeSections: [
      {
        id: "bodian-playlists",
        title: "歌单",
        kind: "playlists",
        providerIds: [
          "bd"
        ],
        icon: {
          kind: "host",
          name: "library"
        },
        order: 10
      },
      {
        id: "bodian-charts",
        title: "排行榜",
        kind: "charts",
        providerIds: [
          "bd"
        ],
        icon: {
          kind: "host",
          name: "chart"
        },
        order: 20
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
    keyId: "sha256:731d9887e2cc51fb1da56ba06f3a9850a879e9a11af6b06abf57927f7013221e",
    publicKey: "MCowBQYDK2VwAyEAF67IN4aljtqoj2jn6QHy4R4S3jxrkTKK+JLw6vmp92I=",
    value: "dCXt402VNmFmINCjo9ZgiROfXS6erXVZE8c7S6FgjAYXchjYR7XBd3NkVb2v9Zv86IzNCH83hvl62YcSH6dBCQ=="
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
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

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
    const text2 = (s, max = 500) => typeof s === "string" && s.length <= max;
    const action = (s) => text2(s, 128) && !!s && (!actions || actions.has(s));
    if (!v || v.type !== "page" || !Array.isArray(v.sections) || v.sections.length > 24 || v.title !== void 0 && !text2(v.title) || v.description !== void 0 && !text2(v.description, 4e3))
      throw new Error("Invalid native view");
    const validateActions = (items) => {
      if (items !== void 0 && (!Array.isArray(items) || items.length > 16))
        throw new Error("Invalid native actions");
      for (const item of items ?? [])
        if (!item || !text2(item.label, 100) || !item.label || !action(item.action) || item.primary !== void 0 && typeof item.primary !== "boolean" || JSON.stringify(item.input ?? {}).length > 16384)
          throw new Error("Invalid native action");
    };
    validateActions(v.actions);
    const ids = /* @__PURE__ */ new Set();
    for (const section of v.sections) {
      if (!section || !text2(section.id, 128) || !section.id || ids.has(section.id) || !["grid", "list"].includes(section.layout) || section.title !== void 0 && !text2(section.title) || section.onOpen !== void 0 && !action(section.onOpen) || section.onPlay !== void 0 && !action(section.onPlay))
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

  // src/qr.js
  function qrCreateMatrix(t) {
    var r = (function() {
      var t2 = function(t3, r3) {
        var e3 = t3, n3 = g[r3], o3 = null, i3 = 0, a3 = null, u3 = [], f2 = {}, c2 = function(t4, r4) {
          o3 = (function(t5) {
            for (var r5 = new Array(t5), e4 = 0; e4 < t5; e4 += 1) {
              r5[e4] = new Array(t5);
              for (var n4 = 0; n4 < t5; n4 += 1) r5[e4][n4] = null;
            }
            return r5;
          })(i3 = 4 * e3 + 17), l2(0, 0), l2(i3 - 7, 0), l2(0, i3 - 7), s2(), h2(), d2(t4, r4), e3 >= 7 && v2(t4), null == a3 && (a3 = p2(e3, n3, u3)), w2(a3, r4);
        }, l2 = function(t4, r4) {
          for (var e4 = -1; e4 <= 7; e4 += 1) if (!(t4 + e4 <= -1 || i3 <= t4 + e4)) for (var n4 = -1; n4 <= 7; n4 += 1) r4 + n4 <= -1 || i3 <= r4 + n4 || (o3[t4 + e4][r4 + n4] = 0 <= e4 && e4 <= 6 && (0 == n4 || 6 == n4) || 0 <= n4 && n4 <= 6 && (0 == e4 || 6 == e4) || 2 <= e4 && e4 <= 4 && 2 <= n4 && n4 <= 4);
        }, h2 = function() {
          for (var t4 = 8; t4 < i3 - 8; t4 += 1) null == o3[t4][6] && (o3[t4][6] = t4 % 2 == 0);
          for (var r4 = 8; r4 < i3 - 8; r4 += 1) null == o3[6][r4] && (o3[6][r4] = r4 % 2 == 0);
        }, s2 = function() {
          for (var t4 = B.getPatternPosition(e3), r4 = 0; r4 < t4.length; r4 += 1) for (var n4 = 0; n4 < t4.length; n4 += 1) {
            var i4 = t4[r4], a4 = t4[n4];
            if (null == o3[i4][a4]) for (var u4 = -2; u4 <= 2; u4 += 1) for (var f3 = -2; f3 <= 2; f3 += 1) o3[i4 + u4][a4 + f3] = -2 == u4 || 2 == u4 || -2 == f3 || 2 == f3 || 0 == u4 && 0 == f3;
          }
        }, v2 = function(t4) {
          for (var r4 = B.getBCHTypeNumber(e3), n4 = 0; n4 < 18; n4 += 1) {
            var a4 = !t4 && 1 == (r4 >> n4 & 1);
            o3[Math.floor(n4 / 3)][n4 % 3 + i3 - 8 - 3] = a4;
          }
          for (n4 = 0; n4 < 18; n4 += 1) {
            a4 = !t4 && 1 == (r4 >> n4 & 1);
            o3[n4 % 3 + i3 - 8 - 3][Math.floor(n4 / 3)] = a4;
          }
        }, d2 = function(t4, r4) {
          for (var e4 = n3 << 3 | r4, a4 = B.getBCHTypeInfo(e4), u4 = 0; u4 < 15; u4 += 1) {
            var f3 = !t4 && 1 == (a4 >> u4 & 1);
            u4 < 6 ? o3[u4][8] = f3 : u4 < 8 ? o3[u4 + 1][8] = f3 : o3[i3 - 15 + u4][8] = f3;
          }
          for (u4 = 0; u4 < 15; u4 += 1) {
            f3 = !t4 && 1 == (a4 >> u4 & 1);
            u4 < 8 ? o3[8][i3 - u4 - 1] = f3 : u4 < 9 ? o3[8][15 - u4 - 1 + 1] = f3 : o3[8][15 - u4 - 1] = f3;
          }
          o3[i3 - 8][8] = !t4;
        }, w2 = function(t4, r4) {
          for (var e4 = -1, n4 = i3 - 1, a4 = 7, u4 = 0, f3 = B.getMaskFunction(r4), c3 = i3 - 1; c3 > 0; c3 -= 2) for (6 == c3 && (c3 -= 1); ; ) {
            for (var g2 = 0; g2 < 2; g2 += 1) if (null == o3[n4][c3 - g2]) {
              var l3 = false;
              u4 < t4.length && (l3 = 1 == (t4[u4] >>> a4 & 1)), f3(n4, c3 - g2) && (l3 = !l3), o3[n4][c3 - g2] = l3, -1 == (a4 -= 1) && (u4 += 1, a4 = 7);
            }
            if ((n4 += e4) < 0 || i3 <= n4) {
              n4 -= e4, e4 = -e4;
              break;
            }
          }
        }, p2 = function(t4, r4, e4) {
          for (var n4 = A.getRSBlocks(t4, r4), o4 = M(), i4 = 0; i4 < e4.length; i4 += 1) {
            var a4 = e4[i4];
            o4.put(a4.getMode(), 4), o4.put(a4.getLength(), B.getLengthInBits(a4.getMode(), t4)), a4.write(o4);
          }
          var u4 = 0;
          for (i4 = 0; i4 < n4.length; i4 += 1) u4 += n4[i4].dataCount;
          if (o4.getLengthInBits() > 8 * u4) throw "code length overflow. (" + o4.getLengthInBits() + ">" + 8 * u4 + ")";
          for (o4.getLengthInBits() + 4 <= 8 * u4 && o4.put(0, 4); o4.getLengthInBits() % 8 != 0; ) o4.putBit(false);
          for (; !(o4.getLengthInBits() >= 8 * u4 || (o4.put(236, 8), o4.getLengthInBits() >= 8 * u4)); ) o4.put(17, 8);
          return (function(t5, r5) {
            for (var e5 = 0, n5 = 0, o5 = 0, i5 = new Array(r5.length), a5 = new Array(r5.length), u5 = 0; u5 < r5.length; u5 += 1) {
              var f3 = r5[u5].dataCount, c3 = r5[u5].totalCount - f3;
              n5 = Math.max(n5, f3), o5 = Math.max(o5, c3), i5[u5] = new Array(f3);
              for (var g2 = 0; g2 < i5[u5].length; g2 += 1) i5[u5][g2] = 255 & t5.getBuffer()[g2 + e5];
              e5 += f3;
              var l3 = B.getErrorCorrectPolynomial(c3), h3 = k(i5[u5], l3.getLength() - 1).mod(l3);
              for (a5[u5] = new Array(l3.getLength() - 1), g2 = 0; g2 < a5[u5].length; g2 += 1) {
                var s3 = g2 + h3.getLength() - a5[u5].length;
                a5[u5][g2] = s3 >= 0 ? h3.getAt(s3) : 0;
              }
            }
            var v3 = 0;
            for (g2 = 0; g2 < r5.length; g2 += 1) v3 += r5[g2].totalCount;
            var d3 = new Array(v3), w3 = 0;
            for (g2 = 0; g2 < n5; g2 += 1) for (u5 = 0; u5 < r5.length; u5 += 1) g2 < i5[u5].length && (d3[w3] = i5[u5][g2], w3 += 1);
            for (g2 = 0; g2 < o5; g2 += 1) for (u5 = 0; u5 < r5.length; u5 += 1) g2 < a5[u5].length && (d3[w3] = a5[u5][g2], w3 += 1);
            return d3;
          })(o4, n4);
        };
        f2.addData = function(t4, r4) {
          var e4 = null;
          switch (r4 = r4 || "Byte") {
            case "Numeric":
              e4 = b(t4);
              break;
            case "Alphanumeric":
              e4 = x(t4);
              break;
            case "Byte":
              e4 = m(t4);
              break;
            case "Kanji":
              e4 = L(t4);
              break;
            default:
              throw "mode:" + r4;
          }
          u3.push(e4), a3 = null;
        }, f2.isDark = function(t4, r4) {
          if (t4 < 0 || i3 <= t4 || r4 < 0 || i3 <= r4) throw t4 + "," + r4;
          return o3[t4][r4];
        }, f2.getModuleCount = function() {
          return i3;
        }, f2.make = function() {
          if (e3 < 1) {
            for (var t4 = 1; t4 < 40; t4++) {
              for (var r4 = A.getRSBlocks(t4, n3), o4 = M(), i4 = 0; i4 < u3.length; i4++) {
                var a4 = u3[i4];
                o4.put(a4.getMode(), 4), o4.put(a4.getLength(), B.getLengthInBits(a4.getMode(), t4)), a4.write(o4);
              }
              var g2 = 0;
              for (i4 = 0; i4 < r4.length; i4++) g2 += r4[i4].dataCount;
              if (o4.getLengthInBits() <= 8 * g2) break;
            }
            e3 = t4;
          }
          c2(false, (function() {
            for (var t5 = 0, r5 = 0, e4 = 0; e4 < 8; e4 += 1) {
              c2(true, e4);
              var n4 = B.getLostPoint(f2);
              (0 == e4 || t5 > n4) && (t5 = n4, r5 = e4);
            }
            return r5;
          })());
        }, f2.createTableTag = function(t4, r4) {
          t4 = t4 || 2;
          var e4 = "";
          e4 += '<table style="', e4 += " border-width: 0px; border-style: none;", e4 += " border-collapse: collapse;", e4 += " padding: 0px; margin: " + (r4 = void 0 === r4 ? 4 * t4 : r4) + "px;", e4 += '">', e4 += "<tbody>";
          for (var n4 = 0; n4 < f2.getModuleCount(); n4 += 1) {
            e4 += "<tr>";
            for (var o4 = 0; o4 < f2.getModuleCount(); o4 += 1) e4 += '<td style="', e4 += " border-width: 0px; border-style: none;", e4 += " border-collapse: collapse;", e4 += " padding: 0px; margin: 0px;", e4 += " width: " + t4 + "px;", e4 += " height: " + t4 + "px;", e4 += " background-color: ", e4 += f2.isDark(n4, o4) ? "#000000" : "#ffffff", e4 += ";", e4 += '"/>';
            e4 += "</tr>";
          }
          return e4 += "</tbody>", e4 += "</table>";
        }, f2.createSvgTag = function(t4, r4, e4, n4) {
          var o4 = {};
          "object" == typeof arguments[0] && (t4 = (o4 = arguments[0]).cellSize, r4 = o4.margin, e4 = o4.alt, n4 = o4.title), t4 = t4 || 2, r4 = void 0 === r4 ? 4 * t4 : r4, (e4 = "string" == typeof e4 ? { text: e4 } : e4 || {}).text = e4.text || null, e4.id = e4.text ? e4.id || "qrcode-description" : null, (n4 = "string" == typeof n4 ? { text: n4 } : n4 || {}).text = n4.text || null, n4.id = n4.text ? n4.id || "qrcode-title" : null;
          var i4, a4, u4, c3, g2 = f2.getModuleCount() * t4 + 2 * r4, l3 = "";
          for (c3 = "l" + t4 + ",0 0," + t4 + " -" + t4 + ",0 0,-" + t4 + "z ", l3 += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"', l3 += o4.scalable ? "" : ' width="' + g2 + 'px" height="' + g2 + 'px"', l3 += ' viewBox="0 0 ' + g2 + " " + g2 + '" ', l3 += ' preserveAspectRatio="xMinYMin meet"', l3 += n4.text || e4.text ? ' role="img" aria-labelledby="' + y2([n4.id, e4.id].join(" ").trim()) + '"' : "", l3 += ">", l3 += n4.text ? '<title id="' + y2(n4.id) + '">' + y2(n4.text) + "</title>" : "", l3 += e4.text ? '<description id="' + y2(e4.id) + '">' + y2(e4.text) + "</description>" : "", l3 += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>', l3 += '<path d="', a4 = 0; a4 < f2.getModuleCount(); a4 += 1) for (u4 = a4 * t4 + r4, i4 = 0; i4 < f2.getModuleCount(); i4 += 1) f2.isDark(a4, i4) && (l3 += "M" + (i4 * t4 + r4) + "," + u4 + c3);
          return l3 += '" stroke="transparent" fill="black"/>', l3 += "</svg>";
        }, f2.createDataURL = function(t4, r4) {
          t4 = t4 || 2, r4 = void 0 === r4 ? 4 * t4 : r4;
          var e4 = f2.getModuleCount() * t4 + 2 * r4, n4 = r4, o4 = e4 - r4;
          return I(e4, e4, function(r5, e5) {
            if (n4 <= r5 && r5 < o4 && n4 <= e5 && e5 < o4) {
              var i4 = Math.floor((r5 - n4) / t4), a4 = Math.floor((e5 - n4) / t4);
              return f2.isDark(a4, i4) ? 0 : 1;
            }
            return 1;
          });
        }, f2.createImgTag = function(t4, r4, e4) {
          t4 = t4 || 2, r4 = void 0 === r4 ? 4 * t4 : r4;
          var n4 = f2.getModuleCount() * t4 + 2 * r4, o4 = "";
          return o4 += "<img", o4 += ' src="', o4 += f2.createDataURL(t4, r4), o4 += '"', o4 += ' width="', o4 += n4, o4 += '"', o4 += ' height="', o4 += n4, o4 += '"', e4 && (o4 += ' alt="', o4 += y2(e4), o4 += '"'), o4 += "/>";
        };
        var y2 = function(t4) {
          for (var r4 = "", e4 = 0; e4 < t4.length; e4 += 1) {
            var n4 = t4.charAt(e4);
            switch (n4) {
              case "<":
                r4 += "&lt;";
                break;
              case ">":
                r4 += "&gt;";
                break;
              case "&":
                r4 += "&amp;";
                break;
              case '"':
                r4 += "&quot;";
                break;
              default:
                r4 += n4;
            }
          }
          return r4;
        };
        return f2.createASCII = function(t4, r4) {
          if ((t4 = t4 || 1) < 2) return (function(t5) {
            t5 = void 0 === t5 ? 2 : t5;
            var r5, e5, n5, o5, i5, a5 = 1 * f2.getModuleCount() + 2 * t5, u5 = t5, c4 = a5 - t5, g3 = { "██": "█", "█ ": "▀", " █": "▄", "  ": " " }, l4 = { "██": "▀", "█ ": "▀", " █": " ", "  ": " " }, h4 = "";
            for (r5 = 0; r5 < a5; r5 += 2) {
              for (n5 = Math.floor((r5 - u5) / 1), o5 = Math.floor((r5 + 1 - u5) / 1), e5 = 0; e5 < a5; e5 += 1) i5 = "█", u5 <= e5 && e5 < c4 && u5 <= r5 && r5 < c4 && f2.isDark(n5, Math.floor((e5 - u5) / 1)) && (i5 = " "), u5 <= e5 && e5 < c4 && u5 <= r5 + 1 && r5 + 1 < c4 && f2.isDark(o5, Math.floor((e5 - u5) / 1)) ? i5 += " " : i5 += "█", h4 += t5 < 1 && r5 + 1 >= c4 ? l4[i5] : g3[i5];
              h4 += "\n";
            }
            return a5 % 2 && t5 > 0 ? h4.substring(0, h4.length - a5 - 1) + Array(a5 + 1).join("▀") : h4.substring(0, h4.length - 1);
          })(r4);
          t4 -= 1, r4 = void 0 === r4 ? 2 * t4 : r4;
          var e4, n4, o4, i4, a4 = f2.getModuleCount() * t4 + 2 * r4, u4 = r4, c3 = a4 - r4, g2 = Array(t4 + 1).join("██"), l3 = Array(t4 + 1).join("  "), h3 = "", s3 = "";
          for (e4 = 0; e4 < a4; e4 += 1) {
            for (o4 = Math.floor((e4 - u4) / t4), s3 = "", n4 = 0; n4 < a4; n4 += 1) i4 = 1, u4 <= n4 && n4 < c3 && u4 <= e4 && e4 < c3 && f2.isDark(o4, Math.floor((n4 - u4) / t4)) && (i4 = 0), s3 += i4 ? g2 : l3;
            for (o4 = 0; o4 < t4; o4 += 1) h3 += s3 + "\n";
          }
          return h3.substring(0, h3.length - 1);
        }, f2.renderTo2dContext = function(t4, r4) {
          r4 = r4 || 2;
          for (var e4 = f2.getModuleCount(), n4 = 0; n4 < e4; n4++) for (var o4 = 0; o4 < e4; o4++) t4.fillStyle = f2.isDark(n4, o4) ? "black" : "white", t4.fillRect(n4 * r4, o4 * r4, r4, r4);
        }, f2;
      };
      t2.stringToBytesFuncs = { default: function(t3) {
        for (var r3 = [], e3 = 0; e3 < t3.length; e3 += 1) {
          var n3 = t3.charCodeAt(e3);
          r3.push(255 & n3);
        }
        return r3;
      } }, t2.stringToBytes = t2.stringToBytesFuncs.default, t2.createStringToBytes = function(t3, r3) {
        var e3 = (function() {
          for (var e4 = S(t3), n4 = function() {
            var t4 = e4.read();
            if (-1 == t4) throw "eof";
            return t4;
          }, o3 = 0, i3 = {}; ; ) {
            var a3 = e4.read();
            if (-1 == a3) break;
            var u3 = n4(), f2 = n4() << 8 | n4();
            i3[String.fromCharCode(a3 << 8 | u3)] = f2, o3 += 1;
          }
          if (o3 != r3) throw o3 + " != " + r3;
          return i3;
        })(), n3 = "?".charCodeAt(0);
        return function(t4) {
          for (var r4 = [], o3 = 0; o3 < t4.length; o3 += 1) {
            var i3 = t4.charCodeAt(o3);
            if (i3 < 128) r4.push(i3);
            else {
              var a3 = e3[t4.charAt(o3)];
              "number" == typeof a3 ? (255 & a3) == a3 ? r4.push(a3) : (r4.push(a3 >>> 8), r4.push(255 & a3)) : r4.push(n3);
            }
          }
          return r4;
        };
      };
      var r2, e2, n2, o2, i2, a2 = 1, u2 = 2, f = 4, c = 8, g = { L: 1, M: 0, Q: 3, H: 2 }, l = 0, h = 1, s = 2, v = 3, d = 4, w = 5, p = 6, y = 7, B = (r2 = [[], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50], [6, 30, 54], [6, 32, 58], [6, 34, 62], [6, 26, 46, 66], [6, 26, 48, 70], [6, 26, 50, 74], [6, 30, 54, 78], [6, 30, 56, 82], [6, 30, 58, 86], [6, 34, 62, 90], [6, 28, 50, 72, 94], [6, 26, 50, 74, 98], [6, 30, 54, 78, 102], [6, 28, 54, 80, 106], [6, 32, 58, 84, 110], [6, 30, 58, 86, 114], [6, 34, 62, 90, 118], [6, 26, 50, 74, 98, 122], [6, 30, 54, 78, 102, 126], [6, 26, 52, 78, 104, 130], [6, 30, 56, 82, 108, 134], [6, 34, 60, 86, 112, 138], [6, 30, 58, 86, 114, 142], [6, 34, 62, 90, 118, 146], [6, 30, 54, 78, 102, 126, 150], [6, 24, 50, 76, 102, 128, 154], [6, 28, 54, 80, 106, 132, 158], [6, 32, 58, 84, 110, 136, 162], [6, 26, 54, 82, 110, 138, 166], [6, 30, 58, 86, 114, 142, 170]], e2 = 1335, n2 = 7973, i2 = function(t3) {
        for (var r3 = 0; 0 != t3; ) r3 += 1, t3 >>>= 1;
        return r3;
      }, (o2 = {}).getBCHTypeInfo = function(t3) {
        for (var r3 = t3 << 10; i2(r3) - i2(e2) >= 0; ) r3 ^= e2 << i2(r3) - i2(e2);
        return 21522 ^ (t3 << 10 | r3);
      }, o2.getBCHTypeNumber = function(t3) {
        for (var r3 = t3 << 12; i2(r3) - i2(n2) >= 0; ) r3 ^= n2 << i2(r3) - i2(n2);
        return t3 << 12 | r3;
      }, o2.getPatternPosition = function(t3) {
        return r2[t3 - 1];
      }, o2.getMaskFunction = function(t3) {
        switch (t3) {
          case l:
            return function(t4, r3) {
              return (t4 + r3) % 2 == 0;
            };
          case h:
            return function(t4, r3) {
              return t4 % 2 == 0;
            };
          case s:
            return function(t4, r3) {
              return r3 % 3 == 0;
            };
          case v:
            return function(t4, r3) {
              return (t4 + r3) % 3 == 0;
            };
          case d:
            return function(t4, r3) {
              return (Math.floor(t4 / 2) + Math.floor(r3 / 3)) % 2 == 0;
            };
          case w:
            return function(t4, r3) {
              return t4 * r3 % 2 + t4 * r3 % 3 == 0;
            };
          case p:
            return function(t4, r3) {
              return (t4 * r3 % 2 + t4 * r3 % 3) % 2 == 0;
            };
          case y:
            return function(t4, r3) {
              return (t4 * r3 % 3 + (t4 + r3) % 2) % 2 == 0;
            };
          default:
            throw "bad maskPattern:" + t3;
        }
      }, o2.getErrorCorrectPolynomial = function(t3) {
        for (var r3 = k([1], 0), e3 = 0; e3 < t3; e3 += 1) r3 = r3.multiply(k([1, C.gexp(e3)], 0));
        return r3;
      }, o2.getLengthInBits = function(t3, r3) {
        if (1 <= r3 && r3 < 10) switch (t3) {
          case a2:
            return 10;
          case u2:
            return 9;
          case f:
          case c:
            return 8;
          default:
            throw "mode:" + t3;
        }
        else if (r3 < 27) switch (t3) {
          case a2:
            return 12;
          case u2:
            return 11;
          case f:
            return 16;
          case c:
            return 10;
          default:
            throw "mode:" + t3;
        }
        else {
          if (!(r3 < 41)) throw "type:" + r3;
          switch (t3) {
            case a2:
              return 14;
            case u2:
              return 13;
            case f:
              return 16;
            case c:
              return 12;
            default:
              throw "mode:" + t3;
          }
        }
      }, o2.getLostPoint = function(t3) {
        for (var r3 = t3.getModuleCount(), e3 = 0, n3 = 0; n3 < r3; n3 += 1) for (var o3 = 0; o3 < r3; o3 += 1) {
          for (var i3 = 0, a3 = t3.isDark(n3, o3), u3 = -1; u3 <= 1; u3 += 1) if (!(n3 + u3 < 0 || r3 <= n3 + u3)) for (var f2 = -1; f2 <= 1; f2 += 1) o3 + f2 < 0 || r3 <= o3 + f2 || 0 == u3 && 0 == f2 || a3 == t3.isDark(n3 + u3, o3 + f2) && (i3 += 1);
          i3 > 5 && (e3 += 3 + i3 - 5);
        }
        for (n3 = 0; n3 < r3 - 1; n3 += 1) for (o3 = 0; o3 < r3 - 1; o3 += 1) {
          var c2 = 0;
          t3.isDark(n3, o3) && (c2 += 1), t3.isDark(n3 + 1, o3) && (c2 += 1), t3.isDark(n3, o3 + 1) && (c2 += 1), t3.isDark(n3 + 1, o3 + 1) && (c2 += 1), 0 != c2 && 4 != c2 || (e3 += 3);
        }
        for (n3 = 0; n3 < r3; n3 += 1) for (o3 = 0; o3 < r3 - 6; o3 += 1) t3.isDark(n3, o3) && !t3.isDark(n3, o3 + 1) && t3.isDark(n3, o3 + 2) && t3.isDark(n3, o3 + 3) && t3.isDark(n3, o3 + 4) && !t3.isDark(n3, o3 + 5) && t3.isDark(n3, o3 + 6) && (e3 += 40);
        for (o3 = 0; o3 < r3; o3 += 1) for (n3 = 0; n3 < r3 - 6; n3 += 1) t3.isDark(n3, o3) && !t3.isDark(n3 + 1, o3) && t3.isDark(n3 + 2, o3) && t3.isDark(n3 + 3, o3) && t3.isDark(n3 + 4, o3) && !t3.isDark(n3 + 5, o3) && t3.isDark(n3 + 6, o3) && (e3 += 40);
        var g2 = 0;
        for (o3 = 0; o3 < r3; o3 += 1) for (n3 = 0; n3 < r3; n3 += 1) t3.isDark(n3, o3) && (g2 += 1);
        return e3 += Math.abs(100 * g2 / r3 / r3 - 50) / 5 * 10;
      }, o2), C = (function() {
        for (var t3 = new Array(256), r3 = new Array(256), e3 = 0; e3 < 8; e3 += 1) t3[e3] = 1 << e3;
        for (e3 = 8; e3 < 256; e3 += 1) t3[e3] = t3[e3 - 4] ^ t3[e3 - 5] ^ t3[e3 - 6] ^ t3[e3 - 8];
        for (e3 = 0; e3 < 255; e3 += 1) r3[t3[e3]] = e3;
        var n3 = { glog: function(t4) {
          if (t4 < 1) throw "glog(" + t4 + ")";
          return r3[t4];
        }, gexp: function(r4) {
          for (; r4 < 0; ) r4 += 255;
          for (; r4 >= 256; ) r4 -= 255;
          return t3[r4];
        } };
        return n3;
      })();
      function k(t3, r3) {
        if (void 0 === t3.length) throw t3.length + "/" + r3;
        var e3 = (function() {
          for (var e4 = 0; e4 < t3.length && 0 == t3[e4]; ) e4 += 1;
          for (var n4 = new Array(t3.length - e4 + r3), o3 = 0; o3 < t3.length - e4; o3 += 1) n4[o3] = t3[o3 + e4];
          return n4;
        })(), n3 = { getAt: function(t4) {
          return e3[t4];
        }, getLength: function() {
          return e3.length;
        }, multiply: function(t4) {
          for (var r4 = new Array(n3.getLength() + t4.getLength() - 1), e4 = 0; e4 < n3.getLength(); e4 += 1) for (var o3 = 0; o3 < t4.getLength(); o3 += 1) r4[e4 + o3] ^= C.gexp(C.glog(n3.getAt(e4)) + C.glog(t4.getAt(o3)));
          return k(r4, 0);
        }, mod: function(t4) {
          if (n3.getLength() - t4.getLength() < 0) return n3;
          for (var r4 = C.glog(n3.getAt(0)) - C.glog(t4.getAt(0)), e4 = new Array(n3.getLength()), o3 = 0; o3 < n3.getLength(); o3 += 1) e4[o3] = n3.getAt(o3);
          for (o3 = 0; o3 < t4.getLength(); o3 += 1) e4[o3] ^= C.gexp(C.glog(t4.getAt(o3)) + r4);
          return k(e4, 0).mod(t4);
        } };
        return n3;
      }
      var A = (function() {
        var t3 = [[1, 26, 19], [1, 26, 16], [1, 26, 13], [1, 26, 9], [1, 44, 34], [1, 44, 28], [1, 44, 22], [1, 44, 16], [1, 70, 55], [1, 70, 44], [2, 35, 17], [2, 35, 13], [1, 100, 80], [2, 50, 32], [2, 50, 24], [4, 25, 9], [1, 134, 108], [2, 67, 43], [2, 33, 15, 2, 34, 16], [2, 33, 11, 2, 34, 12], [2, 86, 68], [4, 43, 27], [4, 43, 19], [4, 43, 15], [2, 98, 78], [4, 49, 31], [2, 32, 14, 4, 33, 15], [4, 39, 13, 1, 40, 14], [2, 121, 97], [2, 60, 38, 2, 61, 39], [4, 40, 18, 2, 41, 19], [4, 40, 14, 2, 41, 15], [2, 146, 116], [3, 58, 36, 2, 59, 37], [4, 36, 16, 4, 37, 17], [4, 36, 12, 4, 37, 13], [2, 86, 68, 2, 87, 69], [4, 69, 43, 1, 70, 44], [6, 43, 19, 2, 44, 20], [6, 43, 15, 2, 44, 16], [4, 101, 81], [1, 80, 50, 4, 81, 51], [4, 50, 22, 4, 51, 23], [3, 36, 12, 8, 37, 13], [2, 116, 92, 2, 117, 93], [6, 58, 36, 2, 59, 37], [4, 46, 20, 6, 47, 21], [7, 42, 14, 4, 43, 15], [4, 133, 107], [8, 59, 37, 1, 60, 38], [8, 44, 20, 4, 45, 21], [12, 33, 11, 4, 34, 12], [3, 145, 115, 1, 146, 116], [4, 64, 40, 5, 65, 41], [11, 36, 16, 5, 37, 17], [11, 36, 12, 5, 37, 13], [5, 109, 87, 1, 110, 88], [5, 65, 41, 5, 66, 42], [5, 54, 24, 7, 55, 25], [11, 36, 12, 7, 37, 13], [5, 122, 98, 1, 123, 99], [7, 73, 45, 3, 74, 46], [15, 43, 19, 2, 44, 20], [3, 45, 15, 13, 46, 16], [1, 135, 107, 5, 136, 108], [10, 74, 46, 1, 75, 47], [1, 50, 22, 15, 51, 23], [2, 42, 14, 17, 43, 15], [5, 150, 120, 1, 151, 121], [9, 69, 43, 4, 70, 44], [17, 50, 22, 1, 51, 23], [2, 42, 14, 19, 43, 15], [3, 141, 113, 4, 142, 114], [3, 70, 44, 11, 71, 45], [17, 47, 21, 4, 48, 22], [9, 39, 13, 16, 40, 14], [3, 135, 107, 5, 136, 108], [3, 67, 41, 13, 68, 42], [15, 54, 24, 5, 55, 25], [15, 43, 15, 10, 44, 16], [4, 144, 116, 4, 145, 117], [17, 68, 42], [17, 50, 22, 6, 51, 23], [19, 46, 16, 6, 47, 17], [2, 139, 111, 7, 140, 112], [17, 74, 46], [7, 54, 24, 16, 55, 25], [34, 37, 13], [4, 151, 121, 5, 152, 122], [4, 75, 47, 14, 76, 48], [11, 54, 24, 14, 55, 25], [16, 45, 15, 14, 46, 16], [6, 147, 117, 4, 148, 118], [6, 73, 45, 14, 74, 46], [11, 54, 24, 16, 55, 25], [30, 46, 16, 2, 47, 17], [8, 132, 106, 4, 133, 107], [8, 75, 47, 13, 76, 48], [7, 54, 24, 22, 55, 25], [22, 45, 15, 13, 46, 16], [10, 142, 114, 2, 143, 115], [19, 74, 46, 4, 75, 47], [28, 50, 22, 6, 51, 23], [33, 46, 16, 4, 47, 17], [8, 152, 122, 4, 153, 123], [22, 73, 45, 3, 74, 46], [8, 53, 23, 26, 54, 24], [12, 45, 15, 28, 46, 16], [3, 147, 117, 10, 148, 118], [3, 73, 45, 23, 74, 46], [4, 54, 24, 31, 55, 25], [11, 45, 15, 31, 46, 16], [7, 146, 116, 7, 147, 117], [21, 73, 45, 7, 74, 46], [1, 53, 23, 37, 54, 24], [19, 45, 15, 26, 46, 16], [5, 145, 115, 10, 146, 116], [19, 75, 47, 10, 76, 48], [15, 54, 24, 25, 55, 25], [23, 45, 15, 25, 46, 16], [13, 145, 115, 3, 146, 116], [2, 74, 46, 29, 75, 47], [42, 54, 24, 1, 55, 25], [23, 45, 15, 28, 46, 16], [17, 145, 115], [10, 74, 46, 23, 75, 47], [10, 54, 24, 35, 55, 25], [19, 45, 15, 35, 46, 16], [17, 145, 115, 1, 146, 116], [14, 74, 46, 21, 75, 47], [29, 54, 24, 19, 55, 25], [11, 45, 15, 46, 46, 16], [13, 145, 115, 6, 146, 116], [14, 74, 46, 23, 75, 47], [44, 54, 24, 7, 55, 25], [59, 46, 16, 1, 47, 17], [12, 151, 121, 7, 152, 122], [12, 75, 47, 26, 76, 48], [39, 54, 24, 14, 55, 25], [22, 45, 15, 41, 46, 16], [6, 151, 121, 14, 152, 122], [6, 75, 47, 34, 76, 48], [46, 54, 24, 10, 55, 25], [2, 45, 15, 64, 46, 16], [17, 152, 122, 4, 153, 123], [29, 74, 46, 14, 75, 47], [49, 54, 24, 10, 55, 25], [24, 45, 15, 46, 46, 16], [4, 152, 122, 18, 153, 123], [13, 74, 46, 32, 75, 47], [48, 54, 24, 14, 55, 25], [42, 45, 15, 32, 46, 16], [20, 147, 117, 4, 148, 118], [40, 75, 47, 7, 76, 48], [43, 54, 24, 22, 55, 25], [10, 45, 15, 67, 46, 16], [19, 148, 118, 6, 149, 119], [18, 75, 47, 31, 76, 48], [34, 54, 24, 34, 55, 25], [20, 45, 15, 61, 46, 16]], r3 = function(t4, r4) {
          var e4 = {};
          return e4.totalCount = t4, e4.dataCount = r4, e4;
        }, e3 = {};
        return e3.getRSBlocks = function(e4, n3) {
          var o3 = (function(r4, e5) {
            switch (e5) {
              case g.L:
                return t3[4 * (r4 - 1) + 0];
              case g.M:
                return t3[4 * (r4 - 1) + 1];
              case g.Q:
                return t3[4 * (r4 - 1) + 2];
              case g.H:
                return t3[4 * (r4 - 1) + 3];
              default:
                return;
            }
          })(e4, n3);
          if (void 0 === o3) throw "bad rs block @ typeNumber:" + e4 + "/errorCorrectionLevel:" + n3;
          for (var i3 = o3.length / 3, a3 = [], u3 = 0; u3 < i3; u3 += 1) for (var f2 = o3[3 * u3 + 0], c2 = o3[3 * u3 + 1], l2 = o3[3 * u3 + 2], h2 = 0; h2 < f2; h2 += 1) a3.push(r3(c2, l2));
          return a3;
        }, e3;
      })(), M = function() {
        var t3 = [], r3 = 0, e3 = { getBuffer: function() {
          return t3;
        }, getAt: function(r4) {
          var e4 = Math.floor(r4 / 8);
          return 1 == (t3[e4] >>> 7 - r4 % 8 & 1);
        }, put: function(t4, r4) {
          for (var n3 = 0; n3 < r4; n3 += 1) e3.putBit(1 == (t4 >>> r4 - n3 - 1 & 1));
        }, getLengthInBits: function() {
          return r3;
        }, putBit: function(e4) {
          var n3 = Math.floor(r3 / 8);
          t3.length <= n3 && t3.push(0), e4 && (t3[n3] |= 128 >>> r3 % 8), r3 += 1;
        } };
        return e3;
      }, b = function(t3) {
        var r3 = a2, e3 = t3, n3 = { getMode: function() {
          return r3;
        }, getLength: function(t4) {
          return e3.length;
        }, write: function(t4) {
          for (var r4 = e3, n4 = 0; n4 + 2 < r4.length; ) t4.put(o3(r4.substring(n4, n4 + 3)), 10), n4 += 3;
          n4 < r4.length && (r4.length - n4 == 1 ? t4.put(o3(r4.substring(n4, n4 + 1)), 4) : r4.length - n4 == 2 && t4.put(o3(r4.substring(n4, n4 + 2)), 7));
        } }, o3 = function(t4) {
          for (var r4 = 0, e4 = 0; e4 < t4.length; e4 += 1) r4 = 10 * r4 + i3(t4.charAt(e4));
          return r4;
        }, i3 = function(t4) {
          if ("0" <= t4 && t4 <= "9") return t4.charCodeAt(0) - "0".charCodeAt(0);
          throw "illegal char :" + t4;
        };
        return n3;
      }, x = function(t3) {
        var r3 = u2, e3 = t3, n3 = { getMode: function() {
          return r3;
        }, getLength: function(t4) {
          return e3.length;
        }, write: function(t4) {
          for (var r4 = e3, n4 = 0; n4 + 1 < r4.length; ) t4.put(45 * o3(r4.charAt(n4)) + o3(r4.charAt(n4 + 1)), 11), n4 += 2;
          n4 < r4.length && t4.put(o3(r4.charAt(n4)), 6);
        } }, o3 = function(t4) {
          if ("0" <= t4 && t4 <= "9") return t4.charCodeAt(0) - "0".charCodeAt(0);
          if ("A" <= t4 && t4 <= "Z") return t4.charCodeAt(0) - "A".charCodeAt(0) + 10;
          switch (t4) {
            case " ":
              return 36;
            case "$":
              return 37;
            case "%":
              return 38;
            case "*":
              return 39;
            case "+":
              return 40;
            case "-":
              return 41;
            case ".":
              return 42;
            case "/":
              return 43;
            case ":":
              return 44;
            default:
              throw "illegal char :" + t4;
          }
        };
        return n3;
      }, m = function(r3) {
        var e3 = f, n3 = t2.stringToBytes(r3), o3 = { getMode: function() {
          return e3;
        }, getLength: function(t3) {
          return n3.length;
        }, write: function(t3) {
          for (var r4 = 0; r4 < n3.length; r4 += 1) t3.put(n3[r4], 8);
        } };
        return o3;
      }, L = function(r3) {
        var e3 = c, n3 = t2.stringToBytesFuncs.SJIS;
        if (!n3) throw "sjis not supported.";
        !(function() {
          var t3 = n3("友");
          if (2 != t3.length || 38726 != (t3[0] << 8 | t3[1])) throw "sjis not supported.";
        })();
        var o3 = n3(r3), i3 = { getMode: function() {
          return e3;
        }, getLength: function(t3) {
          return ~~(o3.length / 2);
        }, write: function(t3) {
          for (var r4 = o3, e4 = 0; e4 + 1 < r4.length; ) {
            var n4 = (255 & r4[e4]) << 8 | 255 & r4[e4 + 1];
            if (33088 <= n4 && n4 <= 40956) n4 -= 33088;
            else {
              if (!(57408 <= n4 && n4 <= 60351)) throw "illegal char at " + (e4 + 1) + "/" + n4;
              n4 -= 49472;
            }
            n4 = 192 * (n4 >>> 8 & 255) + (255 & n4), t3.put(n4, 13), e4 += 2;
          }
          if (e4 < r4.length) throw "illegal char at " + (e4 + 1);
        } };
        return i3;
      }, D = function() {
        var t3 = [], r3 = { writeByte: function(r4) {
          t3.push(255 & r4);
        }, writeShort: function(t4) {
          r3.writeByte(t4), r3.writeByte(t4 >>> 8);
        }, writeBytes: function(t4, e3, n3) {
          e3 = e3 || 0, n3 = n3 || t4.length;
          for (var o3 = 0; o3 < n3; o3 += 1) r3.writeByte(t4[o3 + e3]);
        }, writeString: function(t4) {
          for (var e3 = 0; e3 < t4.length; e3 += 1) r3.writeByte(t4.charCodeAt(e3));
        }, toByteArray: function() {
          return t3;
        }, toString: function() {
          var r4 = "";
          r4 += "[";
          for (var e3 = 0; e3 < t3.length; e3 += 1) e3 > 0 && (r4 += ","), r4 += t3[e3];
          return r4 += "]";
        } };
        return r3;
      }, S = function(t3) {
        var r3 = t3, e3 = 0, n3 = 0, o3 = 0, i3 = { read: function() {
          for (; o3 < 8; ) {
            if (e3 >= r3.length) {
              if (0 == o3) return -1;
              throw "unexpected end of file./" + o3;
            }
            var t4 = r3.charAt(e3);
            if (e3 += 1, "=" == t4) return o3 = 0, -1;
            t4.match(/^\s$/) || (n3 = n3 << 6 | a3(t4.charCodeAt(0)), o3 += 6);
          }
          var i4 = n3 >>> o3 - 8 & 255;
          return o3 -= 8, i4;
        } }, a3 = function(t4) {
          if (65 <= t4 && t4 <= 90) return t4 - 65;
          if (97 <= t4 && t4 <= 122) return t4 - 97 + 26;
          if (48 <= t4 && t4 <= 57) return t4 - 48 + 52;
          if (43 == t4) return 62;
          if (47 == t4) return 63;
          throw "c:" + t4;
        };
        return i3;
      }, I = function(t3, r3, e3) {
        for (var n3 = (function(t4, r4) {
          var e4 = t4, n4 = r4, o4 = new Array(t4 * r4), i4 = { setPixel: function(t5, r5, n5) {
            o4[r5 * e4 + t5] = n5;
          }, write: function(t5) {
            t5.writeString("GIF87a"), t5.writeShort(e4), t5.writeShort(n4), t5.writeByte(128), t5.writeByte(0), t5.writeByte(0), t5.writeByte(0), t5.writeByte(0), t5.writeByte(0), t5.writeByte(255), t5.writeByte(255), t5.writeByte(255), t5.writeString(","), t5.writeShort(0), t5.writeShort(0), t5.writeShort(e4), t5.writeShort(n4), t5.writeByte(0);
            var r5 = a4(2);
            t5.writeByte(2);
            for (var o5 = 0; r5.length - o5 > 255; ) t5.writeByte(255), t5.writeBytes(r5, o5, 255), o5 += 255;
            t5.writeByte(r5.length - o5), t5.writeBytes(r5, o5, r5.length - o5), t5.writeByte(0), t5.writeString(";");
          } }, a4 = function(t5) {
            for (var r5 = 1 << t5, e5 = 1 + (1 << t5), n5 = t5 + 1, i5 = u4(), a5 = 0; a5 < r5; a5 += 1) i5.add(String.fromCharCode(a5));
            i5.add(String.fromCharCode(r5)), i5.add(String.fromCharCode(e5));
            var f3, c3, g2, l2 = D(), h2 = (f3 = l2, c3 = 0, g2 = 0, { write: function(t6, r6) {
              if (t6 >>> r6 != 0) throw "length over";
              for (; c3 + r6 >= 8; ) f3.writeByte(255 & (t6 << c3 | g2)), r6 -= 8 - c3, t6 >>>= 8 - c3, g2 = 0, c3 = 0;
              g2 |= t6 << c3, c3 += r6;
            }, flush: function() {
              c3 > 0 && f3.writeByte(g2);
            } });
            h2.write(r5, n5);
            var s2 = 0, v2 = String.fromCharCode(o4[s2]);
            for (s2 += 1; s2 < o4.length; ) {
              var d2 = String.fromCharCode(o4[s2]);
              s2 += 1, i5.contains(v2 + d2) ? v2 += d2 : (h2.write(i5.indexOf(v2), n5), i5.size() < 4095 && (i5.size() == 1 << n5 && (n5 += 1), i5.add(v2 + d2)), v2 = d2);
            }
            return h2.write(i5.indexOf(v2), n5), h2.write(e5, n5), h2.flush(), l2.toByteArray();
          }, u4 = function() {
            var t5 = {}, r5 = 0, e5 = { add: function(n5) {
              if (e5.contains(n5)) throw "dup key:" + n5;
              t5[n5] = r5, r5 += 1;
            }, size: function() {
              return r5;
            }, indexOf: function(r6) {
              return t5[r6];
            }, contains: function(r6) {
              return void 0 !== t5[r6];
            } };
            return e5;
          };
          return i4;
        })(t3, r3), o3 = 0; o3 < r3; o3 += 1) for (var i3 = 0; i3 < t3; i3 += 1) n3.setPixel(i3, o3, e3(i3, o3));
        var a3 = D();
        n3.write(a3);
        for (var u3 = (function() {
          var t4 = 0, r4 = 0, e4 = 0, n4 = "", o4 = {}, i4 = function(t5) {
            n4 += String.fromCharCode(a4(63 & t5));
          }, a4 = function(t5) {
            if (t5 < 0) ;
            else {
              if (t5 < 26) return 65 + t5;
              if (t5 < 52) return t5 - 26 + 97;
              if (t5 < 62) return t5 - 52 + 48;
              if (62 == t5) return 43;
              if (63 == t5) return 47;
            }
            throw "n:" + t5;
          };
          return o4.writeByte = function(n5) {
            for (t4 = t4 << 8 | 255 & n5, r4 += 8, e4 += 1; r4 >= 6; ) i4(t4 >>> r4 - 6), r4 -= 6;
          }, o4.flush = function() {
            if (r4 > 0 && (i4(t4 << 6 - r4), t4 = 0, r4 = 0), e4 % 3 != 0) for (var o5 = 3 - e4 % 3, a5 = 0; a5 < o5; a5 += 1) n4 += "=";
          }, o4.toString = function() {
            return n4;
          }, o4;
        })(), f2 = a3.toByteArray(), c2 = 0; c2 < f2.length; c2 += 1) u3.writeByte(f2[c2]);
        return u3.flush(), "data:image/gif;base64," + u3;
      };
      return t2;
    })();
    r.stringToBytesFuncs["UTF-8"] = function(t2) {
      return (function(t3) {
        for (var r2 = [], e2 = 0; e2 < t3.length; e2++) {
          var n2 = t3.charCodeAt(e2);
          n2 < 128 ? r2.push(n2) : n2 < 2048 ? r2.push(192 | n2 >> 6, 128 | 63 & n2) : n2 < 55296 || n2 >= 57344 ? r2.push(224 | n2 >> 12, 128 | n2 >> 6 & 63, 128 | 63 & n2) : (e2++, n2 = 65536 + ((1023 & n2) << 10 | 1023 & t3.charCodeAt(e2)), r2.push(240 | n2 >> 18, 128 | n2 >> 12 & 63, 128 | n2 >> 6 & 63, 128 | 63 & n2));
        }
        return r2;
      })(t2);
    };
    var e = r(0, "M");
    e.addData(t), e.make();
    for (var n = e.getModuleCount(), o = [], i = 0; i < n; i++) {
      for (var a = [], u = 0; u < n; u++) a.push(e.isDark(i, u) ? 1 : 0);
      o.push(a);
    }
    return o;
  }

  // src/png.js
  var PNG_SIGNATURE = [137, 80, 78, 71, 13, 10, 26, 10];
  var BASE64_TABLE = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  var CRC_TABLE = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
    CRC_TABLE[n] = c >>> 0;
  }
  function crc32(bytes) {
    let crc = 4294967295;
    for (let i = 0; i < bytes.length; i++) crc = CRC_TABLE[(crc ^ bytes[i]) & 255] ^ crc >>> 8;
    return (crc ^ 4294967295) >>> 0;
  }
  function adler32(bytes) {
    let a = 1;
    let b = 0;
    for (let i = 0; i < bytes.length; i++) {
      a = (a + bytes[i]) % 65521;
      b = (b + a) % 65521;
    }
    return (b << 16 | a) >>> 0;
  }
  function u32(value) {
    return [value >>> 24 & 255, value >>> 16 & 255, value >>> 8 & 255, value & 255];
  }
  function concat(parts) {
    let length = 0;
    for (let i = 0; i < parts.length; i++) length += parts[i].length;
    const out = new Uint8Array(length);
    let offset = 0;
    for (let i = 0; i < parts.length; i++) {
      out.set(parts[i], offset);
      offset += parts[i].length;
    }
    return out;
  }
  function pngChunk(type, data) {
    const typeBytes = [];
    for (let i = 0; i < type.length; i++) typeBytes.push(type.charCodeAt(i));
    const body = concat([new Uint8Array(typeBytes), data]);
    return concat([new Uint8Array(u32(data.length)), body, new Uint8Array(u32(crc32(body)))]);
  }
  function zlibStored(raw) {
    const parts = [new Uint8Array([120, 1])];
    let offset = 0;
    do {
      const length = Math.min(65535, raw.length - offset);
      const final = offset + length >= raw.length ? 1 : 0;
      const header = new Uint8Array([
        final,
        length & 255,
        length >>> 8 & 255,
        ~length & 255,
        ~length >>> 8 & 255
      ]);
      parts.push(header);
      parts.push(raw.subarray(offset, offset + length));
      offset += length;
    } while (offset < raw.length);
    const sum = adler32(raw);
    parts.push(new Uint8Array(u32(sum)));
    return concat(parts);
  }
  function base64Bytes(bytes) {
    let out = "";
    for (let i = 0; i < bytes.length; i += 3) {
      const a = bytes[i];
      const b = i + 1 < bytes.length ? bytes[i + 1] : 0;
      const c = i + 2 < bytes.length ? bytes[i + 2] : 0;
      const triple = a << 16 | b << 8 | c;
      out += BASE64_TABLE[triple >> 18 & 63];
      out += BASE64_TABLE[triple >> 12 & 63];
      out += i + 1 < bytes.length ? BASE64_TABLE[triple >> 6 & 63] : "=";
      out += i + 2 < bytes.length ? BASE64_TABLE[triple & 63] : "=";
    }
    return out;
  }
  function createQrPngDataUrl(text2, options) {
    const matrix = qrCreateMatrix(text2);
    const count = matrix.length;
    const quiet = options && options.quiet !== void 0 ? options.quiet : 4;
    const scale = options && options.scale ? options.scale : 6;
    const size = (count + quiet * 2) * scale;
    const raw = new Uint8Array(size * (size + 1));
    for (let y = 0; y < size; y++) {
      const rowStart = y * (size + 1);
      raw[rowStart] = 0;
      const moduleY = Math.floor(y / scale) - quiet;
      for (let x = 0; x < size; x++) {
        const moduleX = Math.floor(x / scale) - quiet;
        const dark = moduleY >= 0 && moduleY < count && moduleX >= 0 && moduleX < count && matrix[moduleY][moduleX] === 1;
        raw[rowStart + 1 + x] = dark ? 0 : 255;
      }
    }
    const ihdr = new Uint8Array([
      ...u32(size),
      ...u32(size),
      8,
      // bit depth
      0,
      // grayscale
      0,
      // compression
      0,
      // filter
      0
      // interlace
    ]);
    const png = concat([
      new Uint8Array(PNG_SIGNATURE),
      pngChunk("IHDR", ihdr),
      pngChunk("IDAT", zlibStored(raw)),
      pngChunk("IEND", new Uint8Array(0))
    ]);
    return "data:image/png;base64," + base64Bytes(png);
  }

  // src/md5.js
  var SHIFTS = [
    7,
    12,
    17,
    22,
    7,
    12,
    17,
    22,
    7,
    12,
    17,
    22,
    7,
    12,
    17,
    22,
    5,
    9,
    14,
    20,
    5,
    9,
    14,
    20,
    5,
    9,
    14,
    20,
    5,
    9,
    14,
    20,
    4,
    11,
    16,
    23,
    4,
    11,
    16,
    23,
    4,
    11,
    16,
    23,
    4,
    11,
    16,
    23,
    6,
    10,
    15,
    21,
    6,
    10,
    15,
    21,
    6,
    10,
    15,
    21,
    6,
    10,
    15,
    21
  ];
  var K = new Uint32Array(64);
  for (let i = 0; i < 64; i++) K[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296) >>> 0;
  function toBytes(input) {
    if (input instanceof Uint8Array) return input;
    return new TextEncoder().encode(String(input));
  }
  function toHex(value) {
    let out = "";
    for (let i = 0; i < 4; i++) {
      const byte = value >>> i * 8 & 255;
      out += (byte < 16 ? "0" : "") + byte.toString(16);
    }
    return out;
  }
  function md5(input) {
    const bytes = toBytes(input);
    const bitLength = bytes.length * 8;
    const paddedLength = (bytes.length + 8 >> 6) * 64 + 64;
    const buffer = new Uint8Array(paddedLength);
    buffer.set(bytes);
    buffer[bytes.length] = 128;
    const view = new DataView(buffer.buffer);
    view.setUint32(paddedLength - 8, bitLength >>> 0, true);
    view.setUint32(paddedLength - 4, Math.floor(bitLength / 4294967296) >>> 0, true);
    let a0 = 1732584193;
    let b0 = 4023233417;
    let c0 = 2562383102;
    let d0 = 271733878;
    const words = new Uint32Array(16);
    for (let offset = 0; offset < paddedLength; offset += 64) {
      for (let i = 0; i < 16; i++) words[i] = view.getUint32(offset + i * 4, true);
      let a = a0;
      let b = b0;
      let c = c0;
      let d = d0;
      for (let i = 0; i < 64; i++) {
        let f;
        let g;
        if (i < 16) {
          f = b & c | ~b & d;
          g = i;
        } else if (i < 32) {
          f = d & b | ~d & c;
          g = (5 * i + 1) % 16;
        } else if (i < 48) {
          f = b ^ c ^ d;
          g = (3 * i + 5) % 16;
        } else {
          f = c ^ (b | ~d);
          g = 7 * i % 16;
        }
        const sum = f + a + K[i] + words[g] >>> 0;
        const shifted = (sum << SHIFTS[i] | sum >>> 32 - SHIFTS[i]) >>> 0;
        a = d;
        d = c;
        c = b;
        b = b + shifted >>> 0;
      }
      a0 = a0 + a >>> 0;
      b0 = b0 + b >>> 0;
      c0 = c0 + c >>> 0;
      d0 = d0 + d >>> 0;
    }
    return toHex(a0) + toHex(b0) + toHex(c0) + toHex(d0);
  }

  // src/index.js
  var API = "https://bd-api.kuwo.cn";
  var LYRIC_HOST = "mlyric.kuwo.cn";
  var PROVIDER_ID = "bd";
  var STORAGE_SESSION = "bodian.session";
  var STORAGE_DEVICE = "bodian.device";
  var STORAGE_REPORT = "bodian.report";
  var LISTEN_CHECK_INTERVAL_MS = 3e4;
  var HISTORY_REPORT_AFTER_MS = 0;
  var MIN_REQUEST_GAP_MS = 420;
  var REQUEST_TIMEOUT_MS = 15e3;
  var MAX_RETRY = 3;
  var QUALITY_TARGET = {
    "128k": { f: "mp3", b: "128" },
    "192k": { f: "ogg", b: "192" },
    "320k": { f: "mp3", b: "320" },
    flac: { f: "flac", b: "2000" },
    flac24bit: { f: "flac", b: "2000" },
    hires: { f: "flac", b: "2000" },
    atmos: { f: "flac", b: "2000" },
    atmos_plus: { f: "flac", b: "2000" },
    master: { f: "flac", b: "2000" }
  };
  var QUALITY_ORDER = ["128k", "192k", "320k", "flac", "flac24bit", "hires", "atmos", "atmos_plus", "master"];
  var PLAYABLE_FORMATS = ["mp3", "ogg", "flac"];
  var DEFAULT_QUALITY = "320k";
  var RECOMMEND_CACHE_MS = 6e5;
  var RECOMMEND_RETRY_MS = 3e4;
  var RECOMMEND_ITEM_LIMIT = 12;
  var RECOMMEND_MODULE_LIMIT = 4;
  var RECOMMEND_MODULE_TYPES = [4, 3, 10];
  var B64_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  function utf8Encode(str2) {
    var out = [];
    for (var i = 0; i < str2.length; i++) {
      var c = str2.charCodeAt(i);
      if (c < 128) {
        out.push(c);
      } else if (c < 2048) {
        out.push(192 | c >> 6, 128 | c & 63);
      } else if (c >= 55296 && c <= 56319 && i + 1 < str2.length) {
        var c2 = str2.charCodeAt(++i);
        var cp = 65536 + (c - 55296 << 10) + (c2 - 56320);
        out.push(240 | cp >> 18, 128 | cp >> 12 & 63, 128 | cp >> 6 & 63, 128 | cp & 63);
      } else {
        out.push(224 | c >> 12, 128 | c >> 6 & 63, 128 | c & 63);
      }
    }
    return out;
  }
  function utf8Decode(bytes) {
    var s = "";
    for (var i = 0; i < bytes.length; ) {
      var b = bytes[i++];
      if (b < 128) {
        s += String.fromCharCode(b);
      } else if (b < 224) {
        s += String.fromCharCode((b & 31) << 6 | bytes[i++] & 63);
      } else if (b < 240) {
        s += String.fromCharCode((b & 15) << 12 | (bytes[i++] & 63) << 6 | bytes[i++] & 63);
      } else {
        var cp = (b & 7) << 18 | (bytes[i++] & 63) << 12 | (bytes[i++] & 63) << 6 | bytes[i++] & 63;
        var v = cp - 65536;
        s += String.fromCharCode(55296 + (v >> 10), 56320 + (v & 1023));
      }
    }
    return s;
  }
  function base64Encode(str2) {
    var bytes = utf8Encode(str2);
    var out = "";
    for (var i = 0; i < bytes.length; i += 3) {
      var b0 = bytes[i];
      var b1 = bytes[i + 1];
      var b2 = bytes[i + 2];
      out += B64_CHARS.charAt(b0 >> 2);
      out += B64_CHARS.charAt((b0 & 3) << 4 | (b1 === void 0 ? 0 : b1) >> 4);
      out += b1 === void 0 ? "=" : B64_CHARS.charAt((b1 & 15) << 2 | (b2 === void 0 ? 0 : b2) >> 6);
      out += b2 === void 0 ? "=" : B64_CHARS.charAt(b2 & 63);
    }
    return out;
  }
  function base64Decode(str2) {
    var clean = String(str2 || "").replace(/[^A-Za-z0-9+/=]/g, "");
    var out = [];
    for (var i = 0; i < clean.length; i += 4) {
      var c0 = B64_CHARS.indexOf(clean.charAt(i));
      var c1 = B64_CHARS.indexOf(clean.charAt(i + 1));
      if (c0 < 0 || c1 < 0) break;
      var ch2 = clean.charAt(i + 2);
      var ch3 = clean.charAt(i + 3);
      var c2 = ch2 === "=" || ch2 === "" ? -1 : B64_CHARS.indexOf(ch2);
      var c3 = ch3 === "=" || ch3 === "" ? -1 : B64_CHARS.indexOf(ch3);
      out.push(c0 << 2 | c1 >> 4);
      if (c2 >= 0) out.push((c1 & 15) << 4 | c2 >> 2);
      if (c3 >= 0) out.push((c2 & 3) << 6 | c3);
    }
    return utf8Decode(out);
  }
  function randomHex(len) {
    var s = "";
    for (var i = 0; i < len; i++) s += Math.floor(Math.random() * 16).toString(16);
    return s;
  }
  function sleep(ms) {
    return new Promise(function(resolve) {
      setTimeout(resolve, ms);
    });
  }
  function str(v) {
    return v === void 0 || v === null ? "" : String(v);
  }
  function num(v, fallback) {
    var n = Number(v);
    return isFinite(n) ? n : fallback === void 0 ? 0 : fallback;
  }
  function buildQuery(params) {
    var parts = [];
    for (var k in params) {
      if (!Object.prototype.hasOwnProperty.call(params, k)) continue;
      var v = params[k];
      if (v === void 0 || v === null) continue;
      parts.push(encodeURIComponent(k) + "=" + encodeURIComponent(String(v)));
    }
    return parts.join("&");
  }
  function deviceHeaders(devid) {
    var id = devid || "";
    return {
      "user-agent": "Dart/3.3 (dart:io)",
      "content-type": "application/json",
      plat: "win",
      ver: "1.1.7",
      channel: "W1",
      devid: id,
      qimei36: id
    };
  }
  function pickEnvelope(res) {
    if (res === void 0 || res === null) return null;
    var payload;
    if (res.data !== void 0) payload = res.data;
    else if (res.body !== void 0) payload = res.body;
    else payload = res;
    if (typeof payload === "string") {
      try {
        return JSON.parse(payload);
      } catch (e) {
        return { code: -1, msg: payload.slice(0, 200) };
      }
    }
    return payload;
  }
  function BodianClient(ctx, permissionKey) {
    var self = this;
    self.ctx = ctx;
    self.permissionKey = permissionKey;
    self._chain = Promise.resolve();
    self._lastAt = 0;
    function throttle() {
      var now = Date.now();
      var wait = self._lastAt + MIN_REQUEST_GAP_MS - now;
      if (wait <= 0) {
        self._lastAt = Date.now();
        return Promise.resolve();
      }
      return sleep(wait).then(function() {
        self._lastAt = Date.now();
      });
    }
    function enqueue(fn) {
      var run = self._chain.then(function() {
        return throttle().then(fn);
      });
      self._chain = run.then(
        function() {
        },
        function() {
        }
      );
      return run;
    }
    function once(options) {
      var url = options.url;
      if (options.query) {
        var qs = buildQuery(options.query);
        if (qs) url += (url.indexOf("?") >= 0 ? "&" : "?") + qs;
      }
      var headers = deviceHeaders(self.deviceId || (self.deviceId = randomHex(32)));
      if (options.headers) {
        for (var key in options.headers) {
          if (Object.prototype.hasOwnProperty.call(options.headers, key)) headers[key] = options.headers[key];
        }
      }
      var body;
      if (options.json !== void 0) {
        body = JSON.stringify(options.json);
        headers["content-type"] = "application/json";
      } else if (options.body !== void 0) {
        body = options.body;
      }
      var init = {
        method: options.method || "GET",
        operation: options.operation,
        permissionKey: self.permissionKey,
        timeoutMs: REQUEST_TIMEOUT_MS,
        headers,
        throwHttpErrors: false
      };
      if (body !== void 0) init.body = body;
      return Promise.resolve(self.ctx.http.request(Object.assign({ url }, init))).then(function(res) {
        return { status: res && res.status, envelope: pickEnvelope(res) };
      });
    }
    self.request = function(options) {
      return enqueue(function() {
        var attempt = 0;
        function go() {
          return once(options).then(function(out) {
            var env = out.envelope;
            if (env === null || out.status && out.status >= 500 || out.status === 400 || out.status === 429) {
              if (attempt < MAX_RETRY) {
                attempt++;
                return sleep(500 * Math.pow(2, attempt)).then(go);
              }
              throw makeError("NETWORK_ERROR", "波点音乐接口暂时不可用（HTTP " + (out.status || "未知") + "）");
            }
            if (env && env.code !== void 0 && Number(env.code) !== 200) {
              var code = Number(env.code);
              if (code === -1 && attempt < MAX_RETRY) {
                attempt++;
                return sleep(600 * Math.pow(2, attempt)).then(go);
              }
              var failure = makeError(codeToFault(code), str(env.msg) || "接口错误 " + code);
              failure.bodianCode = code;
              throw failure;
            }
            return env ? env.data : null;
          });
        }
        return go();
      });
    };
    self.get = function(path, query, operation, extraHeaders) {
      return self.request({
        url: API + path,
        method: "GET",
        query,
        operation,
        headers: extraHeaders
      });
    };
    self.postJson = function(path, query, json, operation, extraHeaders) {
      return self.request({
        url: API + path,
        method: "POST",
        query,
        json,
        operation,
        headers: extraHeaders
      });
    };
  }
  function makeError(code, message) {
    var err = new Error(message || code);
    err.fault = { code, message: message || code };
    return err;
  }
  function codeToFault(code) {
    if (code === 11027 || code === 11004 || code === 11002) return "AUTH_REQUIRED";
    if (code === 11003) return "UNSUPPORTED";
    if (code === 11008 || code === 11009) return "ENTITLEMENT_EXPIRED";
    if (code === -1) return "RATE_LIMITED";
    if (code === -404) return "NOT_FOUND";
    return "INTERNAL";
  }
  function toFault(error, fallbackMessage) {
    if (error && error.fault) return error.fault;
    var message = error && error.message || fallbackMessage || "波点音乐请求失败";
    return { code: "NETWORK_ERROR", message, retryable: true };
  }
  function Account(ctx, client) {
    this.ctx = ctx;
    this.client = client;
    this.session = null;
    this.deviceId = null;
    this._loaded = false;
    defineAccountMethods(this);
  }
  function defineAccountMethods(account) {
    account.load = function() {
      var self = account;
      var syncDevice = function() {
        if (!self.deviceId) self.deviceId = randomHex(32);
        self.client.deviceId = self.deviceId;
        return self.session;
      };
      if (self._loaded) return Promise.resolve(syncDevice());
      return Promise.resolve(self.ctx.storage.get(STORAGE_DEVICE)).then(function(device) {
        self.deviceId = device || randomHex(32);
        if (!device) return self.ctx.storage.set(STORAGE_DEVICE, self.deviceId);
      }).then(function() {
        return self.ctx.storage.get(STORAGE_SESSION);
      }).then(function(saved) {
        if (saved && saved.token && saved.uid) {
          self.session = { uid: str(saved.uid), token: str(saved.token), userInfo: saved.userInfo || {}, savedAt: saved.savedAt || 0 };
        }
        self._loaded = true;
        return syncDevice();
      }).catch(function() {
        self._loaded = true;
        return syncDevice();
      });
    };
    account.isSignedIn = function() {
      var self = account;
      return !!(self.session && self.session.token && self.session.uid && self.session.uid !== "-1");
    };
    account.credentials = function() {
      if (account.isSignedIn()) return { uid: account.session.uid, token: account.session.token };
      return { uid: "-1", token: "" };
    };
    account.require = function() {
      if (!account.isSignedIn()) {
        throw makeError("AUTH_REQUIRED", "请先登录波点音乐账号");
      }
      return account.session;
    };
    account.save = function(session) {
      account.session = session;
      return Promise.resolve(account.ctx.storage.set(STORAGE_SESSION, session)).then(function() {
        return session;
      });
    };
    account.clear = function() {
      account.session = null;
      return Promise.resolve(account.ctx.storage.delete(STORAGE_SESSION));
    };
    account.summary = function() {
      if (!account.isSignedIn()) {
        return { signedIn: false, displayName: "未登录波点音乐" };
      }
      var info = account.session.userInfo || {};
      var vip = num(info.isVip) > 0 || num(info.vipType) > 0;
      return {
        signedIn: true,
        displayName: str(info.nickname) || "波点用户 " + account.session.uid,
        avatarUrl: str(info.headImg) || str(info.pic) || str(info.headPic) || void 0,
        badge: vip ? str(info.vipName) || "VIP" : void 0
      };
    };
    return account;
  }
  function sendSmsCode(account, mobile, operation) {
    return account.client.get(
      "/api/ucenter/code/sendsms",
      { uid: "-1", token: "", type: 1, mobile },
      operation
    );
  }
  function loginByMobile(account, mobile, verifyCode, operation) {
    return account.client.postJson(
      "/api/ucenter/users/login",
      { uid: "-1", token: "" },
      { authType: 1, mobile, verifyCode },
      operation
    );
  }
  function qrCreateChallenge(account, operation) {
    return account.client.get("/api/ucenter/login/qrCode", { uid: "-1", token: "" }, operation);
  }
  function qrChallengeStatus(account, key, operation) {
    return account.client.get(
      "/api/ucenter/login/qrCodeStatus",
      { uid: "-1", token: "", qrCode: key },
      operation
    );
  }
  function loginByQrCode(account, key, operation) {
    return account.client.postJson(
      "/api/ucenter/users/login",
      { uid: "-1", token: "" },
      { authType: 10, qrCode: key },
      operation
    );
  }
  var QR_LOGIN_LANDING = "https://bodian-oia.kuwo.cn/bodian/download.html?pageName=login_pc&pt=3&id=";
  function searchMusic(account, keyword, page, limit, operation) {
    var cred = account.credentials();
    return account.client.get(
      "/api/search/music/list",
      {
        pn: Math.max(0, page - 1),
        rn: Math.max(1, Math.min(100, limit)),
        keyword,
        correct: 1,
        uid: cred.uid,
        token: cred.token
      },
      operation
    );
  }
  function fetchFond(account, operation) {
    var session = account.require();
    return account.client.get(
      "/api/service/playlist/fond",
      { userId: session.uid, uid: session.uid, token: session.token },
      operation
    );
  }
  function signBodianQuery(path, params, body) {
    var query = buildQuery(params);
    var seed = "kuwotest" + Array.from(query).filter(function(char) {
      return /[a-z0-9]/i.test(char);
    }).sort().join("");
    if (body) seed += md5(body + "kuwotest");
    return md5(seed + path);
  }
  function postSignedBodianJson(account, path, json, operation) {
    var session = account.require();
    var body = JSON.stringify(json);
    var query = {
      uid: session.uid,
      token: session.token,
      timestamp: String(Date.now())
    };
    query.sign = signBodianQuery(path, query, body);
    return account.client.request({
      url: API + path,
      method: "POST",
      query,
      body,
      operation,
      headers: { uid: session.uid, token: session.token }
    });
  }
  function fetchListenTask(account, operation) {
    var session = account.require();
    return account.client.get(
      "/api/advert/earning/h5/task/info",
      { taskType: "listen", uid: session.uid, token: session.token },
      operation
    );
  }
  function reportListenStage(account, stageId, operation) {
    var session = account.require();
    var path = "/api/advert/earning/app/listen/report";
    var query = {
      uid: session.uid,
      token: session.token,
      timestamp: String(Date.now()),
      id: String(stageId)
    };
    query.sign = signBodianQuery(path, query);
    return account.client.request({ url: API + path, method: "GET", query, operation });
  }
  function reportNowPlaying(account, musicId, status, operation) {
    var session = account.require();
    var id = num(musicId);
    if (!Number.isSafeInteger(id) || id <= 0) return Promise.reject(makeError("UNSUPPORTED", "歌曲 ID 无效"));
    var path = "/api/listen/music/change";
    var query = {
      uid: session.uid,
      token: session.token,
      timestamp: String(Date.now()),
      mid: String(id),
      status: String(status === void 0 ? 1 : status)
    };
    query.sign = signBodianQuery(path, query);
    return account.client.request({ url: API + path, method: "GET", query, operation });
  }
  function reportPlayHistory(account, musicId, operation) {
    var id = num(musicId);
    if (!Number.isSafeInteger(id) || id <= 0) {
      return Promise.reject(makeError("UNSUPPORTED", "歌曲 ID 无效"));
    }
    return postSignedBodianJson(
      account,
      "/api/playlist/history/add",
      { sourceType: 1, items: [{ sourceId: id }] },
      operation
    );
  }
  function fetchHistoryTracks(account, sourceType, page, size, operation) {
    var session = account.require();
    var path = "/api/playlist/history/page";
    var body = JSON.stringify({ sourceType, pn: page, rn: size });
    var query = {
      uid: session.uid,
      token: session.token,
      timestamp: String(Date.now()),
      sourceType: String(sourceType),
      pn: String(page),
      rn: String(size)
    };
    query.sign = signBodianQuery(path, query, body);
    return account.client.request({ url: API + path, method: "GET", query, body, operation });
  }
  function fetchPlayData(account, operation) {
    var session = account.require();
    var path = "/api/ucenter/playdata/user_data";
    var query = {
      uid: session.uid,
      token: session.token,
      timestamp: String(Date.now()),
      userId: session.uid
    };
    query.sign = signBodianQuery(path, query);
    return account.client.request({ url: API + path, method: "GET", query, operation });
  }
  function fetchPlayRanking(account, type, operation) {
    var session = account.require();
    var path = "/api/ucenter/playdata/play_ranking";
    var query = {
      uid: session.uid,
      token: session.token,
      timestamp: String(Date.now()),
      userId: session.uid,
      type: String(type || 2)
    };
    query.sign = signBodianQuery(path, query);
    return account.client.request({ url: API + path, method: "GET", query, operation });
  }
  function fetchUserPub(account, uid, operation) {
    var session = account.require();
    var path = "/api/ucenter/users/pub/" + encodeURIComponent(str(uid));
    return account.client.get(
      path,
      { uid: session.uid, token: session.token, fromUid: session.uid },
      operation
    );
  }
  function reportMusicRecord(account, item, operation) {
    var id = num(item && item.id);
    if (!Number.isSafeInteger(id) || id <= 0) {
      return Promise.reject(makeError("UNSUPPORTED", "歌曲 ID 无效"));
    }
    var operate = item && item.operate !== void 0 ? num(item.operate) : 0;
    return postSignedBodianJson(
      account,
      "/api/service/music/record",
      {
        musicList: [
          {
            id,
            src: str(item && item.src),
            currentDur: Math.max(0, Math.round(num(item && item.currentDur))),
            currentSpt: Math.max(0, Math.round(num(item && item.currentSpt))),
            pSrc: str(item && item.pSrc) || "推荐"
          }
        ],
        operate
      },
      operation
    );
  }
  function likeBodianSong(account, musicId, liked, operation, fondPlaylistId) {
    account.require();
    var id = num(musicId);
    if (!Number.isSafeInteger(id) || id <= 0) throw makeError("UNSUPPORTED", "歌曲 ID 无效");
    var ready = fondPlaylistId && Number.isSafeInteger(num(fondPlaylistId)) && num(fondPlaylistId) > 0 ? Promise.resolve(num(fondPlaylistId)) : fetchFond(account, operation).then(function(fond) {
      var playlistId = num(fond && fond.id);
      if (!Number.isSafeInteger(playlistId) || playlistId <= 0) {
        throw makeError("INTERNAL", "无法读取波点音乐「我喜欢」歌单");
      }
      return playlistId;
    });
    return ready.then(function(playlistId) {
      var path = liked ? "/api/service/playlist/music" : "/api/service/playlist/music/delete";
      return postSignedBodianJson(
        account,
        path,
        { playListId: playlistId, musicIdList: [id] },
        operation
      );
    });
  }
  function fetchMusicInfo(account, musicId, operation) {
    var cred = account.credentials();
    return account.client.get(
      "/api/service/music/info",
      { musicId, uid: cred.uid, token: cred.token },
      operation
    );
  }
  function mergeSongData(data, info) {
    var merged = {};
    var key;
    if (info && typeof info === "object") {
      for (key in info) {
        if (Object.prototype.hasOwnProperty.call(info, key)) merged[key] = info[key];
      }
    }
    if (data && typeof data === "object") {
      for (key in data) {
        if (!Object.prototype.hasOwnProperty.call(data, key)) continue;
        var value = data[key];
        if (value === void 0 || value === null || value === "") continue;
        if (Array.isArray(value) && !value.length) continue;
        merged[key] = value;
      }
    }
    return merged;
  }
  function ensureSongData(account, data, musicId, operation) {
    var source = data && typeof data === "object" ? data : {};
    var hasAudios = Array.isArray(source.audios) && source.audios.length > 0;
    if (hasAudios && str(source.fsig) && str(source.name)) return Promise.resolve(source);
    return fetchMusicInfo(account, musicId, operation).then(function(info) {
      return mergeSongData(source, info);
    }).catch(function() {
      return source;
    });
  }
  function fetchUserPlaylists(account, operation) {
    var session = account.require();
    return account.client.get(
      "/api/service/playlist/userCreate",
      { userId: session.uid, uid: session.uid, token: session.token, pn: 1, rn: 100 },
      operation
    );
  }
  function fetchCollect(account, type, operation) {
    var session = account.require();
    return account.client.get(
      "/api/service/collect/" + type + "/list",
      { userId: session.uid, uid: session.uid, token: session.token, pn: 1, rn: 100 },
      operation
    );
  }
  var COMMENT_MAX_MODULE_ID = 2147483647;
  var COMMENT_MAX_PAGE_SIZE = 30;
  var COMMENT_REPLY_EMBED_LIMIT = 2;
  function firstNonEmpty() {
    for (var i = 0; i < arguments.length; i++) {
      var value = str(arguments[i]);
      if (value) return value;
    }
    return "";
  }
  function commentModuleId(raw) {
    var text2 = str(raw).trim();
    if (!/^\d+$/.test(text2)) throw makeError("UNSUPPORTED", "歌曲 ID 无效，无法读取评论");
    var value = Number(text2);
    if (!isFinite(value) || value <= 0 || value > COMMENT_MAX_MODULE_ID) {
      throw makeError("UNSUPPORTED", "这首歌的音源暂不支持评论");
    }
    return value;
  }
  function commentSongModuleId(song) {
    var ref = song && song.pluginResource;
    var candidates = [ref && ref.id, ref && ref.data && ref.data.id, song && song.songmid, song && song.id];
    for (var i = 0; i < candidates.length; i++) {
      if (candidates[i] !== void 0 && candidates[i] !== null && candidates[i] !== "") {
        return commentModuleId(candidates[i]);
      }
    }
    throw makeError("UNSUPPORTED", "歌曲信息缺少 ID，无法读取评论");
  }
  function commentRequestHeaders() {
    return { plat: "android" };
  }
  function normalizeComment(dto) {
    var anonymous = num(dto && dto.anonymous) !== 0;
    var user = dto && dto.userInfo || {};
    return {
      id: num(dto && dto.id),
      uid: num(dto && dto.uid),
      nickname: anonymous ? "匿名听友" : firstNonEmpty(dto && dto.nickname, user.nickname, "听友"),
      avatar: anonymous ? "" : firstNonEmpty(dto && dto.headImg, user.headImg),
      content: str(dto && dto.content),
      image: firstNonEmpty(dto && dto.imgUrl),
      time: firstNonEmpty(dto && dto.publishTime, dto && dto.createTime),
      likeCount: Math.max(0, num(dto && dto.likeCount)),
      replyCount: Math.max(0, num(dto && dto.replyCount))
    };
  }
  function normalizeCommentPage(data) {
    var list = data && data.comment_list || [];
    var items = [];
    for (var i = 0; i < list.length; i++) {
      var item = normalizeComment(list[i]);
      if (item.id > 0) items.push(item);
    }
    return { items, total: Math.max(0, num(data && data.comment_total)) };
  }
  function fetchSongComments(account, musicId, sort, page, pageSize, operation) {
    var cred = account.credentials();
    var path = sort === "new" ? "/api/comments/v3/new" : "/api/comments/v3/hot";
    return account.client.get(
      path,
      {
        uid: cred.uid,
        token: cred.token,
        moduleType: 2,
        moduleId: musicId,
        pn: page,
        rn: pageSize
      },
      operation,
      commentRequestHeaders()
    ).then(normalizeCommentPage);
  }
  function fetchSongCommentReplies(account, musicId, parentId, operation) {
    return account.client.get(
      "/api/comments/v3/replies",
      { moduleType: 2, moduleId: musicId, parentId, pn: 1, rn: 30 },
      operation,
      commentRequestHeaders()
    ).then(normalizeCommentPage);
  }
  function toHostComment(item) {
    return {
      id: item.id,
      userId: String(item.uid || ""),
      userName: item.nickname,
      avatar: item.avatar,
      timeStr: item.time,
      text: item.content,
      images: item.image ? [item.image] : [],
      likedCount: item.likeCount,
      reply: []
    };
  }
  function toHostReply(item) {
    return {
      id: item.id,
      userId: String(item.uid || ""),
      userName: item.nickname,
      avatar: item.avatar,
      text: item.content
    };
  }
  function loadHostCommentPage(account, song, sort, page, pageSize, operation) {
    var musicId;
    try {
      musicId = commentSongModuleId(song);
    } catch (e) {
      return Promise.resolve({ comments: [], total: 0, maxPage: 0 });
    }
    var pn = Math.max(1, num(page, 1));
    var rn = Math.max(1, Math.min(COMMENT_MAX_PAGE_SIZE, num(pageSize, 20)));
    return fetchSongComments(account, musicId, sort, pn, rn, operation).then(function(pageData) {
      var comments = [];
      for (var i = 0; i < pageData.items.length; i++) comments.push(toHostComment(pageData.items[i]));
      var maxPage = pageData.total > 0 ? Math.ceil(pageData.total / rn) : comments.length ? 1 : 0;
      var result = { comments, total: pageData.total, maxPage };
      var targets = [];
      if (pn === 1) {
        for (var k = 0; k < pageData.items.length && targets.length < COMMENT_REPLY_EMBED_LIMIT; k++) {
          if (pageData.items[k].replyCount > 0) targets.push({ index: k, id: pageData.items[k].id });
        }
      }
      return targets.reduce(function(chain, target) {
        return chain.then(function() {
          return fetchSongCommentReplies(account, musicId, target.id, operation).then(function(replyData) {
            var replies = [];
            for (var r = 0; r < replyData.items.length; r++) replies.push(toHostReply(replyData.items[r]));
            result.comments[target.index].reply = replies;
          }).catch(function() {
          });
        });
      }, Promise.resolve()).then(function() {
        return result;
      });
    });
  }
  function fetchPlaylistTracks(account, playlistId, page, limit, operation, source) {
    var cred = account.credentials();
    return account.client.get(
      "/api/service/playlist/" + encodeURIComponent(playlistId) + "/musicList",
      {
        source: source === void 0 || source === null ? 5 : source,
        pn: Math.max(1, page),
        rn: Math.max(1, Math.min(100, limit)),
        uid: cred.uid,
        token: cred.token
      },
      operation
    );
  }
  function fetchPlaylistCategories(account, operation) {
    var cred = account.credentials();
    return account.client.get(
      "/api/service/category/list",
      { uid: cred.uid, token: cred.token },
      operation
    );
  }
  function fetchCategoryPlaylists(account, categoryId, page, limit, operation) {
    var cred = account.credentials();
    var id = str(categoryId);
    var hot = !id || id === "hot" || id === "全部" || id.toLowerCase() === "all";
    var path = hot ? "/api/service/category/playlist" : "/api/service/category/" + encodeURIComponent(id) + "/playlist";
    return account.client.get(
      path,
      {
        uid: cred.uid,
        token: cred.token,
        pn: Math.max(1, page),
        rn: Math.max(1, Math.min(100, limit))
      },
      operation
    );
  }
  function searchPlaylists(account, keyword, page, limit, operation) {
    var cred = account.credentials();
    return account.client.get(
      "/api/search/playlist/list",
      {
        uid: cred.uid,
        token: cred.token,
        keyword,
        pn: Math.max(0, page - 1),
        rn: Math.max(1, Math.min(100, limit))
      },
      operation
    );
  }
  function fetchChartTracks(account, bangId, page, limit, operation) {
    var cred = account.credentials();
    return account.client.get(
      "/api/service/bang/" + encodeURIComponent(bangId) + "/musics",
      {
        uid: cred.uid,
        token: cred.token,
        pn: Math.max(1, page),
        rn: Math.max(1, Math.min(100, limit))
      },
      operation
    );
  }
  function fetchHomeIndex(account, operation) {
    var cred = account.credentials();
    return account.client.get(
      "/api/service/home/index",
      { uid: cred.uid, token: cred.token },
      operation
    );
  }
  function fetchHomeModule(account, moduleId, operation) {
    var cred = account.credentials();
    return account.client.get(
      "/api/service/home/module",
      { moduleId, uid: cred.uid, token: cred.token },
      operation
    );
  }
  function fetchHotTopics(account, operation) {
    var cred = account.credentials();
    return account.client.get(
      "/api/search/topic/word/list",
      { uid: cred.uid, token: cred.token },
      operation
    );
  }
  function fetchRecommendSongs(account, operation) {
    var cred = account.credentials();
    return account.client.get(
      "/api/service/music/recommendList",
      {
        fg: 1,
        lock: 0,
        lastColdStartTime: Date.now() - 6e4,
        scrollNum: 3,
        resourceId: 0,
        recoMode: "normal",
        source: 0,
        sourceId: 0,
        totalNum: 6,
        uid: cred.uid,
        token: cred.token
      },
      operation
    );
  }
  function checkRight(account, musicId, freeSign, operation) {
    var cred = account.credentials();
    return account.client.get(
      "/api/play/music/v2/checkRight",
      { uid: cred.uid, token: cred.token, musicId, freeSign: freeSign || "" },
      operation
    );
  }
  function fetchAudioUrl(account, musicId, format, bitrate, freeSign, operation) {
    var cred = account.credentials();
    return account.client.get(
      "/api/play/music/v2/audioUrl",
      {
        uid: cred.uid,
        token: cred.token,
        devId: account.deviceId,
        musicId,
        format,
        br: bitrate + "k" + format,
        freeSign: freeSign || ""
      },
      operation,
      { token: cred.token, uid: cred.uid }
    );
  }
  function fetchLyric(account, songId, songName, artist, operation) {
    var cred = account.credentials();
    var payload = "type=lyric&req=2&lrcx=1&rid=" + songId + "&songname=" + str(songName) + "&artist=" + str(artist) + "&corp=kuwo&fromchannel=bodian";
    var query = {
      f: "bodian",
      q: base64Encode(payload),
      uid: cred.uid,
      token: cred.token
    };
    return account.client.request({
      url: "https://" + LYRIC_HOST + "/mobi.s?" + buildQuery(query),
      method: "GET",
      operation
    });
  }
  function songArtists(song) {
    if (song && Array.isArray(song.artists) && song.artists.length) {
      var names = [];
      for (var i = 0; i < song.artists.length; i++) {
        var a = song.artists[i];
        if (a && a.name) names.push(str(a.name));
      }
      if (names.length) return names;
    }
    return str(song && song.artist).split(/[&、,，/]/).map(function(s) {
      return s.trim();
    }).filter(Boolean);
  }
  function songAudios(song) {
    var out = [];
    if (song && Array.isArray(song.audios)) {
      for (var i = 0; i < song.audios.length; i++) {
        var a = song.audios[i];
        if (!a || a.format === void 0 || a.bitrate === void 0) continue;
        out.push({ b: str(a.bitrate), f: str(a.format), l: str(a.level) });
      }
    }
    return out;
  }
  function isKuwoImageUrl(url) {
    var m = /^https?:\/\/([^/?#:]+)/i.exec(str(url).trim());
    if (!m) return false;
    var host = m[1].toLowerCase();
    return host === "kuwo.cn" || /\.kuwo\.cn$/.test(host);
  }
  function normalizeCoverUrl(url) {
    var value = str(url).trim();
    if (!value) return "";
    if (!isKuwoImageUrl(value)) return value;
    value = value.replace(/(\/star\/albumcover\/)\d+(\/)/i, function(_match, head, tail) {
      return head + "800" + tail;
    });
    value = value.replace(/_(\d+)\.(jpe?g|png|webp)(\?[^#]*)?$/i, function(match, size, ext, query) {
      if (Number(size) >= 500) return match;
      return "_500." + ext + (query || "");
    });
    return value;
  }
  function songToEntity(pluginId, song) {
    var id = str(song.id !== void 0 ? song.id : song.rid);
    var name = str(song.name || song.songName);
    var artists = songArtists(song);
    var pic = normalizeCoverUrl(firstNonEmpty(song.albumPic, song.albumPic120, song.pic, song.artistPic));
    var durationSec = num(song.duration);
    var audios = songAudios(song);
    var data = {
      id,
      rid: str(song.musicRid) || "MUSIC_" + id,
      name,
      artist: artists.join("&"),
      album: str(song.album),
      albumId: str(song.albumId),
      duration: durationSec,
      pic,
      fsig: str(song.fsig),
      audios
    };
    var qualities = playableQualityNames(audios);
    return {
      ref: {
        pluginId,
        providerId: PROVIDER_ID,
        kind: "track",
        id,
        scope: "provider",
        data
      },
      title: name || "未知歌曲",
      subtitle: artists.join(" / "),
      durationMs: durationSec * 1e3,
      playable: true,
      capabilities: ["music.resolve@1", "music.lyrics@1"],
      metadata: {
        artists,
        album: { id: str(song.albumId), title: str(song.album) },
        artworkUrl: pic,
        durationMs: durationSec * 1e3,
        qualities
      },
      extensions: { artworkUrl: pic, musicRid: data.rid }
    };
  }
  function playlistToEntity(pluginId, item, fallbackKind) {
    var id = str(item.id !== void 0 ? item.id : item.playlistId);
    var name = str(item.name || item.title);
    var pic = normalizeCoverUrl(firstNonEmpty(item.pic, item.cover, item.albumPic));
    var count = num(item.musicCount !== void 0 ? item.musicCount : item.total);
    return {
      ref: {
        pluginId,
        providerId: PROVIDER_ID,
        kind: "playlist",
        id,
        data: {
          id,
          name,
          pic,
          trackCount: count,
          sourceType: num(item.sourceType, 5),
          author: str(item.creatorName),
          description: str(item.description)
        }
      },
      title: name || "未命名歌单",
      subtitle: count ? count + " 首" : num(item.playNum) ? num(item.playNum) + " 次播放" : str(item.creatorName),
      capabilities: ["music.list@1", "music.playlist@1", "music.playlist.tracks@1"],
      playlist: {
        trackCount: count,
        description: str(item.description),
        author: str(item.creatorName),
        artworkUrl: pic
      },
      extensions: { artworkUrl: pic, kind: fallbackKind || "playlist" }
    };
  }
  function playlistCategoryToEntity(pluginId, id, title, group, hot) {
    var extensions = { group: group || "分类" };
    if (hot) extensions.hot = true;
    return {
      ref: {
        pluginId,
        providerId: PROVIDER_ID,
        kind: "playlist-category",
        id: str(id)
      },
      title: title || "未命名分类",
      capabilities: ["music.playlist.list@1"],
      extensions
    };
  }
  function chartToEntity(pluginId, board) {
    var id = str(board && board.id);
    var name = str(board && board.name) || "未命名榜单";
    var pic = normalizeCoverUrl(str(board && board.pic));
    var pub = str(board && board.pub);
    return {
      ref: {
        pluginId,
        providerId: PROVIDER_ID,
        kind: "chart",
        id
      },
      title: name,
      subtitle: pub ? "更新于 " + pub : "",
      capabilities: ["music.chart.tracks@1"],
      chart: {
        artworkUrl: pic,
        updateFrequency: pub ? "更新于 " + pub : ""
      },
      extensions: { artworkUrl: pic, pub }
    };
  }
  function searchPlaylistToPlain(item) {
    return {
      id: item && (item.id !== void 0 ? item.id : item.playlistId),
      name: str(item && (item.name || item.title)),
      pic: str(item && (item.pic || item.cover)),
      musicCount: num(item && (item.musicnum !== void 0 ? item.musicnum : item.musicCount)),
      playNum: num(item && (item.playnum !== void 0 ? item.playnum : item.playNum)),
      creatorName: str(item && (item.creator_name || item.creatorName)),
      sourceType: num(item && (item.source !== void 0 ? item.source : item.sourceType), 5),
      description: str(item && item.hitcontent)
    };
  }
  function playableQualityNames(audios) {
    var names = [];
    function has(f, b) {
      for (var i = 0; i < audios.length; i++) {
        if (audios[i].f === f && audios[i].b === b) return true;
      }
      return false;
    }
    if (has("mp3", "128")) names.push("128k");
    if (has("ogg", "192") || has("ogg", "300")) names.push("192k");
    if (has("mp3", "320")) names.push("320k");
    if (has("flac", "2000")) names.push("flac");
    if (!names.length) names.push("128k");
    return names;
  }
  function isPlayableAudio(audio) {
    return PLAYABLE_FORMATS.indexOf(str(audio && audio.format).toLowerCase()) >= 0;
  }
  function trackSection(id, title, songs, limit, pluginId) {
    var items = [];
    var max = Math.min(songs.length, limit || RECOMMEND_ITEM_LIMIT);
    for (var i = 0; i < max; i++) {
      if (songs[i] && songs[i].id !== void 0) items.push(songToEntity(pluginId, songs[i]));
    }
    if (!items.length) return null;
    return {
      id,
      title,
      layout: "list",
      items,
      onPlay: "discover.play"
    };
  }
  function topicSection(id, title, topics, limit, pluginId) {
    var items = [];
    var max = Math.min(topics.length, limit || 12);
    for (var i = 0; i < max; i++) {
      var topic = topics[i];
      var playlistId = num(topic && (topic.playlistId !== void 0 ? topic.playlistId : topic.id));
      if (!Number.isSafeInteger(playlistId) || playlistId <= 0) continue;
      items.push(
        playlistToEntity(
          pluginId,
          {
            id: playlistId,
            name: str(topic.name),
            pic: str(topic.pic),
            description: str(topic.description),
            creatorName: "热门话题"
          },
          "topic"
        )
      );
    }
    if (!items.length) return null;
    return {
      id,
      title,
      layout: "grid",
      items,
      onOpen: "library.open"
    };
  }
  function groupSections(module, groups, moduleName, maxGroups, pluginId) {
    var sections = [];
    var max = Math.min(groups.length, maxGroups || 2);
    for (var i = 0; i < max; i++) {
      var group = groups[i];
      if (!group || !Array.isArray(group.songs) || !group.songs.length) continue;
      var title = moduleName;
      var groupTitle = str(group.title || group.name);
      if (groupTitle) title += " · " + groupTitle;
      var section = trackSection("reco-" + module.id + "-" + i, title, group.songs, RECOMMEND_ITEM_LIMIT, pluginId);
      if (section) sections.push(section);
    }
    return sections;
  }
  function moduleToSections(module, data, pluginId) {
    var sections = [];
    if (!data) return sections;
    var moduleName = str(data.moduleName || module.name) || "私人推荐";
    var type = num(data.type, num(module.type));
    if (type === 3 || type === 10) {
      var musicList = Array.isArray(data.musicList) ? data.musicList : [];
      var tracks = trackSection("reco-" + module.id, moduleName, musicList, RECOMMEND_ITEM_LIMIT, pluginId);
      if (tracks) sections.push(tracks);
      return sections;
    }
    if (type === 4 || type === 11) {
      var groups = Array.isArray(data.songList) ? data.songList : [];
      return groupSections(module, groups, moduleName, 2, pluginId);
    }
    return sections;
  }
  function trackRefToEntity(ref) {
    if (!ref || !ref.data) return null;
    var data = ref.data;
    var artists = str(data.artist).split("&").map(function(name) {
      return name.trim();
    }).filter(Boolean);
    var audios = Array.isArray(data.audios) ? data.audios : [];
    var durationSec = num(data.duration);
    var pic = normalizeCoverUrl(str(data.pic));
    return {
      ref,
      title: str(data.name) || "未知歌曲",
      subtitle: artists.join(" / "),
      durationMs: durationSec * 1e3,
      playable: true,
      capabilities: ["music.resolve@1", "music.lyrics@1"],
      metadata: {
        artists,
        album: { id: str(data.albumId), title: str(data.album) },
        artworkUrl: pic,
        durationMs: durationSec * 1e3,
        qualities: playableQualityNames(audios)
      },
      extensions: { artworkUrl: pic, musicRid: str(data.rid) }
    };
  }
  function pickQuality(audios, requested) {
    var target = QUALITY_TARGET[requested] || QUALITY_TARGET[DEFAULT_QUALITY];
    var playable = [];
    if (audios && audios.length) {
      for (var n = 0; n < audios.length; n++) {
        if (PLAYABLE_FORMATS.indexOf(audios[n].f) >= 0) playable.push(audios[n]);
      }
    }
    if (!playable.length) return target;
    for (var i = 0; i < playable.length; i++) {
      if (playable[i].f === target.f && playable[i].b === target.b) return { f: playable[i].f, b: playable[i].b };
    }
    var sameFormat = playable.filter(function(a) {
      return a.f === target.f;
    });
    if (sameFormat.length) {
      sameFormat.sort(function(a, b) {
        return num(b.b) - num(a.b);
      });
      var want = num(target.b);
      var best = null;
      for (var j = 0; j < sameFormat.length; j++) {
        if (num(sameFormat[j].b) <= want) {
          best = sameFormat[j];
          break;
        }
      }
      if (!best) best = sameFormat[sameFormat.length - 1];
      return { f: best.f, b: best.b };
    }
    var order = QUALITY_ORDER.indexOf(requested);
    if (order < 0) order = QUALITY_ORDER.indexOf(DEFAULT_QUALITY);
    for (var k = order; k >= 0; k--) {
      var t = QUALITY_TARGET[QUALITY_ORDER[k]];
      for (var m = 0; m < playable.length; m++) {
        if (playable[m].f === t.f && playable[m].b === t.b) return { f: t.f, b: t.b };
      }
    }
    var sorted = playable.slice().sort(function(a, b) {
      return num(b.b) - num(a.b);
    });
    return { f: sorted[0].f, b: sorted[0].b };
  }
  var LRC_META_LINE = /^\[([A-Za-z]+):(.*)\]$/;
  var LRC_STAMP = /\[(\d{1,3}):(\d{1,2})(?:[.:](\d{1,3}))?\]/;
  var LRC_STAMP_ALL = /\[(\d{1,3}):(\d{1,2})(?:[.:](\d{1,3}))?\]/g;
  var LRC_WORD_TAG = /<(-?\d+),(-?\d+)>/g;
  var LRC_TITLE_DASH = /\s+[-–—]\s+/;
  var LRC_CREDIT_LABELS = [
    "作曲",
    "作词",
    "作詞",
    "编曲",
    "編曲",
    "制作人",
    "製作人",
    "专辑",
    "專輯",
    "时间",
    "時間",
    "时长",
    "時長",
    "发行",
    "發行",
    "op",
    "sp",
    "词",
    "詞",
    "曲",
    "吉他",
    "贝斯",
    "貝斯",
    "录音",
    "錄音",
    "混音",
    "出品",
    "演唱",
    "和声",
    "和聲",
    "弦乐",
    "弦樂",
    "企划",
    "企劃",
    "录音室",
    "錄音室",
    "鼓",
    "弦乐部分",
    "弦樂部分"
  ];
  function lrcStampMs(min, sec, frac) {
    var ms = frac ? num((frac + "000").slice(0, 3)) : 0;
    return num(min) * 6e4 + num(sec) * 1e3 + ms;
  }
  var LRC_KANA = /[\u3040-\u30ff]/;
  var LRC_HAN = /[\u3400-\u4dbf\u4e00-\u9fff]/;
  var LRC_LATIN = /[A-Za-z]/;
  function lrcLooksChinese(text2) {
    return LRC_HAN.test(text2) && !LRC_KANA.test(text2) && !LRC_LATIN.test(text2);
  }
  function isLrcTitleLine(text2, title) {
    var m = LRC_TITLE_DASH.exec(text2);
    if (!m || m.index === 0) return false;
    var left = text2.slice(0, m.index).trim();
    if (!left) return false;
    if (!title) return left.length <= 40;
    var base = title.split(/\s*[（(]/)[0].trim();
    if (!base) return left.length <= 40;
    return left === base;
  }
  function parseLrc(text2, trackRef, durationMs) {
    var offsetMs = 0;
    var title = "";
    var rows = [];
    var raw = String(text2 || "").split(/\r?\n/);
    var i;
    for (i = 0; i < raw.length; i++) {
      var line = raw[i].trim();
      if (!line) continue;
      var meta = LRC_META_LINE.exec(line);
      if (meta) {
        var key = meta[1].toLowerCase();
        if (key === "offset") offsetMs = num(meta[2]);
        else if (key === "ti") title = meta[2].trim();
        continue;
      }
      var head = LRC_STAMP.exec(line);
      if (!head) continue;
      var body = line.replace(LRC_STAMP_ALL, "");
      var tags = [];
      var tag;
      LRC_WORD_TAG.lastIndex = 0;
      while (tag = LRC_WORD_TAG.exec(body)) tags.push([num(tag[1]), num(tag[2])]);
      var content = body.replace(LRC_WORD_TAG, "").trim();
      if (!content) continue;
      rows.push({
        startTimeMs: lrcStampMs(head[1], head[2], head[3]),
        text: content,
        // 逐字标记 <start,dur> 全部为 0 的时间轴，就是酷我给「译文行」打的标记。
        // （这些 <a,b> 的时间值本身不可用，只用来区分译文/原文，不输出 words。）
        zeroTagged: tags.length > 0 && tags.every(function(w) {
          return w[0] === 0 && w[1] === 0;
        })
      });
    }
    var kept = [];
    for (i = 0; i < rows.length; i++) {
      var row = rows[i];
      if (!kept.length && isLrcTitleLine(row.text, title)) continue;
      kept.push(row);
    }
    var groups = [];
    for (i = 0; i < kept.length; i++) {
      var last = groups.length ? groups[groups.length - 1] : null;
      if (last && last.startTimeMs === kept[i].startTimeMs) last.rows.push(kept[i]);
      else groups.push({ startTimeMs: kept[i].startTimeMs, rows: [kept[i]] });
    }
    var hasZeroTags = false;
    var hasRealTags = false;
    for (i = 0; i < kept.length; i++) {
      if (kept[i].zeroTagged) hasZeroTags = true;
      else hasRealTags = true;
    }
    var zeroConvention = hasZeroTags && hasRealTags;
    function isCreditContent(text3) {
      var m = /^([^：:]{1,16})\s*[：:]\s*\S/.exec(text3);
      if (!m) return false;
      var label = m[1].trim().toLowerCase();
      if (LRC_KANA.test(label)) return false;
      for (var li = 0; li < LRC_CREDIT_LABELS.length; li++) {
        if (label === LRC_CREDIT_LABELS[li]) return true;
      }
      return false;
    }
    var pairGroups = 0;
    var pairLangMatch = 0;
    for (i = 0; i < groups.length; i++) {
      if (groups[i].rows.length !== 2) continue;
      if (isCreditContent(groups[i].rows[0].text) || isCreditContent(groups[i].rows[1].text)) continue;
      pairGroups++;
      var first = groups[i].rows[0].text;
      var second = groups[i].rows[1].text;
      if (lrcLooksChinese(first) && !lrcLooksChinese(second)) pairLangMatch++;
    }
    var positionalPairing = !hasZeroTags && pairGroups >= 2 && pairLangMatch >= pairGroups * 0.8;
    function isOrphanTranslation(row2) {
      if (isCreditContent(row2.text)) return false;
      if (zeroConvention) return row2.zeroTagged;
      if (!positionalPairing) return false;
      if (!lrcLooksChinese(row2.text)) return false;
      return true;
    }
    var lines = [];
    for (i = 0; i < groups.length; i++) {
      var members = groups[i].rows;
      var translation = "";
      var originals = [];
      if (members.length === 1) {
        if (isCreditContent(members[0].text)) originals.push(members[0]);
        else if (isOrphanTranslation(members[0])) translation = members[0].text;
        else originals.push(members[0]);
      } else {
        var zeroRows = [];
        var plainRows = [];
        for (var k = 0; k < members.length; k++) {
          if (members[k].zeroTagged && zeroConvention) zeroRows.push(members[k]);
          else plainRows.push(members[k]);
        }
        if (zeroRows.length && plainRows.length) {
          translation = zeroRows[0].text;
          originals = plainRows;
        } else if (positionalPairing && members.length === 2) {
          translation = members[0].text;
          originals.push(members[1]);
        } else {
          originals = members;
        }
      }
      if (translation) {
        for (var ti = lines.length - 1; ti >= 0; ti--) {
          if (isCreditContent(lines[ti].text)) continue;
          if (!lines[ti].translation && translation !== lines[ti].text) lines[ti].translation = translation;
          translation = "";
          break;
        }
      }
      for (var oi = 0; oi < originals.length; oi++) {
        lines.push({ startTimeMs: originals[oi].startTimeMs, text: originals[oi].text });
      }
    }
    lines.sort(function(a, b) {
      return a.startTimeMs - b.startTimeMs;
    });
    var total = num(durationMs);
    for (i = 0; i < lines.length; i++) {
      var end = i < lines.length - 1 ? lines[i + 1].startTimeMs : total;
      if (!(end > lines[i].startTimeMs)) end = lines[i].startTimeMs + (i < lines.length - 1 ? 0 : 5e3);
      if (!(end > lines[i].startTimeMs)) end = lines[i].startTimeMs + 1e3;
      lines[i].endTimeMs = end;
    }
    return {
      format: "crlyric",
      version: 1,
      track: trackRef,
      offsetMs,
      lines
    };
  }
  function activate(ctx) {
    var client = new BodianClient(ctx, "network");
    var account = new Account(ctx, client);
    var discover = {
      sections: [],
      updatedAt: 0,
      attemptedAt: 0,
      loading: false,
      error: "",
      pending: null
    };
    var chartCache = {
      items: [],
      updatedAt: 0,
      pending: null
    };
    var radio = {
      active: false,
      ids: {},
      seen: {},
      order: [],
      prevId: "",
      pending: false,
      disposers: [],
      batches: 0,
      /** 本次电台的开始时间（毫秒），0 表示未开始过。 */
      startedAt: 0,
      /** 本轮第一首歌的标题 / 歌手，供界面显示「在放什么」。 */
      title: "",
      artist: "",
      /**
       * 最近一次结束的原因：
       * user（已还原）/ user-partial（播放列表没还原）/ user-mode-partial（播放列表已还原但播放模式没恢复）/
       * user-keep（只停不还原）/ switch / logout / login / unload / restart。
       */
      reason: "",
      /**
       * 开启电台前的播放现场快照（队列 + 当前曲 + 播放模式）。
       * 只有「用户主动退出」才会用它恢复；被动停止（切歌、登出、卸载）不覆盖用户的新队列。
       */
      restore: null
    };
    function publish() {
      return Promise.resolve();
    }
    var viewTheme = "";
    function pushRecommendState(payload) {
      if (!ctx.ui || !ctx.ui.views || typeof ctx.ui.views.setState !== "function") return;
      if (viewTheme && !payload.theme) payload.theme = viewTheme;
      try {
        Promise.resolve(ctx.ui.views.setState("recommend", payload)).catch(function() {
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
    var radioPublishedActive = false;
    var radioRestarting = false;
    function publishRadio() {
      pushRecommendState({ radio: radioSnapshot() });
      if (!radioRestarting && radio.active !== radioPublishedActive) {
        radioPublishedActive = radio.active;
        publishDiscover();
      }
      return Promise.resolve();
    }
    function publishDiscover() {
      if (!ctx.ui) return Promise.resolve();
      var payload = { radio: radioSnapshot() };
      if (viewTheme) payload.theme = viewTheme;
      try {
        var publish2 = typeof ctx.ui.setState === "function" ? function() {
          return ctx.ui.setState("discover", payload);
        } : ctx.ui.views && typeof ctx.ui.views.setState === "function" ? function() {
          return ctx.ui.views.setState("discover", payload);
        } : null;
        if (publish2) Promise.resolve(publish2()).catch(function() {
        });
      } catch (error) {
      }
      return Promise.resolve();
    }
    function loadDiscoverData(operation) {
      return fetchHomeIndex(account, operation).then(function(data) {
        var list = data && data.moduleList || [];
        var picked = [];
        for (var i = 0; i < list.length && picked.length < RECOMMEND_MODULE_LIMIT; i++) {
          if (RECOMMEND_MODULE_TYPES.indexOf(num(list[i].type)) >= 0) picked.push(list[i]);
        }
        var sections = [];
        function appendHotTopics(current) {
          return fetchHotTopics(account, operation).then(function(data2) {
            var topics = data2 && data2.hotTopic || [];
            var section = topicSection("discover-topics", "热门话题", topics, 12, ctx.plugin.id);
            if (section) current.push(section);
            return current;
          }).catch(function(error) {
            ctx.log.warn("波点热门话题加载失败，已跳过", {
              message: error && error.message || ""
            });
            return current;
          });
        }
        if (!picked.length) return appendHotTopics(sections);
        function next(index) {
          if (index >= picked.length) return Promise.resolve(sections);
          var module = picked[index];
          return fetchHomeModule(account, module.id, operation).then(function(moduleData) {
            var part = moduleToSections(module, moduleData, ctx.plugin.id);
            for (var k = 0; k < part.length; k++) sections.push(part[k]);
          }).catch(function(error) {
            ctx.log.warn("波点发现模块加载失败，已跳过", {
              moduleId: module.id,
              type: module.type,
              message: error && error.message || ""
            });
          }).then(function() {
            return next(index + 1);
          });
        }
        return next(0).then(appendHotTopics);
      });
    }
    function invalidateDiscover() {
      discover.sections = [];
      discover.updatedAt = 0;
      discover.attemptedAt = 0;
      discover.error = "";
    }
    function ensureDiscover(operation, force) {
      if (discover.pending) return discover.pending;
      if (!force && discover.sections.length && Date.now() - discover.updatedAt < RECOMMEND_CACHE_MS) {
        return Promise.resolve(discover.sections);
      }
      if (!force && !discover.sections.length && discover.attemptedAt && Date.now() - discover.attemptedAt < RECOMMEND_RETRY_MS) {
        return Promise.resolve(discover.sections);
      }
      discover.attemptedAt = Date.now();
      discover.loading = true;
      discover.error = "";
      var task = loadDiscoverData(operation).then(function(sections) {
        discover.sections = sections;
        discover.updatedAt = Date.now();
        discover.loading = false;
        if (!sections.length) discover.error = "波点音乐暂时没有返回发现内容";
        return publishDiscover().then(function() {
          return sections;
        });
      }).catch(function(error) {
        discover.loading = false;
        discover.error = error && error.message || "发现内容加载失败";
        return publishDiscover().then(function() {
          return discover.sections;
        });
      });
      discover.pending = task.then(function(sections) {
        discover.pending = null;
        return sections;
      });
      return discover.pending;
    }
    function buildDiscoverPage() {
      var summary = account.summary();
      var actions = [
        radio.active ? { label: "退出私人推荐", action: "recommend.stop", primary: true } : { label: "私人推荐", action: "recommend.start", primary: true },
        { label: "换一批", action: "discover.refresh" }
      ];
      var description;
      var radioNote = radio.active ? "私人推荐进行中 · 共 " + radio.order.length + " 首 · 第 " + Math.max(1, radio.batches) + " 批，点「退出私人推荐」还原原来的播放列表" : "";
      if (discover.error && !discover.sections.length) description = discover.error;
      else if (radioNote) description = radioNote;
      else if (!discover.sections.length && discover.loading) description = "正在为你准备今日推荐…";
      else if (!discover.sections.length) description = "暂时没有发现内容，点「换一批」再试试";
      else if (summary.signedIn) {
        description = summary.displayName + " · 每日推荐 · 点歌曲会从该首开始播放，点歌单进入原生详情";
      } else {
        description = "未登录 · 当前为公开推荐；登录后会按你的口味生成每日推荐";
      }
      return {
        type: "page",
        title: "波点发现",
        description,
        actions,
        sections: discover.sections
      };
    }
    function radioCall() {
      var signal;
      if (typeof AbortController === "function") {
        signal = new AbortController().signal;
      } else {
        signal = {
          aborted: false,
          throwIfAborted: function() {
          },
          addEventListener: function() {
          },
          removeEventListener: function() {
          }
        };
      }
      return {
        permissionKey: "playback",
        operation: {
          id: "bodian-radio-" + Date.now().toString(36) + "-" + Math.floor(Math.random() * 1e6).toString(36),
          deadlineAt: Date.now() + 36e5,
          signal
        }
      };
    }
    function radioEventCall() {
      var call = radioCall();
      call.permissionKey = "playback-read";
      return call;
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
      for (var i = 0; i < radio.disposers.length; i++) {
        try {
          radio.disposers[i]();
        } catch (e) {
        }
      }
      radio.disposers = [];
    }
    function captureRadioRestore(operation) {
      var snapshot = {
        items: [],
        currentIndex: 0,
        playingRef: null,
        positionMs: 0,
        status: "idle",
        repeat: "off",
        shuffle: false
      };
      var call = { permissionKey: "playback-read", operation };
      var readQueue = ctx.queue && typeof ctx.queue.get === "function" ? Promise.resolve(ctx.queue.get(call)).then(
        function(state) {
          if (state && Array.isArray(state.items)) {
            snapshot.items = state.items;
            snapshot.currentIndex = num(state.currentIndex, 0);
          }
        },
        function(error) {
          ctx.log.warn("读取当前播放队列失败，退出电台后无法还原队列", {
            message: error && error.message || ""
          });
        }
      ) : Promise.resolve();
      return readQueue.then(function() {
        if (!ctx.player || typeof ctx.player.getState !== "function") return snapshot;
        return Promise.resolve(ctx.player.getState(call)).then(
          function(state) {
            if (!state) return snapshot;
            snapshot.status = str(state.status) || "idle";
            snapshot.positionMs = num(state.positionMs, 0);
            snapshot.playingRef = state.track && state.track.ref ? state.track.ref : null;
            snapshot.repeat = state.repeat === "one" || state.repeat === "all" ? state.repeat : "off";
            snapshot.shuffle = !!state.shuffle;
            return snapshot;
          },
          function() {
            return snapshot;
          }
        );
      });
    }
    var RADIO_QUEUE_CHUNK = 1e3;
    function snapshotPlaybackMode(snapshot) {
      if (!snapshot) return null;
      var mode = {};
      if (snapshot.repeat) mode.repeat = snapshot.repeat;
      if (typeof snapshot.shuffle === "boolean") mode.shuffle = snapshot.shuffle;
      if (!mode.repeat && typeof mode.shuffle !== "boolean") return null;
      return mode;
    }
    function setPlaybackMode(mode, call) {
      if (!mode || !ctx.player || typeof ctx.player.setMode !== "function") return Promise.resolve(false);
      return Promise.resolve(ctx.player.setMode(mode, call)).then(
        function() {
          return true;
        },
        function(error) {
          ctx.log.warn("还原播放模式失败", { message: error && error.message || "" });
          return false;
        }
      );
    }
    function readPlaybackMode(mode, call) {
      if (!mode || !ctx.player || typeof ctx.player.getState !== "function") return Promise.resolve(null);
      var readCall = { permissionKey: "playback-read", operation: call.operation };
      return Promise.resolve(ctx.player.getState(readCall)).then(
        function(state) {
          if (!state) return null;
          if (mode.repeat && state.repeat !== mode.repeat) return false;
          if (typeof mode.shuffle === "boolean" && !!state.shuffle !== mode.shuffle) return false;
          return true;
        },
        function() {
          return null;
        }
      );
    }
    function applyPlaybackMode(mode, call) {
      if (!mode) return Promise.resolve(false);
      return setPlaybackMode(mode, call).then(function(applied) {
        return readPlaybackMode(mode, call).then(function(ok) {
          if (ok === true) return true;
          if (ok !== false) return applied !== false;
          return setPlaybackMode(mode, call).then(function(reapplied) {
            return readPlaybackMode(mode, call).then(function(again) {
              var accepted = again === null ? reapplied : again;
              if (!accepted) {
                ctx.log.warn("还原播放模式后回读仍不一致，宿主可能不支持该模式", {
                  repeat: str(mode.repeat),
                  shuffle: !!mode.shuffle
                });
              }
              return accepted;
            });
          });
        });
      });
    }
    function restoreRadioModeOnly(snapshot) {
      var mode = snapshotPlaybackMode(snapshot);
      if (!mode) return Promise.resolve(false);
      return applyPlaybackMode(mode, radioCall());
    }
    function restoreQueueItems(items, call) {
      var chain = Promise.resolve();
      for (var offset = 0; offset < items.length; offset += RADIO_QUEUE_CHUNK) {
        ;
        (function(index, first) {
          var chunk = items.slice(index, index + RADIO_QUEUE_CHUNK);
          chain = chain.then(function() {
            return first ? ctx.queue.replace(chunk, call) : ctx.queue.append(chunk, call);
          });
        })(offset, offset === 0);
      }
      return chain;
    }
    function restoreRadioQueue(snapshot) {
      if (!snapshot) return Promise.resolve({ queueRestored: false, modeRestored: false });
      var call = radioCall();
      var items = Array.isArray(snapshot.items) ? snapshot.items : [];
      var queueRestored = false;
      var mode = snapshotPlaybackMode(snapshot);
      var chain = Promise.resolve();
      if (items.length) {
        chain = restoreQueueItems(items, call).then(
          function() {
            queueRestored = true;
          },
          function(error) {
            ctx.log.warn("还原播放队列失败", {
              message: error && error.message || "",
              tracks: items.length
            });
          }
        );
      } else {
        ctx.log.info("开启电台前播放列表为空，退出后不再清空电台留下的歌曲");
      }
      return chain.then(function() {
        return mode ? setPlaybackMode(mode, call) : false;
      }).then(function(applied) {
        if (!snapshot.playingRef || !ctx.player || typeof ctx.player.play !== "function") return applied;
        return Promise.resolve(ctx.player.play(snapshot.playingRef, call)).then(function() {
          if (snapshot.positionMs > 1e3 && typeof ctx.player.seek === "function") {
            return ctx.player.seek(snapshot.positionMs, call);
          }
          return null;
        }).then(function() {
          if (snapshot.status !== "playing" && typeof ctx.player.pause === "function") {
            return ctx.player.pause(call);
          }
          return null;
        }).catch(function(error) {
          ctx.log.warn("还原原来播放的歌曲失败", { message: error && error.message || "" });
        }).then(function() {
          return applied;
        });
      }).then(function(applied) {
        if (!mode) return { queueRestored, modeRestored: false };
        return readPlaybackMode(mode, call).then(function(ok) {
          if (ok === true) return { queueRestored, modeRestored: true };
          if (ok === null) return { queueRestored, modeRestored: applied !== false };
          return applyPlaybackMode(mode, call).then(function(restored) {
            return { queueRestored, modeRestored: restored };
          });
        });
      });
    }
    function stopRadio(reason, restore) {
      var wasActive = !!radio.active;
      var snapshot = radio.restore;
      resetRadio();
      if (wasActive) radio.reason = str(reason) || "stop";
      radio.restore = null;
      if (!wasActive || !snapshot) {
        return publishRadio().then(function() {
          return { restored: false, queueRestored: false, modeRestored: false };
        });
      }
      if (!restore) {
        if (str(reason) === "restart") {
          return publishRadio().then(function() {
            return { restored: false, queueRestored: false, modeRestored: false };
          });
        }
        return restoreRadioModeOnly(snapshot).then(
          function(modeRestored) {
            return publishRadio().then(function() {
              return { restored: false, queueRestored: false, modeRestored: !!modeRestored };
            });
          },
          function() {
            return publishRadio().then(function() {
              return { restored: false, queueRestored: false, modeRestored: false };
            });
          }
        );
      }
      return restoreRadioQueue(snapshot).then(function(result) {
        return publishRadio().then(function() {
          return {
            restored: !!result.queueRestored,
            queueRestored: !!result.queueRestored,
            modeRestored: !!result.modeRestored
          };
        });
      });
    }
    function radioKey(ref) {
      return ref && ref.providerId === PROVIDER_ID && ref.id ? PROVIDER_ID + ":" + str(ref.id) : "";
    }
    function fetchRadioEntities(operation, retried) {
      return fetchRecommendSongs(account, operation).then(function(data) {
        var list = data && data.musicList || [];
        var entities = [];
        for (var i = 0; i < list.length; i++) {
          var entity = songToEntity(ctx.plugin.id, list[i]);
          var key = radioKey(entity.ref);
          if (!key) continue;
          if (radio.seen[key]) continue;
          radio.seen[key] = true;
          entities.push(entity);
        }
        if (!entities.length && !retried && list.length) {
          radio.seen = {};
          return fetchRadioEntities(operation, true);
        }
        return entities;
      });
    }
    function applySequentialMode(call) {
      if (!ctx.player || typeof ctx.player.setMode !== "function") return Promise.resolve();
      return Promise.resolve(ctx.player.setMode({ repeat: "off", shuffle: false }, call)).catch(function(error) {
        ctx.log.warn("切换顺序播放失败", { message: error && error.message || "" });
      });
    }
    function appendRadioBatch() {
      if (!radio.active || radio.pending) return;
      radio.pending = true;
      var call = radioCall();
      fetchRadioEntities(call.operation, false).then(function(entities) {
        if (!entities.length) throw makeError("NOT_FOUND", "波点音乐没有返回新的推荐歌曲");
        for (var i = 0; i < entities.length; i++) {
          var key = radioKey(entities[i].ref);
          radio.ids[key] = true;
          radio.order.push(key);
        }
        radio.batches += 1;
        return ctx.queue.append(entities, call);
      }).catch(function(error) {
        ctx.log.warn("私人推荐追加下一批失败，稍后会重试", { message: error && error.message || "" });
      }).then(function() {
        radio.pending = false;
        return publishRadio();
      });
    }
    function onRadioPlayerChanged(playerState) {
      if (!radio.active || !playerState) return;
      var track = playerState.track;
      var ref = track && track.ref ? track.ref : null;
      var key = ref ? radioKey(ref) : "";
      var mine = !!(key && radio.ids[key]);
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
        ctx.log.info("宿主未连接播放事件，私人推荐只会播放首批歌曲");
        return;
      }
      try {
        radio.disposers.push(
          ctx.events.on(
            "player.changed",
            function(playerState) {
              onRadioPlayerChanged(playerState);
            },
            radioEventCall()
          )
        );
      } catch (error) {
        ctx.log.warn("私人推荐无法订阅播放心跳，仅播放首批歌曲", { message: error && error.message || "" });
        showToast("私人推荐续播需要「播放状态读取」权限，请到插件权限中开启", "warning");
      }
    }
    function startRadio(operation) {
      return Promise.resolve(account.load()).then(function() {
        if (!ctx.queue || !ctx.player) {
          throw makeError("UNSUPPORTED", "当前环境不支持播放队列控制");
        }
        var reuse = !!radio.active;
        var keepRestore = radio.restore || null;
        var hasKeep = !!keepRestore;
        radioRestarting = reuse;
        var before = reuse || hasKeep ? Promise.resolve(null) : captureRadioRestore(operation);
        return before.then(function(snapshot) {
          return stopRadio("restart", false).then(function() {
            radio.restore = hasKeep ? keepRestore : snapshot;
          });
        }).then(function() {
          return fillRadioQueue(operation);
        });
      }).then(function(result) {
        radioRestarting = false;
        if (radio.active !== radioPublishedActive) {
          radioPublishedActive = radio.active;
          publishDiscover();
        }
        return result;
      }).catch(function(error) {
        radioRestarting = false;
        if (!!radio.active !== radioPublishedActive) {
          radioPublishedActive = !!radio.active;
          publishDiscover();
        }
        throw error;
      });
    }
    function fillRadioQueue(operation) {
      radio.seen = {};
      return fetchRadioEntities(operation).then(function(entities) {
        if (!entities.length) throw makeError("NOT_FOUND", "波点音乐没有返回私人推荐歌曲");
        radio.ids = {};
        radio.order = [];
        for (var i = 0; i < entities.length; i++) {
          var key = radioKey(entities[i].ref);
          radio.ids[key] = true;
          radio.order.push(key);
        }
        radio.prevId = "";
        radio.batches = 1;
        var call = { permissionKey: "playback", operation };
        return Promise.resolve(ctx.queue.replace(entities, call)).then(function() {
          return applySequentialMode(call);
        }).then(function() {
          return ctx.player.play(entities[0].ref, call);
        }).then(function() {
          radio.active = true;
          radio.startedAt = Date.now();
          radio.title = str(entities[0].title);
          radio.artist = str(entities[0].subtitle);
          radio.reason = "";
          var requestRead = ctx.permissions && typeof ctx.permissions.request === "function" ? Promise.resolve(
            ctx.permissions.request({ key: "playback-read", intent: operation.userIntent })
          ).catch(function() {
            return null;
          }) : Promise.resolve(null);
          return requestRead.then(function() {
            ensureRadioEvents();
            return publishRadio();
          });
        }).then(function() {
          return {
            ok: true,
            active: true,
            count: entities.length,
            title: entities[0].title,
            artist: entities[0].subtitle
          };
        });
      });
    }
    function withConnection(entity, connectionId) {
      var copy = {};
      for (var key in entity) {
        if (Object.prototype.hasOwnProperty.call(entity, key)) copy[key] = entity[key];
      }
      copy.ref = {};
      for (var refKey in entity.ref) {
        if (Object.prototype.hasOwnProperty.call(entity.ref, refKey)) copy.ref[refKey] = entity.ref[refKey];
      }
      if (connectionId) copy.ref.connectionId = connectionId;
      return copy;
    }
    function register(id, handler) {
      ctx.effects.add(ctx.actions.register(id, handler));
    }
    function providerSearch(request, operation) {
      return Promise.resolve(account.load()).then(function() {
        var page = 1;
        var cursor = request && request.cursor;
        if (cursor) page = Math.max(1, num(cursor, 1));
        var limit = Math.max(1, Math.min(100, num(request && request.limit, 30)));
        var query = str(request && request.query).trim();
        if (!query) return { items: [] };
        return searchMusic(account, query, page, limit, operation).then(function(data) {
          var list = data && data.resultList || [];
          var items = [];
          for (var i = 0; i < list.length; i++) items.push(songToEntity(ctx.plugin.id, list[i]));
          var total = num(data && data.total);
          var result = { items };
          if (total > 0) {
            result.totalEstimate = total;
            if (page * limit < total) result.nextCursor = String(page + 1);
          } else if (items.length >= limit) {
            result.nextCursor = String(page + 1);
          }
          return result;
        });
      });
    }
    function providerResolve(resource, quality, operation) {
      return Promise.resolve(account.load()).then(function() {
        var initial = resource && resource.data ? resource.data : {};
        var musicId = str(initial.id || resource.id);
        return ensureSongData(account, initial, musicId, operation).then(function(data) {
          var audios = data.audios || [];
          var requested = quality || DEFAULT_QUALITY;
          var picked = pickQuality(audios, requested);
          var freeSign = str(data.fsig);
          var token = account.isSignedIn() ? account.session.token : "";
          var fallbacks = [
            { f: "mp3", b: "320" },
            { f: "mp3", b: "128" },
            { f: "ogg", b: "100" }
          ];
          function requestAudio(choice, index) {
            return fetchAudioUrl(account, musicId, choice.f, choice.b, freeSign, operation).then(function(audio) {
              if (isPlayableAudio(audio) || index >= fallbacks.length) {
                if (!isPlayableAudio(audio)) {
                  ctx.log.warn("波点返回了无法解码的音频容器", { musicId, format: str(audio && audio.format) });
                }
                return audio;
              }
              ctx.log.info("波点音频容器不可解码，降级重试", { musicId, from: str(audio && audio.format), to: fallbacks[index].f });
              return requestAudio(fallbacks[index], index + 1);
            });
          }
          var rightStatus = -1;
          return checkRight(account, musicId, freeSign, operation).then(function(right) {
            rightStatus = num(right && right.status, -1);
          }).catch(function() {
            rightStatus = -1;
          }).then(function() {
            ctx.log.debug("波点解析播放地址", { musicId, requested, format: picked.f, bitrate: picked.b });
            return requestAudio(picked, 0);
          }).then(function(audio) {
            var url = str(audio && (audio.audioHttpsUrl || audio.audioUrl));
            if (!url) {
              throw makeError(
                "NOT_FOUND",
                rightStatus === 1 || rightStatus === -1 ? "波点音乐没有返回可播放地址" : "该歌曲可能需要 VIP / 购买后才能播放"
              );
            }
            return {
              ok: true,
              url,
              expiresAt: Date.now() + 10 * 60 * 1e3,
              requestHeaders: { "user-agent": "Dart/3.3 (dart:io)" }
            };
          }).catch(function(error) {
            return { ok: false, error: toFault(error, "波点音乐播放地址解析失败") };
          });
        });
      });
    }
    function providerLyrics(resource, operation) {
      return Promise.resolve(account.load()).then(function() {
        var initial = resource && resource.data ? resource.data : {};
        var songId = str(initial.id || resource.id);
        return ensureSongData(account, initial, songId, operation).then(function(data) {
          var name = str(data.name || initial.name);
          var artist = str(data.artist || initial.artist);
          return fetchLyric(account, songId, name, artist, operation).then(function(res) {
            var content = "";
            if (res && res.data && res.data.content) content = base64Decode(res.data.content);
            else if (res && res.content) content = base64Decode(res.content);
            if (!content) {
              return { format: "crlyric", version: 1, track: resource, offsetMs: 0, lines: [], plainText: "" };
            }
            return parseLrc(content, resource, num(data.durationMs) || num(data.duration) * 1e3);
          });
        });
      });
    }
    function loadPlaylists(operation) {
      account.require();
      return Promise.all([
        fetchFond(account, operation).catch(function() {
          return null;
        }),
        fetchUserPlaylists(account, operation).catch(function() {
          return null;
        }),
        fetchCollect(account, 4, operation).catch(function() {
          return null;
        })
      ]).then(function(res) {
        var fond = res[0];
        var created = res[1] && res[1].playLists || [];
        var collected = res[2] && res[2].playLists || [];
        var out = [];
        if (fond && fond.id) {
          var liked = playlistToEntity(ctx.plugin.id, fond, "liked");
          liked.subtitle = "我喜欢的音乐 · " + num(fond.musicCount) + " 首";
          out.push(liked);
        }
        for (var i = 0; i < created.length; i++) out.push(playlistToEntity(ctx.plugin.id, created[i], "created"));
        for (var j = 0; j < collected.length; j++) out.push(playlistToEntity(ctx.plugin.id, collected[j], "collected"));
        return out;
      });
    }
    function listLocalPlaylists(operation) {
      if (!ctx.library || !ctx.library.playlists) throw makeError("UNSUPPORTED", "当前宿主不支持本地歌单接口");
      var out = [];
      function next(cursor) {
        return ctx.library.playlists.list({ location: "local", cursor, permissionKey: "library-read", operation }).then(function(page) {
          var items = page && page.items || [];
          for (var i = 0; i < items.length; i++) out.push(items[i]);
          if (page && page.nextCursor) return next(page.nextCursor);
          return out;
        });
      }
      return next(void 0);
    }
    function listLocalFavoritesTracks(target, operation) {
      var out = [];
      function next(cursor) {
        return ctx.library.playlists.getTracks({ target, cursor, permissionKey: "library-read", operation }).then(function(page) {
          var items = page && page.items || [];
          for (var i = 0; i < items.length; i++) out.push(items[i]);
          if (page && page.nextCursor) return next(page.nextCursor);
          return out;
        });
      }
      return next(void 0);
    }
    function findLocalFavorites(operation) {
      return listLocalPlaylists(operation).then(function(playlists) {
        for (var i = 0; i < playlists.length; i++) {
          var name = str(playlists[i] && playlists[i].name);
          if (name === "我的喜欢" || name === "我喜欢的音乐") return playlists[i];
        }
        throw makeError("NOT_FOUND", "本地没有「我的喜欢」歌单；请先在歌单页创建它再同步");
      });
    }
    var FAVORITES_PAGE_SIZE = 100;
    var FAVORITES_PAGE_MAX = 50;
    function fetchAllBodianLiked(operation) {
      return Promise.resolve().then(function() {
        return fetchFond(account, operation);
      }).then(function(fond) {
        var fondId = num(fond && fond.id);
        if (!Number.isSafeInteger(fondId) || fondId <= 0) {
          return { tracks: [], complete: false, reason: "missing-playlist" };
        }
        var declaredTotal = num(fond && fond.musicCount);
        var all = [];
        function next(page) {
          if (page > FAVORITES_PAGE_MAX) return { tracks: all, complete: false, reason: "page-limit" };
          return fetchPlaylistTracks(account, fondId, page, FAVORITES_PAGE_SIZE, operation).then(
            function(data) {
              var list = data && data.list || [];
              for (var i = 0; i < list.length; i++) all.push(songToEntity(ctx.plugin.id, list[i]));
              var total = num(data && data.total) || declaredTotal;
              if (total > 0 && page * FAVORITES_PAGE_SIZE < total) return next(page + 1);
              if (list.length >= FAVORITES_PAGE_SIZE) return next(page + 1);
              if (total > 0 && all.length < total) return { tracks: all, complete: false, reason: "short-of-total" };
              return { tracks: all, complete: true, reason: "" };
            },
            function(error) {
              ctx.log.warn("波点「我喜欢」分页拉取失败", {
                page,
                message: error && error.message || ""
              });
              return { tracks: all, complete: false, reason: "page-failed" };
            }
          );
        }
        return next(1);
      }).catch(function(error) {
        ctx.log.warn("读取波点「我喜欢」歌单失败，本次不同步删除", {
          message: error && error.message || ""
        });
        return { tracks: [], complete: false, reason: "fetch-failed" };
      });
    }
    var favoritesSync = null;
    var lastFavoritesSyncAt = 0;
    var favoritesResyncPending = false;
    function waitForLikeQueue() {
      var captured = likeQueue;
      return captured.then(function() {
        if (captured !== likeQueue) return waitForLikeQueue();
        return null;
      });
    }
    function hasPendingLikeIntent(musicId) {
      return Object.prototype.hasOwnProperty.call(pendingLikeIntents, str(musicId));
    }
    function runFavoritesSync(operation, sequence) {
      return Promise.resolve(account.load()).then(function() {
        if (!account.isSignedIn()) throw makeError("AUTH_REQUIRED", "请先登录波点音乐账号");
        return Promise.all([fetchAllBodianLiked(operation), findLocalFavorites(operation)]);
      }).then(function(res) {
        var remote = res[0] || {};
        var liked = remote.tracks || [];
        var complete = remote.complete === true;
        var reason = str(remote.reason);
        var favorites = res[1];
        return listLocalFavoritesTracks(favorites.ref, operation).then(function(localTracks) {
          var changedDuringRead = likeSequence !== sequence;
          var likedIds = /* @__PURE__ */ new Set();
          for (var i = 0; i < liked.length; i++) likedIds.add(str(liked[i].ref.id));
          var localBdIds = /* @__PURE__ */ new Set();
          var stale = [];
          for (var j = 0; j < localTracks.length; j++) {
            var item = localTracks[j];
            if (!item || !item.ref || item.ref.providerId !== PROVIDER_ID) continue;
            var id = str(item.ref.id);
            if (hasPendingLikeIntent(id)) continue;
            localBdIds.add(id);
            if (!likedIds.has(id)) stale.push(item);
          }
          var missing = [];
          for (var k = 0; k < liked.length; k++) {
            var likedId = str(liked[k].ref.id);
            if (hasPendingLikeIntent(likedId)) continue;
            if (!localBdIds.has(likedId)) missing.push(liked[k]);
          }
          var skippedRemoval = stale.length > 0 && !complete;
          if (skippedRemoval) {
            ctx.log.warn("波点「我喜欢」远端列表不完整，本次跳过本地删除", {
              reason,
              liked: liked.length,
              pending: stale.length
            });
          }
          if (changedDuringRead) {
            ctx.log.warn("收藏镜像期间发生红心操作，本次先不改本地收藏", {
              reason,
              liked: liked.length
            });
          }
          var removed = 0;
          var added = 0;
          var chain = Promise.resolve();
          if (stale.length && complete && !changedDuringRead) {
            chain = chain.then(function() {
              return ctx.library.playlists.removeTracks({
                target: favorites.ref,
                items: stale,
                permissionKey: "library-delete",
                operation
              }).then(function(result) {
                removed = num(result && result.removed);
              });
            });
          }
          if (missing.length && !changedDuringRead) {
            chain = chain.then(function() {
              return ctx.library.playlists.import({
                target: favorites.ref,
                suggestedName: favorites.name,
                items: missing,
                requestId: "bodian-favorites-" + Date.now().toString(36) + "-" + Math.floor(Math.random() * 1e6).toString(36),
                permissionKey: "library-write",
                operation
              }).then(function(result) {
                if (!result || result.cancelled) return;
                added = num(result.added);
              });
            });
          }
          return chain.then(function() {
            return {
              added,
              removed,
              liked: liked.length,
              complete,
              skippedRemoval: skippedRemoval || stale.length > 0 && changedDuringRead,
              skippedCount: skippedRemoval ? stale.length : changedDuringRead ? stale.length : 0,
              reason: changedDuringRead ? "favorites-changed" : skippedRemoval ? reason : "",
              deferred: changedDuringRead
            };
          });
        });
      });
    }
    function scheduleFavoritesResync() {
      if (favoritesResyncPending) return;
      favoritesResyncPending = true;
      Promise.resolve().then(function() {
        return waitForLikeQueue();
      }).then(function() {
        var current = favoritesSync;
        return current ? current.catch(function() {
          return null;
        }) : null;
      }).then(function() {
        favoritesResyncPending = false;
        lastFavoritesSyncAt = 0;
        return syncBodianFavorites(radioCall().operation);
      }).catch(function(error) {
        favoritesResyncPending = false;
        ctx.log.warn("收藏状态补同步失败", { message: error && error.message || "" });
      });
    }
    function syncBodianFavorites(operation) {
      if (favoritesSync) return favoritesSync;
      favoritesSync = Promise.resolve().then(function() {
        return waitForLikeQueue();
      }).then(function() {
        var sequence = likeSequence;
        return runFavoritesSync(operation, sequence).then(function(result) {
          if (likeSequence !== sequence) {
            scheduleFavoritesResync();
            result.deferred = true;
            if (!result.reason) result.reason = "favorites-changed";
          }
          return result;
        });
      }).finally(function() {
        favoritesSync = null;
      });
      return favoritesSync;
    }
    function scheduleFavoritesSync(force) {
      if (!ctx.library || !ctx.library.playlists) return null;
      if (favoritesSync) return favoritesSync;
      var now = Date.now();
      if (!force && now - lastFavoritesSyncAt < 6e5) return null;
      lastFavoritesSyncAt = now;
      return Promise.resolve(account.load()).then(function() {
        if (!account.isSignedIn()) return null;
        return syncBodianFavorites(radioCall().operation);
      }).catch(function(error) {
        ctx.log.warn("后台同步波点收藏状态失败", { message: error && error.message || "" });
        return null;
      });
    }
    function providerPlaylistsGet(resource, cursor, operation) {
      return Promise.resolve(account.load()).then(function() {
        var id = str(resource && resource.id);
        var page = Math.max(1, num(cursor, 1));
        var limit = 100;
        var meta = resource && resource.data ? resource.data : {};
        var source = num(meta.sourceType);
        if (!source) source = 5;
        return fetchPlaylistTracks(account, id, page, limit, operation, source).then(function(data) {
          var list = data && data.list || [];
          var items = [];
          for (var i = 0; i < list.length; i++) items.push(songToEntity(ctx.plugin.id, list[i]));
          var total = num(data && data.total);
          var pageResult = { items };
          if (total > 0) {
            pageResult.totalEstimate = total;
            if (page * limit < total) pageResult.nextCursor = String(page + 1);
          } else if (items.length >= limit) {
            pageResult.nextCursor = String(page + 1);
          }
          var first = list[0] || {};
          pageResult.playlist = {
            trackCount: total || items.length,
            artworkUrl: normalizeCoverUrl(firstNonEmpty(meta.pic, first.albumPic, first.albumPic120, first.pic)),
            author: str(meta.author || first.creatorName || first.artist),
            description: str(meta.description)
          };
          pageResult.name = str(meta.name) || str(first.playlistName) || "波点歌单 " + id;
          scheduleFavoritesSync();
          return pageResult;
        });
      });
    }
    function providerPlaylistsCategories(operation) {
      return Promise.resolve(account.load()).then(function() {
        return fetchPlaylistCategories(account, operation);
      }).then(function(data) {
        var items = [];
        var customs = data && data.customCategory || [];
        if (customs.length) {
          items.push(playlistCategoryToEntity(ctx.plugin.id, "hot", str(customs[0].name) || "推荐", "热门", true));
        }
        var groups = data && data.categories || [];
        for (var g = 0; g < groups.length; g++) {
          var group = groups[g];
          if (!group) continue;
          var subs = group.subCategories || [];
          for (var k = 0; k < subs.length; k++) {
            if (!subs[k] || subs[k].id === void 0) continue;
            items.push(playlistCategoryToEntity(ctx.plugin.id, subs[k].id, str(subs[k].name), str(group.name), false));
          }
        }
        if (!items.length) items.push(playlistCategoryToEntity(ctx.plugin.id, "hot", "推荐", "热门", true));
        return { items, totalEstimate: items.length };
      });
    }
    function providerPlaylistsBrowse(resource, cursor, operation) {
      return Promise.resolve(account.load()).then(function() {
        var id = str(resource && resource.id) || "hot";
        var meta = resource && resource.data || {};
        var page = Math.max(1, num(cursor, 1));
        var limit = Math.max(1, Math.min(50, num(meta.limit, 30)));
        return fetchCategoryPlaylists(account, id, page, limit, operation).then(function(data) {
          var list = data && data.playLists || [];
          var items = [];
          for (var i = 0; i < list.length; i++) items.push(playlistToEntity(ctx.plugin.id, list[i], "category"));
          var total = num(data && data.total);
          if (!total) total = (page - 1) * limit + items.length;
          var result = { items, totalEstimate: total };
          if (total > page * limit) result.nextCursor = String(page + 1);
          return result;
        });
      });
    }
    function providerPlaylistsSearch(request, operation) {
      return Promise.resolve(account.load()).then(function() {
        var query = str(request && request.query).trim();
        if (!query) return { items: [] };
        var page = request && request.cursor ? Math.max(1, num(request.cursor, 1)) : 1;
        var limit = Math.max(1, Math.min(50, num(request && request.limit, 30)));
        return searchPlaylists(account, query, page, limit, operation).then(function(data) {
          var list = data && data.resultList || [];
          var items = [];
          for (var i = 0; i < list.length; i++) items.push(playlistToEntity(ctx.plugin.id, searchPlaylistToPlain(list[i]), "search"));
          var total = num(data && data.total);
          var result = { items };
          if (total > 0) {
            result.totalEstimate = total;
            if (page * limit < total) result.nextCursor = String(page + 1);
          } else if (items.length >= limit) {
            result.nextCursor = String(page + 1);
          }
          return result;
        });
      });
    }
    function loadChartBoards(operation) {
      if (chartCache.items.length && Date.now() - chartCache.updatedAt < RECOMMEND_CACHE_MS) {
        return Promise.resolve(chartCache.items);
      }
      if (chartCache.pending) return chartCache.pending;
      var task = Promise.resolve(account.load()).then(function() {
        return fetchHomeIndex(account, operation);
      }).then(function(data) {
        var list = data && data.moduleList || [];
        var module = null;
        for (var i = 0; i < list.length; i++) {
          if (num(list[i].type) === 2) {
            module = list[i];
            break;
          }
        }
        if (!module) return [];
        return fetchHomeModule(account, module.id, operation).then(function(moduleData) {
          var bangs = moduleData && moduleData.bangList || [];
          return bangs.filter(function(board) {
            return board && board.id !== void 0 && board.id !== null;
          });
        });
      }).then(function(bangs) {
        chartCache.items = bangs;
        chartCache.updatedAt = Date.now();
        return bangs;
      });
      chartCache.pending = task.then(
        function(bangs) {
          chartCache.pending = null;
          return bangs;
        },
        function(error) {
          chartCache.pending = null;
          throw error;
        }
      );
      return chartCache.pending;
    }
    function providerChartsList(operation) {
      return loadChartBoards(operation).then(function(bangs) {
        var items = [];
        for (var i = 0; i < bangs.length; i++) items.push(chartToEntity(ctx.plugin.id, bangs[i]));
        return { items, totalEstimate: items.length };
      });
    }
    function providerChartsGetTracks(resource, cursor, operation) {
      return Promise.resolve(account.load()).then(function() {
        var id = str(resource && resource.id);
        var page = Math.max(1, num(cursor, 1));
        var limit = 50;
        return fetchChartTracks(account, id, page, limit, operation).then(function(data) {
          var list = data && data.musics || [];
          var items = [];
          for (var i = 0; i < list.length; i++) items.push(songToEntity(ctx.plugin.id, list[i]));
          var total = num(data && data.total);
          var result = { items };
          if (total > 0) {
            result.totalEstimate = total;
            if (page * limit < total) result.nextCursor = String(page + 1);
          } else if (items.length >= limit) {
            result.nextCursor = String(page + 1);
          }
          return result;
        });
      });
    }
    ctx.effects.add(
      ctx.providers.register(PROVIDER_ID, {
        tracks: {
          search: providerSearch,
          resolve: providerResolve,
          lyrics: providerLyrics
        },
        playlists: {
          search: providerPlaylistsSearch,
          categories: providerPlaylistsCategories,
          list: providerPlaylistsBrowse,
          get: providerPlaylistsGet
        },
        charts: {
          list: providerChartsList,
          getTracks: providerChartsGetTracks
        },
        sharing: {
          /**
           * 宿主「分享歌曲」会先调 provider 的 sharing.describe 生成分享描述符；
           * 缺了它移动端会直接报「分享服务暂不可用」。返回 track / title / artists 是描述符必需字段，
           * 其余字段只含公开信息，方便宿主拼 /share/create 的 song 信息。
           */
          describe: function(resource, policy, operation) {
            return Promise.resolve(account.load()).then(function() {
              var initial = resource && resource.data ? resource.data : {};
              var musicId = str(initial.id || resource && resource.id);
              var hasBasics = initial.name && initial.artist && Array.isArray(initial.audios) && initial.audios.length > 0;
              var dataPromise = hasBasics ? Promise.resolve(initial) : ensureSongData(account, initial, musicId, operation);
              return dataPromise.then(function(data) {
                var title = str(data && data.name || initial.name) || "未知歌曲";
                var artists = songArtists(data || initial);
                if (!artists.length) artists = ["未知歌手"];
                var ref = resource || {};
                var track = {
                  kind: "track",
                  id: str(ref.id || musicId),
                  providerId: PROVIDER_ID
                };
                if (ref.pluginId) track.pluginId = ref.pluginId;
                if (ref.scope === "provider") track.scope = "provider";
                return {
                  version: 1,
                  track,
                  title,
                  artists,
                  resolver: {
                    id: ctx.plugin.id + ":" + PROVIDER_ID,
                    resourceId: musicId
                  }
                };
              });
            });
          }
        }
      })
    );
    ctx.effects.add(
      ctx.playlistImporters.register("bodian-playlist", {
        getTracks: function(request, operation) {
          return Promise.resolve(account.load()).then(function() {
            var raw = str(request && request.value).trim();
            var m = /(\d{4,})/.exec(raw);
            if (!m) throw makeError("NOT_FOUND", "无法从输入中解析出歌单 ID");
            var playlistId = m[1];
            var cursor = num(request && request.cursor, 0);
            var page = cursor > 0 ? cursor : 1;
            var limit = Math.max(1, Math.min(100, num(request && request.limit, 100)));
            return fetchPlaylistTracks(account, playlistId, page, limit, operation).then(function(data) {
              var list = data && data.list || [];
              var items = [];
              for (var i = 0; i < list.length; i++) items.push(songToEntity(ctx.plugin.id, list[i]));
              var total = num(data && data.total);
              var out = { items };
              if (total > 0) {
                out.totalEstimate = total;
                if (page * limit < total) out.nextCursor = String(page + 1);
              } else if (items.length >= limit) {
                out.nextCursor = String(page + 1);
              }
              var first = list[0];
              if (first && page === 1) {
                out.name = str(first.playlistName) || "波点歌单 " + playlistId;
                out.playlist = {
                  trackCount: total,
                  artworkUrl: normalizeCoverUrl(firstNonEmpty(first.albumPic, first.albumPic120))
                };
              }
              return out;
            });
          });
        }
      })
    );
    var pendingPhoneCredential = null;
    var cachedFondPlaylistId = 0;
    var likeQueue = Promise.resolve();
    var likeSequence = 0;
    var pendingLikeIntents = {};
    function enqueueLikeTask(task) {
      var result = likeQueue.then(task, task);
      likeQueue = result.then(
        function() {
          return null;
        },
        function() {
          return null;
        }
      );
      return result;
    }
    function adoptLoginSession(data) {
      var token = str(data && data.token);
      if (!token) throw makeError("AUTH_REQUIRED", "登录失败：服务器未返回 token");
      var userInfo = data && data.userInfo || {};
      var uid = str(data && data.id) || str(userInfo.id) || str(userInfo.uid);
      if (!uid || uid === "-1") throw makeError("AUTH_REQUIRED", "登录失败：服务器未返回用户 ID");
      return account.save({ uid, token, userInfo, savedAt: Date.now() }).then(function(session) {
        pendingPhoneCredential = null;
        cachedFondPlaylistId = 0;
        resetReportSession();
        stopRadio("login", false);
        invalidateDiscover();
        return session;
      });
    }
    function profileFromSession(session) {
      var info = session && session.userInfo || {};
      var vip = num(info.isVip) > 0 || num(info.vipType) > 0;
      return {
        id: str(session.uid),
        displayName: str(info.nickname) || "波点用户 " + session.uid,
        avatar: str(info.headImg) || str(info.pic) || str(info.headPic) || void 0,
        vip: vip || void 0
      };
    }
    function showToast(message, level) {
      if (ctx.ui && typeof ctx.ui.toast === "function") {
        try {
          return Promise.resolve(ctx.ui.toast({ message, level })).catch(function() {
          });
        } catch (error) {
        }
      }
      return Promise.resolve();
    }
    function resolveFondPlaylistId(operation) {
      if (cachedFondPlaylistId) return Promise.resolve(cachedFondPlaylistId);
      return fetchFond(account, operation).then(function(fond) {
        var id = num(fond && fond.id);
        if (!Number.isSafeInteger(id) || id <= 0) {
          throw makeError("INTERNAL", "无法读取波点音乐「我喜欢」歌单");
        }
        cachedFondPlaylistId = id;
        return id;
      });
    }
    function queueBodianLike(musicId, liked) {
      var id = str(musicId);
      var sequence = ++likeSequence;
      pendingLikeIntents[id] = { liked: !!liked, sequence };
      return enqueueLikeTask(function() {
        return account.load().then(function() {
          var operation = radioCall().operation;
          return resolveFondPlaylistId(operation).then(function(fondId) {
            return likeBodianSong(account, id, !!liked, operation, fondId);
          });
        }).then(function() {
          return showToast(liked ? "已收藏到波点「我喜欢」" : "已取消波点收藏", "success");
        }).catch(function(error) {
          ctx.log.warn("波点收藏写入失败", { message: error && error.message || "" });
          return showToast("收藏失败：" + (error && error.message || "请稍后重试"), "error");
        }).then(function() {
          var pending = pendingLikeIntents[id];
          if (pending && pending.sequence === sequence) delete pendingLikeIntents[id];
        });
      });
    }
    function registerLikeHook() {
      if (!ctx.hooks || typeof ctx.hooks.on !== "function") {
        ctx.log.warn("宿主未提供操作 Hook，红心仍由宿主本地处理");
        return;
      }
      try {
        ctx.effects.add(
          ctx.hooks.on("track.like", function(op, next) {
            var input = op && op.input;
            var ref = input && input.track && input.track.ref;
            if (ref && ref.providerId === PROVIDER_ID) {
              var musicId = str(ref.id);
              if (musicId) queueBodianLike(musicId, !!input.liked);
            }
            return typeof next === "function" ? next() : void 0;
          })
        );
      } catch (error) {
        ctx.log.warn("无法注册红心拦截 Hook", { message: error && error.message || "" });
      }
    }
    registerLikeHook();
    function ensureLikePermission() {
      if (!ctx.permissions || typeof ctx.permissions.query !== "function") return;
      Promise.resolve(ctx.permissions.query({ key: "like-intercept" })).then(function(result) {
        if (!result || result.status !== "prompt") return null;
        if (typeof ctx.permissions.request !== "function") return null;
        return ctx.permissions.request({ key: "like-intercept" });
      }).catch(function(error) {
        ctx.log.warn("申请红心拦截权限失败", { message: error && error.message || "" });
      });
    }
    ensureLikePermission();
    if (ctx.lifecycle && typeof ctx.lifecycle.onAppReady === "function") {
      try {
        ctx.effects.add(
          ctx.lifecycle.onAppReady(function() {
            ensureLikePermission();
          })
        );
      } catch (error) {
        ctx.log.warn("无法注册桌面就绪后的权限检查", { message: error && error.message || "" });
      }
    }
    ctx.effects.add(
      ctx.accounts.register("bodian", {
        /**
         * v3 宿主负责弹窗外壳、二维码展示、轮询、保存凭据和账号菜单。
         * 自定义视图（view.login）同时提供扫码与手机号登录；手机号提交成功后
         * 把 token 暂存在 pendingPhoneCredential，由下一次 poll 返回 done。
         */
        login: function(request, operation) {
          return Promise.resolve(account.load()).then(function() {
            pendingPhoneCredential = null;
            return qrCreateChallenge(account, operation);
          }).then(function(data) {
            var key = str(data && data.qrCode);
            if (!/^[0-9a-fA-F]{16}$/.test(key)) throw makeError("INTERNAL", "二维码接口返回的 key 格式异常");
            var image = createQrPngDataUrl(QR_LOGIN_LANDING + key);
            return request.auth.qrcode({
              image,
              view: "login",
              expiresInMs: 5 * 60 * 1e3,
              poll: function(pollOperation) {
                if (pendingPhoneCredential) {
                  var credential = pendingPhoneCredential;
                  pendingPhoneCredential = null;
                  return Promise.resolve({
                    status: "done",
                    credential,
                    binding: { origin: API, sendAs: "bearer" }
                  });
                }
                return Promise.resolve(account.load()).then(function() {
                  return qrChallengeStatus(account, key, pollOperation);
                }).then(
                  function(statusData) {
                    var statusValue = num(statusData && statusData.status);
                    if (statusValue === 2) return { status: "expired" };
                    if (statusValue !== 3) return { status: "waiting" };
                    return loginByQrCode(account, key, pollOperation).then(function(loginData) {
                      return adoptLoginSession(loginData);
                    }).then(function(session) {
                      return {
                        status: "done",
                        credential: session.token,
                        binding: { origin: API, sendAs: "bearer" }
                      };
                    }).catch(function(error) {
                      var code = error && error.bodianCode;
                      if (code === 11027) return { status: "scanned" };
                      if (code === 11052) return { status: "waiting" };
                      throw error;
                    });
                  },
                  function(error) {
                    ctx.log.warn("二维码状态轮询失败，等待下一次重试", {
                      message: error && error.message || ""
                    });
                    return { status: "waiting" };
                  }
                );
              }
            });
          });
        },
        profile: function() {
          return Promise.resolve(account.load()).then(function() {
            if (!account.isSignedIn()) throw makeError("AUTH_REQUIRED", "请先登录波点音乐账号");
            var uid = str(account.session.uid);
            return fetchUserPub(account, uid, reportCall().operation).catch(function() {
              return null;
            }).then(function(data) {
              var info = data && data.userInfo || account.session.userInfo || {};
              return profileFromSession({ uid, userInfo: info });
            });
          });
        },
        validate: function() {
          return Promise.resolve(account.load()).then(function() {
            return { valid: account.isSignedIn() };
          });
        },
        logout: function() {
          return Promise.resolve(account.clear()).then(function() {
            pendingPhoneCredential = null;
            cachedFondPlaylistId = 0;
            stopRadio("logout", false);
            invalidateDiscover();
          });
        }
      })
    );
    function formatListenSpan(seconds) {
      var total = num(seconds);
      if (total >= 3600) return (total / 3600).toFixed(1) + " 小时";
      if (total >= 60) return Math.round(total / 60) + " 分钟";
      return Math.max(0, Math.round(total)) + " 秒";
    }
    register(
      "render.library",
      defineNativeView(function(_input, operation) {
        return Promise.resolve(account.load()).then(function() {
          if (!account.isSignedIn()) {
            return {
              type: "page",
              title: "波点音乐",
              description: "请从右上角账号菜单登录波点音乐账号；登录后这里会显示「最近播放」、你喜欢的音乐、自建歌单和收藏歌单",
              sections: []
            };
          }
          return Promise.all([
            loadPlaylists(operation),
            ctx.accounts.current("bodian"),
            fetchHistoryTracks(account, 1, 1, 20, operation).then(function(data) {
              var list = data && Array.isArray(data.list) ? data.list : [];
              ctx.log.info("读取波点最近播放列表", {
                total: num(data && data.total),
                count: list.length
              });
              return data;
            }).catch(function(error) {
              ctx.log.warn("读取波点最近播放列表失败", reportErrorData(error));
              return null;
            }),
            fetchPlayData(account, operation).catch(function() {
              return null;
            })
          ]).then(function(res) {
            var items = res[0] || [];
            var connectionId = res[1] && res[1].connectionId;
            if (connectionId) {
              items = items.map(function(item) {
                return withConnection(item, connectionId);
              });
            }
            var sections = [];
            if (items.length) {
              sections.push({
                id: "bodian-playlists",
                title: "我的波点歌单",
                layout: "grid",
                items,
                onOpen: "library.open"
              });
            }
            var recentSongs = res[2] && Array.isArray(res[2].list) ? res[2].list : [];
            var recent = trackSection("bodian-recent", "最近播放", recentSongs, 20, ctx.plugin.id);
            if (recent) sections.push(recent);
            var stats = res[3] || {};
            var description = "我的波点歌单 · 共 " + items.length + " 个（我喜欢 / 自建 / 收藏）";
            if (num(stats.playTime) > 0) description += " · 累计听歌 " + formatListenSpan(stats.playTime);
            if (num(stats.playcnt) > 0) description += " · 播放 " + num(stats.playcnt) + " 次";
            return {
              type: "page",
              title: "波点音乐",
              description,
              actions: [
                { label: "同步收藏状态", action: "library.syncFavorites" },
                { label: "刷新", action: "library.refresh" }
              ],
              sections
            };
          });
        });
      })
    );
    register("library.refresh", function(_input, operation) {
      return Promise.resolve(account.load()).then(function() {
        if (!account.isSignedIn()) throw makeError("AUTH_REQUIRED", "请先登录波点音乐账号");
        return loadPlaylists(operation);
      }).then(function(items) {
        return { count: items.length };
      });
    });
    register("user.stats", function(_input, operation) {
      return Promise.resolve(account.load()).then(function() {
        if (!account.isSignedIn()) throw makeError("AUTH_REQUIRED", "请先登录波点音乐账号");
        return Promise.all([
          fetchPlayData(account, operation).catch(function() {
            return null;
          }),
          fetchPlayRanking(account, 2, operation).catch(function() {
            return null;
          })
        ]).then(function(res) {
          var data = res[0] || {};
          return {
            ok: true,
            playTime: num(data.playTime),
            playTimeText: formatListenSpan(data.playTime),
            playcnt: num(data.playcnt),
            regTime: num(data.regTime),
            visitCnt: num(data.visitCnt),
            ranking: res[1] || null
          };
        });
      });
    });
    function describeFavoritesSync(result) {
      if (result.deferred) return "检测到红心操作，正在按最新状态重新同步收藏";
      var message = "已同步波点收藏：补进 " + result.added + " 首";
      if (result.skippedRemoval) {
        if (result.reason === "favorites-changed") {
          return message + "；刚发生红心操作，已跳过删除 " + result.skippedCount + " 首，稍后自动补同步";
        }
        return message + "；远端列表不完整，已跳过删除 " + result.skippedCount + " 首本地收藏";
      }
      return message + "，移除 " + result.removed + " 首";
    }
    register("library.syncFavorites", function(_input, operation) {
      return syncBodianFavorites(operation).then(function(result) {
        showToast(
          describeFavoritesSync(result),
          result.deferred || result.skippedRemoval ? "warning" : "success"
        );
        return result;
      }).catch(function(error) {
        showToast("同步收藏失败：" + (error && error.message || "请检查本地歌单权限"), "error");
        throw error;
      });
    });
    register("comments.hot", function(input, operation) {
      return Promise.resolve(account.load()).then(function() {
        return loadHostCommentPage(account, input && input.song, "hot", input && input.page, input && input.limit, operation);
      });
    });
    register("comments.get", function(input, operation) {
      return Promise.resolve(account.load()).then(function() {
        return loadHostCommentPage(account, input && input.song, "new", input && input.page, input && input.limit, operation);
      });
    });
    register("library.open", function(input) {
      var ref = input && input.ref;
      if (!ref || ref.pluginId !== ctx.plugin.id) {
        return Promise.reject(makeError("NOT_FOUND", "歌单引用无效"));
      }
      return Promise.resolve(ctx.ui.navigation.open({ page: "playlist", ref })).then(function() {
        return null;
      });
    });
    register(
      "render.discover",
      defineNativeView(function(_input, operation) {
        return Promise.resolve(account.load()).then(function() {
          return ensureDiscover(operation, false);
        }).then(function() {
          return buildDiscoverPage();
        });
      })
    );
    register("discover.refresh", function(_input, operation) {
      return Promise.resolve(account.load()).then(function() {
        return ensureDiscover(operation, true);
      }).then(function(sections) {
        return {
          count: sections.length,
          updatedAt: discover.updatedAt,
          error: discover.error
        };
      });
    });
    register("discover.play", function(input, operation) {
      var ref = input && input.ref;
      if (!ref || ref.pluginId !== ctx.plugin.id || ref.kind !== "track") {
        return Promise.reject(makeError("NOT_FOUND", "歌曲引用无效"));
      }
      if (!ctx.queue || !ctx.player) {
        return Promise.reject(makeError("UNSUPPORTED", "当前环境不支持播放队列控制"));
      }
      var refs = input && Array.isArray(input.refs) && input.refs.length ? input.refs : [ref];
      var items = [];
      for (var i = 0; i < refs.length; i++) {
        if (!refs[i] || refs[i].pluginId !== ctx.plugin.id || refs[i].kind !== "track") continue;
        var entity = trackRefToEntity(refs[i]);
        if (entity) items.push(entity);
      }
      if (!items.length) return Promise.reject(makeError("NOT_FOUND", "歌曲引用无效"));
      var call = { permissionKey: "playback", operation };
      return stopRadio("switch", false).then(function() {
        return ctx.queue.replace(items, call);
      }).then(function() {
        return ctx.player.play(ref, call);
      }).then(function() {
        return { ok: true, count: items.length };
      });
    });
    function ensureHostPermission(key, operation) {
      if (!ctx.permissions || typeof ctx.permissions.query !== "function") return Promise.resolve(false);
      return Promise.resolve(ctx.permissions.query({ key })).then(
        function(grant) {
          if (grant && grant.status === "granted") return true;
          if (!grant || grant.status !== "prompt" || typeof ctx.permissions.request !== "function") {
            return false;
          }
          return Promise.resolve(
            ctx.permissions.request({ key, intent: operation && operation.userIntent })
          ).then(
            function(result) {
              return !!(result && result.status === "granted");
            },
            function() {
              return false;
            }
          );
        },
        function() {
          return false;
        }
      );
    }
    function inputTrackRef(input) {
      if (!input) return null;
      var ref = input.ref || input.track && input.track.ref || null;
      if (!ref || ref.kind !== "track" || !ref.id) return null;
      return ref;
    }
    function trackInfoFromRef(ref) {
      var data = ref && ref.data || {};
      var title = str(data.name || data.title) || "未知歌曲";
      var artists = str(data.artist || data.singer).split(/[&、,，/]/).map(function(name) {
        return name.trim();
      }).filter(Boolean);
      return { title, artists };
    }
    register("track.download", function(input, operation) {
      var ref = inputTrackRef(input);
      if (!ref) return Promise.reject(makeError("NOT_FOUND", "歌曲引用无效"));
      if (!ctx.downloads || typeof ctx.downloads.create !== "function") {
        return Promise.reject(makeError("UNSUPPORTED", "当前澜音版本不支持下载"));
      }
      return ensureHostPermission("downloads-create", operation).then(function(granted) {
        if (!granted) {
          showToast("没有下载权限，请在 设置 → 插件 → 权限 中开启「管理下载任务」", "warning");
          throw makeError("AUTH_REQUIRED", "缺少下载权限");
        }
        var request = { tracks: [ref] };
        var quality = str(input && input.quality);
        if (quality) request.quality = quality;
        return ctx.downloads.create(request, { permissionKey: "downloads-create", operation });
      }).then(function(tasks) {
        var list = Array.isArray(tasks) ? tasks : [];
        showToast("已加入下载队列：《" + trackInfoFromRef(ref).title + "》", "success");
        return {
          ok: true,
          count: list.length,
          taskIds: list.map(function(task) {
            return str(task && task.id);
          })
        };
      });
    });
    register("track.share", function(input, operation) {
      var ref = inputTrackRef(input);
      if (!ref) return Promise.reject(makeError("NOT_FOUND", "歌曲引用无效"));
      if (!ctx.sharing || typeof ctx.sharing.create !== "function") {
        return Promise.reject(makeError("UNSUPPORTED", "当前澜音版本不支持分享"));
      }
      return ensureHostPermission("sharing-publish", operation).then(function(granted) {
        if (!granted) {
          showToast("没有分享权限，请在 设置 → 插件 → 权限 中开启「发布和撤销分享」", "warning");
          throw makeError("AUTH_REQUIRED", "缺少分享权限");
        }
        var info = trackInfoFromRef(ref);
        var cleanRef = {
          kind: "track",
          id: str(ref.id),
          providerId: PROVIDER_ID
        };
        if (ref.pluginId) cleanRef.pluginId = ref.pluginId;
        if (ref.scope === "provider") cleanRef.scope = "provider";
        var descriptor = {
          version: 1,
          track: cleanRef,
          title: info.title,
          artists: info.artists.length ? info.artists : ["未知歌手"],
          resolver: {
            id: ctx.plugin.id + ":" + PROVIDER_ID,
            resourceId: str(ref.id)
          }
        };
        return ctx.sharing.create(descriptor, { permissionKey: "sharing-publish", operation });
      }).then(function(result) {
        var url = str(result && result.url);
        if (url) showToast("分享链接已生成：" + url, "success");
        return {
          ok: true,
          id: str(result && result.id),
          url,
          expiresAt: num(result && result.expiresAt)
        };
      });
    });
    register("recommend.start", function(_input, operation) {
      return startRadio(operation);
    });
    register("recommend.status", function() {
      return Promise.resolve(radioSnapshot());
    });
    register("recommend.stop", function(input) {
      var restore = !(input && input.restore === false);
      if (!radio.active) {
        return Promise.resolve(
          Object.assign(radioSnapshot(), { ok: true, restored: false, reason: radio.reason || "idle" })
        );
      }
      return stopRadio(restore ? "user" : "user-keep", restore).then(function(result) {
        if (restore && (!result.queueRestored || !result.modeRestored)) {
          var missing = [];
          if (!result.queueRestored) missing.push("播放列表");
          if (!result.modeRestored) missing.push("播放模式");
          radio.reason = result.queueRestored ? "user-mode-partial" : "user-partial";
          showToast("已退出私人推荐，但没能还原原来的" + missing.join("和"), "warning");
          return publishRadio().then(function() {
            return Object.assign(radioSnapshot(), {
              ok: true,
              restored: false,
              queueRestored: !!result.queueRestored,
              modeRestored: !!result.modeRestored,
              reason: radio.reason
            });
          });
        }
        if (restore) {
          showToast("已退出私人推荐，播放列表已还原", "success");
          return Object.assign(radioSnapshot(), {
            ok: true,
            restored: true,
            queueRestored: true,
            modeRestored: true,
            reason: radio.reason
          });
        }
        showToast("已退出私人推荐，当前播放列表保持不变", "success");
        return Object.assign(radioSnapshot(), {
          ok: true,
          restored: false,
          queueRestored: !!result.queueRestored,
          modeRestored: !!result.modeRestored,
          reason: radio.reason
        });
      });
    });
    var reporter = {
      // 两项均已用真实账号验证可用，默认开启
      enabled: { listen: true, history: true },
      ready: false,
      unsub: null,
      currentKey: "",
      lastEventAt: 0,
      listenMs: 0,
      listenCheckMs: 0,
      historySent: {},
      currentTrackId: "",
      trackDurationMs: 0,
      lastRecordAt: 0,
      lastRecordKey: "",
      stages: null,
      stagesAt: 0,
      busy: false,
      historyFailStreak: 0,
      historyBlockedUntil: 0,
      historyBlockedLogged: false,
      historySentSkipKey: "",
      lastHistory: null,
      lastHistoryError: null,
      progressTimer: null,
      polling: false,
      pollLogged: false,
      pollWarned: false,
      lastRealEventAt: 0,
      stats: {
        listenReports: 0,
        historyReports: 0,
        historyAttempts: 0,
        recordReports: 0,
        lastListenAt: 0,
        lastHistoryAt: 0,
        lastRecordAt: 0,
        lastError: ""
      }
    };
    function reportCall() {
      var call = radioCall();
      call.permissionKey = "network";
      call.operation.id = "bodian-report-" + Date.now().toString(36) + "-" + Math.floor(Math.random() * 1e6).toString(36);
      return call;
    }
    function reportErrorData(error) {
      var data = { message: error && error.message || "" };
      if (error && error.bodianCode !== void 0) data.code = error.bodianCode;
      if (error && error.fault && error.fault.code) data.fault = error.fault.code;
      return data;
    }
    function noteHistoryAttempt(fields) {
      reporter.lastHistory = fields;
      if (fields && fields.ok) reporter.lastHistoryError = null;
      else if (fields && fields.error) reporter.lastHistoryError = fields.error;
    }
    function loadReportPrefs() {
      return Promise.resolve(ctx.storage.get(STORAGE_REPORT)).then(function(saved) {
        if (saved && typeof saved === "object") {
          if (typeof saved.listen === "boolean") reporter.enabled.listen = saved.listen;
          if (typeof saved.history === "boolean") reporter.enabled.history = saved.history;
        }
        reporter.ready = true;
      }).catch(function() {
        reporter.ready = true;
      });
    }
    function saveReportPrefs() {
      return Promise.resolve(
        ctx.storage.set(STORAGE_REPORT, {
          listen: !!reporter.enabled.listen,
          history: !!reporter.enabled.history
        })
      ).catch(function() {
      });
    }
    function resetReportSession() {
      stopProgressPoll();
      reporter.stages = null;
      reporter.stagesAt = 0;
      reporter.historySent = {};
      reporter.listenMs = 0;
      reporter.listenCheckMs = 0;
      reporter.currentKey = "";
      reporter.lastEventAt = 0;
      reporter.lastRealEventAt = 0;
      reporter.lastRecordKey = "";
    }
    function ensureListenStages(operation) {
      var now = Date.now();
      if (reporter.stages && now - reporter.stagesAt < 6e5) return Promise.resolve(reporter.stages);
      return fetchListenTask(account, operation).then(function(data) {
        reporter.stages = data || null;
        reporter.stagesAt = now;
        return data;
      });
    }
    function sendListenReport(force) {
      return Promise.resolve(account.load()).then(function() {
        if (!account.isSignedIn()) return null;
        var operation = reportCall().operation;
        return ensureListenStages(operation).then(function(task) {
          var list = (task && task.list || []).slice();
          list.sort(function(a, b) {
            return num(a && a.stage) - num(b && b.stage);
          });
          var totalSec = num(task && task.listenTime);
          var localSec = Math.max(0, Math.floor(num(reporter.listenMs) / 1e3));
          var effectiveSec = Math.max(totalSec, localSec);
          var target = null;
          for (var i = 0; i < list.length; i++) {
            var item = list[i];
            if (String(item && item.status) !== "2") continue;
            var needSec = num(item && item.stage) * 60;
            if (!force && !(needSec > 0 && effectiveSec >= needSec)) continue;
            target = item;
            break;
          }
          if (!target) return null;
          return reportListenStage(account, target.id, operation).then(function(data) {
            reporter.stats.listenReports += 1;
            reporter.stats.lastListenAt = Date.now();
            reporter.stats.lastError = "";
            reporter.stagesAt = 0;
            ctx.log.info("波点听歌时长回传成功", {
              stageId: target.id,
              stageMinutes: num(target && target.stage),
              listenTime: num(data && data.listenTime)
            });
            return { stageId: target.id, listenTime: num(data && data.listenTime) };
          });
        });
      }).catch(function(error) {
        reporter.stats.lastError = error && error.message || "listen-report";
        ctx.log.warn("波点听歌时长回传失败（不影响播放）", reportErrorData(error));
        return null;
      });
    }
    function sendHistoryReport(musicId) {
      var id = num(musicId);
      if (!Number.isSafeInteger(id) || id <= 0) {
        ctx.log.warn("波点最近播放回传跳过：歌曲 ID 无效", { musicId: str(musicId) });
        return Promise.resolve(false);
      }
      var startedAt = Date.now();
      reporter.stats.historyAttempts += 1;
      ctx.log.debug("波点最近播放回传开始", { musicId: id });
      return Promise.resolve(account.load()).then(function() {
        if (!account.isSignedIn()) {
          ctx.log.warn("波点最近播放回传跳过：尚未登录", { musicId: id });
          noteHistoryAttempt({ ok: false, musicId: id, reason: "not-signed-in", at: startedAt });
          return false;
        }
        var operation = reportCall().operation;
        return reportPlayHistory(account, id, operation).then(
          function() {
            reporter.stats.historyReports += 1;
            reporter.stats.lastHistoryAt = Date.now();
            reporter.stats.lastError = "";
            reporter.historyFailStreak = 0;
            reporter.historyBlockedUntil = 0;
            ctx.log.info("波点最近播放回传成功", {
              musicId: id,
              elapsedMs: Date.now() - startedAt
            });
            noteHistoryAttempt({
              ok: true,
              musicId: id,
              at: Date.now(),
              elapsedMs: Date.now() - startedAt
            });
            return true;
          },
          function(error) {
            var detail = reportErrorData(error);
            reporter.historySent[String(musicId)] = false;
            reporter.stats.lastError = detail.message || "history-report";
            reporter.historyFailStreak += 1;
            if (reporter.historyFailStreak >= 3) {
              reporter.historyBlockedUntil = Date.now() + 6e5;
              reporter.historyBlockedLogged = false;
              ctx.log.warn(
                "波点最近播放回传连续失败，已暂停 10 分钟后再试（不影响播放）",
                Object.assign({ musicId: id, failStreak: reporter.historyFailStreak }, detail)
              );
            } else {
              ctx.log.warn(
                "波点最近播放回传失败（不影响播放）",
                Object.assign({ musicId: id, failStreak: reporter.historyFailStreak }, detail)
              );
            }
            noteHistoryAttempt({
              ok: false,
              musicId: id,
              at: Date.now(),
              error: detail
            });
            return false;
          }
        );
      }).catch(function(error) {
        var detail = reportErrorData(error);
        reporter.stats.lastError = detail.message || "history-report";
        ctx.log.warn("波点最近播放回传异常（不影响播放）", Object.assign({ musicId: id }, detail));
        noteHistoryAttempt({ ok: false, musicId: id, at: Date.now(), error: detail });
        return false;
      });
    }
    function maybeReportHistory(key, pos) {
      if (!reporter.enabled.history) return;
      if (Date.now() < reporter.historyBlockedUntil) {
        if (!reporter.historyBlockedLogged) {
          reporter.historyBlockedLogged = true;
          ctx.log.debug("波点最近播放回传处于熔断期，暂不上报", {
            until: reporter.historyBlockedUntil
          });
        }
        return;
      }
      if (!key) return;
      if (reporter.historySent[key]) {
        if (reporter.historySentSkipKey !== key) {
          reporter.historySentSkipKey = key;
          ctx.log.info("波点最近播放本会话已回传，跳过重复上报", { musicId: key });
        }
        return;
      }
      if (num(pos) < HISTORY_REPORT_AFTER_MS) return;
      if (!account.isSignedIn()) {
        ctx.log.debug("波点最近播放回传跳过：尚未登录", { musicId: key, positionMs: num(pos) });
        return;
      }
      reporter.historySent[key] = true;
      ctx.log.info("触发波点最近播放回传", { musicId: key, positionMs: num(pos) });
      sendHistoryReport(key);
    }
    function maybeReportListen() {
      if (!reporter.enabled.listen || reporter.busy) return;
      if (reporter.listenCheckMs < LISTEN_CHECK_INTERVAL_MS) return;
      reporter.listenCheckMs = 0;
      if (!account.isSignedIn()) return;
      reporter.busy = true;
      sendListenReport(false).catch(function() {
      }).then(function() {
        reporter.busy = false;
      });
    }
    function sendPlayRecord(trackId, posSec, durSec, operate) {
      if (!account.isSignedIn() || !trackId) return Promise.resolve(false);
      var operation = reportCall().operation;
      return reportMusicRecord(
        account,
        { id: trackId, currentSpt: posSec, currentDur: durSec, pSrc: "推荐", operate },
        operation
      ).then(
        function() {
          reporter.stats.recordReports += 1;
          reporter.stats.lastRecordAt = Date.now();
          return true;
        },
        function(error) {
          ctx.log.warn(
            "波点播放记录上报失败（不影响播放）",
            Object.assign({ musicId: trackId }, reportErrorData(error))
          );
          return false;
        }
      );
    }
    function flushPlayRecord(operate) {
      if (!reporter.enabled.history) return;
      if (!reporter.currentTrackId) return;
      if (!account.isSignedIn()) return;
      if (reporter.lastRecordKey === reporter.currentTrackId && Date.now() - reporter.lastRecordAt < 2e3) {
        return;
      }
      var durSec = Math.max(0, Math.round(num(reporter.trackDurationMs) / 1e3));
      if (durSec < 1) return;
      var posSec = durSec;
      reporter.lastRecordAt = Date.now();
      reporter.lastRecordKey = reporter.currentTrackId;
      ctx.log.debug("波点播放记录补报", {
        musicId: reporter.currentTrackId,
        positionSeconds: posSec,
        durationSeconds: durSec,
        operate: num(operate)
      });
      sendPlayRecord(reporter.currentTrackId, posSec, durSec, operate === void 0 ? 0 : operate);
    }
    function startProgressPoll() {
      if (reporter.progressTimer) return;
      if (typeof setInterval !== "function") return;
      if (ctx.host && ctx.host.mode === "development") return;
      reporter.progressTimer = setInterval(function() {
        if (!reporter.currentKey) return;
        if (!reporter.enabled.history && !reporter.enabled.listen) return;
        if (Date.now() - reporter.lastRealEventAt < 7e3) return;
        if (!ctx.player || typeof ctx.player.getState !== "function") return;
        if (reporter.polling) return;
        reporter.polling = true;
        Promise.resolve(ctx.player.getState(radioEventCall())).then(function(state) {
          if (!state) return;
          if (!reporter.pollLogged) {
            reporter.pollLogged = true;
            ctx.log.info(
              "播放事件未持续推送，已启用状态轮询（仅用于累计听歌时长、检测切歌/播完；不会重复上报播放记录）"
            );
          }
          onPlaybackForReport(state, "poll");
        }).catch(function(error) {
          if (!reporter.pollWarned) {
            reporter.pollWarned = true;
            ctx.log.warn("播放状态轮询失败，最近播放可能无法更新", reportErrorData(error));
          }
        }).then(function() {
          reporter.polling = false;
        });
      }, 5e3);
      if (reporter.progressTimer && typeof reporter.progressTimer.unref === "function") {
        reporter.progressTimer.unref();
      }
    }
    function stopProgressPoll() {
      if (!reporter.progressTimer) return;
      if (typeof clearInterval === "function") clearInterval(reporter.progressTimer);
      reporter.progressTimer = null;
    }
    function onPlaybackForReport(state, source) {
      if (!state) return;
      var ref = state.track && state.track.ref;
      var key = ref && ref.providerId === PROVIDER_ID && ref.id ? str(ref.id) : "";
      var now = Date.now();
      if (source !== "poll") reporter.lastRealEventAt = now;
      if (str(state.status) === "paused") {
        if (reporter.currentKey && key === reporter.currentKey) {
          reporter.lastPosMs = num(state.positionMs, reporter.lastPosMs);
          reporter.trackDurationMs = num(state.durationMs, reporter.trackDurationMs);
          reporter.lastEventAt = 0;
          stopProgressPoll();
        }
        return;
      }
      if (!key || str(state.status) !== "playing") {
        if (reporter.currentKey) {
          if (key === reporter.currentKey) {
            reporter.lastPosMs = num(state.positionMs, reporter.lastPosMs);
            reporter.trackDurationMs = num(state.durationMs, reporter.trackDurationMs);
          }
          flushPlayRecord(0);
          ctx.log.debug("波点最近播放跟踪结束", {
            musicId: reporter.currentKey,
            status: str(state.status)
          });
          delete reporter.historySent[reporter.currentKey];
          if (reporter.historySentSkipKey === reporter.currentKey) reporter.historySentSkipKey = "";
        }
        reporter.currentKey = "";
        reporter.lastEventAt = 0;
        reporter.currentTrackId = "";
        stopProgressPoll();
        return;
      }
      var pos = num(state.positionMs, 0);
      if (reporter.currentKey && key !== reporter.currentKey) {
        flushPlayRecord(5);
        delete reporter.historySent[reporter.currentKey];
        if (reporter.historySentSkipKey === reporter.currentKey) reporter.historySentSkipKey = "";
      }
      reporter.currentTrackId = key;
      reporter.lastPosMs = pos;
      reporter.trackDurationMs = num(state.durationMs, 0);
      if (key !== reporter.currentKey) {
        ctx.log.debug("波点最近播放开始跟踪", {
          musicId: key,
          positionMs: pos,
          durationMs: reporter.trackDurationMs,
          source: source || "event"
        });
        reporter.currentKey = key;
        reporter.lastEventAt = now;
        reporter.lastRecordAt = 0;
        startProgressPoll();
        if (reporter.enabled.history && account.isSignedIn()) {
          try {
            reportNowPlaying(account, key, 1, reportCall().operation).catch(function(error) {
              ctx.log.debug("波点正在听状态上报失败（不影响播放）", reportErrorData(error));
            });
          } catch (error) {
          }
        }
        maybeReportHistory(key, pos);
        return;
      }
      if (!reporter.progressTimer) startProgressPoll();
      var delta = now - reporter.lastEventAt;
      if (delta > 0 && delta < 2e4) {
        reporter.listenMs += delta;
        reporter.listenCheckMs += delta;
      }
      reporter.lastEventAt = now;
      maybeReportHistory(key, pos);
      maybeReportListen();
    }
    function startReportSubscription() {
      if (reporter.unsub) return;
      if (!ctx.events || typeof ctx.events.on !== "function") {
        ctx.log.info("宿主未连接播放事件，听歌时长 / 最近播放回传已停用");
        return;
      }
      try {
        var dispose = ctx.events.on(
          "player.changed",
          function(state) {
            onPlaybackForReport(state);
          },
          radioEventCall()
        );
        reporter.unsub = typeof dispose === "function" ? dispose : null;
        ctx.log.info("已订阅播放心跳，听歌时长 / 最近播放回传已启用");
        ctx.effects.add(function() {
          try {
            if (typeof dispose === "function") dispose();
          } catch (error) {
          }
          reporter.unsub = null;
          flushPlayRecord();
          stopProgressPoll();
        });
      } catch (error) {
        ctx.log.warn("无法订阅播放事件，听歌时长 / 最近播放回传已停用", {
          message: error && error.message || ""
        });
      }
    }
    register("report.status", function() {
      var sent = 0;
      for (var key in reporter.historySent) {
        if (Object.prototype.hasOwnProperty.call(reporter.historySent, key) && reporter.historySent[key]) sent += 1;
      }
      return Promise.resolve({
        listen: !!reporter.enabled.listen,
        history: !!reporter.enabled.history,
        ready: !!reporter.ready,
        currentTrackId: reporter.currentTrackId,
        progressPolling: !!reporter.progressTimer,
        lastRealEventAt: reporter.lastRealEventAt,
        listenSeconds: Math.round(reporter.listenMs / 1e3),
        historySentCount: sent,
        historyFailStreak: reporter.historyFailStreak,
        historyBlocked: Date.now() < reporter.historyBlockedUntil,
        historyBlockedUntil: reporter.historyBlockedUntil,
        lastHistory: reporter.lastHistory,
        lastHistoryError: reporter.lastHistoryError,
        stats: {
          listenReports: reporter.stats.listenReports,
          historyReports: reporter.stats.historyReports,
          historyAttempts: reporter.stats.historyAttempts,
          recordReports: reporter.stats.recordReports,
          lastListenAt: reporter.stats.lastListenAt,
          lastHistoryAt: reporter.stats.lastHistoryAt,
          lastRecordAt: reporter.stats.lastRecordAt,
          lastError: reporter.stats.lastError
        }
      });
    });
    register("report.configure", function(input) {
      if (input && typeof input.listen === "boolean") reporter.enabled.listen = input.listen;
      if (input && typeof input.history === "boolean") reporter.enabled.history = input.history;
      return saveReportPrefs().then(function() {
        return { ok: true, listen: !!reporter.enabled.listen, history: !!reporter.enabled.history };
      });
    });
    register("report.flush", function(input) {
      var kind = str(input && input.kind) || "listen";
      if (kind === "history") {
        var musicId = input ? input.musicId !== void 0 ? input.musicId : input.ref && input.ref.id : void 0;
        if (musicId === void 0 || musicId === null || musicId === "") musicId = reporter.currentTrackId;
        return sendHistoryReport(musicId).then(function(ok) {
          return {
            ok: !!ok,
            kind: "history",
            musicId: num(musicId),
            lastHistory: reporter.lastHistory,
            lastHistoryError: reporter.lastHistoryError
          };
        });
      }
      return sendListenReport(true).then(function(result) {
        return {
          ok: !!result,
          kind: "listen",
          stageId: result ? result.stageId : 0,
          listenTime: result ? result.listenTime : 0
        };
      });
    });
    register("login.sendCode", function(input, operation) {
      var mobile = str(input && input.mobile).replace(/\D/g, "");
      if (!/^1\d{10}$/.test(mobile)) {
        return Promise.reject(makeError("UNSUPPORTED", "请输入 11 位手机号"));
      }
      return Promise.resolve(account.load()).then(function() {
        return sendSmsCode(account, mobile, operation);
      }).then(function() {
        return { ok: true, message: "验证码已发送，请注意查收短信" };
      });
    });
    register("login.submit", function(input, operation) {
      var mobile = str(input && input.mobile).replace(/\D/g, "");
      var code = str(input && input.code).replace(/\D/g, "");
      if (!/^1\d{10}$/.test(mobile)) return Promise.reject(makeError("UNSUPPORTED", "请输入 11 位手机号"));
      if (!code) return Promise.reject(makeError("UNSUPPORTED", "请输入短信验证码"));
      return Promise.resolve(account.load()).then(function() {
        return loginByMobile(account, mobile, code, operation);
      }).then(function(data) {
        return adoptLoginSession(data);
      }).then(function(session) {
        pendingPhoneCredential = session.token;
        var summary = account.summary();
        return {
          ok: true,
          signedIn: true,
          displayName: summary.displayName,
          badge: summary.badge || ""
        };
      });
    });
    register("ui.theme", function() {
      return Promise.resolve().then(function() {
        if (ctx.app && typeof ctx.app.getInfo === "function") return ctx.app.getInfo();
        return null;
      }).then(function(info) {
        if (info && info.theme === "dark") {
          viewTheme = "dark";
          return { theme: "dark" };
        }
        if (info && info.theme === "light") {
          viewTheme = "light";
          return { theme: "light" };
        }
        viewTheme = "";
        return { theme: null };
      }).catch(function() {
        return { theme: null };
      });
    });
    function pushViewTheme(theme) {
      viewTheme = theme;
      var targets = ["login", "recommend"];
      for (var i = 0; i < targets.length; i++) {
        try {
          var payload = { theme };
          if (targets[i] === "recommend" && (radio.active || radio.reason)) payload.radio = radioSnapshot();
          Promise.resolve(ctx.ui.views.setState(targets[i], payload)).catch(function() {
          });
        } catch (error) {
        }
      }
    }
    function watchTheme() {
      if (!ctx.events || typeof ctx.events.on !== "function") return;
      try {
        ctx.effects.add(
          ctx.events.on("theme.changed", function(value) {
            pushViewTheme(value && value.theme === "dark" ? "dark" : "light");
          })
        );
      } catch (error) {
        ctx.log.warn("无法订阅主题切换事件", { message: error && error.message || "" });
      }
    }
    watchTheme();
    return Promise.resolve(account.load()).then(function() {
      loadReportPrefs();
      startReportSubscription();
      return function() {
        try {
          if (reporter.unsub) reporter.unsub();
        } catch (error) {
        }
        reporter.unsub = null;
        return stopRadio("unload", false);
      };
    });
  }
  var index_default = definePlugin(activate);
  return __toCommonJS(index_exports);
})();

if (typeof __ceru_entry.default !== "function") throw new Error("Entry must default-export a function");
return __ceru_entry.default(ctx);
};

// Visible plugin surface: login
const ViewLoginSurface = /* @ceru-self-contained */ async function ViewLoginSurface(ctx) {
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

  // src/views/login.js
  var login_exports = {};
  __export(login_exports, {
    default: () => login_default
  });

  // node_modules/@shiqianjiang/ceru-plugin-sdk/dist/index.js
  function defineSurface(entry) {
    return entry;
  }

  // src/views/styles.js
  function pluginSurfaceCss() {
    return [
      /* ---------- 语义 token：浅色（默认） ---------- */
      ":root{color-scheme:light;--bd-fg:#152321;--bd-fg-muted:#46564f;--bd-fg-subtle:#5c6d66;",
      "--bd-line:rgba(18,40,34,.14);--bd-line-strong:rgba(18,40,34,.26);--bd-field:#f5faf8;--bd-field-hover:#eaf4f0;",
      "--bd-bg:#ffffff;--bd-surface:#ffffff;--bd-accent:#0b6b62;--bd-accent-hover:#08554e;--bd-on-accent:#ffffff;--bd-ring:rgba(11,107,98,.32);",
      "--bd-ok:#146c37;--bd-danger:#b3261e;--bd-brand-ink:#1d2b29;",
      "--bd-brand-a:#e9f9cb;--bd-brand-b:#a9f2dd;--bd-brand-c:#3fe0cf;",
      /* 阴影 / 光圈统一走 token：深色下要更沉，浅色下才够轻 */
      "--bd-edge:rgba(20,60,50,.10);--bd-shadow:rgba(10,40,34,.90);--bd-shadow-soft:rgba(10,30,25,.12);--bd-halo:rgba(34,160,110,.20)}",
      /* ---------- 深色 ---------- */
      ':root[data-theme="dark"]{color-scheme:dark;--bd-fg:#eef7f3;--bd-fg-muted:#b2c4bd;--bd-fg-subtle:#93a8a1;',
      "--bd-line:rgba(226,246,238,.16);--bd-line-strong:rgba(226,246,238,.28);--bd-field:#16201d;--bd-field-hover:#1d2926;",
      "--bd-bg:#0f1412;--bd-surface:#1b2422;--bd-accent:#5eead4;--bd-accent-hover:#99f6e4;--bd-on-accent:#04241f;--bd-ring:rgba(94,234,212,.34);",
      "--bd-ok:#86efac;--bd-danger:#fca5a5;--bd-brand-ink:#1d2b29;",
      "--bd-brand-a:#e9f9cb;--bd-brand-b:#a9f2dd;--bd-brand-c:#3fe0cf;",
      "--bd-edge:rgba(0,0,0,.55);--bd-shadow:rgba(0,0,0,.85);--bd-shadow-soft:rgba(0,0,0,.5);--bd-halo:rgba(134,239,172,.22)}",
      /* ---------- 基础 ---------- */
      "*,*::before,*::after{box-sizing:border-box}",
      /* 宿主的 iframe 外壳不带底色，整屏底色得自己铺，否则深色下会露出白色 */
      "html,body{background:var(--bd-bg)}",
      /* 自绘底色：iframe 默认透明，深色下若透出宿主外框会和 --bd-fg 撞色，必须自己铺一层 */
      '.bd-surface{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif;color:var(--bd-fg);background:var(--bd-bg);-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}',
      ".bd-surface ::selection{background:rgba(63,224,207,.32);color:var(--bd-fg)}",
      ".bd-surface :focus-visible{outline:none;box-shadow:0 0 0 3px var(--bd-ring);border-radius:10px}",
      ".bd-surface ::-webkit-scrollbar{width:8px;height:8px}",
      ".bd-surface ::-webkit-scrollbar-thumb{background:var(--bd-line-strong);border-radius:999px}",
      /* ---------- 品牌头 ---------- */
      ".bd-brand{width:42px;height:42px;border-radius:13px;overflow:hidden;background:linear-gradient(135deg,var(--bd-brand-a),var(--bd-brand-b) 48%,var(--bd-brand-c));display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;color:var(--bd-brand-ink);box-shadow:0 0 0 1px var(--bd-edge),0 10px 22px -16px var(--bd-shadow)}",
      ".bd-brand-img{width:100%;height:100%;object-fit:cover;display:block}",
      ".bd-head{display:flex;align-items:center;gap:13px;margin:0 0 18px}",
      ".bd-title{font-size:16px;font-weight:650;letter-spacing:-.012em;line-height:1.25;margin:0}",
      ".bd-sub{font-size:12px;color:var(--bd-fg-muted);line-height:1.5;margin:3px 0 0}",
      ".bd-desc{font-size:12.5px;color:var(--bd-fg-muted);line-height:1.66;margin:0 0 18px}",
      /* ---------- 表单 ---------- */
      ".bd-field{margin-bottom:12px}",
      ".bd-label{display:block;font-size:12px;font-weight:600;color:var(--bd-fg-muted);letter-spacing:.01em;margin-bottom:7px}",
      ".bd-input{width:100%;height:40px;padding:0 12px;border-radius:10px;border:1px solid var(--bd-line);background:var(--bd-field);color:var(--bd-fg);font:inherit;font-size:14px;line-height:38px;transition:border-color .16s ease,box-shadow .16s ease,background .16s ease;caret-color:var(--bd-accent)}",
      ".bd-input::placeholder{color:var(--bd-fg-subtle);opacity:1}",
      ".bd-input:hover{border-color:var(--bd-line-strong)}",
      ".bd-input:focus{border-color:var(--bd-accent);box-shadow:0 0 0 3px var(--bd-ring);outline:none}",
      ".bd-input:disabled{opacity:.6;cursor:not-allowed}",
      ".bd-row{display:flex;gap:8px;align-items:stretch}",
      ".bd-row .bd-input{flex:1 1 auto;width:auto;min-width:0}",
      /* ---------- 按钮 ---------- */
      ".bd-btn{height:40px;padding:0 14px;border-radius:10px;border:1px solid var(--bd-line-strong);background:transparent;color:var(--bd-fg);font:inherit;font-size:13px;font-weight:650;letter-spacing:.01em;white-space:nowrap;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:7px;transition:background .16s ease,border-color .16s ease,color .16s ease,transform .08s ease,opacity .16s ease}",
      ".bd-btn:hover{background:var(--bd-field-hover)}",
      ".bd-btn:active{transform:translateY(1px)}",
      ".bd-btn:focus-visible{outline:none;box-shadow:0 0 0 3px var(--bd-ring)}",
      ".bd-btn:disabled{opacity:.55;cursor:not-allowed;transform:none}",
      ".bd-primary{background:var(--bd-accent);border-color:transparent;color:var(--bd-on-accent)}",
      ".bd-primary:hover{background:var(--bd-accent-hover)}",
      ".bd-block{width:100%}",
      /* ---------- 消息 / 提示 ---------- */
      ".bd-msg{display:flex;gap:8px;align-items:flex-start;margin-top:14px;font-size:12.5px;line-height:1.6;min-height:20px;color:var(--bd-fg-muted)}",
      '.bd-msg::before{content:"";width:6px;height:6px;margin-top:7px;border-radius:50%;flex:0 0 auto;background:currentColor;opacity:.75}',
      ".bd-msg:empty::before{display:none}",
      ".bd-ok{color:var(--bd-ok)}",
      ".bd-err{color:var(--bd-danger)}",
      ".bd-hint{font-size:11.5px;color:var(--bd-fg-subtle);line-height:1.7;margin:14px 0 0}",
      /* ---------- 账号信息 ---------- */
      ".bd-user{display:flex;align-items:center;gap:12px;margin:0 0 18px}",
      ".bd-avatar,.bd-avatar-fallback{width:48px;height:48px;border-radius:50%;flex:0 0 auto;box-shadow:inset 0 0 0 1px var(--bd-line)}",
      ".bd-avatar{object-fit:cover;background:var(--bd-field)}",
      ".bd-avatar-fallback{display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:700;color:var(--bd-brand-ink);background:linear-gradient(135deg,var(--bd-brand-a),var(--bd-brand-b) 48%,var(--bd-brand-c));box-shadow:inset 0 0 0 1px var(--bd-edge)}",
      ".bd-name{font-size:14.5px;font-weight:650;line-height:1.3;word-break:break-all}",
      ".bd-badge{display:inline-block;margin-left:6px;padding:1px 7px;border-radius:999px;background:var(--bd-accent);color:var(--bd-on-accent);font-size:10px;font-weight:700;letter-spacing:.02em;vertical-align:1px}",
      ".bd-actions{display:flex;flex-direction:column;gap:8px;margin-top:4px}",
      ".bd-link{color:var(--bd-accent);font-size:12px;font-weight:650;text-decoration:underline;text-underline-offset:2px;cursor:pointer}"
    ].join("");
  }
  function surfaceCss() {
    return pluginSurfaceCss() + [
      ".bd-wrap{padding:20px 20px 24px}",
      /* 登录方式页签 */
      ".bd-tabs{display:flex;gap:6px;padding:4px;margin:0 0 16px;border-radius:12px;background:var(--bd-field);border:1px solid var(--bd-line)}",
      ".bd-tab{flex:1 1 0;height:34px;border:0;border-radius:9px;background:transparent;color:var(--bd-fg-muted);font:inherit;font-size:12.5px;font-weight:650;cursor:pointer;transition:background .16s ease,color .16s ease,box-shadow .16s ease}",
      ".bd-tab:hover{color:var(--bd-fg)}",
      ".bd-tab:focus-visible{outline:none;box-shadow:0 0 0 3px var(--bd-ring)}",
      '.bd-tab[aria-selected="true"]{background:var(--bd-surface);color:var(--bd-fg);box-shadow:0 1px 2px var(--bd-shadow-soft)}',
      /* 二维码登录 */
      ".bd-qr{display:flex;flex-direction:column;align-items:center;gap:12px;margin:4px 0 2px}",
      /* 白底是扫码对比度的刚需，深色下也不改；只把描边和投影换成 token，让白卡片在暗色面板上仍有边界 */
      ".bd-qr-box{width:216px;height:216px;display:flex;align-items:center;justify-content:center;padding:10px;border-radius:16px;background:#fff;box-shadow:inset 0 0 0 1px var(--bd-line),0 10px 26px -20px var(--bd-shadow)}",
      ".bd-qr-box canvas{display:block;width:196px;height:196px}",
      ".bd-qr-skel{width:196px;height:196px;border-radius:10px;background:linear-gradient(100deg,var(--bd-field) 20%,var(--bd-field-hover) 40%,var(--bd-field) 60%);background-size:220% 100%;animation:bd-shimmer 1.4s linear infinite}",
      "@keyframes bd-shimmer{from{background-position:120% 0}to{background-position:-120% 0}}",
      ".bd-qr-status{font-size:12.5px;line-height:1.6;color:var(--bd-fg-muted);text-align:center;min-height:20px}",
      ".bd-qr-bad{color:var(--bd-danger)}",
      "@media (prefers-reduced-motion: reduce){.bd-qr-skel{animation:none}}",
      /* 二维码框始终是白底卡片，深色下只要给它一圈亮描边就够，投影保持沉 */
      ':root[data-theme="dark"] .bd-qr-box{box-shadow:inset 0 0 0 1px rgba(255,255,255,.16),0 12px 28px -20px var(--bd-shadow)}',
      /* 骨架屏长在白卡片里，必须继续用浅灰；跟着深色 field 走会变成一块深绿方块，像二维码坏了 */
      ':root[data-theme="dark"] .bd-qr-skel{background:linear-gradient(100deg,#e7eeeb 20%,#f6faf8 40%,#e7eeeb 60%);background-size:220% 100%}'
    ].join("");
  }

  // src/views/logo.js
  var LOGO_URL = "data:image/webp;base64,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";

  // src/views/theme.js
  var WRITES = /* @__PURE__ */ new WeakMap();
  function stateFor(root) {
    let state = WRITES.get(root);
    if (!state) {
      state = { lastApplied: null, hostOwned: false };
      WRITES.set(root, state);
    }
    return state;
  }
  function currentRoot() {
    if (typeof document === "undefined") return null;
    return document.documentElement || null;
  }
  function readHostTheme() {
    const root = currentRoot();
    if (!root || !root.dataset) return null;
    const value = root.dataset.theme;
    return value === "dark" || value === "light" ? value : null;
  }
  function hostOwnsTheme() {
    const root = currentRoot();
    if (!root) return false;
    const state = stateFor(root);
    if (state.hostOwned) return true;
    const current = readHostTheme();
    if (current === null) return false;
    if (current === state.lastApplied) return false;
    state.hostOwned = true;
    return true;
  }
  function applyTheme(mode) {
    const next = mode === "dark" ? "dark" : mode === "light" ? "light" : null;
    if (!next) return null;
    const root = currentRoot();
    if (!root) return null;
    root.setAttribute("data-theme", next);
    try {
      root.style.colorScheme = next;
    } catch (error) {
    }
    stateFor(root).lastApplied = next;
    return next;
  }
  function applyPushedTheme(mode) {
    return applyTheme(mode);
  }
  function noop() {
  }
  function syncTheme(ctx) {
    if (hostOwnsTheme()) return noop;
    let live = true;
    let media = null;
    let onMedia = null;
    function stopMedia() {
      if (media && onMedia) {
        if (typeof media.removeEventListener === "function") media.removeEventListener("change", onMedia);
        else if (typeof media.removeListener === "function") media.removeListener(onMedia);
      }
      media = null;
      onMedia = null;
    }
    function useSystemTheme() {
      if (!live || hostOwnsTheme()) return;
      if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
        applyTheme("light");
        return;
      }
      media = window.matchMedia("(prefers-color-scheme: dark)");
      applyTheme(media.matches ? "dark" : "light");
      onMedia = function() {
        if (live && !hostOwnsTheme()) applyTheme(media.matches ? "dark" : "light");
      };
      if (typeof media.addEventListener === "function") media.addEventListener("change", onMedia);
      else if (typeof media.addListener === "function") media.addListener(onMedia);
    }
    try {
      Promise.resolve(ctx && typeof ctx.invoke === "function" ? ctx.invoke("ui.theme") : null).then(function(result) {
        if (!live) return;
        const mode = result && result.theme;
        if (mode === "dark" || mode === "light") {
          if (!hostOwnsTheme()) applyTheme(mode);
          return;
        }
        useSystemTheme();
      }).catch(function() {
        if (live) useSystemTheme();
      });
    } catch (error) {
      useSystemTheme();
    }
    return function cleanup() {
      live = false;
      stopMedia();
    };
  }

  // src/views/login.js
  var login_default = defineSurface((ctx) => {
    const state = {
      method: "qr",
      mobile: "",
      code: "",
      busy: false,
      message: "",
      messageKind: "",
      qrStatus: "waiting",
      expiresAt: 0,
      countdown: 0
    };
    let disposed = false;
    let countdownTimer = null;
    let qrTimer = null;
    const root = ctx.root;
    root.replaceChildren();
    const style = document.createElement("style");
    style.textContent = surfaceCss() + ".bd-block{width:100%}";
    root.appendChild(style);
    const wrap = document.createElement("div");
    wrap.className = "bd-wrap bd-surface";
    wrap.innerHTML = [
      '<div class="bd-head">',
      '  <span class="bd-brand" aria-hidden="true"><img class="bd-brand-img" alt="" src="' + LOGO_URL + '" /></span>',
      '  <div><div class="bd-title">波点音乐</div><p class="bd-sub" data-sub>扫码登录</p></div>',
      "</div>",
      '<div class="bd-tabs" role="tablist" aria-label="登录方式">',
      '  <button type="button" class="bd-tab" role="tab" data-method="qr" aria-selected="true">扫码登录</button>',
      '  <button type="button" class="bd-tab" role="tab" data-method="phone" aria-selected="false">手机号登录</button>',
      "</div>",
      '<div data-panel="qr">',
      '  <p class="bd-desc">打开波点 App「扫一扫」扫描二维码，扫码即同意登录。</p>',
      '  <div class="bd-qr">',
      '    <div class="bd-qr-box" data-qr-box>',
      '      <div class="bd-qr-skel" data-qr-skel aria-hidden="true"></div>',
      '      <img data-qr-img alt="波点音乐登录二维码" style="display:none;width:196px;height:196px" />',
      "    </div>",
      '    <p class="bd-qr-status" data-qr-status role="status" aria-live="polite">正在获取二维码…</p>',
      "  </div>",
      "</div>",
      '<div data-panel="phone" style="display:none">',
      '  <p class="bd-desc">登录后同步你的歌单，并以账号权益解析播放地址。验证码会发送到你的手机。</p>',
      '  <div class="bd-field"><label class="bd-label" for="bd-mobile">手机号</label><div class="bd-row">',
      '    <input id="bd-mobile" class="bd-input" data-field="mobile" type="tel" inputmode="numeric" autocomplete="tel" maxlength="11" placeholder="11 位手机号" />',
      '    <button type="button" class="bd-btn" data-act="send">获取验证码</button>',
      "  </div></div>",
      '  <div class="bd-field"><label class="bd-label" for="bd-code">短信验证码</label>',
      '    <input id="bd-code" class="bd-input" data-field="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="6 位验证码" />',
      "  </div>",
      '  <button type="button" class="bd-btn bd-primary bd-block" data-act="login">登录</button>',
      '  <p class="bd-hint">凭据仅保存在本机插件存储中，不会进入澜音账号。</p>',
      "</div>",
      '<p class="bd-msg" data-msg role="status" aria-live="polite"></p>',
      '<button type="button" class="bd-btn bd-block" data-act="cancel">取消登录</button>'
    ].join("");
    root.appendChild(wrap);
    const panels = {
      qr: wrap.querySelector('[data-panel="qr"]'),
      phone: wrap.querySelector('[data-panel="phone"]')
    };
    const tabs = wrap.querySelectorAll("[data-method]");
    const sub = wrap.querySelector("[data-sub]");
    const qrImg = wrap.querySelector("[data-qr-img]");
    const qrSkel = wrap.querySelector("[data-qr-skel]");
    const qrStatus = wrap.querySelector("[data-qr-status]");
    const messageNode = wrap.querySelector("[data-msg]");
    const sendBtn = wrap.querySelector('[data-act="send"]');
    const loginBtn = wrap.querySelector('[data-act="login"]');
    const mobileInput = wrap.querySelector('[data-field="mobile"]');
    const codeInput = wrap.querySelector('[data-field="code"]');
    function errorText(error) {
      if (!error) return "操作失败";
      return String(error.message || error).replace(/^Error:\s*/, "");
    }
    function setMessage(text, kind) {
      state.message = text || "";
      state.messageKind = kind || "";
      messageNode.textContent = state.message;
      messageNode.className = "bd-msg" + (kind === "error" ? " bd-err" : kind === "ok" ? " bd-ok" : "");
      messageNode.setAttribute("role", kind === "error" ? "alert" : "status");
    }
    function setBusy(busy) {
      state.busy = !!busy;
      if (sendBtn) sendBtn.disabled = state.busy || state.countdown > 0;
      if (loginBtn) loginBtn.disabled = state.busy;
      if (loginBtn) loginBtn.textContent = state.busy ? "登录中…" : "登录";
    }
    function qrStatusText() {
      if (state.qrStatus === "scanned") return "已扫码，请在手机上确认登录";
      if (state.expiresAt && Date.now() > state.expiresAt) return "二维码已过期，请关闭弹窗后重新登录";
      if (!state.expiresAt) return "正在获取二维码…";
      const remain = Math.max(0, Math.round((state.expiresAt - Date.now()) / 1e3));
      const mm = Math.floor(remain / 60);
      const ss = remain % 60;
      return "等待扫码 · 剩余 " + mm + ":" + (ss < 10 ? "0" : "") + ss;
    }
    function updateQrStatus() {
      if (!qrStatus) return;
      qrStatus.textContent = qrStatusText();
      qrStatus.className = "bd-qr-status" + (state.qrStatus === "scanned" ? "" : state.expiresAt && Date.now() > state.expiresAt ? " bd-qr-bad" : "");
    }
    function applyHostState(next) {
      if (!next || typeof next !== "object") return;
      if (next.theme) applyPushedTheme(next.theme);
      const login = next.login;
      if (login && typeof login === "object") {
        if (typeof login.image === "string" && login.image) {
          qrImg.src = login.image;
          qrImg.style.display = "block";
          qrSkel.style.display = "none";
        }
        if (typeof login.status === "string") state.qrStatus = login.status;
        if (Number.isFinite(login.expiresAt)) state.expiresAt = login.expiresAt;
        updateQrStatus();
      }
    }
    function switchMethod(method) {
      if (state.busy || state.method === method) return;
      state.method = method;
      for (let i = 0; i < tabs.length; i++) {
        tabs[i].setAttribute("aria-selected", tabs[i].getAttribute("data-method") === method ? "true" : "false");
      }
      panels.qr.style.display = method === "qr" ? "" : "none";
      panels.phone.style.display = method === "phone" ? "" : "none";
      sub.textContent = method === "qr" ? "扫码登录" : "手机号验证码登录";
      if (method === "phone" && mobileInput) mobileInput.focus();
    }
    function startCountdown(seconds) {
      state.countdown = seconds;
      if (countdownTimer) clearInterval(countdownTimer);
      if (sendBtn) {
        sendBtn.textContent = state.countdown + "s";
        sendBtn.disabled = true;
      }
      countdownTimer = setInterval(() => {
        if (disposed) return;
        state.countdown -= 1;
        if (state.countdown <= 0) {
          state.countdown = 0;
          clearInterval(countdownTimer);
          countdownTimer = null;
          if (sendBtn) {
            sendBtn.textContent = "获取验证码";
            sendBtn.disabled = state.busy;
          }
          return;
        }
        if (sendBtn) sendBtn.textContent = state.countdown + "s";
      }, 1e3);
    }
    async function sendCode() {
      if (state.busy || state.countdown > 0) return;
      setBusy(true);
      setMessage("正在发送验证码…", "");
      try {
        const result = await ctx.invoke("login.sendCode", { mobile: state.mobile });
        setBusy(false);
        startCountdown(60);
        setMessage(result && result.message || "验证码已发送", "ok");
      } catch (error) {
        setBusy(false);
        setMessage(errorText(error), "error");
      }
    }
    async function submitLogin() {
      if (state.busy) return;
      setBusy(true);
      setMessage("正在登录…", "");
      try {
        const result = await ctx.invoke("login.submit", { mobile: state.mobile, code: state.code });
        setBusy(false);
        if (result && result.signedIn) {
          state.code = "";
          if (codeInput) codeInput.value = "";
          setMessage(
            "登录成功" + (result.displayName ? "：" + result.displayName : "") + "，正在同步账号…",
            "ok"
          );
        } else {
          setMessage("登录成功，正在同步账号…", "ok");
        }
      } catch (error) {
        setBusy(false);
        setMessage(errorText(error), "error");
      }
    }
    for (let i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener("click", () => switchMethod(tabs[i].getAttribute("data-method")));
    }
    const fields = wrap.querySelectorAll("[data-field]");
    for (let i = 0; i < fields.length; i++) {
      fields[i].addEventListener("input", (event) => {
        state[event.target.getAttribute("data-field")] = event.target.value;
        if (state.messageKind === "error") setMessage("", "");
      });
      fields[i].addEventListener("keydown", (event) => {
        if (event.key !== "Enter") return;
        event.preventDefault();
        if (event.target.getAttribute("data-field") === "mobile") sendCode();
        else submitLogin();
      });
    }
    const buttons = wrap.querySelectorAll("[data-act]");
    for (let i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", (event) => {
        const action = event.currentTarget.getAttribute("data-act");
        if (action === "send") return sendCode();
        if (action === "login") return submitLogin();
        if (action === "cancel") return void ctx.close();
        return void 0;
      });
    }
    qrTimer = setInterval(updateQrStatus, 1e3);
    const unsubscribe = ctx.subscribe(applyHostState);
    const stopThemeSync = syncTheme(ctx);
    updateQrStatus();
    return function cleanup() {
      disposed = true;
      if (countdownTimer) clearInterval(countdownTimer);
      if (qrTimer) clearInterval(qrTimer);
      countdownTimer = null;
      qrTimer = null;
      if (typeof stopThemeSync === "function") stopThemeSync();
      if (typeof unsubscribe === "function") unsubscribe();
      root.replaceChildren();
    };
  });
  return __toCommonJS(login_exports);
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

  // src/views/styles.js
  function pluginSurfaceCss() {
    return [
      /* ---------- 语义 token：浅色（默认） ---------- */
      ":root{color-scheme:light;--bd-fg:#152321;--bd-fg-muted:#46564f;--bd-fg-subtle:#5c6d66;",
      "--bd-line:rgba(18,40,34,.14);--bd-line-strong:rgba(18,40,34,.26);--bd-field:#f5faf8;--bd-field-hover:#eaf4f0;",
      "--bd-bg:#ffffff;--bd-surface:#ffffff;--bd-accent:#0b6b62;--bd-accent-hover:#08554e;--bd-on-accent:#ffffff;--bd-ring:rgba(11,107,98,.32);",
      "--bd-ok:#146c37;--bd-danger:#b3261e;--bd-brand-ink:#1d2b29;",
      "--bd-brand-a:#e9f9cb;--bd-brand-b:#a9f2dd;--bd-brand-c:#3fe0cf;",
      /* 阴影 / 光圈统一走 token：深色下要更沉，浅色下才够轻 */
      "--bd-edge:rgba(20,60,50,.10);--bd-shadow:rgba(10,40,34,.90);--bd-shadow-soft:rgba(10,30,25,.12);--bd-halo:rgba(34,160,110,.20)}",
      /* ---------- 深色 ---------- */
      ':root[data-theme="dark"]{color-scheme:dark;--bd-fg:#eef7f3;--bd-fg-muted:#b2c4bd;--bd-fg-subtle:#93a8a1;',
      "--bd-line:rgba(226,246,238,.16);--bd-line-strong:rgba(226,246,238,.28);--bd-field:#16201d;--bd-field-hover:#1d2926;",
      "--bd-bg:#0f1412;--bd-surface:#1b2422;--bd-accent:#5eead4;--bd-accent-hover:#99f6e4;--bd-on-accent:#04241f;--bd-ring:rgba(94,234,212,.34);",
      "--bd-ok:#86efac;--bd-danger:#fca5a5;--bd-brand-ink:#1d2b29;",
      "--bd-brand-a:#e9f9cb;--bd-brand-b:#a9f2dd;--bd-brand-c:#3fe0cf;",
      "--bd-edge:rgba(0,0,0,.55);--bd-shadow:rgba(0,0,0,.85);--bd-shadow-soft:rgba(0,0,0,.5);--bd-halo:rgba(134,239,172,.22)}",
      /* ---------- 基础 ---------- */
      "*,*::before,*::after{box-sizing:border-box}",
      /* 宿主的 iframe 外壳不带底色，整屏底色得自己铺，否则深色下会露出白色 */
      "html,body{background:var(--bd-bg)}",
      /* 自绘底色：iframe 默认透明，深色下若透出宿主外框会和 --bd-fg 撞色，必须自己铺一层 */
      '.bd-surface{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif;color:var(--bd-fg);background:var(--bd-bg);-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}',
      ".bd-surface ::selection{background:rgba(63,224,207,.32);color:var(--bd-fg)}",
      ".bd-surface :focus-visible{outline:none;box-shadow:0 0 0 3px var(--bd-ring);border-radius:10px}",
      ".bd-surface ::-webkit-scrollbar{width:8px;height:8px}",
      ".bd-surface ::-webkit-scrollbar-thumb{background:var(--bd-line-strong);border-radius:999px}",
      /* ---------- 品牌头 ---------- */
      ".bd-brand{width:42px;height:42px;border-radius:13px;overflow:hidden;background:linear-gradient(135deg,var(--bd-brand-a),var(--bd-brand-b) 48%,var(--bd-brand-c));display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;color:var(--bd-brand-ink);box-shadow:0 0 0 1px var(--bd-edge),0 10px 22px -16px var(--bd-shadow)}",
      ".bd-brand-img{width:100%;height:100%;object-fit:cover;display:block}",
      ".bd-head{display:flex;align-items:center;gap:13px;margin:0 0 18px}",
      ".bd-title{font-size:16px;font-weight:650;letter-spacing:-.012em;line-height:1.25;margin:0}",
      ".bd-sub{font-size:12px;color:var(--bd-fg-muted);line-height:1.5;margin:3px 0 0}",
      ".bd-desc{font-size:12.5px;color:var(--bd-fg-muted);line-height:1.66;margin:0 0 18px}",
      /* ---------- 表单 ---------- */
      ".bd-field{margin-bottom:12px}",
      ".bd-label{display:block;font-size:12px;font-weight:600;color:var(--bd-fg-muted);letter-spacing:.01em;margin-bottom:7px}",
      ".bd-input{width:100%;height:40px;padding:0 12px;border-radius:10px;border:1px solid var(--bd-line);background:var(--bd-field);color:var(--bd-fg);font:inherit;font-size:14px;line-height:38px;transition:border-color .16s ease,box-shadow .16s ease,background .16s ease;caret-color:var(--bd-accent)}",
      ".bd-input::placeholder{color:var(--bd-fg-subtle);opacity:1}",
      ".bd-input:hover{border-color:var(--bd-line-strong)}",
      ".bd-input:focus{border-color:var(--bd-accent);box-shadow:0 0 0 3px var(--bd-ring);outline:none}",
      ".bd-input:disabled{opacity:.6;cursor:not-allowed}",
      ".bd-row{display:flex;gap:8px;align-items:stretch}",
      ".bd-row .bd-input{flex:1 1 auto;width:auto;min-width:0}",
      /* ---------- 按钮 ---------- */
      ".bd-btn{height:40px;padding:0 14px;border-radius:10px;border:1px solid var(--bd-line-strong);background:transparent;color:var(--bd-fg);font:inherit;font-size:13px;font-weight:650;letter-spacing:.01em;white-space:nowrap;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:7px;transition:background .16s ease,border-color .16s ease,color .16s ease,transform .08s ease,opacity .16s ease}",
      ".bd-btn:hover{background:var(--bd-field-hover)}",
      ".bd-btn:active{transform:translateY(1px)}",
      ".bd-btn:focus-visible{outline:none;box-shadow:0 0 0 3px var(--bd-ring)}",
      ".bd-btn:disabled{opacity:.55;cursor:not-allowed;transform:none}",
      ".bd-primary{background:var(--bd-accent);border-color:transparent;color:var(--bd-on-accent)}",
      ".bd-primary:hover{background:var(--bd-accent-hover)}",
      ".bd-block{width:100%}",
      /* ---------- 消息 / 提示 ---------- */
      ".bd-msg{display:flex;gap:8px;align-items:flex-start;margin-top:14px;font-size:12.5px;line-height:1.6;min-height:20px;color:var(--bd-fg-muted)}",
      '.bd-msg::before{content:"";width:6px;height:6px;margin-top:7px;border-radius:50%;flex:0 0 auto;background:currentColor;opacity:.75}',
      ".bd-msg:empty::before{display:none}",
      ".bd-ok{color:var(--bd-ok)}",
      ".bd-err{color:var(--bd-danger)}",
      ".bd-hint{font-size:11.5px;color:var(--bd-fg-subtle);line-height:1.7;margin:14px 0 0}",
      /* ---------- 账号信息 ---------- */
      ".bd-user{display:flex;align-items:center;gap:12px;margin:0 0 18px}",
      ".bd-avatar,.bd-avatar-fallback{width:48px;height:48px;border-radius:50%;flex:0 0 auto;box-shadow:inset 0 0 0 1px var(--bd-line)}",
      ".bd-avatar{object-fit:cover;background:var(--bd-field)}",
      ".bd-avatar-fallback{display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:700;color:var(--bd-brand-ink);background:linear-gradient(135deg,var(--bd-brand-a),var(--bd-brand-b) 48%,var(--bd-brand-c));box-shadow:inset 0 0 0 1px var(--bd-edge)}",
      ".bd-name{font-size:14.5px;font-weight:650;line-height:1.3;word-break:break-all}",
      ".bd-badge{display:inline-block;margin-left:6px;padding:1px 7px;border-radius:999px;background:var(--bd-accent);color:var(--bd-on-accent);font-size:10px;font-weight:700;letter-spacing:.02em;vertical-align:1px}",
      ".bd-actions{display:flex;flex-direction:column;gap:8px;margin-top:4px}",
      ".bd-link{color:var(--bd-accent);font-size:12px;font-weight:650;text-decoration:underline;text-underline-offset:2px;cursor:pointer}"
    ].join("");
  }
  function recommendCss() {
    return pluginSurfaceCss() + [
      ".bd-rad{padding:34px 22px 28px;text-align:center}",
      ".bd-rad-brand{width:56px;height:56px;border-radius:18px;overflow:hidden;margin:0 auto 18px;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,var(--bd-brand-a),var(--bd-brand-b) 48%,var(--bd-brand-c));color:var(--bd-brand-ink);box-shadow:0 0 0 1px var(--bd-edge),0 16px 32px -22px var(--bd-shadow)}",
      ".bd-rad-brand .bd-brand-img{width:100%;height:100%;object-fit:cover;display:block}",
      ".bd-rad-title{font-size:15.5px;font-weight:650;letter-spacing:-.012em;line-height:1.35;margin:0 0 8px}",
      ".bd-rad-desc{font-size:12.5px;color:var(--bd-fg-muted);line-height:1.66;margin:0}",
      ".bd-rad-song{margin:14px 0 6px;font-size:13.5px;font-weight:650;line-height:1.5;word-break:break-word}",
      ".bd-rad-song small{display:block;margin-top:3px;font-size:12px;font-weight:400;color:var(--bd-fg-muted)}",
      ".bd-rad-state{display:inline-flex;align-items:center;gap:6px;margin:2px 0 10px;padding:4px 10px;border-radius:999px;background:var(--bd-field);color:var(--bd-fg-muted);font-size:11.5px;font-weight:600;line-height:1.4}",
      ".bd-rad-state i{display:block;width:6px;height:6px;border-radius:50%;background:var(--bd-fg-subtle)}",
      ".bd-rad-state.is-on{color:var(--bd-ok);box-shadow:inset 0 0 0 1px var(--bd-line-strong)}",
      ".bd-rad-state.is-on i{background:var(--bd-ok);box-shadow:0 0 0 3px var(--bd-halo)}",
      /* 停止原因可能是一整句中文，徽标要能换行而不是撑破抽屉 */
      ".bd-rad-state.is-note{display:flex;max-width:100%;box-sizing:border-box;text-align:left;align-items:flex-start;border-radius:12px;font-weight:500}",
      ".bd-rad-state.is-note i{flex:0 0 auto;margin-top:5px}",
      ".bd-rad-meta{margin:6px 0 0;font-size:12px;color:var(--bd-fg-muted);line-height:1.6;font-variant-numeric:tabular-nums}",
      ".bd-rad-run{display:flex;align-items:flex-end;justify-content:center;gap:4px;height:24px;margin:0 auto 16px}",
      ".bd-rad-run i{display:block;width:5px;height:8px;border-radius:3px;background:var(--bd-accent);animation:bdbar 1.05s ease-in-out infinite}",
      ".bd-rad-run i:nth-child(2){animation-delay:.16s}",
      ".bd-rad-run i:nth-child(3){animation-delay:.32s}",
      ".bd-rad-run i:nth-child(4){animation-delay:.12s}",
      "@keyframes bdbar{0%,100%{height:8px;opacity:.5}50%{height:22px;opacity:1}}",
      ".bd-rad-hint{font-size:11.5px;color:var(--bd-fg-subtle);line-height:1.7;margin:14px 0 0}",
      ".bd-rad-err{font-size:12.5px;color:var(--bd-danger);line-height:1.6;margin:10px 0 0;word-break:break-word}",
      ".bd-rad-act{display:flex;flex-direction:column;gap:8px;margin-top:18px}",
      ".bd-rad-act .bd-btn{height:36px;padding:0 16px;font-size:12.5px}",
      ".bd-rad-act .bd-btn[disabled]{opacity:.55;cursor:default}",
      "@media (prefers-reduced-motion: reduce){.bd-rad-run i{animation:none;height:13px;opacity:.85}}"
    ].join("");
  }

  // src/views/logo.js
  var LOGO_URL = "data:image/webp;base64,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";

  // src/views/theme.js
  var WRITES = /* @__PURE__ */ new WeakMap();
  function stateFor(root) {
    let state = WRITES.get(root);
    if (!state) {
      state = { lastApplied: null, hostOwned: false };
      WRITES.set(root, state);
    }
    return state;
  }
  function currentRoot() {
    if (typeof document === "undefined") return null;
    return document.documentElement || null;
  }
  function readHostTheme() {
    const root = currentRoot();
    if (!root || !root.dataset) return null;
    const value = root.dataset.theme;
    return value === "dark" || value === "light" ? value : null;
  }
  function hostOwnsTheme() {
    const root = currentRoot();
    if (!root) return false;
    const state = stateFor(root);
    if (state.hostOwned) return true;
    const current = readHostTheme();
    if (current === null) return false;
    if (current === state.lastApplied) return false;
    state.hostOwned = true;
    return true;
  }
  function applyTheme(mode) {
    const next = mode === "dark" ? "dark" : mode === "light" ? "light" : null;
    if (!next) return null;
    const root = currentRoot();
    if (!root) return null;
    root.setAttribute("data-theme", next);
    try {
      root.style.colorScheme = next;
    } catch (error) {
    }
    stateFor(root).lastApplied = next;
    return next;
  }
  function applyPushedTheme(mode) {
    return applyTheme(mode);
  }
  function noop() {
  }
  function syncTheme(ctx) {
    if (hostOwnsTheme()) return noop;
    let live = true;
    let media = null;
    let onMedia = null;
    function stopMedia() {
      if (media && onMedia) {
        if (typeof media.removeEventListener === "function") media.removeEventListener("change", onMedia);
        else if (typeof media.removeListener === "function") media.removeListener(onMedia);
      }
      media = null;
      onMedia = null;
    }
    function useSystemTheme() {
      if (!live || hostOwnsTheme()) return;
      if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
        applyTheme("light");
        return;
      }
      media = window.matchMedia("(prefers-color-scheme: dark)");
      applyTheme(media.matches ? "dark" : "light");
      onMedia = function() {
        if (live && !hostOwnsTheme()) applyTheme(media.matches ? "dark" : "light");
      };
      if (typeof media.addEventListener === "function") media.addEventListener("change", onMedia);
      else if (typeof media.addListener === "function") media.addListener(onMedia);
    }
    try {
      Promise.resolve(ctx && typeof ctx.invoke === "function" ? ctx.invoke("ui.theme") : null).then(function(result) {
        if (!live) return;
        const mode = result && result.theme;
        if (mode === "dark" || mode === "light") {
          if (!hostOwnsTheme()) applyTheme(mode);
          return;
        }
        useSystemTheme();
      }).catch(function() {
        if (live) useSystemTheme();
      });
    } catch (error) {
      useSystemTheme();
    }
    return function cleanup() {
      live = false;
      stopMedia();
    };
  }

  // src/views/recommend.js
  var recommend_default = defineSurface((ctx) => {
    const state = {
      /** 由面板本地操作驱动的临时阶段：idle / starting / stopping / error；空串表示跟随后台状态 */
      busy: "",
      /** 首次查询后台状态完成前先显示读取中，避免闪一下「开启」按钮 */
      loading: true,
      radio: {
        active: false,
        count: 0,
        batches: 0,
        title: "",
        artist: "",
        startedAt: 0,
        reason: ""
      },
      error: ""
    };
    let disposed = false;
    const root = ctx.root;
    root.replaceChildren();
    const style = document.createElement("style");
    style.textContent = recommendCss();
    root.appendChild(style);
    const wrap = document.createElement("div");
    wrap.className = "bd-rad bd-surface";
    root.appendChild(wrap);
    const brand = document.createElement("div");
    brand.className = "bd-rad-brand";
    brand.setAttribute("aria-hidden", "true");
    const brandImg = document.createElement("img");
    brandImg.className = "bd-brand-img";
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
    function render() {
      if (disposed) return;
      const radio = state.radio;
      const phase = state.busy || (state.error ? "error" : radio.active ? "active" : "idle");
      const html = [];
      if (state.loading && !state.busy && !state.error) {
        html.push('<div class="bd-rad-run" aria-hidden="true"><i></i><i></i><i></i><i></i></div>');
        html.push('<h2 class="bd-rad-title">正在读取私人推荐状态</h2>');
        html.push('<p class="bd-rad-desc">稍等，马上就好</p>');
      } else if (phase === "starting" || phase === "stopping") {
        html.push('<div class="bd-rad-run" aria-hidden="true"><i></i><i></i><i></i><i></i></div>');
        html.push(
          '<h2 class="bd-rad-title">' + (phase === "starting" ? "正在开启私人推荐" : "正在退出私人推荐") + "</h2>"
        );
        html.push(
          '<p class="bd-rad-desc">' + (phase === "starting" ? "正在获取推荐歌曲并替换播放列表" : "正在还原播放列表与播放模式") + "</p>"
        );
        html.push('<div class="bd-rad-act"><button type="button" class="bd-btn" disabled>请稍候</button></div>');
      } else if (phase === "active") {
        html.push(
          '<p class="bd-rad-state is-on"><i aria-hidden="true"></i>私人推荐进行中</p>'
        );
        if (radio.title) {
          html.push(
            '<p class="bd-rad-song">《' + escapeHtml(radio.title) + "》" + (radio.artist ? "<small>" + escapeHtml(radio.artist) + "</small>" : "") + "</p>"
          );
        }
        html.push(
          '<p class="bd-rad-meta">共 ' + radio.count + " 首 · 第 " + Math.max(1, radio.batches) + " 批</p>"
        );
        html.push(
          '<p class="bd-rad-hint">播到最后一首时会自动补充新推荐；退出会还原开启前的播放列表与播放模式</p>'
        );
        html.push('<div class="bd-rad-act">');
        html.push('<button type="button" class="bd-btn bd-primary bd-block" data-act="stop">退出私人推荐</button>');
        html.push("</div>");
      } else if (phase === "error") {
        const retryAct = radio.active ? "stop" : "start";
        html.push(
          '<h2 class="bd-rad-title">' + (radio.active ? "退出私人推荐失败" : "私人推荐没能开启") + "</h2>"
        );
        html.push('<p class="bd-rad-err">' + escapeHtml(state.error) + "</p>");
        html.push('<div class="bd-rad-act">');
        html.push(
          '<button type="button" class="bd-btn bd-primary bd-block" data-act="' + retryAct + '">重试</button>'
        );
        html.push("</div>");
      } else {
        html.push('<h2 class="bd-rad-title">私人推荐</h2>');
        const stopped = stopReasonText(radio.reason);
        if (stopped)
          html.push('<p class="bd-rad-state is-note"><i aria-hidden="true"></i>' + escapeHtml(stopped) + "</p>");
        html.push('<p class="bd-rad-desc">开启后会换成波点音乐的私人推荐歌曲，并保持顺序播放自动续播</p>');
        html.push(
          '<p class="bd-rad-hint">随时可以退出，退出时会把开启前的播放列表和播放模式还原回来</p>'
        );
        html.push('<div class="bd-rad-act">');
        html.push('<button type="button" class="bd-btn bd-primary bd-block" data-act="start">开启私人推荐</button>');
        html.push("</div>");
      }
      body.innerHTML = html.join("");
      const buttons = body.querySelectorAll("[data-act]");
      for (let i = 0; i < buttons.length; i++) {
        buttons[i].addEventListener("click", (event) => {
          const action = event.currentTarget.getAttribute("data-act");
          if (action === "start") {
            start();
            return;
          }
          if (action === "stop") {
            stop();
            return;
          }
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
    const unsubscribe = ctx.subscribe((next) => {
      if (!next) return;
      if (next.theme) applyPushedTheme(next.theme);
      if (next.radio) {
        applyRadio(next.radio);
        if (!state.busy && !state.radio.active && state.error) state.error = "";
        render();
      }
    });
    const stopThemeSync = syncTheme(ctx);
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
      if (typeof stopThemeSync === "function") stopThemeSync();
      if (typeof unsubscribe === "function") unsubscribe();
      root.replaceChildren();
    };
  });
  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  return __toCommonJS(recommend_exports);
})();

if (typeof __ceru_entry.default !== "function") throw new Error("Entry must default-export a function");
return __ceru_entry.default(ctx);
};

const surfaces = {
"login": ViewLoginSurface,
"recommend": ViewRecommendSurface
};

// Additional plugin module: share.main
const ShareMainModule = /* @ceru-self-contained */ async function ShareMainModule(ctx) {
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

  // src/share.js
  var share_exports = {};
  __export(share_exports, {
    default: () => createBodianShareResolver
  });
  var API = "https://bd-api.kuwo.cn";
  var DEFAULT_QUALITY = "320k";
  var QUALITY_TARGET = {
    "128k": { f: "mp3", b: "128" },
    "192k": { f: "ogg", b: "192" },
    "320k": { f: "mp3", b: "320" },
    flac: { f: "flac", b: "2000" },
    flac24bit: { f: "flac", b: "2000" },
    hires: { f: "flac", b: "2000" }
  };
  var QUALITY_ORDER = ["128k", "192k", "320k", "flac", "flac24bit", "hires"];
  var PLAYABLE_FORMATS = ["mp3", "ogg", "flac"];
  var FALLBACKS = [
    { f: "mp3", b: "320" },
    { f: "mp3", b: "128" },
    { f: "ogg", b: "100" }
  ];
  function str(v) {
    return v === void 0 || v === null ? "" : String(v);
  }
  function num(v, fallback) {
    var n = Number(v);
    return isFinite(n) ? n : fallback === void 0 ? 0 : fallback;
  }
  function buildQuery(params) {
    var parts = [];
    for (var k in params) {
      if (!Object.prototype.hasOwnProperty.call(params, k)) continue;
      var v = params[k];
      if (v === void 0 || v === null) continue;
      parts.push(encodeURIComponent(k) + "=" + encodeURIComponent(String(v)));
    }
    return parts.join("&");
  }
  function deviceHeaders(devid) {
    return {
      "user-agent": "Dart/3.3 (dart:io)",
      "content-type": "application/json",
      plat: "win",
      ver: "1.1.7",
      channel: "W1",
      devid,
      qimei36: devid
    };
  }
  function randomHex(context, len) {
    var bytes = null;
    try {
      if (context && context.utils && context.utils.crypto && typeof context.utils.crypto.randomBytes === "function") {
        bytes = context.utils.crypto.randomBytes(Math.ceil(len / 2));
      }
    } catch (error) {
      bytes = null;
    }
    if (bytes && bytes.length) {
      var out = "";
      for (var i = 0; i < bytes.length; i++) out += ("0" + (bytes[i] || 0).toString(16)).slice(-2);
      return out.slice(0, len);
    }
    var text = "";
    for (var j = 0; j < len; j++) text += Math.floor(Math.random() * 16).toString(16);
    return text;
  }
  function parseBody(res) {
    var body = res && res.body !== void 0 ? res.body : res;
    if (typeof body === "string") {
      try {
        body = JSON.parse(body);
      } catch (error) {
      }
    }
    return body;
  }
  function normalizeAudios(raw) {
    var out = [];
    if (!Array.isArray(raw)) return out;
    for (var i = 0; i < raw.length; i++) {
      var a = raw[i];
      if (!a || typeof a !== "object") continue;
      var f = str(a.f || a.format).toLowerCase();
      var b = str(a.b !== void 0 ? a.b : a.bitrate);
      if (f) out.push({ f, b });
    }
    return out;
  }
  function extractTrack(musicInfo) {
    var list = [];
    function push(v) {
      if (v && typeof v === "object" && !Array.isArray(v) && list.indexOf(v) < 0) list.push(v);
    }
    push(musicInfo);
    if (musicInfo && typeof musicInfo === "object") {
      push(musicInfo.data);
      push(musicInfo.song);
      push(musicInfo.info);
      push(musicInfo.track);
      push(musicInfo.track && musicInfo.track.ref);
      push(musicInfo.track && musicInfo.track.data);
      push(musicInfo.track && musicInfo.track.ref && musicInfo.track.ref.data);
      push(musicInfo.ref);
      push(musicInfo.ref && musicInfo.ref.data);
      push(musicInfo.pluginResource);
      push(musicInfo.pluginResource && musicInfo.pluginResource.data);
      push(musicInfo.pluginResource && musicInfo.pluginResource.data && musicInfo.pluginResource.data.song);
      push(musicInfo.resource);
      push(musicInfo.sourceInfo);
    }
    function pick(keys) {
      for (var i = 0; i < list.length; i++) {
        for (var j = 0; j < keys.length; j++) {
          var v = list[i][keys[j]];
          if (v !== void 0 && v !== null && v !== "") return v;
        }
      }
      return void 0;
    }
    var id = pick(["id", "songmid", "musicId", "musicid", "music_id", "trackId", "rid", "musicRid"]);
    id = str(id).replace(/^MUSIC_/i, "");
    var fsig = pick(["fsig", "freeSign", "free_sign", "freeSignStr", "freesign"]);
    var rawAudios = pick(["audios", "audioList"]);
    return {
      id,
      fsig: str(fsig),
      audios: normalizeAudios(rawAudios)
    };
  }
  function pickQuality(audios, requested) {
    var target = QUALITY_TARGET[requested] || QUALITY_TARGET[DEFAULT_QUALITY];
    var playable = [];
    for (var n = 0; n < audios.length; n++) {
      if (PLAYABLE_FORMATS.indexOf(audios[n].f) >= 0) playable.push(audios[n]);
    }
    if (!playable.length) return target;
    for (var i = 0; i < playable.length; i++) {
      if (playable[i].f === target.f && playable[i].b === target.b) return { f: playable[i].f, b: playable[i].b };
    }
    var sameFormat = playable.filter(function(a) {
      return a.f === target.f;
    });
    if (sameFormat.length) {
      sameFormat.sort(function(a, b) {
        return num(b.b) - num(a.b);
      });
      var want = num(target.b);
      var best = null;
      for (var j = 0; j < sameFormat.length; j++) {
        if (num(sameFormat[j].b) <= want) {
          best = sameFormat[j];
          break;
        }
      }
      if (!best) best = sameFormat[sameFormat.length - 1];
      return { f: best.f, b: best.b };
    }
    var order = QUALITY_ORDER.indexOf(requested);
    if (order < 0) order = QUALITY_ORDER.indexOf(DEFAULT_QUALITY);
    for (var k = order; k >= 0; k--) {
      var t = QUALITY_TARGET[QUALITY_ORDER[k]];
      for (var m = 0; m < playable.length; m++) {
        if (playable[m].f === t.f && playable[m].b === t.b) return { f: t.f, b: t.b };
      }
    }
    var sorted = playable.slice().sort(function(a, b) {
      return num(b.b) - num(a.b);
    });
    return { f: sorted[0].f, b: sorted[0].b };
  }
  function createBodianShareResolver(context) {
    var request = context && context.request;
    if (typeof request !== "function") throw new Error("分享解析模块缺少请求能力");
    var devid = randomHex(context, 32);
    function getJson(path, query, extraHeaders) {
      var qs = buildQuery(query);
      var url = API + path + (qs ? "?" + qs : "");
      var headers = deviceHeaders(devid);
      if (extraHeaders) {
        for (var key in extraHeaders) {
          if (Object.prototype.hasOwnProperty.call(extraHeaders, key)) headers[key] = extraHeaders[key];
        }
      }
      return Promise.resolve(request(url, { method: "GET", headers, timeout: 15e3 })).then(function(res) {
        var body = parseBody(res);
        if (body && body.code !== void 0 && Number(body.code) !== 200) {
          var error = new Error(str(body.msg) || "波点接口错误 " + body.code);
          error.code = Number(body.code);
          throw error;
        }
        return body && body.data !== void 0 ? body.data : body;
      });
    }
    function fetchMusicInfo(musicId) {
      return getJson("/api/service/music/info", { musicId, uid: "-1", token: "" });
    }
    function requestAudio(musicId, choice, freeSign) {
      return getJson(
        "/api/play/music/v2/audioUrl",
        {
          uid: "-1",
          token: "",
          devId: devid,
          musicId,
          format: choice.f,
          br: choice.b + "k" + choice.f,
          freeSign: freeSign || ""
        },
        { uid: "-1", token: "" }
      );
    }
    return {
      musicUrl: function(source, musicInfo, quality) {
        if (str(source) !== "bd") return Promise.reject(new Error("此分享音源不支持所选平台"));
        var info = extractTrack(musicInfo);
        if (!info.id) return Promise.reject(new Error("分享信息缺少歌曲 ID"));
        var requested = str(quality) || DEFAULT_QUALITY;
        var ready = info.fsig && info.audios.length ? Promise.resolve(info) : fetchMusicInfo(info.id).then(
          function(detail) {
            var merged = {
              id: info.id,
              fsig: info.fsig || str(detail && detail.fsig),
              audios: info.audios.length ? info.audios : normalizeAudios(detail && detail.audios)
            };
            return merged;
          },
          function() {
            return info;
          }
        );
        return ready.then(function(track) {
          var choice = pickQuality(track.audios, requested);
          function resolve(choiceToUse, index) {
            return requestAudio(track.id, choiceToUse, track.fsig).then(function(audio) {
              var url = str(audio && (audio.audioHttpsUrl || audio.audioUrl || audio.url));
              var format = str(audio && audio.format).toLowerCase();
              var playable = !format || PLAYABLE_FORMATS.indexOf(format) >= 0;
              if (url && (playable || index >= FALLBACKS.length)) return url.replace(/^http:\/\//, "https://");
              if (!url) {
                throw new Error("波点音乐没有返回可播放地址（网页分享只支持免登录可播的歌曲）");
              }
              if (index >= FALLBACKS.length) {
                throw new Error("波点音乐没有返回可解码的音频地址");
              }
              return resolve(FALLBACKS[index], index + 1);
            });
          }
          return resolve(choice, 0);
        });
      }
    };
  }
  return __toCommonJS(share_exports);
})();

if (typeof __ceru_entry.default !== "function") throw new Error("Entry must default-export a function");
return __ceru_entry.default(ctx);
};

const modules = {
"share.main": ShareMainModule
};

// Embedded static resources
const resources = {"bodian.icon":{"type":"base64","value":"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","mime":"image/webp"}};

// Public plugin exports

exports.activate = LogicMain;

exports.surfaces = surfaces;

exports.modules = modules;

exports.resources = resources;
