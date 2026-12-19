exports.manifest = {
  manifestVersion: 3,
  id: "ceru.netease-account",
  name: "网易云音乐",
  version: "2.0.4",
  author: "CeruMusic",
  license: "MIT",
  description: "澜音 v3 网易云音乐全功能插件（音源 ID: wy）：支持网易云扫码与 Cookie 登录、Apple Music 风格「现在就听」与私人 FM/心动模式/相似漫游、5 大维度 70+ 歌单分类广场与精选歌单、排行榜、搜索与四分类联想、8 档音质与个人云盘播放、YRC 逐字歌词/译文/罗马音、热门/最新评论、红心/歌单双向同步、听歌打卡与听歌报告、歌手/专辑中心及小酱 AI 工具。",
  homepage: "https://github.com/timeshiftsauce/ceru-netease-account",
  dataSchemas: {
    config: 1,
    state: 1
  },
  engines: {
    hostApi: "^3.2.0",
    logicRuntime: "ceru-js@1"
  },
  entry: {
    logic: {
      module: "logic.main"
    },
    views: [
      {
        id: "login",
        kind: "component",
        module: "view.login",
        title: "登录网易云音乐",
        presentation: {
          kind: "modal",
          size: 420
        }
      },
      {
        id: "recommend",
        kind: "component",
        module: "view.recommend",
        title: "现在就听"
      },
      {
        id: "library",
        kind: "native",
        module: "render.library",
        title: "我的网易云歌单"
      },
      {
        id: "hub",
        kind: "component",
        module: "view.hub",
        title: "我的网易云",
        presentation: {
          kind: "drawer",
          placement: "right",
          size: 720
        }
      },
      {
        id: "settings",
        kind: "component",
        module: "view.settings",
        title: "网易云音乐设置"
      }
    ]
  },
  provides: {
    providers: [
      {
        id: "wy",
        name: "网易云音乐",
        protocols: [
          "music.search@1",
          "music.resolve@1",
          "music.lyrics@1",
          "music.playlists@1",
          "music.charts@1"
        ],
        qualities: [
          "128k",
          "192k",
          "320k",
          "flac",
          "hires",
          "atmos",
          "atmos_plus",
          "master"
        ],
        icon: {
          kind: "host",
          name: "platform.wy"
        },
        connectionMode: "multiple"
      }
    ],
    accounts: [
      {
        id: "wy",
        title: "网易云音乐账号",
        icon: {
          kind: "host",
          name: "platform.wy"
        },
        multiple: true,
        loginMethods: [
          "qrcode"
        ],
        capabilities: [
          "profile",
          "history"
        ],
        providers: [
          "wy"
        ],
        view: "login"
      }
    ],
    importers: [
      {
        id: "netease-playlist",
        title: "网易云音乐",
        providerId: "wy",
        description: "粘贴网易云音乐歌单链接、分享文本/短链或纯数字歌单 ID，完整分页导入曲目",
        placeholder: "歌单链接或歌单 ID（如 https://music.163.com/playlist?id=3778678）",
        instructions: [
          "支持 music.163.com/playlist?id=... / #/playlist?id=... / 163cn.tv 短链或纯数字歌单 ID",
          "公开歌单免登录即可导入；私密或个人专属歌单请先登录对应网易云音乐账号"
        ],
        examples: [
          {
            label: "网页歌单链接",
            value: "https://music.163.com/playlist?id=3778678"
          },
          {
            label: "纯数字歌单 ID",
            value: "3778678"
          }
        ]
      }
    ],
    lyricConverters: [
      {
        id: "wy-yrc",
        title: "网易云音乐 YRC 逐字歌词解析器",
        formats: [
          "yrc"
        ]
      }
    ],
    actions: [
      {
        id: "account.summary",
        title: "账号菜单摘要"
      },
      {
        id: "daily.eligible",
        title: "判断推荐入口"
      },
      {
        id: "search.tips",
        title: "网易云分类搜索联想"
      },
      {
        id: "search.hot",
        title: "网易云热搜榜"
      },
      {
        id: "artwork.get",
        title: "获取歌曲高清封面"
      },
      {
        id: "comments.hot",
        title: "获取歌曲热门评论"
      },
      {
        id: "comments.get",
        title: "获取歌曲最新评论"
      },
      {
        id: "album.list",
        title: "获取歌曲所属专辑曲目"
      },
      {
        id: "playlist.parse",
        title: "解析网易云歌单链接"
      },
      {
        id: "library.visible",
        title: "判断歌单分区是否可见"
      },
      {
        id: "render.library",
        title: "渲染我的网易云歌单"
      },
      {
        id: "recommend.state",
        title: "读取现在就听推荐数据"
      },
      {
        id: "recommend.refresh",
        title: "刷新推荐内容"
      },
      {
        id: "recommend.newSongsArea",
        title: "切换新歌首发地区"
      },
      {
        id: "library.refresh",
        title: "刷新个人歌单"
      },
      {
        id: "library.syncFavorites",
        title: "同步我喜欢的音乐到本地"
      },
      {
        id: "playlist.open",
        title: "打开网易云歌单"
      },
      {
        id: "playlist.prefetch",
        title: "预热歌单首屏曲目缓存"
      },
      {
        id: "playlist.play",
        title: "直接播放整张网易云歌单"
      },
      {
        id: "playlist.import",
        title: "导入歌单"
      },
      {
        id: "playlist.import.open",
        title: "打开网易云歌单导入窗口"
      },
      {
        id: "playlist.import.card",
        title: "导入选中歌单到本地"
      },
      {
        id: "track.likeWy",
        title: "同步单曲到网易云我喜欢的音乐"
      },
      {
        id: "play",
        title: "播放选中歌曲或列表"
      },
      {
        id: "radio.start",
        title: "开启私人 FM / 心动模式 / 相似漫游"
      },
      {
        id: "radio.stop",
        title: "退出电台漫游"
      },
      {
        id: "radio.trash",
        title: "将当前私人 FM 歌曲移入垃圾桶"
      },
      {
        id: "radio.status",
        title: "读取电台漫游状态"
      },
      {
        id: "login.state",
        title: "读取扫码弹窗状态"
      },
      {
        id: "login.switchChannel",
        title: "切换扫码 / Cookie 登录通道"
      },
      {
        id: "login.refreshQr",
        title: "刷新登录二维码"
      },
      {
        id: "login.submitCookie",
        title: "提交 Cookie 凭据登录"
      },
      {
        id: "hub.open",
        title: "打开我的网易云",
        view: "hub"
      },
      {
        id: "hub.openCurrentTrack",
        title: "查看当前歌曲歌手与专辑"
      },
      {
        id: "hub.state",
        title: "读取我的网易云状态"
      },
      {
        id: "hub.poll",
        title: "后台静默刷新当前页面数据"
      },
      {
        id: "hub.refreshReport",
        title: "刷新听歌报告与排行"
      },
      {
        id: "hub.dailySignIn",
        title: "网易云每日签到领云贝"
      },
      {
        id: "hub.fetchPlaylistTracks",
        title: "分页读取歌单曲目列表"
      },
      {
        id: "hub.fetchCloudTracks",
        title: "分页读取个人云盘曲目"
      },
      {
        id: "hub.exploreArtist",
        title: "查询歌手主页详情"
      },
      {
        id: "hub.fetchArtistDetail",
        title: "快速读取歌手详情数据"
      },
      {
        id: "hub.exploreAlbum",
        title: "查询专辑完整曲目"
      },
      {
        id: "hub.fetchAlbumDetail",
        title: "快速读取专辑详情数据"
      },
      {
        id: "hub.searchArtistsAlbums",
        title: "搜索歌手与专辑"
      },
      {
        id: "hub.playTracks",
        title: "播放歌曲列表"
      },
      {
        id: "hub.pullPlaylistToLocal",
        title: "同步网易云歌单到澜音歌单"
      },
      {
        id: "hub.pushLocalToWy",
        title: "推送澜音歌单曲目到网易云歌单"
      },
      {
        id: "hub.createWyPlaylist",
        title: "新建网易云自建歌单"
      },
      {
        id: "hub.deleteWyPlaylist",
        title: "删除网易云自建歌单"
      },
      {
        id: "hub.subscribePlaylist",
        title: "收藏/取消收藏网易云歌单"
      },
      {
        id: "hub.updateSettings",
        title: "更新插件偏好设置"
      },
      {
        id: "settings.state",
        title: "读取插件偏好设置"
      },
      {
        id: "ui.toast",
        title: "显示软件内提示"
      }
    ],
    aiTools: [
      {
        id: "ai.daily",
        name: "wy_daily_recommend",
        title: "获取网易云个性化推荐与热搜",
        description: "获取网易云音乐（wy）每日推荐歌曲、推荐歌单、新歌首发或热搜榜。",
        risk: "read",
        confirmation: "auto",
        examples: [
          "看看我今天的网易云日推有什么歌",
          "查一下网易云现在的热搜榜"
        ],
        inputSchema: {
          type: "object",
          properties: {
            section: {
              type: "string",
              enum: [
                "all",
                "daily",
                "playlists",
                "new",
                "hot"
              ],
              default: "all",
              description: "推荐板块：all(综合)、daily(每日推荐)、playlists(推荐歌单)、new(新歌首发)、hot(热搜榜)"
            },
            limit: {
              type: "integer",
              minimum: 1,
              maximum: 30,
              default: 10,
              description: "每个板块返回的条目数量上限"
            }
          },
          additionalProperties: false
        }
      },
      {
        id: "ai.radio",
        name: "wy_personal_fm",
        title: "控制网易云私人 FM / 心动模式 / 相似漫游",
        description: "开启、查询、跳过不喜欢或退出网易云音乐（wy）私人 FM、心动智能模式或相似歌曲漫游（队尾自动续歌，退出可还原原队列）。",
        risk: "mutate",
        confirmation: "auto",
        examples: [
          "开启网易云私人 FM",
          "以当前正在播的歌开启网易云相似漫游",
          "退出网易云私人 FM 并还原原播放队列"
        ],
        inputSchema: {
          type: "object",
          properties: {
            action: {
              type: "string",
              enum: [
                "start",
                "stop",
                "status",
                "trash"
              ],
              default: "start",
              description: "操作类型：start(开台)、stop(退出并还原原队列)、status(状态)、trash(FM 不喜欢)"
            },
            mode: {
              type: "string",
              enum: [
                "fm",
                "intelligence",
                "current"
              ],
              default: "fm",
              description: "电台模式：fm(私人 FM)、intelligence(红心心动智能模式)、current(当前歌曲相似漫游)"
            }
          },
          additionalProperties: false
        }
      },
      {
        id: "ai.artist",
        name: "wy_artist_explore",
        title: "探索网易云歌手代表作与专辑",
        description: "按歌手姓名或数字 ID 查询网易云歌手简介、热门代表作与专辑列表。",
        risk: "read",
        confirmation: "auto",
        examples: [
          "查一下陈奕迅在网易云的热门代表作和专辑"
        ],
        inputSchema: {
          type: "object",
          properties: {
            keyword: {
              type: "string",
              minLength: 1,
              maxLength: 100,
              description: "歌手名称或数字 ID"
            },
            limit: {
              type: "integer",
              minimum: 1,
              maximum: 30,
              default: 10,
              description: "返回热门单曲数量"
            }
          },
          required: [
            "keyword"
          ],
          additionalProperties: false
        }
      },
      {
        id: "ai.syncLikes",
        name: "wy_sync_favorites",
        title: "同步网易云我喜欢的音乐到本地",
        description: "将当前已登录网易云账号的「我喜欢的音乐」同步到澜音本地「我的喜欢」歌单。",
        risk: "mutate",
        confirmation: "confirm",
        examples: [
          "把我的网易云红心歌单同步到本地我的喜欢"
        ],
        inputSchema: {
          type: "object",
          properties: {
            removeStale: {
              type: "boolean",
              default: false,
              description: "是否同时移除本地已不在网易云红心歌单中的 wy 歌曲（默认仅增量补齐）"
            }
          },
          additionalProperties: false
        }
      },
      {
        id: "ai.listeningReport",
        name: "wy_listening_report",
        title: "获取网易云听歌报告、等级与排行",
        description: "查询当前登录网易云账号的等级、累计听歌首数、村龄、本周/全部听歌排行与最近播放。",
        risk: "read",
        confirmation: "auto",
        examples: [
          "看看我在网易云的听歌等级和本周最常听的歌"
        ],
        inputSchema: {
          type: "object",
          properties: {
            limit: {
              type: "integer",
              minimum: 1,
              maximum: 30,
              default: 10,
              description: "返回的排行曲目数量上限"
            }
          },
          additionalProperties: false
        }
      },
      {
        id: "ai.cloud",
        name: "wy_cloud_drive",
        title: "浏览网易云个人云盘曲目",
        description: "查询当前登录网易云账号的个人音乐云盘空间用量与上传曲目列表。",
        risk: "read",
        confirmation: "auto",
        examples: [
          "查看我的网易云音乐云盘里有哪些歌"
        ],
        inputSchema: {
          type: "object",
          properties: {
            limit: {
              type: "integer",
              minimum: 1,
              maximum: 50,
              default: 20,
              description: "返回云盘曲目数量上限"
            }
          },
          additionalProperties: false
        }
      }
    ],
    aiSkills: [
      {
        id: "wy-assistant",
        name: "网易云智能选曲与同步助手",
        description: "当用户提到网易云日推、私人 FM、心动模式、网易云云盘、听歌排行、听歌等级、歌手代表作或同步网易云喜欢时激活。",
        resource: "skill.wy-assistant",
        triggers: [
          "网易云",
          "日推",
          "私人FM",
          "心动模式",
          "音乐云盘",
          "听歌排行",
          "同步网易云喜欢",
          "云贝"
        ],
        examples: [
          "开启网易云私人 FM",
          "看看我在网易云的听歌等级和本周听歌排行"
        ],
        tools: [
          "wy_daily_recommend",
          "wy_personal_fm",
          "wy_artist_explore",
          "wy_sync_favorites",
          "wy_listening_report",
          "wy_cloud_drive"
        ]
      }
    ]
  },
  uses: {
    permissions: [
      {
        key: "wy.network",
        name: "network.request",
        reason: "直连网易云音乐官方接口完成登录、搜索、歌单分类、排行榜、YRC 逐字歌词、评论、听歌打卡、个人云盘与播放地址解析"
      },
      {
        key: "wy.credential",
        name: "credentials.use",
        reason: "使用所选登录账号凭据访问网易云音乐个人歌单、每日推荐、云盘、听歌排行、红心收藏及会员高音质曲库",
        scope: {
          origins: [
            "https://interfacepc.music.163.com"
          ]
        }
      },
      {
        key: "wy.player.control",
        name: "player.control",
        reason: "点击推荐页、歌手专辑中心、云盘或开启私人 FM / 心动模式时更新播放队列并发起播放"
      },
      {
        key: "wy.player.read",
        name: "player.read",
        reason: "读取播放进度与结束事件以向网易云回传听歌打卡记录，并支持歌手专辑自动定位与 FM/漫游续歌"
      },
      {
        key: "wy.library.read",
        name: "library.read",
        optional: true,
        reason: "读取澜音本地/云歌单与「我的喜欢」，用于双向同步网易云红心收藏及自建歌单"
      },
      {
        key: "wy.library.write",
        name: "library.write",
        optional: true,
        reason: "将网易云「我喜欢的音乐」或个人歌单同步写入澜音本地/云歌单"
      },
      {
        key: "wy.library.delete",
        name: "library.delete",
        optional: true,
        reason: "在开启严格镜像同步时，清理本地「我的喜欢」中已在网易云取消收藏的曲目"
      },
      {
        key: "wy.library.intercept",
        name: "library.intercept",
        optional: true,
        reason: "在播放器或列表中点击红心时，实时将网易云歌曲同步收藏/取消收藏到网易云「我喜欢的音乐」"
      }
    ]
  },
  ui: {
    pages: [
      {
        id: "recommend",
        title: "现在就听",
        mount: "home-tab",
        view: "recommend",
        order: 0,
        when: {
          selectedSource: "wy"
        },
        icon: {
          kind: "host",
          name: "platform.wy"
        }
      },
      {
        id: "library",
        title: "网易云歌单",
        mount: "playlist-section",
        view: "library",
        order: 0,
        when: {
          predicate: "library.visible"
        }
      },
      {
        id: "hub",
        title: "我的网易云",
        mount: "sidebar",
        group: "discover",
        view: "hub",
        order: 26,
        when: {
          selectedSource: "wy"
        },
        icon: {
          kind: "host",
          name: "platform.wy"
        }
      },
      {
        id: "settings",
        title: "网易云音乐",
        mount: "settings",
        view: "settings"
      }
    ],
    homeSections: [
      {
        id: "wy-playlists",
        title: "歌单",
        kind: "playlists",
        providerIds: [
          "wy"
        ],
        icon: {
          kind: "host",
          name: "library"
        },
        order: 10
      },
      {
        id: "wy-charts",
        title: "排行榜",
        kind: "charts",
        providerIds: [
          "wy"
        ],
        icon: {
          kind: "host",
          name: "chart"
        },
        order: 20
      }
    ],
    menus: [
      {
        id: "wy-playlist-import",
        slot: "playlist.import",
        title: "导入网易云歌单",
        description: "粘贴网易云音乐歌单链接、分享文本或歌单 ID 导入完整曲目",
        commandId: "playlist.import.open"
      }
    ]
  },
  config: {
    allowTrialFallback: false,
    enableRomanization: true,
    enableTranslation: true,
    enableYrcWordTiming: true,
    preferCloudDrive: true,
    syncLikeOnHeart: true,
    syncListeningHistory: true
  }
};
exports.package = {
  formatVersion: 2,
  syntax: "js",
  signature: {
    mode: "single@1",
    algorithm: "ed25519",
    keyId: "sha256:3a40571eceb0ed00440a94a62e0709898ad1e930a2c9b7c1caad8f6b96049557",
    publicKey: "MCowBQYDK2VwAyEAa+usffm3lvIRac2JGqk7gdH+6BKkZCszGzZbBxhfDxU=",
    value: "u0sIY3/fYqKPoHTn/9uSNL/H2E48AXHfPjinYKcA1VjEaAwRtu01b0HAt0WnjEFqc9emiVH9doGaF93nGqPaAA=="
  }
};
// Invisible plugin logic
const LogicMain = /* @ceru-self-contained */ async function LogicMain(ctx) {
"use strict";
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

  // src/index.ts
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

  // src/constants.ts
  var PROVIDER_ID = "wy";
  var ACCOUNT_ID = "wy";
  var IMPORTER_ID = "netease-playlist";
  var LYRIC_CONVERTER_ID = "wy-yrc";
  var PERMISSION_KEYS = {
    NETWORK: "wy.network",
    CREDENTIAL: "wy.credential",
    PLAYER_CONTROL: "wy.player.control",
    PLAYER_READ: "wy.player.read",
    LIBRARY_READ: "wy.library.read",
    LIBRARY_WRITE: "wy.library.write",
    LIBRARY_DELETE: "wy.library.delete",
    LIBRARY_INTERCEPT: "wy.library.intercept"
  };
  var PERMISSION_LABELS = {
    [PERMISSION_KEYS.NETWORK]: "网络访问",
    [PERMISSION_KEYS.CREDENTIAL]: "账号凭据",
    [PERMISSION_KEYS.PLAYER_CONTROL]: "播放控制",
    [PERMISSION_KEYS.PLAYER_READ]: "播放状态读取",
    [PERMISSION_KEYS.LIBRARY_READ]: "歌单读取",
    [PERMISSION_KEYS.LIBRARY_WRITE]: "歌单修改",
    [PERMISSION_KEYS.LIBRARY_DELETE]: "歌单删除",
    [PERMISSION_KEYS.LIBRARY_INTERCEPT]: "红心同步拦截"
  };
  var QUALITIES = [
    "128k",
    "192k",
    "320k",
    "flac",
    "hires",
    "atmos",
    "atmos_plus",
    "master"
  ];
  var QUALITY_LEVELS = {
    "128k": "standard",
    "192k": "higher",
    "320k": "exhigh",
    flac: "lossless",
    hires: "hires",
    atmos: "jyeffect",
    atmos_plus: "sky",
    master: "jymaster"
  };
  var LEVEL_TO_QUALITY = {
    standard: "128k",
    higher: "192k",
    exhigh: "320k",
    lossless: "flac",
    hires: "hires",
    jyeffect: "atmos",
    sky: "atmos_plus",
    vivid: "atmos_plus",
    jymaster: "master"
  };
  var EAPI_KEY = "e82ckenh8dichen8";
  var EAPI_SALT = "-36cd479b6b5-";
  var NETEASE_REFERER = "https://music.163.com/";
  var EAPI_PC_BASE = "https://interfacepc.music.163.com";
  var EAPI_CLIENTLOG_BASE = "https://clientlog.music.163.com";
  var PC_APPVER = "3.1.17.204416";
  var PC_OSVER = "Microsoft-Windows-10-Professional-build-19045-64bit";
  var OSX_APPVER = "3.0.18.203152";
  var OSX_OSVER = "Version 14.5 (Build 23F79)";
  var PC_USER_AGENT = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Safari/537.36 Chrome/91.0.4472.164 NeteaseMusicDesktop/3.1.17.204416";
  var OSX_USER_AGENT = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36 NeteaseMusic/3.0.18.203152";
  var WEB_USER_AGENT = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";

  // src/utils/url.ts
  function ensureHttpsUrl(raw) {
    const value = String(raw ?? "").trim();
    if (!value) return "";
    if (value.startsWith("//")) return `https:${value}`;
    if (value.startsWith("http://")) return `https://${value.slice(7)}`;
    return value;
  }
  var DEFAULT_HIRES_COVER_SIZE = 1024;
  function resolveHiresTargetSize(targetSize) {
    const n = Number(targetSize);
    if (!Number.isFinite(n) || n <= 0) return DEFAULT_HIRES_COVER_SIZE;
    return Math.max(500, Math.min(2048, Math.round(n)));
  }
  function buildCoverUrl(raw, size = 0) {
    const url = ensureHttpsUrl(raw);
    if (!url) return "";
    const [base, query = ""] = url.split("?");
    if (!base) return "";
    const params = new URLSearchParams(query);
    params.delete("thumbnail");
    if (size <= 0) {
      params.delete("param");
    } else {
      params.set("param", `${size}y${size}`);
    }
    const qs = params.toString();
    return qs ? `${base}?${qs}` : base;
  }
  function upgradeNeteaseArtworkUrl(raw, targetSize) {
    if (typeof raw !== "string") return void 0;
    const trimmed = raw.trim();
    if (!/^https?:\/\//i.test(trimmed)) return void 0;
    const [base, query = ""] = ensureHttpsUrl(trimmed).split("?");
    if (!base || !/music\.126\.net/i.test(base)) return void 0;
    const target = resolveHiresTargetSize(targetSize);
    const params = new URLSearchParams(query);
    params.delete("thumbnail");
    params.set("param", `${target}y${target}`);
    const next = `${base}?${params.toString()}`;
    return next !== trimmed ? next : void 0;
  }
  function decodeHtmlEntities(input) {
    return String(input || "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&nbsp;/g, " ");
  }
  function asArray(value) {
    return Array.isArray(value) ? value : [];
  }
  function posInt(value) {
    const n = Number(value);
    return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
  }
  function formatDateYmd(timestampMs) {
    if (!timestampMs || timestampMs <= 0) return "";
    const d = new Date(timestampMs);
    if (Number.isNaN(d.getTime())) return "";
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  function extractPlaylistIdFromInput(rawInput) {
    const text2 = String(rawInput || "").trim();
    if (!text2) return "";
    if (/^\d{4,20}$/.test(text2)) return text2;
    const queryMatch = /[?&]id=(\d{4,20})/.exec(text2);
    if (queryMatch) return queryMatch[1];
    const pathMatch = /playlist\/(\d{4,20})/.exec(text2);
    if (pathMatch) return pathMatch[1];
    const hashMatch = /#\/playlist\?[^#\s]*id=(\d{4,20})/.exec(text2);
    if (hashMatch) return hashMatch[1];
    const trailingMatch = /playlist[=:/\s]+(\d{4,20})/.exec(text2);
    if (trailingMatch) return trailingMatch[1];
    return "";
  }
  function extractUrlFromShareText(rawInput) {
    const match = /https?:\/\/[^\s"'<>]+/.exec(String(rawInput || ""));
    return match ? match[0] : "";
  }
  var COOKIE_ATTR_NAMES = /* @__PURE__ */ new Set([
    "path",
    "domain",
    "expires",
    "max-age",
    "httponly",
    "secure",
    "samesite",
    "priority",
    "version",
    "comment"
  ]);
  function extractNeteaseCookies(raw) {
    const out = {};
    const text2 = Array.isArray(raw) ? raw.join(", ") : String(raw ?? "");
    if (!text2) return out;
    const pattern = /(?:^|[,;]\s*)(MUSIC_U|MUSIC_A|__csrf|NMTID)=([^;,\s]*)/g;
    for (const match of text2.matchAll(pattern)) {
      const key = match[1];
      const rawVal = match[2];
      if (!rawVal) continue;
      try {
        out[key] = decodeURIComponent(rawVal);
      } catch {
        out[key] = rawVal;
      }
    }
    return out;
  }
  function parseUserCookieJar(rawInput) {
    const trimmed = String(rawInput || "").trim().replace(/^cookie:\s*/i, "");
    if (!trimmed) return {};
    const out = {};
    for (const part of trimmed.split(/,(?=\s*[A-Za-z0-9_.-]+=)/)) {
      for (const seg of part.split(/[;\r\n]+/)) {
        const eq = seg.indexOf("=");
        if (eq <= 0) continue;
        const k = seg.slice(0, eq).trim();
        const v = seg.slice(eq + 1).trim();
        if (!k || !v || COOKIE_ATTR_NAMES.has(k.toLowerCase())) continue;
        try {
          out[k] = decodeURIComponent(v);
        } catch {
          out[k] = v;
        }
      }
    }
    return out;
  }
  function serializeCookieJar(cookies) {
    const entries = Object.entries(cookies).filter(
      ([k, v]) => v !== "" && v != null && /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/.test(k.trim())
    );
    entries.sort(([a], [b]) => a === "MUSIC_U" ? -1 : b === "MUSIC_U" ? 1 : 0);
    return entries.map(([k, v]) => `${k.trim()}=${encodeURIComponent(String(v).trim())}`).join("; ");
  }

  // src/crypto/yrc.ts
  function parseJsonMetaLine(rawLine) {
    const trimmed = rawLine.trim();
    if (!trimmed.startsWith("{") || !trimmed.endsWith("}")) return null;
    try {
      const obj = JSON.parse(trimmed);
      if (!obj || typeof obj !== "object" || !Array.isArray(obj.c)) return null;
      const text2 = obj.c.map((item) => item && typeof item.tx === "string" ? item.tx : "").join("").trim();
      if (!text2) return null;
      const t = Number(obj.t);
      return {
        startTimeMs: Number.isFinite(t) ? Math.max(0, Math.round(t)) : 0,
        text: text2
      };
    } catch {
      return null;
    }
  }
  function parseLrcLines(rawText) {
    if (!rawText) return [];
    const lines = [];
    for (const rawLine of String(rawText).split(/\r?\n/)) {
      const meta = parseJsonMetaLine(rawLine);
      if (meta) {
        lines.push(meta);
        continue;
      }
      const tags = [...rawLine.matchAll(/\[(\d{1,3}):(\d{1,2})(?:[:.](\d{1,3}))?\]/g)];
      if (!tags.length) continue;
      const content = rawLine.replace(/\[[^\]]+\]/g, "").trim();
      if (!content) continue;
      for (const tag of tags) {
        const mm = Number(tag[1]);
        const ss = Number(tag[2]);
        const frac = tag[3] ? Number(tag[3]) / Math.pow(10, tag[3].length) : 0;
        lines.push({
          startTimeMs: Math.round((mm * 60 + ss + frac) * 1e3),
          text: content
        });
      }
    }
    return lines.sort((a, b) => a.startTimeMs - b.startTimeMs);
  }
  function parseYrcLines(rawYrc) {
    if (!rawYrc) return [];
    const lines = [];
    const wordRe = /\((\d+),(\d+),\d+\)([^(]*)/g;
    for (const rawLine of String(rawYrc).split(/\r?\n/)) {
      const trimmed = rawLine.trim();
      if (!trimmed) continue;
      const meta = parseJsonMetaLine(trimmed);
      if (meta) {
        lines.push({
          startTimeMs: meta.startTimeMs,
          text: meta.text
        });
        continue;
      }
      const head = /^\[(\d+),(\d+)\](.*)$/.exec(trimmed);
      if (!head) continue;
      const lineStart = Number(head[1]);
      const lineDur = Number(head[2]);
      const body = head[3] || "";
      const words = [];
      let plainText = "";
      wordRe.lastIndex = 0;
      let match;
      while ((match = wordRe.exec(body)) !== null) {
        const wStart = Number(match[1]);
        const wDur = Number(match[2]);
        const wText = match[3] || "";
        if (!wText) continue;
        plainText += wText;
        words.push({
          startTimeMs: wStart,
          endTimeMs: wStart + Math.max(0, wDur),
          text: wText
        });
      }
      const cleanText = (plainText || body).trim();
      if (!cleanText) continue;
      const entry = {
        startTimeMs: lineStart,
        endTimeMs: lineStart + Math.max(0, lineDur),
        text: cleanText
      };
      if (words.length > 0) {
        entry.words = words;
      }
      lines.push(entry);
    }
    return lines.sort((a, b) => a.startTimeMs - b.startTimeMs);
  }
  function findNearestWithin(sorted, targetMs, windowMs = 600) {
    let best = null;
    for (const item of sorted) {
      const diff = Math.abs(item.startTimeMs - targetMs);
      if (diff <= windowMs && (!best || diff < best.diff)) {
        best = { diff, text: item.text };
      } else if (item.startTimeMs - targetMs > windowMs) {
        break;
      }
    }
    return best?.text;
  }
  function buildLyricsDocument(track, bundle, opts = {}) {
    const enableWord = opts.enableWordTiming !== false;
    const enableTrans = opts.enableTranslation !== false;
    const enableRoma = opts.enableRomanization !== false;
    const yrcLines = enableWord ? parseYrcLines(bundle.yrc) : [];
    const baseLines = yrcLines.length > 0 ? yrcLines : parseLrcLines(bundle.lrc).map((l) => ({
      startTimeMs: l.startTimeMs,
      text: l.text
    }));
    const transSource = yrcLines.length > 0 && bundle.ytlrc ? bundle.ytlrc : bundle.tlyric;
    const romaSource = yrcLines.length > 0 && bundle.yromalrc ? bundle.yromalrc : bundle.romalrc;
    const transLines = enableTrans ? parseLrcLines(transSource) : [];
    const romaLines = enableRoma ? parseLrcLines(romaSource) : [];
    const merged = baseLines.map((line) => {
      const translation = transLines.length ? findNearestWithin(transLines, line.startTimeMs, 600) : void 0;
      const romanization = romaLines.length ? findNearestWithin(romaLines, line.startTimeMs, 600) : void 0;
      return {
        ...line,
        ...translation ? { translation } : {},
        ...romanization ? { romanization } : {}
      };
    });
    return {
      format: "crlyric",
      version: 1,
      track,
      offsetMs: 0,
      lines: merged,
      ...!merged.length && bundle.lrc ? { plainText: bundle.lrc } : {}
    };
  }
  function convertRawYrcToDocument(rawYrc, track) {
    return buildLyricsDocument(track, { yrc: rawYrc, lrc: rawYrc }, { enableWordTiming: true });
  }

  // src/api/client.ts
  var WyApiError = class extends Error {
    code;
    upstreamCode;
    constructor(code, message, upstreamCode) {
      super(message);
      this.name = "WyApiError";
      this.code = code;
      this.upstreamCode = upstreamCode;
    }
  };
  var STORAGE_DEVICE_ID_KEY = "wy.deviceId.v1";
  var PERMISSION_TOAST_COOLDOWN_MS = 15e3;
  var CREDENTIAL_AUTH_ERROR_RE = /未授权此来源使用账号凭据|账号授权已撤销|此功能尚未获得授权/;
  var NeteaseClient = class {
    constructor(ctx, onExpired) {
      this.ctx = ctx;
      this.onExpired = onExpired;
      this.crypto = ctx.modules.require("@ceru/crypto");
      this.deviceId = String(this.crypto.randomBytes(26).toString("hex")).toUpperCase();
    }
    ctx;
    onExpired;
    crypto;
    deviceId;
    loaded = false;
    legacyVaultCredentialIds = /* @__PURE__ */ new Set();
    lastPermissionToastAt = /* @__PURE__ */ new Map();
    async ensureLoaded() {
      if (this.loaded) return;
      this.loaded = true;
      try {
        const saved = await this.ctx.storage.get(STORAGE_DEVICE_ID_KEY);
        if (typeof saved === "string" && /^[0-9a-f]{32,64}$/i.test(saved.trim())) {
          this.deviceId = saved.trim();
          return;
        }
        await this.ctx.storage.set(STORAGE_DEVICE_ID_KEY, this.deviceId);
      } catch {
      }
    }
    getDeviceId() {
      return this.deviceId;
    }
    buildDesktopCookieJar(rawInput) {
      const baseJar = typeof rawInput === "string" ? parseUserCookieJar(rawInput) : { ...rawInput };
      return {
        ...baseJar,
        os: "pc",
        appver: PC_APPVER,
        osver: PC_OSVER,
        deviceId: this.deviceId,
        channel: "netease",
        versioncode: "140",
        resolution: "1920x1080",
        __remember_me: "true"
      };
    }
    buildDesktopCookieString(rawInput) {
      return serializeCookieJar(this.buildDesktopCookieJar(rawInput));
    }
    randomHex(bytes = 16) {
      return String(this.crypto.randomBytes(bytes).toString("hex"));
    }
    formatPermissionMessage(key, contextLabel) {
      const label = PERMISSION_LABELS[key] || key;
      const actionHint = contextLabel ? `，无法${contextLabel}` : "";
      return `未开启「${label}」权限${actionHint}。请前往「设置 → 插件管理 → 网易云音乐 → 权限管理」手动开启后重试`;
    }
    notifyPermissionMissing(key, contextLabel, options) {
      const message = this.formatPermissionMessage(key, contextLabel);
      const now = Date.now();
      const lastAt = this.lastPermissionToastAt.get(key) || 0;
      if (options?.force || now - lastAt >= PERMISSION_TOAST_COOLDOWN_MS) {
        this.lastPermissionToastAt.set(key, now);
        this.ctx.log?.warn?.("插件权限未开启", { key, context: contextLabel || "" });
        if (this.ctx.ui && typeof this.ctx.ui.toast === "function") {
          void this.ctx.ui.toast({ level: "warning", message }).catch(() => {
          });
        }
      }
      return message;
    }
    async ensurePermission(key, operation, required = true, options) {
      let grant = await this.ctx.permissions.query({ key });
      if (grant.status === "prompt" && !options?.skipPrompt) {
        grant = await this.ctx.permissions.request({
          key,
          intent: operation?.userIntent
        });
      }
      if (grant.status !== "granted") {
        const message = (required || options?.notifyOnDenied) && !options?.silentToast ? this.notifyPermissionMissing(key, options?.contextLabel, {
          force: options?.forceToast
        }) : this.formatPermissionMessage(key, options?.contextLabel);
        if (required) {
          throw new WyApiError("PERMISSION_DENIED", message);
        }
        return false;
      }
      return true;
    }
    encryptEapiParams(path, payloadObj) {
      const text2 = JSON.stringify(payloadObj);
      const digest = String(
        this.crypto.createHash("md5").update(`nobody${path}use${text2}md5forencrypt`).digest("hex")
      );
      const cipher = this.crypto.createCipheriv("aes-128-ecb", EAPI_KEY, null);
      const plain = `${path}${EAPI_SALT}${text2}${EAPI_SALT}${digest}`;
      return (String(cipher.update(plain).toString("hex")) + String(cipher.final().toString("hex"))).toUpperCase();
    }
    async eapi(path, input, opts) {
      opts.operation.signal.throwIfAborted();
      await this.ensureLoaded();
      await this.ensurePermission(PERMISSION_KEYS.NETWORK, opts.operation, true, {
        contextLabel: opts.permissionContext || "连接网易云音乐接口",
        silentToast: opts.silentPermissionToast,
        skipPrompt: opts.skipPermissionPrompt
      });
      const isClientlog = opts.target === "clientlog";
      if (!isClientlog && opts.credential?.kind === "credential") {
        await this.ensurePermission(PERMISSION_KEYS.CREDENTIAL, opts.operation, true, {
          contextLabel: opts.permissionContext || "使用当前登录账号访问网易云接口",
          silentToast: opts.silentPermissionToast,
          skipPrompt: opts.skipPermissionPrompt
        });
      }
      const base = isClientlog ? EAPI_CLIENTLOG_BASE : EAPI_PC_BASE;
      const os = opts.os || (isClientlog ? "osx" : "pc");
      const appver = os === "osx" ? OSX_APPVER : PC_APPVER;
      const osver = os === "osx" ? OSX_OSVER : PC_OSVER;
      const cookieMap = {};
      if (opts.rawCookie) {
        Object.assign(cookieMap, parseUserCookieJar(opts.rawCookie));
      }
      if (opts.cookieJar) {
        Object.assign(cookieMap, opts.cookieJar);
      }
      const canFallbackWithRawCookie = Boolean(!isClientlog && cookieMap.MUSIC_U);
      const isLegacySessionWithoutDesktopCookies = canFallbackWithRawCookie && (!cookieMap.os || !cookieMap.appver);
      const isKnownLegacyVault = Boolean(
        canFallbackWithRawCookie && opts.credential?.id && this.legacyVaultCredentialIds.has(opts.credential.id)
      );
      const bypassLegacyVault = Boolean(
        opts.preferDesktopCookie && (isLegacySessionWithoutDesktopCookies || isKnownLegacyVault)
      );
      const useVault = !isClientlog && opts.credential?.kind === "credential" && !bypassLegacyVault;
      const header = {
        osver,
        deviceId: this.deviceId,
        os,
        appver,
        versioncode: "140",
        mobilename: "",
        buildver: String(Math.floor(Date.now() / 1e3)),
        resolution: "1920x1080",
        __csrf: cookieMap.__csrf || "",
        channel: "netease",
        requestId: `${Date.now()}_${String(Math.floor(Math.random() * 1e3)).padStart(4, "0")}`,
        ...cookieMap.MUSIC_U ? { MUSIC_U: cookieMap.MUSIC_U } : {},
        ...!cookieMap.MUSIC_U && cookieMap.MUSIC_A ? { MUSIC_A: cookieMap.MUSIC_A } : {},
        ...cookieMap.NMTID ? { NMTID: cookieMap.NMTID } : {}
      };
      const params = this.encryptEapiParams(path, {
        ...input,
        e_r: false,
        header
      });
      const headers = {
        "Content-Type": "application/x-www-form-urlencoded",
        Referer: NETEASE_REFERER,
        "User-Agent": os === "osx" ? OSX_USER_AGENT : PC_USER_AGENT
      };
      if (!useVault) {
        const cookieStr = serializeCookieJar({
          ...cookieMap,
          os,
          appver,
          osver,
          deviceId: this.deviceId,
          channel: "netease",
          versioncode: "140",
          resolution: "1920x1080",
          __remember_me: "true"
        });
        if (cookieStr) {
          headers.Cookie = cookieStr;
        }
      }
      const requestPath = path.startsWith("/api/") ? `/eapi/${path.slice(5)}` : path;
      let response;
      try {
        response = await this.ctx.http.request({
          url: `${base}${requestPath}`,
          method: "POST",
          permissionKey: PERMISSION_KEYS.NETWORK,
          operation: opts.operation,
          timeoutMs: opts.timeoutMs ?? 15e3,
          headers,
          ...useVault ? { credential: opts.credential } : {},
          body: new URLSearchParams({ params }).toString()
        });
      } catch (error) {
        const errMsg = error instanceof Error ? error.message : String(error);
        if (CREDENTIAL_AUTH_ERROR_RE.test(errMsg)) {
          const contextLabel = opts.permissionContext || "使用当前登录账号访问网易云接口";
          const message = opts.silentPermissionToast ? this.formatPermissionMessage(PERMISSION_KEYS.CREDENTIAL, contextLabel) : this.notifyPermissionMissing(PERMISSION_KEYS.CREDENTIAL, contextLabel);
          throw new WyApiError("PERMISSION_DENIED", message);
        }
        throw error;
      }
      opts.operation.signal.throwIfAborted();
      if (response.status >= 400) {
        throw new WyApiError(
          response.status === 429 ? "RATE_LIMITED" : "NETWORK_ERROR",
          `网易云请求失败（HTTP ${response.status}）`,
          response.status
        );
      }
      const body = typeof response.body === "string" ? JSON.parse(response.body) : response.body;
      if (!body || typeof body !== "object") {
        throw new WyApiError("NETWORK_ERROR", "网易云返回了无效响应");
      }
      if (!useVault && opts.cookieJar) {
        const respHeaders = response.headers || {};
        const setCookieEntry = Object.entries(respHeaders).find(
          ([k]) => k.toLowerCase() === "set-cookie"
        );
        const parsed = extractNeteaseCookies(setCookieEntry?.[1]);
        Object.assign(opts.cookieJar, parsed);
      }
      const code = Number(body.code ?? 200);
      const allow = opts.allowCodes || [];
      if (code === -460 && !allow.includes(-460) && useVault && canFallbackWithRawCookie && !opts._retriedDesktopCookie) {
        if (opts.credential?.id) {
          this.legacyVaultCredentialIds.add(opts.credential.id);
        }
        return this.eapi(path, input, {
          ...opts,
          credential: null,
          _retriedDesktopCookie: true
        });
      }
      if (code === 301 || code === 302) {
        if (!allow.includes(code)) {
          const handler = opts.onAuthExpired || this.onExpired;
          if (handler && useVault) {
            await handler(opts.credential);
          }
          throw new WyApiError("AUTH_REQUIRED", "网易云登录已失效，请重新登录", code);
        }
      }
      if (code === -460 || code === -462 || code === 405) {
        if (!allow.includes(code)) {
          throw new WyApiError(
            "RATE_LIMITED",
            String(body.message || body.msg || "网易云风控或操作频繁，请稍后重试"),
            code
          );
        }
      }
      if (code !== 200 && !allow.includes(code)) {
        throw new WyApiError(
          code === 404 ? "NOT_FOUND" : "NETWORK_ERROR",
          String(body.message || body.msg || `网易云服务返回异常 (${code})`),
          code
        );
      }
      return body;
    }
    async getJson(url, operation, timeoutMs = 8e3, headers) {
      operation.signal.throwIfAborted();
      await this.ensurePermission(PERMISSION_KEYS.NETWORK, operation, true);
      const response = await this.ctx.http.request({
        url,
        method: "GET",
        permissionKey: PERMISSION_KEYS.NETWORK,
        operation,
        timeoutMs,
        headers: {
          Referer: NETEASE_REFERER,
          "User-Agent": WEB_USER_AGENT,
          ...headers || {}
        }
      });
      operation.signal.throwIfAborted();
      if (response.status >= 400) {
        throw new WyApiError("NETWORK_ERROR", `请求失败（HTTP ${response.status}）`, response.status);
      }
      return typeof response.body === "string" ? JSON.parse(response.body) : response.body;
    }
    async resolveShortUrl(url, operation) {
      operation.signal.throwIfAborted();
      await this.ensurePermission(PERMISSION_KEYS.NETWORK, operation, true);
      const response = await this.ctx.http.request({
        url,
        method: "GET",
        permissionKey: PERMISSION_KEYS.NETWORK,
        operation,
        timeoutMs: 8e3,
        headers: {
          Referer: NETEASE_REFERER,
          "User-Agent": WEB_USER_AGENT
        }
      });
      const finalUrl = String(response?.url || "");
      if (finalUrl && finalUrl !== url) return finalUrl;
      if (typeof response.body === "string") {
        const m = /https?:\/\/music\.163\.com\/[^\s"'<>]+/.exec(response.body);
        if (m) return m[0];
      }
      return url;
    }
  };

  // src/api/auth.ts
  var STORAGE_SESSIONS_KEY = "wy.sessions.v1";
  var LEGACY_SESSION_KEY = "netease.session.v1";
  function resolveMembership(profile, vipBody) {
    const data = vipBody?.data || {};
    const now = Date.now();
    const active = (item) => Boolean(item && Number(item.expireTime) > now);
    const superVip = [data.redplus, data.superVip, data.svip].find(active);
    if (superVip) {
      return { vipLevel: "SVIP", vipExpireAt: Number(superVip.expireTime) };
    }
    const normal = [data.associator, data.musicPackage].find(active);
    if (normal) {
      return { vipLevel: "VIP", vipExpireAt: Number(normal.expireTime) };
    }
    const hasRecords = [
      data.redplus,
      data.superVip,
      data.svip,
      data.associator,
      data.musicPackage
    ].some((item) => item && Number.isFinite(Number(item.expireTime)));
    if (!hasRecords && [10, 11].includes(Number(profile?.vipType))) {
      return { vipLevel: "VIP", vipExpireAt: 0 };
    }
    return { vipLevel: "FREE", vipExpireAt: 0 };
  }
  function allowedQualitiesForTier(tier) {
    if (tier === "SVIP") return [...QUALITIES];
    if (tier === "VIP") return ["128k", "192k", "320k", "flac", "hires"];
    return ["128k"];
  }
  function parseCookieLoginInput(rawInput) {
    const trimmed = String(rawInput || "").trim();
    if (!trimmed) {
      throw new WyApiError("INVALID_INPUT", "请输入包含 MUSIC_U 的网易云 Cookie");
    }
    const jar = parseUserCookieJar(trimmed);
    if (!jar.MUSIC_U) {
      if (!trimmed.includes("=") && trimmed.length >= 24) {
        jar.MUSIC_U = trimmed;
      } else {
        throw new WyApiError("INVALID_INPUT", "未在 Cookie 中找到有效的 MUSIC_U 字段");
      }
    }
    return {
      cookieJar: jar,
      cookieString: serializeCookieJar(jar)
    };
  }
  var WyAuthManager = class {
    constructor(ctx, client) {
      this.ctx = ctx;
      this.client = client;
    }
    ctx;
    client;
    sessionsByConnection = /* @__PURE__ */ new Map();
    sessionsByUserId = /* @__PURE__ */ new Map();
    pendingStaged = [];
    legacyFallbackSession = null;
    loaded = false;
    refreshPromises = /* @__PURE__ */ new Map();
    async ensureLoaded() {
      if (this.loaded) return;
      this.loaded = true;
      try {
        const saved = await this.ctx.storage.get(STORAGE_SESSIONS_KEY);
        for (const rec of saved?.list || []) {
          if (!rec?.userId) continue;
          if (rec.connectionId) this.sessionsByConnection.set(rec.connectionId, rec);
          this.sessionsByUserId.set(String(rec.userId), rec);
        }
      } catch {
      }
      try {
        const legacy = await this.ctx.storage.get(LEGACY_SESSION_KEY);
        if (legacy?.cookies?.MUSIC_U && legacy?.profile?.userId) {
          this.legacyFallbackSession = {
            userId: String(legacy.profile.userId),
            nickname: String(legacy.profile.nickname || "网易云用户"),
            avatarUrl: String(legacy.profile.avatarUrl || ""),
            vipType: Number(legacy.profile.vipType) || 0,
            vipLevel: ["FREE", "VIP", "SVIP"].includes(legacy.membership?.tier) ? legacy.membership.tier : "FREE",
            vipExpireAt: Number(legacy.membership?.expiresAt || 0),
            scrobbleCookie: serializeCookieJar(legacy.cookies),
            updatedAt: Date.now()
          };
        }
      } catch {
      }
    }
    async persistSessions() {
      const merged = /* @__PURE__ */ new Map();
      for (const rec of this.sessionsByUserId.values()) {
        merged.set(`${rec.connectionId || ""}:${rec.userId}`, rec);
      }
      for (const rec of this.sessionsByConnection.values()) {
        merged.set(`${rec.connectionId || ""}:${rec.userId}`, rec);
      }
      await this.ctx.storage.set(STORAGE_SESSIONS_KEY, {
        list: [...merged.values()]
      });
    }
    stageLoginSession(record2, cookieString) {
      const enriched = {
        ...record2,
        scrobbleCookie: cookieString,
        updatedAt: Date.now()
      };
      this.pendingStaged.unshift(enriched);
      if (this.pendingStaged.length > 8) this.pendingStaged.length = 8;
      this.sessionsByUserId.set(enriched.userId, enriched);
      return cookieString;
    }
    async createQrChallenge(operation) {
      const cookies = {};
      const res = await this.client.eapi(
        "/api/login/qrcode/unikey",
        { type: 3 },
        { operation, cookieJar: cookies }
      );
      const key = String(res?.unikey || res?.data?.unikey || "").trim();
      if (!key || key.length > 2048) {
        throw new WyApiError("NETWORK_ERROR", "未获取到网易云登录二维码，请重试");
      }
      const now = Date.now();
      return {
        unikey: key,
        qrUrl: `https://music.163.com/login?codekey=${encodeURIComponent(key)}`,
        cookies,
        createdAt: now,
        expiresAt: now + 18e4
      };
    }
    async pollQrChallenge(challenge, operation) {
      const body = await this.client.eapi(
        "/api/login/qrcode/client/login",
        { key: challenge.unikey, type: 3 },
        { operation, cookieJar: challenge.cookies, allowCodes: [800, 801, 802, 803] }
      );
      const code = Number(body?.code);
      if (code === 800) return { status: "expired" };
      if (code === 802) return { status: "scanned" };
      if (code !== 803) return { status: "waiting" };
      if (body?.cookie) {
        Object.assign(challenge.cookies, extractNeteaseCookies(body.cookie));
      }
      if (!challenge.cookies.MUSIC_U) {
        throw new WyApiError("AUTH_REQUIRED", "扫码成功但缺少 MUSIC_U 凭据，请重新扫码");
      }
      await this.client.ensureLoaded();
      const cookieString = this.client.buildDesktopCookieString(challenge.cookies);
      const profile = await this.fetchProfile(
        { credential: null, rawCookie: cookieString },
        operation
      ).catch(() => null);
      if (profile) {
        this.stageLoginSession(profile, cookieString);
        return { status: "done", session: profile, cookieString };
      }
      this.pendingStaged.unshift({
        userId: "",
        nickname: "网易云用户",
        avatarUrl: "",
        vipType: 0,
        vipLevel: "FREE",
        vipExpireAt: 0,
        scrobbleCookie: cookieString,
        updatedAt: Date.now()
      });
      if (this.pendingStaged.length > 8) this.pendingStaged.length = 8;
      return {
        status: "done",
        session: {
          userId: "",
          nickname: "网易云用户",
          avatarUrl: "",
          vipType: 0,
          vipLevel: "FREE",
          vipExpireAt: 0,
          scrobbleCookie: cookieString,
          updatedAt: Date.now()
        },
        cookieString
      };
    }
    async fetchProfile(auth, operation, permissionContext = "读取网易云账号信息") {
      const accountResp = await this.client.eapi(
        "/api/w/nuser/account/get",
        {},
        {
          operation,
          credential: auth.credential,
          rawCookie: auth.rawCookie,
          permissionContext
        }
      );
      const profile = accountResp?.profile || accountResp?.data?.profile;
      if (!profile?.userId) {
        throw new WyApiError("AUTH_REQUIRED", "未能读取网易云账号信息，请重新登录");
      }
      const vipResp = await this.client.eapi(
        "/api/music-vip-membership/client/vip/info",
        { userId: String(profile.userId) },
        {
          operation,
          credential: auth.credential,
          rawCookie: auth.rawCookie,
          permissionContext
        }
      ).catch(() => null);
      const { vipLevel, vipExpireAt } = resolveMembership(profile, vipResp);
      return {
        userId: String(profile.userId),
        nickname: String(profile.nickname || "网易云用户").slice(0, 180) || "网易云用户",
        avatarUrl: ensureHttpsUrl(profile.avatarUrl),
        vipType: Number(profile.vipType) || 0,
        vipLevel,
        vipExpireAt,
        ...auth.rawCookie ? { scrobbleCookie: auth.rawCookie } : {},
        updatedAt: Date.now()
      };
    }
    async bindSessionToConnection(connectionId, credential, operation) {
      await this.ensureLoaded();
      await this.client.ensurePermission(PERMISSION_KEYS.CREDENTIAL, operation, true, {
        contextLabel: "完成网易云账号登录与资料同步",
        forceToast: true
      });
      const existingConn = this.sessionsByConnection.get(connectionId);
      const stagedCandidate = this.pendingStaged[0];
      const staged = stagedCandidate || existingConn;
      let fetched;
      try {
        fetched = await this.fetchProfile(
          { credential, rawCookie: staged?.scrobbleCookie },
          operation,
          "完成网易云账号登录与资料同步"
        );
      } catch (err) {
        if (staged?.userId && !(err instanceof WyApiError && (err.code === "PERMISSION_DENIED" || err.code === "AUTH_REQUIRED"))) {
          fetched = { ...staged, updatedAt: Date.now() };
        } else {
          throw err;
        }
      }
      if (stagedCandidate && this.pendingStaged[0] === stagedCandidate) {
        this.pendingStaged.shift();
      }
      if (staged?.scrobbleCookie) {
        fetched = { ...fetched, scrobbleCookie: staged.scrobbleCookie };
      }
      const currentHost = await this.ctx.accounts.current(ACCOUNT_ID).catch(() => null);
      let boundPlatformId;
      if (existingConn) {
        boundPlatformId = existingConn.userId === fetched.userId ? existingConn.boundPlatformId || fetched.userId : fetched.userId;
      } else if (currentHost?.connectionId === connectionId) {
        boundPlatformId = fetched.userId;
      } else {
        let liveSameUser;
        const staleConnectionIds = [];
        for (const [savedConnId, savedSession] of this.sessionsByConnection.entries()) {
          if (savedConnId === connectionId || savedSession.userId !== fetched.userId) continue;
          const liveCred = await this.ctx.credentials.get(savedConnId).catch(() => null);
          if (liveCred) {
            liveSameUser = savedSession;
          } else {
            staleConnectionIds.push(savedConnId);
          }
        }
        for (const staleId of staleConnectionIds) {
          this.sessionsByConnection.delete(staleId);
        }
        if (liveSameUser) {
          boundPlatformId = liveSameUser.boundPlatformId || fetched.userId;
          if (this.ctx.ui && typeof this.ctx.ui.toast === "function") {
            void this.ctx.ui.toast({
              level: "warning",
              message: `网易云账号「${fetched.nickname}」已处于登录状态，请在右上角账号菜单直接切换`
            }).catch(() => {
            });
          }
        } else {
          const suffix = String(connectionId || "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 8);
          boundPlatformId = suffix ? `${fetched.userId}#${suffix}` : fetched.userId;
        }
      }
      fetched.connectionId = connectionId;
      fetched.credentialId = credential.id;
      fetched.boundPlatformId = boundPlatformId;
      this.sessionsByConnection.set(connectionId, fetched);
      this.sessionsByUserId.set(fetched.userId, fetched);
      this.legacyFallbackSession = null;
      await this.persistSessions();
      return {
        session: fetched,
        profile: {
          id: boundPlatformId,
          displayName: fetched.nickname,
          ...fetched.avatarUrl ? { avatar: fetched.avatarUrl } : {},
          ...fetched.vipLevel !== "FREE" ? { vip: true } : {}
        }
      };
    }
    async validateConnection(connectionId, credential, operation) {
      await this.ensureLoaded();
      try {
        const [netGrant, credGrant] = await Promise.all([
          this.ctx.permissions.query({ key: PERMISSION_KEYS.NETWORK }),
          this.ctx.permissions.query({ key: PERMISSION_KEYS.CREDENTIAL })
        ]);
        if (netGrant.status !== "granted" || credGrant.status !== "granted") {
          return { valid: true };
        }
        const cached = this.sessionsByConnection.get(connectionId) || this.getCachedSession(connectionId);
        const accountResp = await this.client.eapi(
          "/api/w/nuser/account/get",
          {},
          {
            operation,
            credential,
            rawCookie: cached?.scrobbleCookie,
            timeoutMs: 4200,
            silentPermissionToast: true,
            skipPermissionPrompt: true
          }
        );
        const profile = accountResp?.profile ?? accountResp?.data?.profile;
        const account = accountResp?.account ?? accountResp?.data?.account;
        if (profile?.userId || account?.id) {
          return { valid: true };
        }
        if (Number(accountResp?.code ?? 200) === 200 && !profile && !account) {
          return { valid: false };
        }
        return { valid: true };
      } catch (err) {
        if (err instanceof WyApiError && err.code === "AUTH_REQUIRED" && (err.upstreamCode === 301 || err.upstreamCode === 302)) {
          return { valid: false };
        }
        return { valid: true };
      }
    }
    async removeConnection(connectionId) {
      await this.ensureLoaded();
      const prev = this.sessionsByConnection.get(connectionId);
      this.sessionsByConnection.delete(connectionId);
      if (prev && [...this.sessionsByConnection.values()].every((s) => s.userId !== prev.userId)) {
        this.sessionsByUserId.delete(prev.userId);
      }
      await this.persistSessions();
    }
    getCachedSession(connectionId) {
      if (connectionId && this.sessionsByConnection.has(connectionId)) {
        return this.sessionsByConnection.get(connectionId);
      }
      const first = this.sessionsByConnection.values().next().value;
      return first || this.legacyFallbackSession || null;
    }
    async getActiveAccount(operation) {
      await this.ensureLoaded();
      try {
        const current = await this.ctx.accounts.current(ACCOUNT_ID);
        if (current && !current.expired && current.connectionId) {
          const credential = await this.ctx.credentials.get(current.connectionId);
          if (!credential) return null;
          const cached = this.sessionsByConnection.get(current.connectionId);
          if (cached && Date.now() - cached.updatedAt < 5 * 6e4) {
            return {
              connectionId: current.connectionId,
              session: cached,
              credential
            };
          }
          if (operation) {
            const refreshed = await this.refreshProfileCached(
              current.connectionId,
              credential,
              operation
            ).catch(() => cached || null);
            if (refreshed) {
              return {
                connectionId: current.connectionId,
                session: refreshed,
                credential
              };
            }
          } else if (cached) {
            return {
              connectionId: current.connectionId,
              session: cached,
              credential
            };
          }
        }
      } catch {
      }
      if (this.legacyFallbackSession?.scrobbleCookie) {
        return {
          session: this.legacyFallbackSession,
          credential: null
        };
      }
      return null;
    }
    async refreshProfileCached(connectionId, credential, operation) {
      const existing = this.refreshPromises.get(connectionId);
      if (existing) return existing;
      const prev = this.sessionsByConnection.get(connectionId);
      const task = this.fetchProfile({ credential, rawCookie: prev?.scrobbleCookie }, operation).then(async (next) => {
        const latestPrev = this.sessionsByConnection.get(connectionId) || prev;
        const merged = {
          ...next,
          connectionId,
          credentialId: credential.id,
          ...latestPrev?.scrobbleCookie ? { scrobbleCookie: latestPrev.scrobbleCookie } : {}
        };
        this.sessionsByConnection.set(connectionId, merged);
        this.sessionsByUserId.set(merged.userId, merged);
        await this.persistSessions();
        return merged;
      }).finally(() => {
        this.refreshPromises.delete(connectionId);
      });
      this.refreshPromises.set(connectionId, task);
      return task;
    }
    async withAuth(operation, required, fn) {
      const active = await this.getActiveAccount(operation);
      if (!active) {
        if (required) {
          throw new WyApiError("AUTH_REQUIRED", "请先登录网易云音乐账号");
        }
        return fn({ session: null, credential: null });
      }
      return fn({
        session: active.session,
        credential: active.credential,
        rawCookie: active.session.scrobbleCookie
      });
    }
  };

  // src/api/normalizer.ts
  var QUALITY_FIELDS = [
    ["128k", ["l", "lMusic"]],
    ["192k", ["m", "mMusic"]],
    ["320k", ["h", "hMusic"]],
    ["flac", ["sq"]],
    ["hires", ["hr"]],
    ["atmos", ["je"]],
    ["atmos_plus", ["sk"]],
    ["master", ["jm"]]
  ];
  function normalizeWySong(raw, privilegeOverride, qualityFilesOverride) {
    if (!raw || typeof raw !== "object") return null;
    const song = raw.song && typeof raw.song === "object" ? raw.song : raw;
    const songId = posInt(song.id ?? raw.id);
    if (!songId) return null;
    const title = decodeHtmlEntities(String(song.name || raw.name || "").trim());
    if (!title) return null;
    const artistsRaw = asArray(song.ar || song.artists || raw.ar || raw.artists);
    const artists = artistsRaw.map((a) => ({
      id: posInt(a?.id),
      name: decodeHtmlEntities(String(a?.name || "").trim())
    })).filter((a) => Boolean(a.name));
    const al = song.al || song.album || raw.al || raw.album || {};
    const albumId = posInt(al.id);
    const albumTitle = decodeHtmlEntities(String(al.name || "").trim());
    const artworkUrl = buildCoverUrl(al.picUrl || song.picUrl || raw.picUrl || "", 500);
    const durationMs = posInt(song.dt ?? song.duration ?? raw.dt ?? raw.duration);
    const priv = privilegeOverride || song.privilege || raw.privilege || {};
    const fee = Number(priv.fee ?? song.fee ?? 0);
    const privilegeSt = priv.st !== void 0 ? Number(priv.st) : 0;
    const privilegePl = priv.pl !== void 0 ? Number(priv.pl) : 32e4;
    const privilegeCs = Boolean(priv.cs || song.cs || raw.pc);
    const mergedSource = qualityFilesOverride ? { ...song, ...qualityFilesOverride } : song;
    const qualities = [];
    const qualitySizes = {};
    for (const [q, keys] of QUALITY_FIELDS) {
      const file = keys.map((k) => mergedSource[k]).find((v) => v != null && typeof v === "object");
      if (file) {
        qualities.push(q);
        const bytes = Number(file.size);
        if (Number.isSafeInteger(bytes) && bytes > 0) {
          qualitySizes[q] = bytes;
        }
      }
    }
    if (!qualities.length) {
      qualities.push("128k");
    }
    const aliasText = asArray(song.alia || song.alias).map((x) => String(x || "").trim()).filter(Boolean).join(" / ");
    return {
      songId,
      title,
      ...aliasText ? { subtitle: aliasText } : {},
      artists,
      albumId,
      albumTitle,
      durationMs,
      artworkUrl,
      fee: Number.isFinite(fee) ? fee : 0,
      privilegeSt: Number.isFinite(privilegeSt) ? privilegeSt : 0,
      privilegePl: Number.isFinite(privilegePl) ? privilegePl : 32e4,
      ...privilegeCs ? { privilegeCs: true } : {},
      qualities,
      qualitySizes,
      ...raw.playCount !== void 0 ? { playCount: posInt(raw.playCount) } : {},
      ...raw.score !== void 0 ? { score: posInt(raw.score) } : {}
    };
  }
  function normalizeCloudSong(raw) {
    if (!raw || typeof raw !== "object") return null;
    const songId = posInt(raw.songId ?? raw.simpleSong?.id);
    if (!songId) return null;
    const simple = raw.simpleSong || {};
    const merged = {
      ...simple,
      id: songId,
      name: simple.name || raw.songName || raw.fileName || String(songId),
      ar: asArray(simple.ar).length > 0 ? simple.ar : raw.artist ? [{ id: 0, name: String(raw.artist) }] : [],
      al: {
        ...simple.al || {},
        name: simple.al?.name || raw.album || "",
        picUrl: simple.al?.picUrl || ""
      },
      cs: true,
      privilege: { ...simple.privilege || {}, cs: true, st: 0, pl: Math.max(32e4, posInt(raw.bitrate) * 1e3) }
    };
    const track = normalizeWySong(merged);
    if (!track) return null;
    return {
      songId,
      fileName: String(raw.fileName || track.title),
      fileSize: posInt(raw.fileSize),
      bitrate: posInt(raw.bitrate),
      addTime: posInt(raw.addTime),
      track: { ...track, privilegeCs: true }
    };
  }
  function toTrackRef(pluginId, info, options) {
    const data = {
      songId: info.songId,
      title: info.title,
      albumId: info.albumId,
      albumTitle: info.albumTitle,
      artistId: info.artists[0]?.id || 0,
      artistName: info.artists[0]?.name || "",
      fee: info.fee,
      ...info.privilegeCs ? { cloud: true } : {},
      artworkUrl: info.artworkUrl
    };
    if (options?.accountScoped) {
      return {
        pluginId,
        providerId: PROVIDER_ID,
        kind: "track",
        id: String(info.songId),
        ...options.connectionId ? { connectionId: options.connectionId } : {},
        data
      };
    }
    return {
      pluginId,
      providerId: PROVIDER_ID,
      kind: "track",
      id: String(info.songId),
      scope: "provider",
      data
    };
  }
  function toMusicTrack(pluginId, info, options) {
    const artistNames = info.artists.map((a) => a.name);
    const displaySubtitle = [artistNames.join(" / "), info.albumTitle || info.subtitle || ""].filter(Boolean).join(" · ");
    return {
      ref: toTrackRef(pluginId, info, options),
      title: info.title,
      ...displaySubtitle ? { subtitle: displaySubtitle } : {},
      ...info.durationMs > 0 ? { durationMs: info.durationMs } : {},
      playable: true,
      capabilities: ["music.resolve@1", "music.lyrics@1"],
      metadata: {
        artists: artistNames,
        ...info.albumTitle || info.albumId ? {
          album: {
            ...info.albumId ? { id: String(info.albumId) } : {},
            title: info.albumTitle || info.title
          }
        } : {},
        ...info.durationMs > 0 ? { durationMs: info.durationMs } : {},
        ...info.artworkUrl ? { artworkUrl: info.artworkUrl } : {},
        qualities: [...info.qualities],
        ...Object.keys(info.qualitySizes).length > 0 ? { qualitySizes: info.qualitySizes } : {}
      }
    };
  }
  function toSerializedHubTrack(pluginId, info) {
    return {
      id: String(info.songId),
      songId: info.songId,
      title: info.title,
      artist: info.artists.map((a) => a.name).join(" / ") || "未知歌手",
      artists: info.artists.map((a) => ({ mid: a.id ? String(a.id) : "", name: a.name })),
      albumTitle: info.albumTitle,
      albumMid: info.albumId ? String(info.albumId) : "",
      durationMs: info.durationMs,
      artworkUrl: info.artworkUrl,
      vip: info.fee === 1,
      ...info.privilegeCs ? { cloud: true } : {},
      qualities: [...info.qualities],
      ...info.playCount !== void 0 ? { playCount: info.playCount } : {},
      ...info.score !== void 0 ? { score: info.score } : {},
      ref: toTrackRef(pluginId, info)
    };
  }
  function normalizeWyPlaylist(raw, currentUserId) {
    if (!raw || typeof raw !== "object") return null;
    const id = String(raw.id ?? "").trim();
    if (!id || !/^\d+$/.test(id)) return null;
    const name = decodeHtmlEntities(String(raw.name || raw.title || "").trim());
    if (!name) return null;
    const creatorId = raw.creator?.userId ? String(raw.creator.userId) : void 0;
    const owned = Boolean(
      currentUserId && creatorId && String(creatorId) === String(currentUserId)
    );
    const specialType = Number(raw.specialType ?? 0);
    const isFavorite = owned && specialType === 5;
    return {
      id,
      name,
      subtitle: decodeHtmlEntities(
        String(raw.updateFrequency || raw.copywriter || raw.creator?.nickname || "").trim()
      ),
      author: decodeHtmlEntities(String(raw.creator?.nickname || "").trim()),
      ...creatorId ? { creatorId } : {},
      artworkUrl: buildCoverUrl(raw.coverImgUrl || raw.picUrl || "", 500),
      description: decodeHtmlEntities(String(raw.description || raw.copywriter || "").trim()),
      trackCount: posInt(raw.trackCount),
      playCount: posInt(raw.playCount),
      subscribedCount: posInt(raw.subscribedCount),
      ...raw.updateFrequency ? { updateFrequency: String(raw.updateFrequency) } : {},
      owned,
      subscribed: Boolean(raw.subscribed),
      isFavorite,
      specialType,
      tags: asArray(raw.tags).map((t) => String(t)).filter(Boolean)
    };
  }
  function toPlaylistEntity(pluginId, pl) {
    const subtitleParts = [
      pl.author,
      pl.trackCount > 0 ? `${pl.trackCount} 首` : ""
    ].filter(Boolean);
    return {
      ref: {
        pluginId,
        providerId: PROVIDER_ID,
        kind: "playlist",
        id: pl.id,
        data: {
          id: pl.id,
          name: pl.name,
          title: pl.name,
          author: pl.author,
          artworkUrl: pl.artworkUrl,
          cover: pl.artworkUrl,
          description: pl.description,
          trackCount: pl.trackCount,
          total: pl.trackCount,
          owned: pl.owned === true,
          isFavorite: pl.isFavorite === true
        }
      },
      title: pl.name,
      ...pl.subtitle || subtitleParts.length ? { subtitle: pl.subtitle || subtitleParts.join(" · ") } : {},
      capabilities: ["music.playlist.tracks@1"],
      playlist: {
        ...pl.trackCount > 0 ? { trackCount: pl.trackCount } : {},
        ...pl.artworkUrl ? { artworkUrl: pl.artworkUrl } : {},
        ...pl.author ? { author: pl.author } : {},
        ...pl.description ? { description: pl.description } : {}
      }
    };
  }
  function toCategoryEntity(pluginId, categoryId, title, group, hot = false) {
    return {
      ref: {
        pluginId,
        providerId: PROVIDER_ID,
        kind: "playlist-category",
        id: categoryId
      },
      title,
      subtitle: group,
      capabilities: [],
      extensions: {
        group,
        hot
      }
    };
  }
  function toChartEntity(pluginId, pl) {
    return {
      ref: {
        pluginId,
        providerId: PROVIDER_ID,
        kind: "chart",
        id: pl.id
      },
      title: pl.name,
      subtitle: pl.updateFrequency || pl.subtitle || (pl.trackCount ? `${pl.trackCount} 首` : ""),
      capabilities: ["music.charts.getTracks@1"],
      chart: {
        ...pl.updateFrequency ? { updateFrequency: pl.updateFrequency } : {},
        ...pl.artworkUrl ? { artworkUrl: pl.artworkUrl } : {}
      }
    };
  }
  function normalizeWyArtist(raw) {
    if (!raw || typeof raw !== "object") return null;
    const id = String(raw.id ?? "").trim();
    const name = decodeHtmlEntities(String(raw.name || "").trim());
    if (!id || !name) return null;
    const aliases = asArray(raw.alias || raw.alia).map((x) => String(x || "").trim()).filter(Boolean);
    return {
      id,
      name,
      ...aliases.length ? { alias: aliases.join(" / ") } : {},
      avatarUrl: buildCoverUrl(raw.avatar || raw.cover || raw.picUrl || raw.img1v1Url || "", 500),
      albumCount: posInt(raw.albumSize),
      songCount: posInt(raw.musicSize),
      mvCount: posInt(raw.mvSize),
      description: decodeHtmlEntities(String(raw.briefDesc || "").trim())
    };
  }
  function normalizeWyAlbum(raw) {
    if (!raw || typeof raw !== "object") return null;
    const id = String(raw.id ?? "").trim();
    const title = decodeHtmlEntities(String(raw.name || "").trim());
    if (!id || !title) return null;
    const artist = raw.artist || asArray(raw.artists)[0] || {};
    return {
      id,
      title,
      artistName: decodeHtmlEntities(
        asArray(raw.artists).length ? asArray(raw.artists).map((a) => String(a?.name || "").trim()).filter(Boolean).join(" / ") : String(artist.name || "").trim()
      ),
      ...artist.id ? { artistId: String(artist.id) } : {},
      artworkUrl: buildCoverUrl(raw.picUrl || raw.blurPicUrl || "", 500),
      releaseDate: formatDateYmd(raw.publishTime),
      songCount: posInt(raw.size),
      company: decodeHtmlEntities(String(raw.company || "").trim()),
      description: decodeHtmlEntities(String(raw.description || "").trim())
    };
  }
  function normalizeWyComment(raw) {
    if (!raw || typeof raw !== "object") return null;
    const id = String(raw.commentId ?? raw.id ?? "").trim();
    if (!id) return null;
    const user = raw.user || {};
    const timeVal = Number(raw.time || 0);
    const timeStr = typeof raw.timeStr === "string" && raw.timeStr ? raw.timeStr : timeVal > 0 ? formatDateYmd(timeVal) : "";
    const replies = asArray(raw.beReplied).map((r, idx) => ({
      id: String(r.beRepliedCommentId ?? `${id}-r-${idx}`),
      userId: String(r.user?.userId ?? ""),
      userName: String(r.user?.nickname || "网易云用户"),
      avatar: buildCoverUrl(r.user?.avatarUrl || "", 120),
      text: String(r.content || "")
    })).filter((r) => Boolean(r.text));
    return {
      id,
      userId: String(user.userId ?? ""),
      userName: String(user.nickname || "网易云用户"),
      avatar: buildCoverUrl(user.avatarUrl || "", 120),
      timeStr,
      text: String(raw.content || ""),
      images: [],
      likedCount: posInt(raw.likedCount),
      reply: replies
    };
  }

  // src/api/catalog.ts
  var MAX_TRACK_CACHE = 3e3;
  var QUALITY_CACHE_TTL_MS = 5 * 6e4;
  var WyCatalogApi = class {
    constructor(client) {
      this.client = client;
    }
    client;
    trackCache = /* @__PURE__ */ new Map();
    qualityCache = /* @__PURE__ */ new Map();
    cacheTrack(info) {
      this.trackCache.delete(info.songId);
      this.trackCache.set(info.songId, info);
      if (this.trackCache.size > MAX_TRACK_CACHE) {
        const oldest = this.trackCache.keys().next().value;
        if (oldest !== void 0) this.trackCache.delete(oldest);
      }
    }
    getCachedTrack(songId) {
      const id = posInt(songId);
      return id ? this.trackCache.get(id) || null : null;
    }
    async enrichSongsWithQualities(rawSongs, operation, privilegeMap, maxEnrich = 40) {
      const list = asArray(rawSongs);
      const result = [];
      const toEnrich = [];
      for (let i = 0; i < list.length; i++) {
        const raw = list[i];
        const song = raw?.song && typeof raw.song === "object" ? raw.song : raw;
        const id = posInt(song?.id ?? raw?.id);
        if (!id) continue;
        const cachedQ = this.qualityCache.get(id);
        const priv = privilegeMap?.get(id);
        const info = normalizeWySong(
          raw,
          priv,
          cachedQ && cachedQ.expiresAt > Date.now() ? cachedQ.files : void 0
        );
        if (!info) continue;
        this.cacheTrack(info);
        const idx = result.push(info) - 1;
        if ((!cachedQ || cachedQ.expiresAt <= Date.now()) && toEnrich.length < maxEnrich) {
          toEnrich.push({ idx, id, raw });
        }
      }
      if (toEnrich.length > 0) {
        let cursor = 0;
        await Promise.all(
          Array.from({ length: Math.min(6, toEnrich.length) }, async () => {
            while (cursor < toEnrich.length) {
              const job = toEnrich[cursor++];
              try {
                operation.signal.throwIfAborted();
                const body = await this.client.getJson(
                  `https://music.163.com/api/song/music/detail/get?songId=${encodeURIComponent(String(job.id))}`,
                  operation,
                  4500
                );
                if (body?.code === 200 && body.data) {
                  const files = {};
                  for (const key of ["l", "m", "h", "sq", "hr", "je", "sk", "jm"]) {
                    if (Object.hasOwn(body.data, key) && body.data[key] != null) {
                      files[key] = body.data[key];
                    }
                  }
                  this.qualityCache.set(job.id, {
                    files,
                    expiresAt: Date.now() + QUALITY_CACHE_TTL_MS
                  });
                  if (this.qualityCache.size > 2e3) {
                    const oldest = this.qualityCache.keys().next().value;
                    if (oldest !== void 0) this.qualityCache.delete(oldest);
                  }
                  const updated = normalizeWySong(job.raw, privilegeMap?.get(job.id), files);
                  if (updated) {
                    this.cacheTrack(updated);
                    result[job.idx] = updated;
                  }
                }
              } catch {
              }
            }
          })
        );
      }
      return result;
    }
    async getSongsByIds(songIds, auth, operation, enrichQuality = true) {
      const clean = [...new Set(songIds.map((id) => posInt(id)).filter((id) => id > 0))];
      if (!clean.length) return [];
      const out = [];
      for (let i = 0; i < clean.length; i += 200) {
        const slice = clean.slice(i, i + 200);
        const data = await this.client.eapi(
          "/api/v3/song/detail",
          { c: JSON.stringify(slice.map((id) => ({ id }))) },
          { operation, credential: auth.credential, rawCookie: auth.rawCookie }
        );
        const privMap = /* @__PURE__ */ new Map();
        for (const p of asArray(data?.privileges)) {
          const pid = posInt(p?.id);
          if (pid) privMap.set(pid, p);
        }
        const normalized = enrichQuality ? await this.enrichSongsWithQualities(asArray(data?.songs), operation, privMap, 50) : asArray(data?.songs).map((s) => normalizeWySong(s, privMap.get(posInt(s?.id)))).filter((x) => {
          if (!x) return false;
          this.cacheTrack(x);
          return true;
        });
        out.push(...normalized);
      }
      return out;
    }
    async getSongDetail(songId, auth, operation) {
      const id = posInt(songId);
      if (!id) return null;
      const data = await this.client.eapi(
        "/api/v3/song/detail",
        { c: JSON.stringify([{ id }]) },
        { operation, credential: auth.credential, rawCookie: auth.rawCookie }
      );
      const rawSong = asArray(data?.songs)[0];
      if (!rawSong) return null;
      const privilege = asArray(data?.privileges)[0] || {};
      const info = normalizeWySong(rawSong, privilege);
      if (!info) return null;
      this.cacheTrack(info);
      return { info, privilege };
    }
    async searchSongs(query, page, limit, auth, operation) {
      const size = Math.max(1, Math.min(100, Math.floor(limit || 30)));
      const safePage = Math.max(1, Math.floor(page || 1));
      const offset = (safePage - 1) * size;
      const data = await this.client.eapi(
        "/api/cloudsearch/pc",
        { s: query, type: 1, limit: size, offset, total: true },
        { operation, credential: auth.credential, rawCookie: auth.rawCookie }
      );
      const items = await this.enrichSongsWithQualities(asArray(data?.result?.songs), operation, void 0, 30);
      const total = posInt(data?.result?.songCount);
      return {
        items,
        total,
        hasMore: items.length > 0 && offset + items.length < total
      };
    }
    async searchPlaylists(query, page, limit, auth, operation) {
      const size = Math.max(1, Math.min(50, Math.floor(limit || 20)));
      const safePage = Math.max(1, Math.floor(page || 1));
      const offset = (safePage - 1) * size;
      const data = await this.client.eapi(
        "/api/cloudsearch/pc",
        { s: query, type: 1e3, limit: size, offset, total: true },
        { operation, credential: auth.credential, rawCookie: auth.rawCookie }
      );
      const items = asArray(data?.result?.playlists).map((p) => normalizeWyPlaylist(p, auth.session?.userId)).filter((x) => x !== null);
      const total = posInt(data?.result?.playlistCount);
      return {
        items,
        total,
        hasMore: items.length > 0 && offset + items.length < total
      };
    }
    async searchArtistsAndAlbums(query, auth, operation) {
      const [artistData, albumData] = await Promise.all([
        this.client.eapi(
          "/api/cloudsearch/pc",
          { s: query, type: 100, limit: 12, offset: 0, total: true },
          { operation, credential: auth.credential, rawCookie: auth.rawCookie }
        ).catch(() => null),
        this.client.eapi(
          "/api/cloudsearch/pc",
          { s: query, type: 10, limit: 12, offset: 0, total: true },
          { operation, credential: auth.credential, rawCookie: auth.rawCookie }
        ).catch(() => null)
      ]);
      const artists = asArray(artistData?.result?.artists).map(normalizeWyArtist).filter((x) => x !== null);
      const albums = asArray(albumData?.result?.albums).map(normalizeWyAlbum).filter((x) => x !== null);
      return { artists, albums };
    }
    async getSearchTips(query, operation) {
      const q = String(query || "").trim();
      if (!q) return [];
      try {
        const data = await this.client.eapi(
          "/api/search/suggest/web",
          { s: q, limit: 8 },
          { operation }
        );
        const res = data?.result || {};
        const out = /* @__PURE__ */ new Set();
        for (const s of asArray(res.songs)) {
          const artist = asArray(s?.artists)[0]?.name;
          if (s?.name) out.add(artist ? `${s.name} - ${artist}` : String(s.name));
        }
        for (const a of asArray(res.artists)) {
          if (a?.name) out.add(String(a.name));
        }
        for (const al of asArray(res.albums)) {
          if (al?.name) out.add(String(al.name));
        }
        for (const p of asArray(res.playlists)) {
          if (p?.name) out.add(String(p.name));
        }
        return [...out].slice(0, 10);
      } catch {
        return [];
      }
    }
    async getHotSearchDetailed(operation) {
      try {
        const data = await this.client.eapi("/api/hotsearchlist/get", {}, { operation });
        const items = asArray(data?.data).map((it) => ({
          keyword: String(it?.searchWord || "").trim(),
          ...it?.content ? { content: String(it.content).trim() } : {},
          ...it?.iconUrl ? { iconUrl: buildCoverUrl(it.iconUrl, 0) } : {}
        })).filter((x) => Boolean(x.keyword));
        if (items.length > 0) return items.slice(0, 20);
      } catch {
      }
      try {
        const data = await this.client.eapi("/api/search/hot", { type: 1111 }, { operation });
        return asArray(data?.result?.hots).map((it) => ({ keyword: String(it?.first || "").trim() })).filter((x) => Boolean(x.keyword)).slice(0, 20);
      } catch {
        return [];
      }
    }
    async getHotSearch(operation) {
      const detailed = await this.getHotSearchDetailed(operation);
      return detailed.map((d) => d.keyword);
    }
    async getLyricsRaw(songId, auth, operation) {
      const id = posInt(songId);
      if (!id) return {};
      try {
        const data = await this.client.eapi(
          "/api/song/lyric/v1",
          { id, cp: false, tv: 0, lv: 0, rv: 0, kv: 0, yv: 0, ytv: 0, yrv: 0 },
          { operation, credential: auth.credential, rawCookie: auth.rawCookie }
        );
        return {
          lrc: data?.lrc?.lyric || void 0,
          tlyric: data?.tlyric?.lyric || void 0,
          romalrc: data?.romalrc?.lyric || void 0,
          yrc: data?.yrc?.lyric || void 0,
          ytlrc: data?.ytlrc?.lyric || void 0,
          yromalrc: data?.yromalrc?.lyric || void 0
        };
      } catch {
        const legacy = await this.client.eapi(
          "/api/song/lyric",
          { id, lv: -1, tv: -1, rv: -1, kv: -1 },
          { operation, credential: auth.credential, rawCookie: auth.rawCookie }
        ).catch(() => null);
        return {
          lrc: legacy?.lrc?.lyric || void 0,
          tlyric: legacy?.tlyric?.lyric || void 0,
          romalrc: legacy?.romalrc?.lyric || void 0
        };
      }
    }
    async getArtworkUrl(songId, auth, operation, hires = false, targetSize) {
      const size = hires ? resolveHiresTargetSize(targetSize) : 800;
      const cached = this.getCachedTrack(songId);
      if (cached?.artworkUrl) {
        return buildCoverUrl(cached.artworkUrl, size);
      }
      const detail = await this.getSongDetail(songId, auth, operation).catch(() => null);
      if (!detail?.info.artworkUrl) return "";
      return buildCoverUrl(detail.info.artworkUrl, size);
    }
    async getSongComments(songId, type, page, limit, auth, operation) {
      const id = posInt(songId);
      const safePage = Math.max(1, Math.floor(page || 1));
      const safeLimit = Math.max(1, Math.min(50, Math.floor(limit || 20)));
      if (!id) {
        return { source: "wy", comments: [], total: 0, page: safePage, limit: safeLimit, maxPage: 1 };
      }
      const threadId = `R_SO_4_${id}`;
      try {
        const data = await this.client.eapi(
          "/api/v2/resource/comments",
          {
            threadId,
            pageNo: safePage,
            pageSize: safeLimit,
            sortType: type === "hot" ? 2 : 3,
            cursor: safePage === 1 ? "-1" : void 0
          },
          { operation, credential: auth.credential, rawCookie: auth.rawCookie }
        );
        const comments = asArray(data?.data?.comments).map(normalizeWyComment).filter((x) => x !== null);
        const total = posInt(data?.data?.totalCount) || comments.length;
        return {
          source: "wy",
          comments,
          total,
          page: safePage,
          limit: safeLimit,
          maxPage: Math.max(1, Math.ceil(total / safeLimit))
        };
      } catch {
        const fallback = await this.client.eapi(
          `/api/v1/resource/hotcomments/${threadId}`,
          { limit: safeLimit, offset: (safePage - 1) * safeLimit },
          { operation, credential: auth.credential, rawCookie: auth.rawCookie }
        ).catch(() => null);
        const comments = asArray(fallback?.hotComments).map(normalizeWyComment).filter((x) => x !== null);
        const total = posInt(fallback?.total) || comments.length;
        return {
          source: "wy",
          comments,
          total,
          page: safePage,
          limit: safeLimit,
          maxPage: Math.max(1, Math.ceil(total / safeLimit))
        };
      }
    }
    async getArtistDetail(artistId, limit, auth, operation) {
      const id = posInt(artistId);
      if (!id) return null;
      const [headResp, topSongsResp, descResp] = await Promise.all([
        this.client.eapi(
          "/api/artist/head/info/get",
          { id },
          { operation, credential: auth.credential, rawCookie: auth.rawCookie }
        ).catch(() => null),
        this.client.eapi(
          "/api/artist/top/song",
          { id },
          { operation, credential: auth.credential, rawCookie: auth.rawCookie }
        ).catch(() => null),
        this.client.eapi(
          "/api/artist/introduction",
          { id },
          { operation, credential: auth.credential, rawCookie: auth.rawCookie }
        ).catch(() => null)
      ]);
      const rawArtist = headResp?.data?.artist;
      const fallbackArtist = rawArtist || asArray(topSongsResp?.songs)?.[0]?.ar?.find((a) => posInt(a?.id) === id);
      const artist = normalizeWyArtist(
        fallbackArtist ? {
          ...fallbackArtist,
          briefDesc: descResp?.briefDesc || fallbackArtist.briefDesc || ""
        } : { id, name: String(id) }
      );
      if (!artist) return null;
      const topTracks = await this.enrichSongsWithQualities(
        asArray(topSongsResp?.songs).slice(0, Math.max(1, Math.min(50, limit || 30))),
        operation,
        void 0,
        25
      );
      let albums = [];
      try {
        const albResp = await this.client.eapi(
          `/api/artist/albums/${id}`,
          { limit: 20, offset: 0, total: true },
          { operation, credential: auth.credential, rawCookie: auth.rawCookie }
        );
        albums = asArray(albResp?.hotAlbums).map(normalizeWyAlbum).filter((x) => x !== null);
      } catch {
        const searched = await this.client.eapi(
          "/api/cloudsearch/pc",
          { s: artist.name, type: 10, limit: 24, offset: 0, total: true },
          { operation, credential: auth.credential, rawCookie: auth.rawCookie }
        ).catch(() => null);
        albums = asArray(searched?.result?.albums).filter(
          (a) => posInt(a?.artist?.id) === id || asArray(a?.artists).some((ar) => posInt(ar?.id) === id)
        ).map(normalizeWyAlbum).filter((x) => x !== null).slice(0, 18);
      }
      return { artist, topTracks, albums };
    }
    async getAlbumDetail(albumId, auth, operation) {
      const id = posInt(albumId);
      if (!id) return null;
      const data = await this.client.eapi(
        `/api/v1/album/${id}`,
        {},
        { operation, credential: auth.credential, rawCookie: auth.rawCookie }
      );
      const album = normalizeWyAlbum(data?.album);
      if (!album) return null;
      const songs = asArray(data?.songs).map((s) => ({
        ...s,
        al: {
          ...s.al || {},
          id: s.al?.id || data?.album?.id,
          name: s.al?.name || data?.album?.name,
          picUrl: s.al?.picUrl || data?.album?.picUrl
        }
      }));
      const tracks = await this.enrichSongsWithQualities(songs, operation, void 0, 40);
      return { album, tracks };
    }
  };

  // src/api/playlist.ts
  var SWR_TTL_MS = 9e4;
  var PAGE_SIZE = 100;
  var WyPlaylistApi = class {
    constructor(client, catalog) {
      this.client = client;
      this.catalog = catalog;
    }
    client;
    catalog;
    headerCache = /* @__PURE__ */ new Map();
    firstPageCache = /* @__PURE__ */ new Map();
    categoryCache = null;
    invalidatePlaylist(playlistId) {
      const id = String(playlistId).trim();
      this.headerCache.delete(id);
      this.firstPageCache.delete(id);
    }
    clearCaches() {
      this.headerCache.clear();
      this.firstPageCache.clear();
    }
    async resolvePlaylistId(rawInput, operation) {
      const direct = extractPlaylistIdFromInput(rawInput);
      if (direct) return direct;
      const url = extractUrlFromShareText(rawInput);
      if (url && /(?:163cn\.tv|y\.music\.163\.com|music\.163\.com)/i.test(url)) {
        const resolved = await this.client.resolveShortUrl(url, operation).catch(() => url);
        const extracted = extractPlaylistIdFromInput(resolved);
        if (extracted) return extracted;
      }
      throw new WyApiError("INVALID_INPUT", "未识别到有效的网易云歌单链接或数字 ID");
    }
    async listCategories(operation) {
      if (this.categoryCache && Date.now() - this.categoryCache.cachedAt < 10 * 6e4) {
        return this.categoryCache.items;
      }
      const items = [
        { id: "全部", label: "全部歌单", group: "精选" },
        { id: "hq:全部", label: "精品歌单", group: "精选" }
      ];
      try {
        const [catData, hotData] = await Promise.all([
          this.client.eapi("/api/playlist/catalogue", {}, { operation }),
          this.client.eapi("/api/playlist/hottags", {}, { operation }).catch(() => null)
        ]);
        const seen = /* @__PURE__ */ new Set(["全部"]);
        for (const tag of asArray(hotData?.tags)) {
          const name = String(tag?.name || "").trim();
          if (name && !seen.has(name)) {
            seen.add(name);
            items.push({ id: name, label: name, group: "热门" });
          }
        }
        const groupNames = catData?.categories || {};
        for (const sub of asArray(catData?.sub)) {
          const name = String(sub?.name || "").trim();
          if (!name || seen.has(name)) continue;
          seen.add(name);
          const group = groupNames[String(sub?.category)] || "分类";
          items.push({ id: name, label: name, group });
        }
        this.categoryCache = { items, cachedAt: Date.now() };
      } catch {
        return items;
      }
      return items;
    }
    async listPlaylistsByCategory(categoryId, page, limit, auth, operation, order = "hot") {
      const safeCat = String(categoryId || "全部").trim() || "全部";
      const safePage = Math.max(1, Math.floor(page || 1));
      const safeLimit = Math.max(1, Math.min(50, Math.floor(limit || 30)));
      if (safeCat.startsWith("hq:")) {
        const hqCat = safeCat.slice(3) || "全部";
        const data2 = await this.client.eapi(
          "/api/playlist/highquality/list",
          { cat: hqCat, limit: safeLimit, lasttime: 0, total: true },
          { operation, credential: auth.credential, rawCookie: auth.rawCookie }
        );
        const items2 = asArray(data2?.playlists).map((p) => normalizeWyPlaylist(p, auth.session?.userId)).filter((x) => x !== null);
        return {
          items: items2,
          total: posInt(data2?.total) || items2.length,
          hasMore: Boolean(data2?.more)
        };
      }
      const offset = (safePage - 1) * safeLimit;
      const data = await this.client.eapi(
        "/api/playlist/list",
        { cat: safeCat, order, limit: safeLimit, offset, total: true },
        { operation, credential: auth.credential, rawCookie: auth.rawCookie }
      );
      const items = asArray(data?.playlists).map((p) => normalizeWyPlaylist(p, auth.session?.userId)).filter((x) => x !== null);
      const total = posInt(data?.total) || items.length;
      return {
        items,
        total,
        hasMore: Boolean(data?.more) || offset + items.length < total
      };
    }
    async listCharts(operation) {
      const data = await this.client.eapi("/api/toplist/detail", {}, { operation });
      return asArray(data?.list).map((p) => normalizeWyPlaylist(p)).filter((x) => x !== null);
    }
    async getPlaylistHeader(playlistId, auth, operation, force = false) {
      const id = String(playlistId).trim();
      if (!/^\d+$/.test(id)) {
        throw new WyApiError("INVALID_INPUT", "歌单 ID 无效");
      }
      const existing = this.headerCache.get(id);
      if (!force && existing && Date.now() - existing.cachedAt < SWR_TTL_MS) {
        return existing;
      }
      const data = await this.client.eapi(
        "/api/v6/playlist/detail",
        { id, n: 1e5, s: 0 },
        { operation, credential: auth.credential, rawCookie: auth.rawCookie }
      );
      const rawPl = data?.playlist;
      if (!rawPl) {
        throw new WyApiError("NOT_FOUND", "歌单不存在或当前账号无权访问");
      }
      const playlist = normalizeWyPlaylist(rawPl, auth.session?.userId);
      if (!playlist) {
        throw new WyApiError("NOT_FOUND", "无法解析该歌单信息");
      }
      const trackIds = asArray(rawPl.trackIds).map((it) => posInt(it?.id)).filter((n) => n > 0);
      const entry = {
        playlist: {
          ...playlist,
          trackCount: Math.max(playlist.trackCount, trackIds.length)
        },
        trackIds,
        cachedAt: Date.now()
      };
      this.headerCache.set(id, entry);
      return entry;
    }
    async getPlaylistTracksPage(playlistId, page, auth, operation, force = false, pageSize = PAGE_SIZE) {
      const id = String(playlistId).trim();
      const safePage = Math.max(1, Math.floor(page || 1));
      const safeSize = Math.max(1, Math.min(200, Math.floor(pageSize || PAGE_SIZE)));
      const header = await this.getPlaylistHeader(id, auth, operation, force);
      if (!force && safePage === 1 && safeSize === PAGE_SIZE) {
        const cached = this.firstPageCache.get(id);
        if (cached && Date.now() - cached.cachedAt < SWR_TTL_MS) {
          return {
            playlist: header.playlist,
            tracks: cached.tracks,
            total: header.trackIds.length,
            page: 1,
            hasMore: header.trackIds.length > cached.tracks.length
          };
        }
      }
      const offset = (safePage - 1) * safeSize;
      const sliceIds = header.trackIds.slice(offset, offset + safeSize);
      const tracks = sliceIds.length ? await this.catalog.getSongsByIds(sliceIds, auth, operation, true) : [];
      const map = new Map(tracks.map((t) => [t.songId, t]));
      const ordered = sliceIds.map((tid) => map.get(tid)).filter((x) => !!x);
      if (safePage === 1 && safeSize === PAGE_SIZE) {
        this.firstPageCache.set(id, { tracks: ordered, cachedAt: Date.now() });
      }
      return {
        playlist: header.playlist,
        tracks: ordered,
        total: header.trackIds.length,
        page: safePage,
        hasMore: offset + sliceIds.length < header.trackIds.length
      };
    }
    async prefetchPlaylistFirstPage(playlistId, auth, operation) {
      await this.getPlaylistTracksPage(playlistId, 1, auth, operation, false, PAGE_SIZE);
    }
  };

  // src/api/playback.ts
  var WyPlaybackApi = class {
    constructor(client, catalog, getSettings) {
      this.client = client;
      this.catalog = catalog;
      this.getSettings = getSettings;
    }
    client;
    catalog;
    getSettings;
    async resolveTrackUrl(songIdInput, requestedQuality, auth, operation) {
      const songId = posInt(songIdInput);
      if (!songId) {
        throw new WyApiError("INVALID_INPUT", "无效的网易云歌曲 ID");
      }
      const tier = auth.session?.vipLevel || "FREE";
      const normalizedReq = requestedQuality && LEVEL_TO_QUALITY[requestedQuality] || (requestedQuality && requestedQuality in QUALITY_LEVELS ? requestedQuality : "128k");
      const settings = this.getSettings();
      const allowed = allowedQualitiesForTier(tier);
      const detail = await this.catalog.getSongDetail(songId, auth, operation).catch(() => null);
      const isCloudTrack = Boolean(detail?.privilege?.cs || detail?.info?.privilegeCs);
      if (detail) {
        if (!isCloudTrack && Number(detail.privilege?.st) < 0) {
          throw new WyApiError("NOT_FOUND", "该歌曲在网易云已下架或无版权");
        }
        if (!isCloudTrack && Number(detail.privilege?.fee ?? detail.info.fee) === 1 && tier === "FREE" && !settings.allowTrialFallback) {
          throw new WyApiError("AUTH_REQUIRED", "此歌曲需要网易云黑胶 VIP 权益，可在插件设置开启试听或切换音源");
        }
      }
      let effectiveQuality = normalizedReq;
      if (!isCloudTrack && !allowed.includes(effectiveQuality)) {
        effectiveQuality = allowed[allowed.length - 1] || "128k";
      }
      const apiLevel = QUALITY_LEVELS[effectiveQuality] || "standard";
      const urlResp = await this.client.eapi(
        "/api/song/enhance/player/url/v1",
        {
          ids: JSON.stringify([songId]),
          level: apiLevel,
          encodeType: "flac"
        },
        { operation, credential: auth.credential, rawCookie: auth.rawCookie }
      );
      const media = asArray(urlResp?.data)[0];
      if (!media || typeof media.url !== "string" || !/^https?:\/\//i.test(media.url)) {
        if (!auth.session) {
          throw new WyApiError("AUTH_REQUIRED", "游客模式下暂无法获取该歌曲播放地址，请登录网易云账号");
        }
        throw new WyApiError("NOT_FOUND", "当前账号无法播放此歌曲，可能缺少购买权限、会员权益或地区授权");
      }
      const isTrial = Boolean(media.freeTrialInfo);
      if (isTrial && !settings.allowTrialFallback) {
        throw new WyApiError(
          "AUTH_REQUIRED",
          "当前账号仅获得试听片段，默认已阻止以便自动换源（可在插件设置中开启试听）"
        );
      }
      const actualQuality = media.level && LEVEL_TO_QUALITY[String(media.level)] || effectiveQuality;
      return {
        url: ensureHttpsUrl(media.url),
        actualQuality,
        bitrateKbps: media.br ? Math.round(Number(media.br) / 1e3) : void 0,
        format: media.type ? String(media.type).toLowerCase() : void 0,
        isTrial,
        isCloud: isCloudTrack
      };
    }
  };

  // src/api/recommend.ts
  var WyRecommendService = class {
    constructor(client, catalog) {
      this.client = client;
      this.catalog = catalog;
    }
    client;
    catalog;
    async fetchDailySongs(auth, operation) {
      if (!auth.session) return [];
      const data = await this.client.eapi(
        "/api/v3/discovery/recommend/songs",
        {},
        { operation, credential: auth.credential, rawCookie: auth.rawCookie }
      );
      const raw = asArray(data?.data?.dailySongs || data?.recommend);
      return this.catalog.enrichSongsWithQualities(raw, operation, void 0, 30);
    }
    async fetchDailyPlaylists(auth, operation, limit = 12) {
      if (auth.session) {
        try {
          const data = await this.client.eapi(
            "/api/v1/discovery/recommend/resource",
            {},
            { operation, credential: auth.credential, rawCookie: auth.rawCookie }
          );
          const items = asArray(data?.recommend).map((p) => normalizeWyPlaylist(p, auth.session?.userId)).filter((x) => x !== null);
          if (items.length > 0) return items.slice(0, limit);
        } catch {
        }
      }
      const pub = await this.client.eapi("/api/personalized/playlist", { limit }, { operation }).catch(() => null);
      return asArray(pub?.result).map((p) => normalizeWyPlaylist(p, auth.session?.userId)).filter((x) => x !== null).slice(0, limit);
    }
    async fetchNewSongs(areaId, limit, operation) {
      try {
        const data = await this.client.eapi(
          "/api/v1/discovery/new/songs",
          { areaId: Number.isFinite(areaId) ? areaId : 0 },
          { operation }
        );
        const list = asArray(data?.data).slice(0, Math.max(1, Math.min(40, limit || 20)));
        if (list.length > 0) {
          return this.catalog.enrichSongsWithQualities(list, operation, void 0, 20);
        }
      } catch {
      }
      const fallback = await this.client.getJson(
        `https://music.163.com/api/personalized/newsong?limit=${Math.max(1, Math.min(30, limit || 12))}&type=recommend`,
        operation
      ).catch(() => null);
      const songs = asArray(fallback?.result).map((item) => item?.song || item);
      return this.catalog.enrichSongsWithQualities(songs, operation, void 0, 15);
    }
    async fetchNewAlbums(limit, operation) {
      const data = await this.client.eapi("/api/discovery/newAlbum", {}, { operation }).catch(() => null);
      return asArray(data?.albums).map(normalizeWyAlbum).filter((x) => x !== null).slice(0, limit);
    }
    async fetchPersonalFm(auth, operation) {
      const data = await this.client.eapi(
        "/api/v1/radio/get",
        {},
        { operation, credential: auth.credential, rawCookie: auth.rawCookie }
      );
      return this.catalog.enrichSongsWithQualities(asArray(data?.data), operation, void 0, 10);
    }
    async trashFmTrack(songId, auth, operation) {
      const id = posInt(songId);
      if (!id) return;
      await this.client.eapi(
        "/api/radio/trash/add",
        { songId: id, time: 0, alg: "RT" },
        { operation, credential: auth.credential, rawCookie: auth.rawCookie }
      );
    }
    async fetchSimilarSongs(seedSongId, limit, auth, operation) {
      const data = await this.client.eapi(
        "/api/v1/discovery/simiSong",
        { songid: seedSongId, limit: Math.max(1, Math.min(30, limit || 12)), offset: 0 },
        { operation, credential: auth.credential, rawCookie: auth.rawCookie }
      );
      return this.catalog.enrichSongsWithQualities(asArray(data?.songs), operation, void 0, 15);
    }
    async fetchIntelligenceList(seedSongId, favoritePlaylistId, auth, operation) {
      const data = await this.client.eapi(
        "/api/playmode/intelligence/list",
        {
          songId: seedSongId,
          type: "fromPlayOne",
          playlistId: favoritePlaylistId,
          startMusicId: seedSongId,
          count: 1
        },
        { operation, credential: auth.credential, rawCookie: auth.rawCookie }
      );
      const songs = asArray(data?.data).map((item) => item?.songInfo || item).filter(Boolean);
      return this.catalog.enrichSongsWithQualities(songs, operation, void 0, 25);
    }
  };

  // src/api/library.ts
  var WyLibraryApi = class {
    constructor(client, catalog) {
      this.client = client;
      this.catalog = catalog;
    }
    client;
    catalog;
    async listUserPlaylists(auth, operation, limit = 100, offset = 0) {
      if (!auth.session?.userId) {
        throw new WyApiError("AUTH_REQUIRED", "请先登录网易云音乐账号");
      }
      const data = await this.client.eapi(
        "/api/user/playlist",
        {
          uid: auth.session.userId,
          limit: Math.max(1, Math.min(200, limit)),
          offset: Math.max(0, offset),
          includeVideo: false
        },
        { operation, credential: auth.credential, rawCookie: auth.rawCookie }
      );
      const items = asArray(data?.playlist).map((p) => normalizeWyPlaylist(p, auth.session?.userId)).filter((x) => x !== null);
      return {
        items,
        hasMore: Boolean(data?.more)
      };
    }
    async getLikedSongIds(auth, operation) {
      if (!auth.session?.userId) {
        throw new WyApiError("AUTH_REQUIRED", "请先登录网易云音乐账号");
      }
      const data = await this.client.eapi(
        "/api/song/like/get",
        { uid: auth.session.userId },
        { operation, credential: auth.credential, rawCookie: auth.rawCookie }
      );
      return asArray(data?.ids).map((id) => posInt(id)).filter((n) => n > 0);
    }
    async likeTrack(songId, liked, auth, operation) {
      if (!auth.session?.userId) {
        throw new WyApiError("AUTH_REQUIRED", "请先登录网易云音乐账号");
      }
      const id = posInt(songId);
      if (!id) throw new WyApiError("INVALID_INPUT", "歌曲 ID 无效");
      await this.client.eapi(
        "/api/radio/like",
        {
          alg: "itembased",
          trackId: String(id),
          like: Boolean(liked),
          time: "3"
        },
        {
          operation,
          credential: auth.credential,
          rawCookie: auth.rawCookie,
          allowCodes: [200, 502],
          preferDesktopCookie: true
        }
      );
      return Boolean(liked);
    }
    async createPlaylist(name, privacy, auth, operation) {
      if (!auth.session?.userId) {
        throw new WyApiError("AUTH_REQUIRED", "请先登录网易云音乐账号");
      }
      const cleanName = String(name || "").trim();
      if (!cleanName) throw new WyApiError("INVALID_INPUT", "歌单名称不能为空");
      const data = await this.client.eapi(
        "/api/playlist/create",
        {
          name: cleanName,
          privacy: privacy ? 10 : 0,
          type: "NORMAL"
        },
        { operation, credential: auth.credential, rawCookie: auth.rawCookie }
      );
      const pl = normalizeWyPlaylist(data?.playlist || { id: data?.id, name: cleanName }, auth.session.userId);
      if (!pl) throw new WyApiError("NETWORK_ERROR", "创建歌单失败，请重试");
      return { ...pl, owned: true };
    }
    async deletePlaylist(playlistId, auth, operation) {
      if (!auth.session?.userId) {
        throw new WyApiError("AUTH_REQUIRED", "请先登录网易云音乐账号");
      }
      const id = String(playlistId).trim();
      if (!/^\d+$/.test(id)) throw new WyApiError("INVALID_INPUT", "歌单 ID 无效");
      await this.client.eapi(
        "/api/playlist/remove",
        { ids: `[${id}]` },
        { operation, credential: auth.credential, rawCookie: auth.rawCookie }
      );
    }
    async manipulatePlaylistTracks(opType, playlistId, songIds, auth, operation) {
      if (!auth.session?.userId) {
        throw new WyApiError("AUTH_REQUIRED", "请先登录网易云音乐账号");
      }
      const cleanIds = [...new Set(songIds.map((id) => posInt(id)).filter((id) => id > 0))];
      if (!cleanIds.length) return { added: 0, code: 200 };
      let processed = 0;
      for (let i = 0; i < cleanIds.length; i += 50) {
        const batch = cleanIds.slice(i, i + 50);
        await this.client.eapi(
          "/api/playlist/manipulate/tracks",
          {
            op: opType,
            pid: String(playlistId),
            trackIds: JSON.stringify(batch),
            imme: "true"
          },
          {
            operation,
            credential: auth.credential,
            rawCookie: auth.rawCookie,
            allowCodes: [200, 502]
          }
        );
        processed += batch.length;
      }
      return { added: processed, code: 200 };
    }
    async subscribePlaylist(playlistId, subscribe, auth, operation) {
      if (!auth.session?.userId) {
        throw new WyApiError("AUTH_REQUIRED", "请先登录网易云音乐账号");
      }
      const id = posInt(playlistId);
      if (!id) throw new WyApiError("INVALID_INPUT", "歌单 ID 无效");
      await this.client.eapi(
        subscribe ? "/api/playlist/subscribe" : "/api/playlist/unsubscribe",
        { id },
        { operation, credential: auth.credential, rawCookie: auth.rawCookie }
      );
    }
    async listCloudDrive(limit, offset, auth, operation) {
      if (!auth.session?.userId) {
        throw new WyApiError("AUTH_REQUIRED", "请先登录网易云音乐账号");
      }
      const data = await this.client.eapi(
        "/api/v1/cloud/get",
        {
          limit: Math.max(1, Math.min(100, limit || 50)),
          offset: Math.max(0, offset || 0)
        },
        { operation, credential: auth.credential, rawCookie: auth.rawCookie }
      );
      const items = asArray(data?.data).map((row) => {
        const normalized = normalizeCloudSong(row);
        if (normalized) this.catalog.cacheTrack(normalized.track);
        return normalized;
      }).filter((x) => x !== null);
      return {
        count: posInt(data?.count),
        sizeBytes: posInt(data?.size),
        maxSizeBytes: posInt(data?.maxSize),
        hasMore: Boolean(data?.hasMore),
        items
      };
    }
    async dailySignIn(auth, operation) {
      if (!auth.session?.userId) {
        throw new WyApiError("AUTH_REQUIRED", "请先登录网易云音乐账号");
      }
      let totalPoint = 0;
      const msgs = [];
      for (const [label, type] of [
        ["安卓端", 0],
        ["PC/网页端", 1]
      ]) {
        try {
          const res = await this.client.eapi(
            "/api/point/dailyTask",
            { type },
            {
              operation,
              credential: auth.credential,
              rawCookie: auth.rawCookie,
              allowCodes: [200, -2]
            }
          );
          if (Number(res?.code) === 200) {
            const p = posInt(res?.point);
            totalPoint += p;
            msgs.push(`${label} +${p} 经验`);
          } else {
            msgs.push(`${label}今日已签到`);
          }
        } catch {
        }
      }
      return {
        point: totalPoint,
        message: msgs.length ? msgs.join(" · ") : "今日已完成签到"
      };
    }
  };

  // src/api/listening.ts
  var STORAGE_RECENT_KEY = "wy.recentPlays.v1";
  var MAX_RECENT_PER_USER = 80;
  var MIN_SCROBBLE_SECONDS = 5;
  var WyListeningService = class {
    constructor(ctx, client, catalog) {
      this.ctx = ctx;
      this.client = client;
      this.catalog = catalog;
    }
    ctx;
    client;
    catalog;
    status = {
      enabled: true,
      sessionReportedCount: 0,
      sessionReportedSeconds: 0
    };
    localRecentByUser = /* @__PURE__ */ new Map();
    loaded = false;
    async ensureLoaded() {
      if (this.loaded) return;
      this.loaded = true;
      try {
        const saved = await this.ctx.storage.get(STORAGE_RECENT_KEY);
        if (saved && typeof saved === "object") {
          for (const [uid, list] of Object.entries(saved)) {
            if (Array.isArray(list)) {
              this.localRecentByUser.set(uid, list.slice(0, MAX_RECENT_PER_USER));
            }
          }
        }
      } catch {
      }
    }
    async persistRecent() {
      const out = {};
      for (const [uid, list] of this.localRecentByUser.entries()) {
        out[uid] = list.slice(0, MAX_RECENT_PER_USER);
      }
      await this.ctx.storage.set(STORAGE_RECENT_KEY, out).catch(() => {
      });
    }
    recordLocalRecent(userId, track) {
      const uid = String(userId || "guest");
      const cur = this.localRecentByUser.get(uid) || [];
      const next = [track, ...cur.filter((t) => t.songId !== track.songId)].slice(
        0,
        MAX_RECENT_PER_USER
      );
      this.localRecentByUser.set(uid, next);
      void this.persistRecent();
    }
    getLocalRecent(userId) {
      return this.localRecentByUser.get(String(userId || "guest")) || [];
    }
    getScrobbleStatus(enabled) {
      return {
        ...this.status,
        enabled
      };
    }
    /**
     * Reports playback to `https://clientlog.music.163.com/eapi/feedback/weblog` with `os=osx`.
     * Per NeteaseCloudMusicApiEnhanced/api-enhanced#167, the old plain-form `clientlogusf`
     * endpoint returns 200 but silently drops records; EAPI with `os=osx` properly credits
     *「最近播放」and「听歌排行」.
     */
    async reportPlayback(event, auth, operation, enabled) {
      this.status.enabled = enabled;
      if (event.trackInfo) {
        this.recordLocalRecent(auth.session?.userId, event.trackInfo);
      }
      if (!enabled || !auth.session || event.isTrial) return;
      const cookie = auth.session.scrobbleCookie || auth.rawCookie;
      if (!cookie) return;
      if (event.kind === "playend" && event.playedSeconds < MIN_SCROBBLE_SECONDS) return;
      const jsonPayload = event.kind === "startplay" ? {
        id: event.songId,
        type: "song",
        wifi: 0,
        download: 0,
        source: "list",
        sourceId: event.sourceId || "",
        mainsite: 1
      } : {
        download: 0,
        end: "playend",
        id: event.songId,
        sourceId: event.sourceId || "",
        time: Math.max(MIN_SCROBBLE_SECONDS, Math.round(event.playedSeconds)),
        type: "song",
        wifi: 0,
        source: "list",
        mainsite: 1
      };
      try {
        await this.client.eapi(
          "/api/feedback/weblog",
          {
            logs: JSON.stringify([
              {
                action: event.kind === "startplay" ? "startplay" : "play",
                json: jsonPayload
              }
            ])
          },
          {
            operation,
            target: "clientlog",
            os: "osx",
            rawCookie: cookie,
            timeoutMs: 8e3
          }
        );
        if (event.kind === "startplay") {
          this.status.lastStartReportedAt = Date.now();
        } else {
          this.status.sessionReportedCount += 1;
          this.status.sessionReportedSeconds += Math.round(event.playedSeconds);
          this.status.lastTrackTitle = event.title;
          this.status.lastTrackSeconds = Math.round(event.playedSeconds);
          this.status.lastReportedAt = Date.now();
        }
        this.status.lastError = void 0;
      } catch (err) {
        this.status.lastError = err instanceof Error ? err.message : String(err);
      }
    }
    async fetchListeningReport(auth, operation) {
      await this.ensureLoaded();
      if (!auth.session?.userId) {
        throw new Error("请先登录网易云音乐账号");
      }
      const uid = auth.session.userId;
      const [detailResp, levelResp, weekResp, allResp] = await Promise.all([
        this.client.eapi(
          `/api/v1/user/detail/${uid}`,
          {},
          { operation, credential: auth.credential, rawCookie: auth.rawCookie }
        ).catch(() => null),
        this.client.eapi(
          "/api/user/level",
          {},
          { operation, credential: auth.credential, rawCookie: auth.rawCookie }
        ).catch(() => null),
        this.client.eapi(
          "/api/v1/play/record",
          { uid, type: 1 },
          { operation, credential: auth.credential, rawCookie: auth.rawCookie }
        ).catch(() => null),
        this.client.eapi(
          "/api/v1/play/record",
          { uid, type: 0 },
          { operation, credential: auth.credential, rawCookie: auth.rawCookie }
        ).catch(() => null)
      ]);
      const weekTracks = asArray(weekResp?.weekData).slice(0, 50).map((row) => {
        const info = normalizeWySong({
          ...row?.song || {},
          playCount: row?.playCount,
          score: row?.score
        });
        if (!info) return null;
        this.catalog.cacheTrack(info);
        return toSerializedHubTrack(this.ctx.plugin.id, info);
      }).filter((x) => x !== null);
      const allTracks = asArray(allResp?.allData).slice(0, 50).map((row) => {
        const info = normalizeWySong({
          ...row?.song || {},
          playCount: row?.playCount,
          score: row?.score
        });
        if (!info) return null;
        this.catalog.cacheTrack(info);
        return toSerializedHubTrack(this.ctx.plugin.id, info);
      }).filter((x) => x !== null);
      const localRecent = this.getLocalRecent(uid).map(
        (info) => toSerializedHubTrack(this.ctx.plugin.id, info)
      );
      const seen = /* @__PURE__ */ new Set();
      const recentTracks = [];
      for (const t of [...localRecent, ...weekTracks]) {
        if (seen.has(t.id)) continue;
        seen.add(t.id);
        recentTracks.push(t);
        if (recentTracks.length >= 40) break;
      }
      const levelData = levelResp?.data || {};
      const topArtistCounts = /* @__PURE__ */ new Map();
      for (const t of weekTracks.length ? weekTracks : allTracks) {
        const name = t.artists?.[0]?.name;
        if (!name) continue;
        const prev = topArtistCounts.get(name) || { count: 0, cover: t.artworkUrl };
        topArtistCounts.set(name, {
          count: prev.count + (t.score || 1),
          cover: prev.cover || t.artworkUrl
        });
      }
      const topArtistEntry = [...topArtistCounts.entries()].sort((a, b) => b[1].count - a[1].count)[0];
      const chartSource = weekTracks.length >= 2 ? weekTracks : allTracks.length ? allTracks : weekTracks;
      const weekChart = chartSource.slice(0, 8).map((t) => ({
        label: t.title.length > 10 ? `${t.title.slice(0, 10)}…` : t.title,
        value: t.score || t.playCount || 1
      }));
      return {
        loaded: true,
        updatedAt: Date.now(),
        level: posInt(detailResp?.level ?? levelData.level),
        listenSongs: posInt(detailResp?.listenSongs),
        createDays: posInt(detailResp?.createDays),
        progress: Number(levelData.progress || 0),
        nextPlayCount: posInt(levelData.nextPlayCount),
        nextLoginCount: posInt(levelData.nextLoginCount),
        nowPlayCount: posInt(levelData.nowPlayCount),
        nowLoginCount: posInt(levelData.nowLoginCount),
        followeds: posInt(detailResp?.profile?.followeds),
        follows: posInt(detailResp?.profile?.follows),
        playlistCount: posInt(detailResp?.profile?.playlistCount),
        ...detailResp?.profile?.signature ? { signature: String(detailResp.profile.signature) } : {},
        ...topArtistEntry ? { topArtistName: topArtistEntry[0], topArtistCover: topArtistEntry[1].cover } : {},
        weekChart,
        recentTracks,
        weekTracks,
        allTracks
      };
    }
    async readMergedHistory(auth, operation, limit, options) {
      await this.ensureLoaded();
      const uid = auth.session?.userId;
      const local = this.getLocalRecent(uid);
      let remote = [];
      if (uid) {
        const resp = await this.client.eapi(
          "/api/v1/play/record",
          { uid, type: 1 },
          { operation, credential: auth.credential, rawCookie: auth.rawCookie }
        ).catch(() => null);
        remote = asArray(resp?.weekData).slice(0, limit).map((row) => normalizeWySong(row?.song)).filter((x) => {
          if (!x) return false;
          this.catalog.cacheTrack(x);
          return true;
        });
      }
      const seen = /* @__PURE__ */ new Set();
      const merged = [];
      for (const info of [...local, ...remote]) {
        if (seen.has(info.songId)) continue;
        seen.add(info.songId);
        merged.push(toMusicTrack(this.ctx.plugin.id, info, options));
        if (merged.length >= limit) break;
      }
      return merged;
    }
  };

  // src/sync/radio.ts
  var WyRadioController = class {
    constructor(ctx, client, auth, catalog, recommend, library) {
      this.ctx = ctx;
      this.client = client;
      this.auth = auth;
      this.catalog = catalog;
      this.recommend = recommend;
      this.library = library;
    }
    ctx;
    client;
    auth;
    catalog;
    recommend;
    library;
    active = false;
    mode = "fm";
    batchCount = 0;
    totalAppended = 0;
    seedTitle;
    seedSongId;
    currentTrackId;
    favoritePlaylistId;
    seenIds = /* @__PURE__ */ new Set();
    radioTrackIds = /* @__PURE__ */ new Set();
    savedQueue = null;
    replenishing = false;
    onStateChanged;
    setChangeListener(listener) {
      this.onStateChanged = listener;
    }
    snapshot() {
      return {
        active: this.active,
        mode: this.mode,
        batchCount: this.batchCount,
        totalAppended: this.totalAppended,
        ...this.seedTitle ? { seedTitle: this.seedTitle } : {},
        ...this.currentTrackId ? { currentTrackId: this.currentTrackId } : {},
        canRestore: Boolean(this.savedQueue)
      };
    }
    emitChange() {
      this.onStateChanged?.(this.snapshot());
    }
    async start(mode, operation, seed) {
      await this.client.ensurePermission(PERMISSION_KEYS.PLAYER_CONTROL, operation, true, {
        contextLabel: "开启电台漫游并接管播放队列",
        forceToast: true
      });
      const canRead = await this.client.ensurePermission(
        PERMISSION_KEYS.PLAYER_READ,
        operation,
        false,
        {
          notifyOnDenied: true,
          contextLabel: "备份当前播放队列（退出漫游时还原）"
        }
      );
      let seedId = seed?.songId && Number.isSafeInteger(seed.songId) && seed.songId > 0 ? seed.songId : posInt(seed?.mid);
      let seedTitle = seed?.title?.trim() || void 0;
      let seedTrackInfo = null;
      if (canRead) {
        try {
          const readCall = { permissionKey: PERMISSION_KEYS.PLAYER_READ, operation };
          const [playerState, queueState] = await Promise.all([
            this.ctx.player.getState(readCall).catch(() => null),
            this.ctx.queue.get(readCall).catch(() => null)
          ]);
          if (!this.active && queueState && Array.isArray(queueState.items) && queueState.items.length > 0) {
            this.savedQueue = {
              items: queueState.items,
              currentTrackRef: playerState?.track?.ref
            };
          }
          if (mode === "current" && !seedId && playerState?.track?.ref?.providerId === PROVIDER_ID) {
            seedId = posInt(playerState.track.ref.id);
            seedTitle = playerState.track.title;
          }
        } catch {
        }
      }
      if (mode === "current" && seedId > 0) {
        const cached = this.catalog.getCachedTrack(seedId);
        seedTrackInfo = cached;
        if (!seedTrackInfo) {
          const detail = await this.auth.withAuth(operation, false, (auth) => this.catalog.getSongDetail(seedId, auth, operation)).catch(() => null);
          seedTrackInfo = detail?.info || null;
        }
        if (!seedTitle && seedTrackInfo?.title) {
          seedTitle = seedTrackInfo.title;
        }
      }
      let effectiveMode = mode;
      let batch = [];
      this.favoritePlaylistId = void 0;
      if (effectiveMode === "intelligence") {
        batch = await this.auth.withAuth(operation, true, async (auth) => {
          const pls = await this.library.listUserPlaylists(auth, operation, 30, 0);
          const fav = pls.items.find((p) => p.isFavorite) || pls.items.find((p) => p.owned);
          if (!fav) throw new Error("未找到「我喜欢的音乐」歌单，无法开启心动模式");
          this.favoritePlaylistId = fav.id;
          let intelSeed = seedId;
          if (!intelSeed) {
            const likedIds = await this.library.getLikedSongIds(auth, operation).catch(() => []);
            intelSeed = likedIds[0] || 0;
          }
          if (!intelSeed) throw new Error("请先红心收藏至少一首歌曲以开启心动模式");
          this.seedSongId = intelSeed;
          return this.recommend.fetchIntelligenceList(intelSeed, fav.id, auth, operation);
        });
      } else if (effectiveMode === "current" && seedId > 0) {
        batch = await this.auth.withAuth(operation, false, async (auth) => {
          const simi = await this.recommend.fetchSimilarSongs(seedId, 15, auth, operation);
          if (simi.length > 0) return simi;
          if (auth.session) return this.recommend.fetchPersonalFm(auth, operation);
          return this.recommend.fetchNewSongs(0, 15, operation);
        });
      } else {
        effectiveMode = "fm";
        batch = await this.auth.withAuth(operation, true, async (auth) => {
          const fm = await this.recommend.fetchPersonalFm(auth, operation);
          if (fm.length > 0) return fm;
          return this.recommend.fetchDailySongs(auth, operation);
        });
      }
      if (!batch.length) {
        throw new Error("未能获取到推荐歌曲，请稍后重试");
      }
      const ordered = seedTrackInfo ? [seedTrackInfo, ...batch.filter((it) => it.songId !== seedTrackInfo.songId)] : batch;
      this.seenIds.clear();
      this.radioTrackIds.clear();
      this.seedSongId = seedId || ordered[0]?.songId;
      this.seedTitle = effectiveMode === "current" ? seedTitle : void 0;
      const entities = ordered.map((info) => {
        this.seenIds.add(info.songId);
        this.radioTrackIds.add(info.songId);
        return toMusicTrack(this.ctx.plugin.id, info);
      });
      const controlCall = { permissionKey: PERMISSION_KEYS.PLAYER_CONTROL, operation };
      await this.ctx.queue.replace(entities, controlCall);
      await this.ctx.player.play(entities[0].ref, controlCall);
      this.active = true;
      this.mode = effectiveMode;
      this.batchCount = 1;
      this.totalAppended = entities.length;
      this.currentTrackId = String(ordered[0].songId);
      this.emitChange();
      const modeLabel = effectiveMode === "intelligence" ? "已开启心动智能模式（红心与相似曲风无限续播）" : effectiveMode === "current" && this.seedTitle ? `已围绕「${this.seedTitle}」开启相似漫游` : "已开启网易云私人 FM（播至队尾自动续歌）";
      void this.ctx.ui.toast({ level: "success", message: modeLabel }).catch(() => {
      });
      return this.snapshot();
    }
    async trashCurrent(operation) {
      const canRead = await this.client.ensurePermission(PERMISSION_KEYS.PLAYER_READ, operation, false).catch(() => false);
      let targetId = posInt(this.currentTrackId);
      if (canRead) {
        const state = await this.ctx.player.getState({ permissionKey: PERMISSION_KEYS.PLAYER_READ, operation }).catch(() => null);
        if (state?.track?.ref?.providerId === PROVIDER_ID) {
          targetId = posInt(state.track.ref.id) || targetId;
        }
      }
      if (!targetId) {
        throw new Error("当前没有可跳过的网易云 FM 曲目");
      }
      await this.auth.withAuth(
        operation,
        true,
        (auth) => this.recommend.trashFmTrack(targetId, auth, operation)
      );
      const canControl = await this.client.ensurePermission(PERMISSION_KEYS.PLAYER_CONTROL, operation, false).catch(() => false);
      if (canControl) {
        await this.ctx.player.next?.({ permissionKey: PERMISSION_KEYS.PLAYER_CONTROL, operation }).catch(() => {
        });
      }
      return { ok: true, message: "已将该歌曲移入私人 FM 垃圾桶" };
    }
    async stop(restoreQueue = true, operation) {
      const wasActive = this.active;
      const backup = this.savedQueue;
      this.active = false;
      this.batchCount = 0;
      this.totalAppended = 0;
      this.seedTitle = void 0;
      this.seedSongId = void 0;
      this.currentTrackId = void 0;
      this.radioTrackIds.clear();
      this.savedQueue = null;
      let restored = false;
      if (wasActive && restoreQueue && backup && backup.items.length > 0 && operation) {
        try {
          const granted = await this.client.ensurePermission(
            PERMISSION_KEYS.PLAYER_CONTROL,
            operation,
            false,
            {
              notifyOnDenied: true,
              contextLabel: "退出漫游并还原原播放队列",
              forceToast: true
            }
          );
          if (granted) {
            const isRestorable = (ref) => {
              if (!ref || ref.kind !== "track") return false;
              if (ref.connectionId !== void 0) return ref.pluginId === this.ctx.plugin.id;
              if (ref.scope === "provider" || !ref.pluginId || ref.pluginId === this.ctx.plugin.id) {
                return true;
              }
              return ["local.library", "local.linglan-source"].includes(String(ref.pluginId));
            };
            const items = backup.items.filter((it) => isRestorable(it?.ref));
            if (items.length > 0) {
              const controlCall = { permissionKey: PERMISSION_KEYS.PLAYER_CONTROL, operation };
              await this.ctx.queue.replace(items, controlCall);
              if (backup.currentTrackRef && isRestorable(backup.currentTrackRef)) {
                await this.ctx.player.play(backup.currentTrackRef, controlCall);
              }
              restored = true;
            }
          }
        } catch {
          restored = false;
        }
      }
      this.emitChange();
      return { snapshot: this.snapshot(), restored };
    }
    async onPlayerStateChanged(playerState, fallbackOp) {
      if (!this.active || this.replenishing) return;
      const curRef = playerState?.track?.ref;
      if (!curRef || curRef.providerId !== PROVIDER_ID) return;
      const curId = posInt(curRef.id);
      if (!curId || !this.radioTrackIds.has(curId)) return;
      this.currentTrackId = String(curId);
      const canRead = (await this.ctx.permissions.query({ key: PERMISSION_KEYS.PLAYER_READ })).status === "granted";
      const canControl = (await this.ctx.permissions.query({ key: PERMISSION_KEYS.PLAYER_CONTROL })).status === "granted";
      if (!canRead || !canControl) return;
      try {
        const queue = await this.ctx.queue.get({
          permissionKey: PERMISSION_KEYS.PLAYER_READ,
          operation: fallbackOp
        });
        const items = Array.isArray(queue?.items) ? queue.items : [];
        const idx = items.findIndex(
          (it) => it.ref.providerId === PROVIDER_ID && posInt(it.ref.id) === curId
        );
        if (idx === -1 || items.length - 1 - idx > 2) return;
        this.replenishing = true;
        const freshBatch = await this.auth.withAuth(fallbackOp, false, async (auth) => {
          if (this.mode === "fm" && auth.session) {
            return this.recommend.fetchPersonalFm(auth, fallbackOp);
          }
          if (this.mode === "intelligence" && auth.session && this.favoritePlaylistId) {
            return this.recommend.fetchIntelligenceList(
              curId,
              this.favoritePlaylistId,
              auth,
              fallbackOp
            );
          }
          const simi = await this.recommend.fetchSimilarSongs(curId, 12, auth, fallbackOp);
          if (simi.length > 0) return simi;
          if (auth.session) return this.recommend.fetchPersonalFm(auth, fallbackOp);
          return this.recommend.fetchNewSongs(0, 10, fallbackOp);
        });
        const fresh = freshBatch.filter((it) => !this.seenIds.has(it.songId)).slice(0, 10);
        if (!fresh.length) return;
        const entities = fresh.map((info) => {
          this.seenIds.add(info.songId);
          if (this.seenIds.size > 500) {
            const oldest = this.seenIds.values().next().value;
            if (oldest !== void 0) this.seenIds.delete(oldest);
          }
          this.radioTrackIds.add(info.songId);
          return toMusicTrack(this.ctx.plugin.id, info);
        });
        await this.ctx.queue.append(entities, {
          permissionKey: PERMISSION_KEYS.PLAYER_CONTROL,
          operation: fallbackOp
        });
        this.batchCount += 1;
        this.totalAppended += entities.length;
        this.emitChange();
      } catch {
      } finally {
        this.replenishing = false;
      }
    }
  };

  // src/sync/syncService.ts
  var MAX_SYNC_PAGES = 50;
  var WySyncService = class {
    constructor(ctx, client, auth, catalog, playlistApi, libraryApi) {
      this.ctx = ctx;
      this.client = client;
      this.auth = auth;
      this.catalog = catalog;
      this.playlistApi = playlistApi;
      this.libraryApi = libraryApi;
    }
    ctx;
    client;
    auth;
    catalog;
    playlistApi;
    libraryApi;
    activeFavoritesSync = null;
    likeSerialQueue = Promise.resolve(false);
    activeMirrorKeys = /* @__PURE__ */ new Map();
    lastErrorToastAt = 0;
    isMirroringTrack(songId, liked) {
      const key = `${String(songId).trim()}:${liked ? 1 : 0}`;
      return (this.activeMirrorKeys.get(key) || 0) > 0;
    }
    async withMirrorGuard(items, liked, fn) {
      const keys = [];
      for (const item of items) {
        const id = String(item?.ref?.id ?? "").trim();
        if (!id) continue;
        const key = `${id}:${liked ? 1 : 0}`;
        keys.push(key);
        this.activeMirrorKeys.set(key, (this.activeMirrorKeys.get(key) || 0) + 1);
      }
      try {
        return await fn();
      } finally {
        for (const key of keys) {
          const next = (this.activeMirrorKeys.get(key) || 1) - 1;
          if (next <= 0) this.activeMirrorKeys.delete(key);
          else this.activeMirrorKeys.set(key, next);
        }
      }
    }
    enqueueHeartSync(songId, liked, operation) {
      const task = this.likeSerialQueue.then(
        async () => {
          const active = await this.auth.getActiveAccount(operation);
          if (!active) return false;
          await this.auth.withAuth(
            operation,
            true,
            (auth) => this.libraryApi.likeTrack(songId, liked, auth, operation)
          );
          void this.ctx.ui.toast({
            level: "success",
            message: liked ? "已同步红心到网易云「我喜欢的音乐」" : "已从网易云「我喜欢的音乐」取消红心"
          }).catch(() => {
          });
          return true;
        },
        async () => false
      );
      const guarded = task.catch((error) => {
        const message = error instanceof Error ? error.message : String(error);
        const upstreamCode = error && typeof error === "object" && "upstreamCode" in error ? error.upstreamCode : void 0;
        this.ctx.log.warn("同步红心到网易云失败", {
          message,
          ...upstreamCode !== void 0 ? { upstreamCode } : {}
        });
        const now = Date.now();
        if (now - this.lastErrorToastAt >= 8e3) {
          this.lastErrorToastAt = now;
          void this.ctx.ui.toast({
            level: "warning",
            message: `同步红心到网易云失败：${message}`
          }).catch(() => {
          });
        }
        return false;
      });
      this.likeSerialQueue = guarded;
      return guarded;
    }
    async fetchAllPlaylistTracks(playlistId, operation) {
      const tracks = [];
      const seen = /* @__PURE__ */ new Set();
      let page = 1;
      let name = "";
      let complete = true;
      while (page <= MAX_SYNC_PAGES) {
        try {
          const res = await this.auth.withAuth(
            operation,
            false,
            (auth) => this.playlistApi.getPlaylistTracksPage(playlistId, page, auth, operation, false, 100)
          );
          if (!name && res.playlist.name) name = res.playlist.name;
          for (const info of res.tracks) {
            const mt = toMusicTrack(this.ctx.plugin.id, info);
            if (seen.has(mt.ref.id)) continue;
            seen.add(mt.ref.id);
            tracks.push(mt);
          }
          if (!res.hasMore) break;
          page += 1;
        } catch (err) {
          operation.signal.throwIfAborted();
          complete = false;
          if (page === 1) throw err;
          break;
        }
      }
      if (page > MAX_SYNC_PAGES) complete = false;
      return {
        name: name || `网易云歌单 ${playlistId}`,
        tracks,
        complete
      };
    }
    async syncFavoritesToLocal(options, operation) {
      if (this.activeFavoritesSync) return this.activeFavoritesSync;
      const task = (async () => {
        await this.client.ensurePermission(PERMISSION_KEYS.LIBRARY_READ, operation, true, {
          contextLabel: "同步「我喜欢的音乐」到本地",
          forceToast: true
        });
        await this.client.ensurePermission(PERMISSION_KEYS.LIBRARY_WRITE, operation, true, {
          contextLabel: "写入本地「我的喜欢」歌单",
          forceToast: true
        });
        const likedIds = await this.auth.withAuth(
          operation,
          true,
          (auth) => this.libraryApi.getLikedSongIds(auth, operation)
        );
        const remoteInfos = likedIds.length ? await this.auth.withAuth(
          operation,
          true,
          (auth) => this.catalog.getSongsByIds(likedIds, auth, operation, false)
        ) : [];
        const remoteTracks = remoteInfos.map((info) => toMusicTrack(this.ctx.plugin.id, info));
        const remoteIds = new Set(remoteTracks.map((t) => t.ref.id));
        const complete = remoteTracks.length === likedIds.length || likedIds.length <= 1e3;
        const favCap = await this.ctx.capabilities.get("favorites").catch(() => ({
          available: false,
          methods: []
        }));
        const hasModern = Boolean(favCap?.available) && (!favCap.methods || ["list", "add", "remove"].every((m) => favCap.methods.includes(m)));
        const readCall = { permissionKey: PERMISSION_KEYS.LIBRARY_READ, operation };
        const writeCall = { permissionKey: PERMISSION_KEYS.LIBRARY_WRITE, operation };
        if (hasModern && this.ctx.favorites) {
          const localWy = [];
          const localIds2 = /* @__PURE__ */ new Set();
          let cursor = "";
          for (let guard = 0; guard < 100; guard++) {
            const page = await this.ctx.favorites.list(cursor, readCall);
            for (const item of page.items || []) {
              if (item?.ref?.providerId === PROVIDER_ID) {
                localWy.push(item);
                localIds2.add(item.ref.id);
              }
            }
            if (!page.nextCursor || page.nextCursor === cursor) break;
            cursor = page.nextCursor;
          }
          const toAdd = remoteTracks.filter((t) => !localIds2.has(t.ref.id));
          const stale2 = localWy.filter((t) => !remoteIds.has(t.ref.id));
          let addedToLocal2 = 0;
          if (toAdd.length > 0) {
            for (let i = 0; i < toAdd.length; i += 200) {
              const batch = toAdd.slice(i, i + 200);
              await this.withMirrorGuard(
                batch,
                true,
                () => this.ctx.favorites.add(batch, writeCall)
              );
            }
            addedToLocal2 = toAdd.length;
          }
          let removedFromLocal2 = 0;
          const skippedRemoval2 = Boolean(options.removeStale) && stale2.length > 0 && !complete;
          if (options.removeStale && stale2.length > 0 && complete) {
            for (let i = 0; i < stale2.length; i += 200) {
              const batch = stale2.slice(i, i + 200);
              await this.withMirrorGuard(
                batch,
                false,
                () => this.ctx.favorites.remove(batch, writeCall)
              );
            }
            removedFromLocal2 = stale2.length;
          }
          return {
            remoteTotal: remoteTracks.length,
            addedToLocal: addedToLocal2,
            removedFromLocal: removedFromLocal2,
            skippedRemoval: skippedRemoval2,
            complete
          };
        }
        const locals = await this.listCeruPlaylists(operation);
        const favPlaylist = locals.find(
          (p) => p.location === "local" && (p.name === "我的喜欢" || p.name === "我喜欢的音乐")
        );
        if (!favPlaylist) {
          throw new WyApiError("NOT_FOUND", "未找到澜音本地「我的喜欢」歌单，请先点一次红心创建它");
        }
        const targetRef = { id: favPlaylist.id, location: "local" };
        const existing = await this.readAllCeruPlaylistTracks(targetRef, operation);
        const localIds = /* @__PURE__ */ new Set();
        const stale = [];
        for (const item of existing) {
          if (item?.ref?.providerId === PROVIDER_ID) {
            localIds.add(item.ref.id);
            if (!remoteIds.has(item.ref.id)) stale.push(item);
          }
        }
        const missing = remoteTracks.filter((t) => !localIds.has(t.ref.id));
        let addedToLocal = 0;
        if (missing.length > 0) {
          const res = await this.withMirrorGuard(
            missing,
            true,
            () => this.ctx.library.playlists.import({
              target: targetRef,
              suggestedName: favPlaylist.name,
              items: missing,
              requestId: `wy-fav-sync-${Date.now().toString(36)}`,
              permissionKey: PERMISSION_KEYS.LIBRARY_WRITE,
              operation
            })
          );
          if (res && !res.cancelled) addedToLocal = Number(res.added || 0);
        }
        let removedFromLocal = 0;
        const skippedRemoval = Boolean(options.removeStale) && stale.length > 0 && !complete;
        if (options.removeStale && stale.length > 0 && complete) {
          const canDelete = await this.client.ensurePermission(
            PERMISSION_KEYS.LIBRARY_DELETE,
            operation,
            false,
            {
              notifyOnDenied: true,
              contextLabel: "从本地「我的喜欢」移除已取消收藏曲目"
            }
          );
          if (canDelete) {
            const delRes = await this.withMirrorGuard(
              stale,
              false,
              () => this.ctx.library.playlists.removeTracks({
                target: targetRef,
                items: stale,
                permissionKey: PERMISSION_KEYS.LIBRARY_DELETE,
                operation
              })
            );
            removedFromLocal = Number(delRes?.removed || 0);
          }
        }
        return {
          remoteTotal: remoteTracks.length,
          addedToLocal,
          removedFromLocal,
          skippedRemoval,
          complete
        };
      })().finally(() => {
        this.activeFavoritesSync = null;
      });
      this.activeFavoritesSync = task;
      return task;
    }
    async listCeruPlaylists(operation, options) {
      const granted = await this.client.ensurePermission(
        PERMISSION_KEYS.LIBRARY_READ,
        operation,
        Boolean(options?.interactive),
        {
          notifyOnDenied: Boolean(options?.interactive),
          contextLabel: "读取澜音本地/云歌单列表",
          forceToast: Boolean(options?.interactive)
        }
      );
      if (!granted || !this.ctx.library?.playlists) return [];
      const entries = [];
      const seenKeys = /* @__PURE__ */ new Set();
      const collect = async (location) => {
        let cursor;
        for (let guard = 0; guard < 20; guard++) {
          const page = await this.ctx.library.playlists.list({
            location,
            ...cursor ? { cursor } : {},
            permissionKey: PERMISSION_KEYS.LIBRARY_READ,
            operation
          });
          for (const item of page.items || []) {
            const loc = item.ref.location === "cloud" ? "cloud" : "local";
            const key = `${loc}:${item.ref.id}`;
            if (seenKeys.has(key)) continue;
            seenKeys.add(key);
            const hasExplicitCount = typeof item.trackCount === "number" && Number.isFinite(item.trackCount);
            entries.push({
              id: item.ref.id,
              name: item.name,
              trackCount: hasExplicitCount ? Math.max(0, Math.floor(item.trackCount)) : 0,
              hasExplicitCount,
              location: loc
            });
          }
          if (!page.nextCursor || page.nextCursor === cursor) break;
          cursor = page.nextCursor;
        }
      };
      await collect("local");
      await collect("cloud").catch(() => {
      });
      const missing = entries.filter((e) => !e.hasExplicitCount);
      for (let i = 0; i < missing.length; i += 6) {
        await Promise.all(
          missing.slice(i, i + 6).map(async (entry) => {
            try {
              const probe = await this.ctx.library.playlists.getTracks({
                target: { id: entry.id, location: entry.location },
                cursor: "0",
                limit: 1,
                permissionKey: PERMISSION_KEYS.LIBRARY_READ,
                operation
              });
              const total = typeof probe?.totalEstimate === "number" && Number.isFinite(probe.totalEstimate) ? probe.totalEstimate : Array.isArray(probe?.items) ? probe.items.length : 0;
              entry.trackCount = Math.max(0, Math.floor(total));
            } catch {
            }
          })
        );
      }
      return entries.map(({ id, name, trackCount, location }) => ({
        id,
        name,
        trackCount,
        location
      }));
    }
    async readAllCeruPlaylistTracks(target, operation) {
      const out = [];
      let cursor;
      for (let guard = 0; guard < 50; guard++) {
        const page = await this.ctx.library.playlists.getTracks({
          target,
          ...cursor ? { cursor } : {},
          limit: 100,
          permissionKey: PERMISSION_KEYS.LIBRARY_READ,
          operation
        });
        out.push(...page.items || []);
        if (!page.nextCursor || page.nextCursor === cursor) break;
        cursor = page.nextCursor;
      }
      return out;
    }
    async pullPlaylistToCeru(playlistId, suggestedName, operation) {
      await this.client.ensurePermission(PERMISSION_KEYS.LIBRARY_WRITE, operation, true, {
        contextLabel: "将网易云歌单导入到本地",
        forceToast: true
      });
      const full = await this.fetchAllPlaylistTracks(playlistId, operation);
      if (!full.tracks.length) {
        throw new WyApiError("NOT_FOUND", "该歌单中暂无可导入的曲目");
      }
      const res = await this.ctx.library.playlists.import({
        suggestedName: suggestedName || full.name,
        items: full.tracks,
        requestId: `wy-pull-${playlistId}-${Date.now().toString(36)}`,
        permissionKey: PERMISSION_KEYS.LIBRARY_WRITE,
        operation
      });
      if (!res || res.cancelled) {
        return { cancelled: true, playlistName: full.name, added: 0, skipped: 0 };
      }
      return {
        cancelled: false,
        playlistName: res.name || suggestedName || full.name,
        added: Number(res.added || 0),
        skipped: Number(res.skipped || 0)
      };
    }
    async pushCeruPlaylistToWy(localTarget, destination, operation) {
      await this.client.ensurePermission(PERMISSION_KEYS.LIBRARY_READ, operation, true, {
        contextLabel: "读取本地歌单并推送到网易云",
        forceToast: true
      });
      const items = await this.readAllCeruPlaylistTracks(localTarget, operation);
      const wyIds = [];
      let skippedNonWy = 0;
      for (const item of items) {
        if (item?.ref?.providerId === PROVIDER_ID) {
          const nid = posInt(item.ref.id);
          if (nid > 0) wyIds.push(nid);
          else skippedNonWy += 1;
        } else {
          skippedNonWy += 1;
        }
      }
      if (!wyIds.length) {
        throw new WyApiError("INVALID_INPUT", "所选澜音歌单中没有网易云（wy）曲目可推送");
      }
      let targetPlaylistId = destination.playlistId ? String(destination.playlistId).trim() : "";
      let targetName = destination.name || "网易云歌单";
      await this.auth.withAuth(operation, true, async (auth) => {
        if (!targetPlaylistId && destination.createNewName) {
          const created = await this.libraryApi.createPlaylist(
            destination.createNewName,
            false,
            auth,
            operation
          );
          targetPlaylistId = created.id;
          targetName = created.name;
        }
        if (!targetPlaylistId) {
          throw new WyApiError("INVALID_INPUT", "请选择目标网易云自建歌单或填写新歌单名称");
        }
        await this.libraryApi.manipulatePlaylistTracks("add", targetPlaylistId, wyIds, auth, operation);
      });
      this.playlistApi.invalidatePlaylist(targetPlaylistId);
      return {
        targetName,
        targetPlaylistId,
        totalLocalTracks: items.length,
        matchedWyTracks: wyIds.length,
        pushedCount: wyIds.length,
        skippedNonWy
      };
    }
  };

  // src/index.ts
  var STORAGE_SETTINGS_KEY = "wy.settings.v1";
  var DEFAULT_SETTINGS = {
    syncLikeOnHeart: true,
    syncListeningHistory: true,
    allowTrialFallback: false,
    enableYrcWordTiming: true,
    enableTranslation: true,
    enableRomanization: true,
    preferCloudDrive: true
  };
  function createFallbackPngDataUrl() {
    return "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";
  }
  var index_default = definePlugin(async (ctx) => {
    const systemOperation = () => ({
      id: `wy-sys-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      deadlineAt: Date.now() + 25e3,
      signal: new AbortController().signal
    });
    let settings = { ...DEFAULT_SETTINGS };
    try {
      const saved = await ctx.storage.get(STORAGE_SETTINGS_KEY);
      if (saved && typeof saved === "object") {
        settings = { ...DEFAULT_SETTINGS, ...saved };
      }
    } catch {
    }
    const client = new NeteaseClient(ctx);
    const authManager = new WyAuthManager(ctx, client);
    const catalogApi = new WyCatalogApi(client);
    const playlistApi = new WyPlaylistApi(client, catalogApi);
    const playbackApi = new WyPlaybackApi(client, catalogApi, () => settings);
    const recommendService = new WyRecommendService(client, catalogApi);
    const libraryApi = new WyLibraryApi(client, catalogApi);
    const listeningService = new WyListeningService(ctx, client, catalogApi);
    const radioController = new WyRadioController(
      ctx,
      client,
      authManager,
      catalogApi,
      recommendService,
      libraryApi
    );
    const syncService = new WySyncService(
      ctx,
      client,
      authManager,
      catalogApi,
      playlistApi,
      libraryApi
    );
    await Promise.all([
      client.ensureLoaded(),
      authManager.ensureLoaded(),
      listeningService.ensureLoaded()
    ]);
    let activeQrChallenge = null;
    let pendingCookieCredential = null;
    let cachedUserPlaylists = [];
    let lastPlaylistsSyncAt = 0;
    let cachedListeningReport;
    let lastReportSyncAt = 0;
    let cachedCloudSummary;
    let cachedNewSongsAreaId = 0;
    let openSeqCounter = 0;
    let explorePendingSeq = 0;
    let silentRefreshTimer = null;
    let loginCustomState = {
      channel: "qr",
      qrUrl: "",
      status: "loading",
      message: "正在获取网易云登录二维码…",
      expiresAt: 0
    };
    let discoverState = {
      loaded: false,
      signedIn: false,
      radio: radioController.snapshot(),
      dailyTracks: [],
      newSongsAreaId: 0,
      newSongs: [],
      playlists: [],
      newAlbums: [],
      hotKeywords: [],
      updatedAt: 0
    };
    let hubState = {
      signedIn: false,
      radio: radioController.snapshot(),
      settings: { ...settings },
      scrobbleStatus: listeningService.getScrobbleStatus(settings.syncListeningHistory),
      activeTab: "library",
      wyPlaylists: [],
      localPlaylists: []
    };
    const pushViewState = (viewId, state) => {
      void ctx.ui.views.setState(viewId, state).catch(() => {
      });
    };
    const publishLoginModalState = (patch) => {
      loginCustomState = { ...loginCustomState, ...patch };
      pushViewState("login", loginCustomState);
    };
    const publishSettingsViewState = () => {
      const payload = {
        settings: { ...settings },
        scrobbleStatus: listeningService.getScrobbleStatus(settings.syncListeningHistory)
      };
      pushViewState("settings", payload);
    };
    radioController.setChangeListener((snapshot) => {
      hubState = { ...hubState, radio: snapshot };
      discoverState = { ...discoverState, radio: snapshot };
      pushViewState("hub", hubState);
      pushViewState("recommend", discoverState);
    });
    function buildCurrentPlayingInfo(track) {
      if (!track || track?.ref?.providerId !== PROVIDER_ID || !track?.ref?.id) return void 0;
      const cached = catalogApi.getCachedTrack(track.ref.id);
      const data = track.ref?.data || {};
      return {
        songId: String(track.ref.id),
        title: String(track.title || cached?.title || track.ref.id),
        artistName: cached?.artists.map((a) => a.name).join(" / ") || (Array.isArray(track.metadata?.artists) ? track.metadata.artists.join(" / ") : "") || String(data.artistName || ""),
        ...cached?.artists[0]?.id ? { artistId: String(cached.artists[0].id) } : data.artistId ? { artistId: String(data.artistId) } : {},
        ...cached?.albumTitle ? { albumTitle: cached.albumTitle } : track.metadata?.album?.title ? { albumTitle: String(track.metadata.album.title) } : {},
        ...cached?.albumId ? { albumId: String(cached.albumId) } : data.albumId ? { albumId: String(data.albumId) } : {},
        ...cached?.artworkUrl ? { artworkUrl: cached.artworkUrl } : track.metadata?.artworkUrl ? { artworkUrl: String(track.metadata.artworkUrl) } : {}
      };
    }
    function toDiscoverPlaylist(pl) {
      return {
        id: pl.id,
        title: pl.name,
        subtitle: pl.subtitle || pl.author || (pl.trackCount ? `${pl.trackCount} 首` : "精选歌单"),
        ...pl.author ? { author: pl.author } : {},
        ...pl.description ? { description: pl.description } : {},
        artworkUrl: pl.artworkUrl,
        ...pl.trackCount ? { trackCount: pl.trackCount } : {},
        ...pl.playCount ? { playCount: pl.playCount } : {},
        ref: {
          pluginId: ctx.plugin.id,
          providerId: PROVIDER_ID,
          kind: "playlist",
          id: pl.id,
          data: {
            id: pl.id,
            name: pl.name,
            title: pl.name,
            author: pl.author,
            artworkUrl: pl.artworkUrl,
            cover: pl.artworkUrl,
            description: pl.description,
            trackCount: pl.trackCount,
            total: pl.trackCount,
            owned: pl.owned === true,
            isFavorite: pl.isFavorite === true
          }
        }
      };
    }
    async function syncUserPlaylistsCached(op, force = false) {
      if (!force && cachedUserPlaylists.length > 0 && Date.now() - lastPlaylistsSyncAt <= 15e3) {
        return cachedUserPlaylists;
      }
      const next = await authManager.withAuth(op, true, (auth) => libraryApi.listUserPlaylists(auth, op, 100, 0)).then((res) => res.items).catch(() => cachedUserPlaylists);
      cachedUserPlaylists = next;
      lastPlaylistsSyncAt = Date.now();
      return next;
    }
    async function syncListeningReportCached(op, force = false) {
      if (!force && cachedListeningReport && Date.now() - lastReportSyncAt <= 15e3) {
        return cachedListeningReport;
      }
      const next = await authManager.withAuth(op, true, (auth) => listeningService.fetchListeningReport(auth, op)).catch(() => cachedListeningReport);
      if (next) {
        cachedListeningReport = next;
        lastReportSyncAt = Date.now();
      }
      return cachedListeningReport;
    }
    async function refreshDiscoverState(op, force = false) {
      if (!force && discoverState.loaded && Date.now() - discoverState.updatedAt < 6e4) {
        return discoverState;
      }
      const active = await authManager.getActiveAccount(op);
      const signedIn = Boolean(active);
      const [dailySongs, dailyPlaylists, newSongs, newAlbums, hotKeywords] = await Promise.all([
        signedIn ? authManager.withAuth(op, false, (auth) => recommendService.fetchDailySongs(auth, op)).catch(() => []) : Promise.resolve([]),
        authManager.withAuth(op, false, (auth) => recommendService.fetchDailyPlaylists(auth, op, 12)).catch(() => []),
        recommendService.fetchNewSongs(cachedNewSongsAreaId, 24, op).catch(() => []),
        recommendService.fetchNewAlbums(12, op).catch(() => []),
        catalogApi.getHotSearchDetailed(op).catch(() => [])
      ]);
      discoverState = {
        loaded: true,
        signedIn,
        ...active?.session.nickname ? { nickname: active.session.nickname } : {},
        ...active?.session.vipLevel ? { vipLevel: active.session.vipLevel } : {},
        radio: radioController.snapshot(),
        dailyTracks: dailySongs.map((t) => toSerializedHubTrack(ctx.plugin.id, t)),
        newSongsAreaId: cachedNewSongsAreaId,
        newSongs: newSongs.map((t) => toSerializedHubTrack(ctx.plugin.id, t)),
        playlists: dailyPlaylists.map(toDiscoverPlaylist),
        newAlbums,
        hotKeywords: hotKeywords.slice(0, 12),
        updatedAt: Date.now()
      };
      pushViewState("recommend", discoverState);
      return discoverState;
    }
    async function refreshHubState(op, options) {
      const active = await authManager.getActiveAccount(op);
      const signedIn = Boolean(active);
      const targetTab = options?.activeTab || hubState.activeTab;
      let wyPlaylists = signedIn ? cachedUserPlaylists : [];
      let listeningReport = signedIn ? cachedListeningReport : void 0;
      let cloudSummary = signedIn ? cachedCloudSummary : void 0;
      if (signedIn && (options?.force || targetTab === "library" || !wyPlaylists.length)) {
        wyPlaylists = await syncUserPlaylistsCached(op, Boolean(options?.force));
      }
      if (signedIn && (options?.force || targetTab === "report")) {
        listeningReport = await syncListeningReportCached(op, Boolean(options?.force));
      }
      if (signedIn && (options?.force || targetTab === "library" || !cloudSummary)) {
        const cloudRes = await authManager.withAuth(op, true, (auth) => libraryApi.listCloudDrive(1, 0, auth, op)).catch(() => null);
        if (cloudRes) {
          cloudSummary = {
            count: cloudRes.count,
            sizeBytes: cloudRes.sizeBytes,
            maxSizeBytes: cloudRes.maxSizeBytes
          };
          cachedCloudSummary = cloudSummary;
        }
      }
      const localPlaylists = await syncService.listCeruPlaylists(op, { interactive: Boolean(options?.ensureLibraryRead) }).catch(() => hubState.localPlaylists);
      const vipLabel = active?.session.vipLevel === "SVIP" ? "SVIP" : active?.session.vipLevel === "VIP" ? "黑胶 VIP" : "免费版";
      hubState = {
        ...hubState,
        signedIn,
        account: active ? {
          userId: active.session.userId,
          nickname: active.session.nickname,
          avatarUrl: active.session.avatarUrl,
          vipLevel: active.session.vipLevel,
          vipLabel,
          ...active.session.vipExpireAt ? { vipExpireAt: active.session.vipExpireAt } : {}
        } : void 0,
        radio: radioController.snapshot(),
        settings: { ...settings },
        scrobbleStatus: listeningService.getScrobbleStatus(settings.syncListeningHistory),
        ...listeningReport ? { listeningReport } : { listeningReport: void 0 },
        ...cloudSummary ? { cloudSummary } : { cloudSummary: void 0 },
        ...options?.resetExplore ? { searchResults: void 0, artistDetail: void 0, albumDetail: void 0 } : {},
        activeTab: targetTab,
        wyPlaylists,
        localPlaylists,
        ...options?.lastSyncSummary !== void 0 ? { lastSyncSummary: options.lastSyncSummary } : {}
      };
      pushViewState("hub", hubState);
      return hubState;
    }
    function scheduleSilentPlaylistsRefresh(delayMs = 900) {
      if (silentRefreshTimer) clearTimeout(silentRefreshTimer);
      silentRefreshTimer = setTimeout(() => {
        silentRefreshTimer = null;
        const op = systemOperation();
        void refreshHubState(op, { force: true }).catch(() => {
        });
      }, delayMs);
    }
    async function initQrChallenge(op) {
      publishLoginModalState({
        channel: "qr",
        status: "loading",
        qrUrl: "",
        message: "正在获取网易云登录二维码…"
      });
      const ch = await authManager.createQrChallenge(op);
      activeQrChallenge = ch;
      publishLoginModalState({
        channel: "qr",
        qrUrl: ch.qrUrl,
        status: "waiting",
        message: "请使用网易云音乐 App 扫码登录",
        expiresAt: ch.expiresAt
      });
      return ch;
    }
    ctx.effects.add(
      ctx.accounts.register(ACCOUNT_ID, {
        async login(request, op) {
          pendingCookieCredential = null;
          activeQrChallenge = null;
          const initialCredStatus = await ctx.permissions.query({ key: PERMISSION_KEYS.CREDENTIAL }).catch(() => null);
          if (initialCredStatus?.status === "denied") {
            const msg = client.notifyPermissionMissing(
              PERMISSION_KEYS.CREDENTIAL,
              "登录网易云音乐账号",
              { force: true }
            );
            publishLoginModalState({
              channel: request.method === "form" ? "cookie" : "qr",
              status: "error",
              qrUrl: "",
              message: msg
            });
          }
          if (request.method === "form") {
            const submitted = await request.auth.form({
              fields: [
                {
                  key: "cookie",
                  type: "password",
                  label: "网易云音乐 Cookie（需包含 MUSIC_U）"
                }
              ]
            });
            if (!submitted) return null;
            await client.ensurePermission(PERMISSION_KEYS.CREDENTIAL, op, true, {
              contextLabel: "完成 Cookie 登录",
              forceToast: true
            });
            const parsed = parseCookieLoginInput(submitted.cookie);
            await client.ensureLoaded();
            const desktopCookieString = client.buildDesktopCookieString(parsed.cookieJar);
            const verified = await authManager.fetchProfile(
              { credential: null, rawCookie: desktopCookieString },
              op,
              "验证网易云账号登录状态"
            );
            const cookieStr = authManager.stageLoginSession(verified, desktopCookieString);
            return {
              credential: cookieStr,
              binding: {
                origin: "https://interfacepc.music.163.com",
                sendAs: "cookie"
              }
            };
          }
          if (initialCredStatus?.status !== "denied") {
            void initQrChallenge(op).catch((err) => {
              publishLoginModalState({
                status: "error",
                message: err instanceof Error ? err.message : "获取二维码失败，请点击刷新"
              });
            });
          }
          return request.auth.qrcode({
            image: createFallbackPngDataUrl(),
            view: "login",
            expiresInMs: 18e4,
            async poll(pollOp) {
              pollOp.signal.throwIfAborted();
              if (pendingCookieCredential) {
                const cred = pendingCookieCredential;
                pendingCookieCredential = null;
                try {
                  await client.ensurePermission(PERMISSION_KEYS.CREDENTIAL, pollOp, true, {
                    contextLabel: "完成 Cookie 登录",
                    forceToast: true
                  });
                } catch (permErr) {
                  publishLoginModalState({
                    status: "error",
                    message: permErr instanceof Error ? permErr.message : String(permErr)
                  });
                  return { status: "waiting" };
                }
                publishLoginModalState({
                  status: "confirmed",
                  message: "Cookie 验证通过，正在完成登录…"
                });
                return {
                  status: "done",
                  credential: cred,
                  binding: {
                    origin: "https://interfacepc.music.163.com",
                    sendAs: "cookie"
                  }
                };
              }
              if (loginCustomState.channel === "cookie" || !activeQrChallenge) {
                return { status: "waiting" };
              }
              if (Date.now() > activeQrChallenge.expiresAt) {
                publishLoginModalState({
                  status: "expired",
                  message: "二维码已过期，请点击「刷新二维码」"
                });
                return { status: "waiting" };
              }
              try {
                const res = await authManager.pollQrChallenge(activeQrChallenge, pollOp);
                if (res.status === "expired") {
                  publishLoginModalState({
                    status: "expired",
                    message: "二维码已过期，请点击「刷新二维码」"
                  });
                  return { status: "waiting" };
                }
                if (res.status === "scanned") {
                  publishLoginModalState({
                    status: "scanned",
                    message: "已扫码，请在手机上确认登录"
                  });
                  return { status: "scanned" };
                }
                if (res.status === "done") {
                  await client.ensurePermission(PERMISSION_KEYS.CREDENTIAL, pollOp, true, {
                    contextLabel: "完成扫码登录",
                    forceToast: true
                  });
                  publishLoginModalState({
                    status: "confirmed",
                    message: "登录成功，正在同步账号资料…"
                  });
                  return {
                    status: "done",
                    credential: res.cookieString,
                    binding: {
                      origin: "https://interfacepc.music.163.com",
                      sendAs: "cookie"
                    }
                  };
                }
                return { status: "waiting" };
              } catch (err) {
                pollOp.signal.throwIfAborted();
                if (err instanceof WyApiError && err.code === "PERMISSION_DENIED") {
                  publishLoginModalState({
                    status: "error",
                    message: err.message
                  });
                  return { status: "waiting" };
                }
                ctx.log.warn("轮询网易云登录二维码失败", {
                  message: err instanceof Error ? err.message : String(err)
                });
                return { status: "waiting" };
              }
            }
          });
        },
        history: {
          async list(account, request, op) {
            const limit = Math.max(1, Math.min(100, Number(request?.limit) || 40));
            const items = await authManager.withAuth(
              op,
              true,
              (auth) => listeningService.readMergedHistory(
                { session: auth.session, credential: auth.credential ?? account.credential },
                op,
                limit,
                { accountScoped: true, connectionId: account.id }
              )
            );
            return {
              items,
              hasMore: false,
              total: items.length
            };
          }
        },
        async profile(account, op) {
          const bound = await authManager.bindSessionToConnection(
            account.id,
            account.credential,
            op
          );
          resetUserCaches();
          return bound.profile;
        },
        async validate(account, op) {
          return authManager.validateConnection(account.id, account.credential, op);
        },
        async logout(account, op) {
          await authManager.removeConnection(account.id);
          void radioController.stop(false, op).catch(() => {
          });
          resetUserCaches();
        }
      })
    );
    if (ctx.hooks && typeof ctx.hooks.on === "function") {
      try {
        ctx.effects.add(
          ctx.hooks.on("track.like", (op) => {
            if (!settings.syncLikeOnHeart) return;
            const src = op?.source;
            if (src?.kind === "plugin" && src?.pluginId === ctx.plugin.id) return;
            const ref = op?.input?.track?.ref;
            if (!ref || ref.providerId !== PROVIDER_ID || !ref.id) return;
            const liked = Boolean(op.input.liked);
            if (syncService.isMirroringTrack(ref.id, liked)) return;
            void syncService.enqueueHeartSync(ref.id, liked, systemOperation()).then((ok) => {
              if (!ok) return;
              const fav = cachedUserPlaylists.find((p) => p.isFavorite);
              if (fav) playlistApi.invalidatePlaylist(fav.id);
              scheduleSilentPlaylistsRefresh(700);
            });
          })
        );
      } catch (error) {
        ctx.log.warn("注册红心同步 Hook 失败", {
          message: error instanceof Error ? error.message : String(error)
        });
      }
    }
    const resetUserCaches = () => {
      playlistApi.clearCaches();
      cachedUserPlaylists = [];
      lastPlaylistsSyncAt = 0;
      cachedListeningReport = void 0;
      lastReportSyncAt = 0;
      cachedCloudSummary = void 0;
      void ctx.entries.invalidate().catch(() => {
      });
      void refreshDiscoverState(systemOperation(), true).catch(() => {
      });
      void refreshHubState(systemOperation(), { force: true }).catch(() => {
      });
      publishSettingsViewState();
    };
    ctx.effects.add(
      ctx.events.on("account.changed", (event) => {
        if (event?.accountId && event.accountId !== ACCOUNT_ID) return;
        resetUserCaches();
      })
    );
    ctx.effects.add(
      ctx.events.on("account.expired", (event) => {
        if (event?.accountId && event.accountId !== ACCOUNT_ID) return;
        resetUserCaches();
      })
    );
    if (ctx.events && typeof ctx.events.on === "function") {
      ctx.effects.add(
        ctx.events.on("favorites.changed", (event) => {
          const src = event?.track?.ref?.providerId ?? event?.track?.source;
          if (!event?.track || src === PROVIDER_ID) {
            scheduleSilentPlaylistsRefresh(900);
          }
        })
      );
      ctx.effects.add(
        ctx.events.on("library.changed", () => {
          scheduleSilentPlaylistsRefresh(800);
        })
      );
    }
    let liveSession = null;
    const flushPlaybackEnd = async (target) => {
      if (!target || target.endReported) return;
      const seconds = Math.round(target.accumulatedMs / 1e3);
      if (seconds < 5) return;
      target.endReported = true;
      const cachedInfo = catalogApi.getCachedTrack(target.songId);
      await authManager.withAuth(
        systemOperation(),
        false,
        (auth) => listeningService.reportPlayback(
          {
            songId: target.songId,
            title: target.title,
            playedSeconds: seconds,
            kind: "playend",
            trackInfo: cachedInfo
          },
          auth,
          systemOperation(),
          settings.syncListeningHistory
        )
      ).catch(() => {
      });
      lastReportSyncAt = 0;
      hubState = {
        ...hubState,
        scrobbleStatus: listeningService.getScrobbleStatus(settings.syncListeningHistory)
      };
      pushViewState("hub", hubState);
      publishSettingsViewState();
      scheduleSilentPlaylistsRefresh(1200);
    };
    if (ctx.events && typeof ctx.events.on === "function") {
      ctx.effects.add(
        ctx.events.on("player.changed", (playerState) => {
          const track = playerState?.track;
          const isWy = track?.ref?.providerId === PROVIDER_ID && posInt(track?.ref?.id) > 0;
          const isPlaying = playerState?.status === "playing" || playerState?.playing === true;
          const durMs = Math.max(
            0,
            Number(playerState?.durationMs || track?.durationMs || track?.metadata?.durationMs) || 0
          );
          const now = Date.now();
          if (liveSession?.isPlaying && liveSession.lastTickAt > 0) {
            liveSession.accumulatedMs += Math.min(3e4, Math.max(0, now - liveSession.lastTickAt));
            liveSession.lastTickAt = now;
          }
          if (!isWy) {
            if (liveSession) {
              const old = liveSession;
              liveSession = null;
              void flushPlaybackEnd(old);
            }
            return;
          }
          const songId = posInt(track.ref.id);
          if (!liveSession || liveSession.songId !== songId) {
            if (liveSession) {
              void flushPlaybackEnd(liveSession);
            }
            const title = String(track.title || catalogApi.getCachedTrack(songId)?.title || songId);
            liveSession = {
              songId,
              title,
              durationMs: durMs,
              accumulatedMs: 0,
              lastTickAt: isPlaying ? now : 0,
              isPlaying,
              startReported: false,
              endReported: false
            };
            if (isPlaying) {
              liveSession.startReported = true;
              const cachedInfo = catalogApi.getCachedTrack(songId);
              void authManager.withAuth(
                systemOperation(),
                false,
                (auth) => listeningService.reportPlayback(
                  { songId, title, playedSeconds: 0, kind: "startplay", trackInfo: cachedInfo },
                  auth,
                  systemOperation(),
                  settings.syncListeningHistory
                )
              ).catch(() => {
              });
            }
          } else {
            liveSession.isPlaying = isPlaying;
            liveSession.lastTickAt = isPlaying ? now : 0;
            if (durMs > 0) liveSession.durationMs = durMs;
            if (!isPlaying && liveSession.accumulatedMs >= 3e4) {
              void flushPlaybackEnd(liveSession);
            }
          }
          void radioController.onPlayerStateChanged(playerState, systemOperation());
          const nextPlaying = buildCurrentPlayingInfo(track);
          if (nextPlaying?.songId !== hubState.currentPlaying?.songId) {
            hubState = { ...hubState, currentPlaying: nextPlaying };
            pushViewState("hub", hubState);
          }
        })
      );
      ctx.effects.add(
        ctx.events.on("player.progress", (progress) => {
          if (!liveSession || !liveSession.isPlaying) return;
          const now = Date.now();
          if (liveSession.lastTickAt > 0) {
            liveSession.accumulatedMs += Math.min(1e4, Math.max(0, now - liveSession.lastTickAt));
          }
          liveSession.lastTickAt = now;
          const dur = Number(progress?.durationMs || liveSession.durationMs || 0);
          const pos = Number(progress?.positionMs || 0);
          if (dur > 0 && pos / dur >= 0.8 && !liveSession.endReported) {
            void flushPlaybackEnd(liveSession);
          }
        })
      );
    }
    ctx.effects.add(
      ctx.providers.register(PROVIDER_ID, {
        tracks: {
          async search(request, op) {
            const page = Math.max(1, Number(request.cursor || 1) || 1);
            const limit = Math.max(1, Math.min(100, Number(request.limit) || 30));
            const res = await authManager.withAuth(
              op,
              false,
              (auth) => catalogApi.searchSongs(request.query, page, limit, auth, op)
            );
            return {
              items: res.items.map((info) => toMusicTrack(ctx.plugin.id, info)),
              totalEstimate: res.total,
              ...res.hasMore ? { nextCursor: String(page + 1) } : {}
            };
          },
          async resolve(resource, quality, op) {
            try {
              const resolved = await authManager.withAuth(
                op,
                false,
                (auth) => playbackApi.resolveTrackUrl(resource.id, quality, auth, op)
              );
              return {
                ok: true,
                url: resolved.url,
                ...resolved.bitrateKbps ? { bitrate: resolved.bitrateKbps } : {},
                ...resolved.format ? { format: resolved.format } : {}
              };
            } catch (error) {
              const msg = error instanceof Error ? error.message : String(error);
              const code = error instanceof WyApiError ? error.code : "INTERNAL";
              return ctx.playback.failure({
                code: [
                  "NETWORK_ERROR",
                  "AUTH_REQUIRED",
                  "PERMISSION_DENIED",
                  "NOT_FOUND",
                  "UNSUPPORTED",
                  "CANCELLED"
                ].includes(code) ? code : "INTERNAL",
                message: msg,
                recovery: { mode: "stop-current" }
              });
            }
          },
          async lyrics(resource, op) {
            const raw = await authManager.withAuth(
              op,
              false,
              (auth) => catalogApi.getLyricsRaw(resource.id, auth, op)
            );
            return buildLyricsDocument(resource, raw, {
              enableWordTiming: settings.enableYrcWordTiming,
              enableTranslation: settings.enableTranslation,
              enableRomanization: settings.enableRomanization
            });
          },
          async artwork(resource, op) {
            const dataUrl = String(resource.data?.artworkUrl || "").trim();
            if (dataUrl && /^https?:\/\//i.test(dataUrl)) {
              return buildCoverUrl(dataUrl, 800) || void 0;
            }
            const cached = catalogApi.getCachedTrack(posInt(resource.id));
            if (cached?.artworkUrl) return buildCoverUrl(cached.artworkUrl, 800) || void 0;
            const url = await authManager.withAuth(op, false, (auth) => catalogApi.getArtworkUrl(resource.id, auth, op, false)).catch(() => "");
            return url || void 0;
          },
          async artworkHires(resource, request, op) {
            const song = request?.song || {};
            const targetSize = request?.targetSize;
            const candidates = [
              request?.artworkUrl,
              song?.img,
              resource.data?.artworkUrl,
              song?.metadata?.artworkUrl,
              song?.pluginResource?.data?.artworkUrl,
              catalogApi.getCachedTrack(posInt(resource.id))?.artworkUrl
            ];
            for (const raw of candidates) {
              const str = String(raw ?? "").trim();
              if (!/^https?:\/\//i.test(str) || !/music\.126\.net\//i.test(str)) continue;
              return upgradeNeteaseArtworkUrl(str, targetSize);
            }
            const url = await authManager.withAuth(
              op,
              false,
              (auth) => catalogApi.getArtworkUrl(resource.id, auth, op, true, targetSize)
            ).catch(() => "");
            return url || void 0;
          }
        },
        playlists: {
          async categories(op) {
            const items = await playlistApi.listCategories(op);
            return {
              items: items.map(
                (c) => toCategoryEntity(
                  ctx.plugin.id,
                  c.id,
                  c.label,
                  c.group || "分类",
                  c.group === "热门" || c.group === "精选"
                )
              ),
              totalEstimate: items.length
            };
          },
          async list(category, cursor, op) {
            const page = Math.max(1, Number(cursor || 1) || 1);
            const rawCatId = typeof category === "string" ? category : String(category?.id || "全部");
            const catId = rawCatId === "hot" ? "全部" : rawCatId || "全部";
            const sortId = String(category?.data?.sortId || "");
            const order = sortId === "new" ? "new" : "hot";
            const limitRaw = Number(category?.data?.limit || 30);
            const limit = Number.isFinite(limitRaw) && limitRaw > 0 ? Math.min(50, Math.floor(limitRaw)) : 30;
            const res = await authManager.withAuth(
              op,
              false,
              (auth) => playlistApi.listPlaylistsByCategory(catId, page, limit, auth, op, order)
            );
            return {
              items: res.items.map((pl) => toPlaylistEntity(ctx.plugin.id, pl)),
              totalEstimate: res.total,
              ...res.hasMore ? { nextCursor: String(page + 1) } : {}
            };
          },
          async get(resource, cursor, op) {
            const page = Math.max(1, Number(cursor || 1) || 1);
            const res = await authManager.withAuth(
              op,
              false,
              (auth) => playlistApi.getPlaylistTracksPage(resource.id, page, auth, op)
            );
            return {
              items: res.tracks.map((info) => toMusicTrack(ctx.plugin.id, info)),
              name: res.playlist.name,
              playlist: toPlaylistEntity(ctx.plugin.id, res.playlist).playlist,
              totalEstimate: res.total,
              ...res.hasMore ? { nextCursor: String(page + 1) } : {}
            };
          },
          async search(request, op) {
            const page = Math.max(1, Number(request.cursor || 1) || 1);
            const res = await authManager.withAuth(
              op,
              false,
              (auth) => catalogApi.searchPlaylists(request.query, page, Number(request.limit) || 20, auth, op)
            );
            return {
              items: res.items.map((pl) => toPlaylistEntity(ctx.plugin.id, pl)),
              totalEstimate: res.total,
              ...res.hasMore ? { nextCursor: String(page + 1) } : {}
            };
          }
        },
        charts: {
          async list(op) {
            const charts = await playlistApi.listCharts(op);
            return {
              items: charts.map((pl) => toChartEntity(ctx.plugin.id, pl)),
              totalEstimate: charts.length
            };
          },
          async getTracks(resource, cursor, op) {
            const page = Math.max(1, Number(cursor || 1) || 1);
            const res = await authManager.withAuth(
              op,
              false,
              (auth) => playlistApi.getPlaylistTracksPage(resource.id, page, auth, op)
            );
            return {
              items: res.tracks.map((info) => toMusicTrack(ctx.plugin.id, info)),
              name: res.playlist.name,
              playlist: toPlaylistEntity(ctx.plugin.id, res.playlist).playlist,
              totalEstimate: res.total,
              ...res.hasMore ? { nextCursor: String(page + 1) } : {}
            };
          }
        }
      })
    );
    ctx.effects.add(
      ctx.playlistImporters.register(IMPORTER_ID, {
        async getTracks(input, op) {
          const id = await playlistApi.resolvePlaylistId(input.value, op);
          const page = Math.max(1, Number(input.cursor || 1) || 1);
          const res = await authManager.withAuth(
            op,
            false,
            (auth) => playlistApi.getPlaylistTracksPage(id, page, auth, op)
          );
          return {
            items: res.tracks.map((info) => toMusicTrack(ctx.plugin.id, info)),
            name: res.playlist.name,
            playlist: toPlaylistEntity(ctx.plugin.id, res.playlist).playlist,
            totalEstimate: res.total,
            ...res.hasMore ? { nextCursor: String(page + 1) } : {}
          };
        }
      })
    );
    if (ctx.lyricConverters && typeof ctx.lyricConverters.register === "function") {
      ctx.effects.add(
        ctx.lyricConverters.register(LYRIC_CONVERTER_ID, {
          async parse(request, op) {
            op.signal.throwIfAborted();
            const ref = request.track || {
              pluginId: ctx.plugin.id,
              providerId: PROVIDER_ID,
              kind: "track",
              id: "0",
              scope: "provider"
            };
            return convertRawYrcToDocument(String(request.text || ""), ref);
          },
          async export(request, op) {
            op.signal.throwIfAborted();
            const lines = request.document.lines.map((line) => {
              const endMs = line.endTimeMs ?? line.startTimeMs + 3e3;
              const durMs = Math.max(0, endMs - line.startTimeMs);
              if (line.words && line.words.length > 0) {
                const wordStr = line.words.map(
                  (w) => `(${w.startTimeMs},${Math.max(0, w.endTimeMs - w.startTimeMs)},0)${w.text}`
                ).join("");
                return `[${line.startTimeMs},${durMs}]${wordStr}`;
              }
              return `[${line.startTimeMs},${durMs}](${line.startTimeMs},${durMs},0)${line.text}`;
            });
            return {
              format: "yrc",
              text: lines.join("\n"),
              mime: "text/plain",
              extension: "yrc"
            };
          }
        })
      );
    }
    function registerAction(id, handler) {
      ctx.effects.add(ctx.actions.register(id, handler));
    }
    async function replaceAndPlayRefs(rawRefs, selectedRef, op) {
      const validIds = [
        ...new Set(
          rawRefs.filter((r) => r && r.providerId === PROVIDER_ID && r.kind === "track").map((r) => posInt(r.id)).filter((n) => n > 0)
        )
      ];
      if (!validIds.length) {
        throw new WyApiError("INVALID_INPUT", "没有可播放的网易云音乐歌曲");
      }
      await client.ensurePermission(PERMISSION_KEYS.PLAYER_CONTROL, op, true, {
        contextLabel: "播放选中歌曲",
        forceToast: true
      });
      const missingIds = validIds.filter((id) => !catalogApi.getCachedTrack(id));
      if (missingIds.length > 0) {
        await authManager.withAuth(op, false, (auth) => catalogApi.getSongsByIds(missingIds.slice(0, 100), auth, op, false)).catch(() => []);
      }
      const refMap = /* @__PURE__ */ new Map();
      for (const r of rawRefs) {
        const nid = posInt(r?.id);
        if (nid > 0 && !refMap.has(nid)) refMap.set(nid, r);
      }
      const entities = validIds.map((id) => {
        const cached = catalogApi.getCachedTrack(id);
        if (cached) return toMusicTrack(ctx.plugin.id, cached);
        const data = refMap.get(id)?.data || {};
        return {
          ref: {
            pluginId: ctx.plugin.id,
            providerId: PROVIDER_ID,
            kind: "track",
            id: String(id),
            scope: "provider"
          },
          title: String(data.title || id),
          playable: true,
          capabilities: ["music.resolve@1", "music.lyrics@1"],
          metadata: {
            artists: data.artistName ? [String(data.artistName)] : []
          }
        };
      });
      await radioController.stop(false, op);
      const selectedId = posInt(selectedRef?.id);
      const target = selectedId > 0 && entities.some((e) => posInt(e.ref.id) === selectedId) ? entities.find((e) => posInt(e.ref.id) === selectedId).ref : entities[0].ref;
      const call = { permissionKey: PERMISSION_KEYS.PLAYER_CONTROL, operation: op };
      await ctx.queue.replace(entities, call);
      await ctx.player.play(target, call);
      return { ok: true, count: entities.length };
    }
    registerAction("account.summary", async (_input, op) => {
      const active = await authManager.getActiveAccount(op);
      if (!active) return { signedIn: false, displayName: "网易云音乐账号" };
      return {
        signedIn: true,
        displayName: active.session.nickname,
        ...active.session.avatarUrl ? { avatarUrl: active.session.avatarUrl } : {},
        ...active.session.vipLevel !== "FREE" ? { badge: active.session.vipLevel } : {}
      };
    });
    registerAction("daily.eligible", async (input, op) => {
      if (input?.selectedSource !== PROVIDER_ID) return false;
      const active = await authManager.getActiveAccount(op);
      return Boolean(active);
    });
    registerAction("library.visible", async (_input, op) => {
      const active = await authManager.getActiveAccount(op);
      return Boolean(active);
    });
    registerAction("search.tips", (_input, op) => {
      return catalogApi.getSearchTips(String(_input?.query || _input?.keyword || ""), op);
    });
    registerAction("search.hot", (_input, op) => catalogApi.getHotSearch(op));
    registerAction("artwork.get", async (input, op) => {
      const song = input?.song || input?.songInfo || input || {};
      const picCandidates = [
        song?.al?.picUrl,
        song?.album?.picUrl,
        song?.img,
        song?.artworkUrl,
        song?.metadata?.artworkUrl,
        song?.pluginResource?.data?.artworkUrl,
        song?.picUrl
      ];
      for (const candidate of picCandidates) {
        const pic = String(candidate ?? "").trim();
        if (pic && /^https?:\/\//i.test(pic)) {
          return buildCoverUrl(pic, 800);
        }
      }
      const id = song?.id || song?.songmid || song?.ref?.id || song?.pluginResource?.id;
      if (!id) return "";
      return authManager.withAuth(op, false, (auth) => catalogApi.getArtworkUrl(id, auth, op, false));
    });
    registerAction("comments.hot", (input, op) => {
      const song = input?.song || input?.songInfo || input;
      const id = song?.id || song?.songmid || song?.ref?.id || song?.pluginResource?.id;
      return authManager.withAuth(
        op,
        false,
        (auth) => catalogApi.getSongComments(id, "hot", Number(input?.page) || 1, Number(input?.limit) || 20, auth, op)
      );
    });
    registerAction("comments.get", (input, op) => {
      const song = input?.song || input?.songInfo || input;
      const id = song?.id || song?.songmid || song?.ref?.id || song?.pluginResource?.id;
      return authManager.withAuth(
        op,
        false,
        (auth) => catalogApi.getSongComments(id, "new", Number(input?.page) || 1, Number(input?.limit) || 20, auth, op)
      );
    });
    registerAction("album.list", async (input, op) => {
      const song = input?.song || input?.songInfo || input;
      const albumId = song?.al?.id || song?.album?.id || song?.albumId || song?.ref?.data?.albumId;
      if (!albumId) return { items: [] };
      const detail = await authManager.withAuth(
        op,
        false,
        (auth) => catalogApi.getAlbumDetail(String(albumId), auth, op)
      );
      if (!detail) return { items: [] };
      return {
        album: detail.album,
        items: detail.tracks.map((info) => toMusicTrack(ctx.plugin.id, info))
      };
    });
    registerAction("playlist.parse", async (input, op) => {
      const id = await playlistApi.resolvePlaylistId(String(input?.url || input?.value || input?.id || ""), op);
      return { id, providerId: PROVIDER_ID };
    });
    registerAction(
      "render.library",
      defineNativeView(async (_input, op) => {
        const active = await authManager.getActiveAccount(op);
        if (!active) {
          return {
            type: "page",
            title: "我的网易云歌单",
            description: "登录网易云音乐账号后，在这里快速访问个人歌单与云盘。",
            actions: [{ label: "打开我的网易云", action: "hub.open", primary: true }],
            sections: []
          };
        }
        const playlists = await syncUserPlaylistsCached(op, false);
        const ownedEntities = playlists.filter((pl) => pl.owned).map((pl) => toPlaylistEntity(ctx.plugin.id, pl));
        const collectedEntities = playlists.filter((pl) => !pl.owned).map((pl) => toPlaylistEntity(ctx.plugin.id, pl));
        const sections = [];
        if (ownedEntities.length > 0) {
          sections.push({
            id: "wy-owned-playlists",
            title: `我喜欢与自建歌单 (${ownedEntities.length})`,
            layout: "grid",
            items: ownedEntities,
            onOpen: "playlist.open",
            itemActions: [{ label: "导入到本地", action: "playlist.import.card" }]
          });
        }
        if (collectedEntities.length > 0) {
          sections.push({
            id: "wy-collected-playlists",
            title: `收藏的歌单 (${collectedEntities.length})`,
            layout: "grid",
            items: collectedEntities,
            onOpen: "playlist.open",
            itemActions: [{ label: "导入到本地", action: "playlist.import.card" }]
          });
        }
        return {
          type: "page",
          title: "我的网易云歌单",
          description: `${active.session.nickname} · 共 ${playlists.length} 个歌单`,
          actions: [
            { label: "同步我喜欢到本地", action: "library.syncFavorites", primary: true },
            { label: "管理曲库与云盘", action: "hub.open", input: { tab: "library" } },
            { label: "刷新", action: "library.refresh" }
          ],
          sections
        };
      })
    );
    registerAction("recommend.state", async (_input, op) => {
      return await refreshDiscoverState(op, false);
    });
    registerAction("recommend.refresh", async (_input, op) => {
      return await refreshDiscoverState(op, true);
    });
    registerAction("recommend.newSongsArea", async (input, op) => {
      cachedNewSongsAreaId = Number(input?.areaId || 0);
      const songs = await recommendService.fetchNewSongs(cachedNewSongsAreaId, 24, op).catch(() => []);
      discoverState = {
        ...discoverState,
        newSongsAreaId: cachedNewSongsAreaId,
        newSongs: songs.map((t) => toSerializedHubTrack(ctx.plugin.id, t))
      };
      pushViewState("recommend", discoverState);
      return discoverState;
    });
    function buildPlaylistNavigationTarget(input) {
      const ref = input?.ref;
      const existingData = ref?.data || {};
      const id = String(ref?.id || input?.id || existingData.id || "").trim();
      if (!/^\d+$/.test(id)) throw new WyApiError("INVALID_INPUT", "歌单 ID 无效");
      const cachedPl = cachedUserPlaylists.find((p) => p.id === id);
      const cover = String(
        input?.cover || input?.artworkUrl || existingData.cover || existingData.artworkUrl || cachedPl?.artworkUrl || ""
      ).trim();
      const title = String(
        input?.title || input?.name || existingData.title || existingData.name || cachedPl?.name || ""
      ).trim();
      const author = String(input?.author || existingData.author || cachedPl?.author || "").trim();
      const description = String(
        input?.description || existingData.description || cachedPl?.description || ""
      ).trim();
      const trackCount = Number(
        input?.total ?? input?.trackCount ?? existingData.trackCount ?? existingData.total ?? cachedPl?.trackCount ?? 0
      ) || 0;
      const details = {
        ...title ? { title } : {},
        ...author ? { author } : {},
        ...cover ? { cover } : {},
        ...trackCount > 0 ? { total: trackCount } : {},
        ...description ? { description } : {}
      };
      const targetRef = {
        pluginId: ctx.plugin.id,
        providerId: PROVIDER_ID,
        kind: "playlist",
        id,
        ...ref?.connectionId ? { connectionId: ref.connectionId } : {},
        data: {
          ...existingData,
          id,
          ...title ? { name: title, title } : {},
          ...cover ? { artworkUrl: cover, cover } : {},
          ...author ? { author } : {},
          ...description ? { description } : {},
          ...trackCount > 0 ? { trackCount, total: trackCount } : {}
        }
      };
      return { id, targetRef, details };
    }
    registerAction("library.refresh", async (_input, op) => {
      playlistApi.clearCaches();
      await syncUserPlaylistsCached(op, true);
      void ctx.entries.invalidate().catch(() => {
      });
      await refreshHubState(op, { force: true }).catch(() => {
      });
      return null;
    });
    registerAction("library.syncFavorites", async (input, op) => {
      const res = await syncService.syncFavoritesToLocal(
        { removeStale: Boolean(input?.removeStale) },
        op
      );
      const fav = cachedUserPlaylists.find((p) => p.isFavorite);
      if (fav) playlistApi.invalidatePlaylist(fav.id);
      lastPlaylistsSyncAt = 0;
      const message = `同步完成：网易云红心 ${res.remoteTotal} 首，新增 ${res.addedToLocal} 首${res.removedFromLocal ? `，移除 ${res.removedFromLocal} 首` : ""}${res.skippedRemoval ? "（拉取不完整，已跳过移除保护本地数据）" : ""}`;
      void ctx.ui.toast({ level: "success", message }).catch(() => {
      });
      await refreshHubState(op, { force: true, lastSyncSummary: message }).catch(() => {
      });
      return { ...res, message };
    });
    registerAction("playlist.open", async (input) => {
      const { id, targetRef, details } = buildPlaylistNavigationTarget(input);
      const prewarmOp = systemOperation();
      void authManager.withAuth(prewarmOp, false, (auth) => playlistApi.prefetchPlaylistFirstPage(id, auth, prewarmOp)).catch(() => {
      });
      await ctx.ui.navigation.open({
        page: "playlist",
        ref: targetRef,
        ...details,
        details
      });
      return null;
    });
    registerAction("playlist.prefetch", async (input, op) => {
      const id = String(input?.ref?.id || input?.id || "").trim();
      if (!/^\d+$/.test(id)) return { ok: false };
      await authManager.withAuth(op, false, (auth) => playlistApi.prefetchPlaylistFirstPage(id, auth, op)).catch(() => {
      });
      return { ok: true };
    });
    registerAction("playlist.play", async (input, op) => {
      const id = String(input?.ref?.id || input?.id || "").trim();
      if (!/^\d+$/.test(id)) throw new WyApiError("INVALID_INPUT", "歌单 ID 无效");
      const page = await authManager.withAuth(
        op,
        false,
        (auth) => playlistApi.getPlaylistTracksPage(id, 1, auth, op, false, 100)
      );
      if (!page.tracks.length) throw new WyApiError("NOT_FOUND", "该歌单暂无可播放歌曲");
      const entities = page.tracks.map((info) => toMusicTrack(ctx.plugin.id, info));
      await radioController.stop(false, op);
      const call = { permissionKey: PERMISSION_KEYS.PLAYER_CONTROL, operation: op };
      await ctx.queue.replace(entities, call);
      await ctx.player.play(entities[0].ref, call);
      return { ok: true, count: entities.length };
    });
    const openImporter = async (input) => {
      const raw = String(input?.ref?.id || input?.id || "").trim();
      await ctx.ui.playlistImport.open({
        importerId: IMPORTER_ID,
        ...raw ? { initialValue: raw } : {},
        title: "导入网易云歌单"
      });
      return null;
    };
    registerAction("playlist.import", openImporter);
    registerAction("playlist.import.open", openImporter);
    registerAction("playlist.import.card", openImporter);
    registerAction("track.likeWy", async (input, op) => {
      const songId = posInt(input?.songId ?? input?.id);
      const liked = input?.liked !== false;
      await authManager.withAuth(
        op,
        true,
        (auth) => libraryApi.likeTrack(songId, liked, auth, op)
      );
      const fav = cachedUserPlaylists.find((p) => p.isFavorite);
      if (fav) playlistApi.invalidatePlaylist(fav.id);
      scheduleSilentPlaylistsRefresh(700);
      return {
        ok: true,
        liked,
        message: liked ? "已收藏到网易云「我喜欢的音乐」" : "已取消网易云红心收藏"
      };
    });
    registerAction("play", async (input, op) => {
      const refs = Array.isArray(input?.refs) ? input.refs : input?.ref ? [input.ref] : [];
      return replaceAndPlayRefs(refs, input?.ref, op);
    });
    registerAction("radio.start", async (input, op) => {
      const rawMode = String(input?.mode || "fm");
      const mode = rawMode === "intelligence" ? "intelligence" : rawMode === "current" ? "current" : "fm";
      const seedMid = typeof input?.seedMid === "string" && input.seedMid.trim() ? input.seedMid.trim() : void 0;
      const rawSongId = Number(input?.seedSongId);
      const seedSongId = Number.isSafeInteger(rawSongId) && rawSongId > 0 ? rawSongId : void 0;
      const seedTitle = typeof input?.seedTitle === "string" && input.seedTitle.trim() ? input.seedTitle.trim() : void 0;
      return radioController.start(
        mode,
        op,
        seedMid || seedSongId ? { mid: seedMid, songId: seedSongId, title: seedTitle } : void 0
      );
    });
    registerAction("radio.stop", async (input, op) => {
      const restore = input?.restore !== false && input?.restoreQueue !== false;
      const res = await radioController.stop(restore, op);
      void ctx.ui.toast({
        level: "info",
        message: res.restored ? "已退出电台漫游，原播放队列已还原" : "已退出电台漫游"
      }).catch(() => {
      });
      return res;
    });
    registerAction("radio.trash", async (_input, op) => {
      return await radioController.trashCurrent(op);
    });
    registerAction("radio.status", () => radioController.snapshot());
    registerAction("login.state", () => loginCustomState);
    registerAction("login.switchChannel", async (input, op) => {
      const ch = input?.channel === "cookie" ? "cookie" : "qr";
      if (ch === "cookie") {
        activeQrChallenge = null;
        publishLoginModalState({
          channel: "cookie",
          status: "waiting",
          message: "粘贴包含 MUSIC_U 的 Cookie 即可快捷登录"
        });
        return { ok: true, channel: "cookie" };
      }
      await initQrChallenge(op);
      return { ok: true, channel: "qr" };
    });
    registerAction("login.refreshQr", async (_input, op) => {
      await initQrChallenge(op);
      return { ok: true };
    });
    registerAction("login.submitCookie", async (input, op) => {
      await client.ensurePermission(PERMISSION_KEYS.CREDENTIAL, op, true, {
        contextLabel: "完成 Cookie 登录",
        forceToast: true
      });
      const parsed = parseCookieLoginInput(String(input?.cookie || ""));
      await client.ensureLoaded();
      const desktopCookieString = client.buildDesktopCookieString(parsed.cookieJar);
      const verified = await authManager.fetchProfile(
        { credential: null, rawCookie: desktopCookieString },
        op,
        "验证网易云账号登录状态"
      );
      pendingCookieCredential = authManager.stageLoginSession(verified, desktopCookieString);
      return {
        ok: true,
        nickname: verified.nickname,
        userId: verified.userId,
        vipLevel: verified.vipLevel
      };
    });
    registerAction("hub.open", async (input, op) => {
      openSeqCounter += 1;
      const tab = ["explore", "report", "library", "settings"].includes(String(input?.tab)) ? input.tab : hubState.activeTab;
      const pendingExploreTarget = input?.pendingExploreTarget ? {
        ...input.pendingExploreTarget,
        seq: ++explorePendingSeq
      } : void 0;
      hubState = {
        ...hubState,
        activeTab: tab,
        openSeq: openSeqCounter,
        ...pendingExploreTarget ? { pendingExploreTarget } : {}
      };
      pushViewState("hub", hubState);
      void ctx.ui.openView("hub").catch(() => {
      });
      void refreshHubState(op, { activeTab: tab }).catch(() => {
      });
      return null;
    });
    registerAction("hub.openCurrentTrack", async (_input, op) => {
      const canRead = await client.ensurePermission(PERMISSION_KEYS.PLAYER_READ, op, false);
      if (canRead) {
        const pState = await ctx.player.getState({ permissionKey: PERMISSION_KEYS.PLAYER_READ, operation: op }).catch(() => null);
        hubState = { ...hubState, currentPlaying: buildCurrentPlayingInfo(pState?.track) };
      }
      hubState = { ...hubState, activeTab: "explore", openSeq: ++openSeqCounter };
      pushViewState("hub", hubState);
      await ctx.ui.openView("hub");
      return null;
    });
    registerAction("hub.state", async (input, op) => {
      return await refreshHubState(op, {
        force: Boolean(input?.force),
        activeTab: input?.activeTab,
        ensureLibraryRead: Boolean(input?.ensureLibraryRead),
        resetExplore: Boolean(input?.resetExplore)
      });
    });
    registerAction("hub.poll", async (input, op) => {
      const tab = ["explore", "report", "library", "settings"].includes(String(input?.tab)) ? input.tab : hubState.activeTab;
      return await refreshHubState(op, { force: true, activeTab: tab });
    });
    registerAction("hub.refreshReport", async (_input, op) => {
      const report = await syncListeningReportCached(op, true);
      hubState = {
        ...hubState,
        ...report ? { listeningReport: report } : {},
        scrobbleStatus: listeningService.getScrobbleStatus(settings.syncListeningHistory)
      };
      pushViewState("hub", hubState);
      return report || null;
    });
    registerAction("hub.dailySignIn", async (_input, op) => {
      const res = await authManager.withAuth(op, true, (auth) => libraryApi.dailySignIn(auth, op));
      void refreshHubState(op, { force: true, activeTab: "report" }).catch(() => {
      });
      return res;
    });
    registerAction("hub.fetchPlaylistTracks", async (input, op) => {
      const id = String(input?.playlistId || input?.id || "").trim();
      const page = Math.max(1, Number(input?.page || 1) || 1);
      const force = Boolean(input?.force);
      const pageSize = Math.max(1, Math.min(200, Number(input?.pageSize) || 100));
      const res = await authManager.withAuth(
        op,
        false,
        (auth) => playlistApi.getPlaylistTracksPage(id, page, auth, op, force, pageSize)
      );
      return {
        playlist: res.playlist,
        tracks: res.tracks.map((t) => toSerializedHubTrack(ctx.plugin.id, t)),
        total: res.total,
        page: res.page,
        hasMore: res.hasMore
      };
    });
    registerAction("hub.fetchCloudTracks", async (input, op) => {
      const limit = Math.max(1, Math.min(100, Number(input?.limit) || 50));
      const offset = Math.max(0, Number(input?.offset) || 0);
      const res = await authManager.withAuth(
        op,
        true,
        (auth) => libraryApi.listCloudDrive(limit, offset, auth, op)
      );
      cachedCloudSummary = {
        count: res.count,
        sizeBytes: res.sizeBytes,
        maxSizeBytes: res.maxSizeBytes
      };
      const payload = {
        count: res.count,
        sizeBytes: res.sizeBytes,
        maxSizeBytes: res.maxSizeBytes,
        hasMore: res.hasMore,
        tracks: res.items.map((it) => toSerializedHubTrack(ctx.plugin.id, it.track))
      };
      return payload;
    });
    registerAction("hub.exploreArtist", async (input, op) => {
      const artistId = String(input?.singerMid || input?.artistId || input?.id || "").trim();
      const detail = await authManager.withAuth(
        op,
        false,
        (auth) => catalogApi.getArtistDetail(artistId, 30, auth, op)
      );
      if (!detail) throw new WyApiError("NOT_FOUND", "未找到对应歌手详情");
      hubState = {
        ...hubState,
        activeTab: "explore",
        artistDetail: {
          artist: detail.artist,
          topTracks: detail.topTracks.map((t) => toSerializedHubTrack(ctx.plugin.id, t)),
          albums: detail.albums
        },
        albumDetail: void 0
      };
      pushViewState("hub", hubState);
      return { ok: true };
    });
    registerAction("hub.fetchArtistDetail", async (input, op) => {
      const artistId = String(input?.singerMid || input?.artistId || input?.id || "").trim();
      const detail = await authManager.withAuth(
        op,
        false,
        (auth) => catalogApi.getArtistDetail(artistId, Number(input?.limit) || 30, auth, op)
      );
      if (!detail) throw new WyApiError("NOT_FOUND", "未找到对应歌手详情");
      return {
        artist: detail.artist,
        topTracks: detail.topTracks.map((t) => toSerializedHubTrack(ctx.plugin.id, t)),
        albums: detail.albums
      };
    });
    registerAction("hub.exploreAlbum", async (input, op) => {
      const albumId = String(input?.albumMid || input?.albumId || input?.id || "").trim();
      const detail = await authManager.withAuth(
        op,
        false,
        (auth) => catalogApi.getAlbumDetail(albumId, auth, op)
      );
      if (!detail) throw new WyApiError("NOT_FOUND", "未找到对应专辑详情");
      hubState = {
        ...hubState,
        activeTab: "explore",
        albumDetail: {
          album: detail.album,
          tracks: detail.tracks.map((t) => toSerializedHubTrack(ctx.plugin.id, t))
        }
      };
      pushViewState("hub", hubState);
      return { ok: true };
    });
    registerAction("hub.fetchAlbumDetail", async (input, op) => {
      const albumId = String(input?.albumMid || input?.albumId || input?.id || "").trim();
      const detail = await authManager.withAuth(
        op,
        false,
        (auth) => catalogApi.getAlbumDetail(albumId, auth, op)
      );
      if (!detail) throw new WyApiError("NOT_FOUND", "未找到对应专辑详情");
      return {
        album: detail.album,
        tracks: detail.tracks.map((t) => toSerializedHubTrack(ctx.plugin.id, t))
      };
    });
    registerAction("hub.searchArtistsAlbums", async (input, op) => {
      const q = String(input?.query || "").trim();
      if (!q) throw new WyApiError("INVALID_INPUT", "请输入歌手或专辑关键词");
      const res = await authManager.withAuth(
        op,
        false,
        (auth) => catalogApi.searchArtistsAndAlbums(q, auth, op)
      );
      hubState = {
        ...hubState,
        activeTab: "explore",
        artistDetail: void 0,
        albumDetail: void 0,
        searchResults: { keyword: q, artists: res.artists, albums: res.albums }
      };
      pushViewState("hub", hubState);
      return { ok: true, ...res };
    });
    registerAction("hub.playTracks", async (input, op) => {
      const refs = Array.isArray(input?.refs) ? input.refs : [];
      return replaceAndPlayRefs(refs, input?.selectedRef, op);
    });
    registerAction("hub.pullPlaylistToLocal", async (input, op) => {
      const id = String(input?.playlistId || "").trim();
      const name = String(input?.name || "").trim();
      const res = await syncService.pullPlaylistToCeru(id, name || void 0, op);
      if (res.cancelled) return { cancelled: true, message: "已取消导入目标选择" };
      const msg = `已同步「${res.playlistName}」到澜音歌单：新增 ${res.added} 首（跳过重复 ${res.skipped} 首）`;
      await refreshHubState(op, { lastSyncSummary: msg });
      return { ...res, message: msg };
    });
    registerAction("hub.pushLocalToWy", async (input, op) => {
      const localPlaylistId = String(input?.localPlaylistId || "").trim();
      const localLocation = input?.localLocation === "cloud" ? "cloud" : "local";
      const res = await syncService.pushCeruPlaylistToWy(
        { id: localPlaylistId, location: localLocation },
        {
          playlistId: input?.targetPlaylistId ? String(input.targetPlaylistId) : void 0,
          name: input?.targetName ? String(input.targetName) : void 0,
          createNewName: input?.createNewName ? String(input.createNewName) : void 0
        },
        op
      );
      const msg = `已推送 ${res.pushedCount} 首网易云曲目至「${res.targetName}」${res.skippedNonWy ? `（跳过 ${res.skippedNonWy} 首非 wy 曲目）` : ""}`;
      await refreshHubState(op, { force: true, lastSyncSummary: msg });
      return { ...res, message: msg };
    });
    registerAction("hub.createWyPlaylist", async (input, op) => {
      const name = String(input?.name || "").trim();
      const privacy = Boolean(input?.privacy);
      const created = await authManager.withAuth(
        op,
        true,
        (auth) => libraryApi.createPlaylist(name, privacy, auth, op)
      );
      await refreshHubState(op, { force: true, lastSyncSummary: `已创建歌单「${created.name}」` });
      return { ...created, message: `已创建歌单「${created.name}」` };
    });
    registerAction("hub.deleteWyPlaylist", async (input, op) => {
      const id = String(input?.playlistId || input?.id || "").trim();
      const name = String(input?.name || "该歌单").trim();
      await authManager.withAuth(op, true, (auth) => libraryApi.deletePlaylist(id, auth, op));
      playlistApi.invalidatePlaylist(id);
      await refreshHubState(op, { force: true, lastSyncSummary: `已删除歌单「${name}」` });
      return { ok: true, message: `已删除歌单「${name}」` };
    });
    registerAction("hub.subscribePlaylist", async (input, op) => {
      const id = String(input?.playlistId || input?.id || "").trim();
      const subscribe = input?.subscribe !== false;
      await authManager.withAuth(
        op,
        true,
        (auth) => libraryApi.subscribePlaylist(id, subscribe, auth, op)
      );
      await refreshHubState(op, { force: true });
      return { ok: true, message: subscribe ? "已收藏该歌单" : "已取消收藏该歌单" };
    });
    registerAction("hub.updateSettings", async (input) => {
      if (input && typeof input === "object") {
        const next = { ...settings };
        for (const k of Object.keys(DEFAULT_SETTINGS)) {
          if (typeof input[k] === "boolean") next[k] = input[k];
        }
        settings = next;
        await ctx.storage.set(STORAGE_SETTINGS_KEY, settings).catch(() => {
        });
      }
      hubState = {
        ...hubState,
        settings: { ...settings },
        scrobbleStatus: listeningService.getScrobbleStatus(settings.syncListeningHistory)
      };
      pushViewState("hub", hubState);
      publishSettingsViewState();
      return { ok: true, settings: { ...settings } };
    });
    registerAction("settings.state", () => {
      const payload = {
        settings: { ...settings },
        scrobbleStatus: listeningService.getScrobbleStatus(settings.syncListeningHistory)
      };
      pushViewState("settings", payload);
      return payload;
    });
    registerAction("ui.toast", async (input) => {
      const message = String(input?.message || "").trim();
      if (!message) return null;
      const rawLevel = String(input?.level || "info");
      const level = ["info", "success", "warning", "error"].includes(rawLevel) ? rawLevel : "info";
      await ctx.ui.toast({ level, message }).catch(() => {
      });
      return null;
    });
    if (ctx.aiTools?.register) {
      const regAi = (id, fn) => {
        ctx.effects.add(ctx.aiTools.register(id, fn));
      };
      regAi("ai.daily", async (input, op) => {
        const section = String(input?.section || "all");
        const limit = Math.max(1, Math.min(30, Number(input?.limit) || 10));
        const state = await refreshDiscoverState(op, false);
        return {
          providerId: PROVIDER_ID,
          signedIn: state.signedIn,
          ...section === "all" || section === "daily" ? { daily: state.dailyTracks.slice(0, limit) } : {},
          ...section === "all" || section === "playlists" ? { playlists: state.playlists.slice(0, limit) } : {},
          ...section === "all" || section === "new" ? { newSongs: state.newSongs.slice(0, limit) } : {},
          ...section === "all" || section === "hot" ? { hot: state.hotKeywords.slice(0, limit) } : {}
        };
      });
      regAi("ai.radio", async (input, op) => {
        const action = String(input?.action || "start");
        if (action === "status") return radioController.snapshot();
        if (action === "trash") return await radioController.trashCurrent(op);
        if (action === "stop") {
          return await radioController.stop(true, op);
        }
        const mode = input?.mode === "intelligence" ? "intelligence" : input?.mode === "current" ? "current" : "fm";
        return await radioController.start(mode, op);
      });
      regAi("ai.artist", async (input, op) => {
        const keyword = String(input?.keyword || "").trim();
        const limit = Math.max(1, Math.min(30, Number(input?.limit) || 10));
        let targetId = /^\d+$/.test(keyword) ? keyword : "";
        if (!targetId) {
          const res = await authManager.withAuth(
            op,
            false,
            (auth) => catalogApi.searchArtistsAndAlbums(keyword, auth, op)
          );
          targetId = res.artists[0]?.id || "";
        }
        if (!targetId) return { found: false, keyword };
        const detail = await authManager.withAuth(
          op,
          false,
          (auth) => catalogApi.getArtistDetail(targetId, limit, auth, op)
        );
        if (!detail) return { found: false, keyword };
        return {
          found: true,
          artist: detail.artist,
          topTracks: detail.topTracks.slice(0, limit).map((t) => ({
            songId: t.songId,
            title: t.title,
            artist: t.artists.map((a) => a.name).join(" / "),
            album: t.albumTitle
          })),
          albums: detail.albums.slice(0, 10)
        };
      });
      regAi("ai.syncLikes", async (input, op) => {
        return await syncService.syncFavoritesToLocal(
          { removeStale: Boolean(input?.removeStale) },
          op
        );
      });
      regAi("ai.listeningReport", async (input, op) => {
        const limit = Math.max(1, Math.min(30, Number(input?.limit) || 10));
        const report = await syncListeningReportCached(op, false);
        if (!report) return { signedIn: false };
        return {
          signedIn: true,
          level: report.level,
          listenSongs: report.listenSongs,
          createDays: report.createDays,
          topArtistName: report.topArtistName || "",
          weekTracks: report.weekTracks.slice(0, limit).map((t) => ({
            title: t.title,
            artist: t.artist,
            score: t.score
          })),
          recentTracks: report.recentTracks.slice(0, limit).map((t) => ({
            title: t.title,
            artist: t.artist
          }))
        };
      });
      regAi("ai.cloud", async (input, op) => {
        const limit = Math.max(1, Math.min(50, Number(input?.limit) || 20));
        const cloud = await authManager.withAuth(
          op,
          true,
          (auth) => libraryApi.listCloudDrive(limit, 0, auth, op)
        );
        return {
          count: cloud.count,
          sizeBytes: cloud.sizeBytes,
          maxSizeBytes: cloud.maxSizeBytes,
          tracks: cloud.items.map((it) => ({
            songId: it.songId,
            title: it.track.title,
            artist: it.track.artists.map((a) => a.name).join(" / "),
            bitrate: it.bitrate
          }))
        };
      });
    }
    void allowedQualitiesForTier("FREE");
    ctx.effects.add(() => {
      if (silentRefreshTimer) {
        clearTimeout(silentRefreshTimer);
        silentRefreshTimer = null;
      }
      if (liveSession) {
        void flushPlaybackEnd(liveSession);
        liveSession = null;
      }
      void radioController.stop(false).catch(() => {
      });
    });
  });
  return __toCommonJS(index_exports);
})();

if (typeof __ceru_entry.default !== "function") throw new Error("Entry must default-export a function");
return __ceru_entry.default(ctx);
};

// Visible plugin surface: login
const ViewLoginSurface = /* @ceru-self-contained */ function ViewLoginSurface(__ceruDeps){
const _defineComponent3 = __ceruDeps.vue["defineComponent"];
const _unref2 = __ceruDeps.vue["unref"];
const _createVNode = __ceruDeps.vue["createVNode"];
const _createElementVNode2 = __ceruDeps.vue["createElementVNode"];
const _openBlock3 = __ceruDeps.vue["openBlock"];
const _createElementBlock3 = __ceruDeps.vue["createElementBlock"];
const _createCommentVNode3 = __ceruDeps.vue["createCommentVNode"];
const _toDisplayString2 = __ceruDeps.vue["toDisplayString"];
const _createBlock2 = __ceruDeps.vue["createBlock"];
const _withCtx = __ceruDeps.vue["withCtx"];
const _Transition = __ceruDeps.vue["Transition"];
const _normalizeClass3 = __ceruDeps.vue["normalizeClass"];
const _vModelText = __ceruDeps.vue["vModelText"];
const _withDirectives = __ceruDeps.vue["withDirectives"];
const _createTextVNode = __ceruDeps.vue["createTextVNode"];
const computed = __ceruDeps.vue["computed"];
const onMounted2 = __ceruDeps.vue["onMounted"];
const ref2 = __ceruDeps.vue["ref"];
const watch2 = __ceruDeps.vue["watch"];
const useAction = __ceruDeps.sdk["useAction"];
const useView = __ceruDeps.sdk["useView"];
const useViewState = __ceruDeps.sdk["useViewState"];
const h2 = __ceruDeps.vue["h"];
const h = __ceruDeps.vue["h"];
const _defineComponent = __ceruDeps.vue["defineComponent"];
const _unref = __ceruDeps.vue["unref"];
const _openBlock = __ceruDeps.vue["openBlock"];
const _createBlock = __ceruDeps.vue["createBlock"];
const _createCommentVNode = __ceruDeps.vue["createCommentVNode"];
const _renderSlot = __ceruDeps.vue["renderSlot"];
const _normalizeClass = __ceruDeps.vue["normalizeClass"];
const _createElementBlock = __ceruDeps.vue["createElementBlock"];
const _defineComponent2 = __ceruDeps.vue["defineComponent"];
const _normalizeClass2 = __ceruDeps.vue["normalizeClass"];
const _normalizeStyle = __ceruDeps.vue["normalizeStyle"];
const _openBlock2 = __ceruDeps.vue["openBlock"];
const _createElementBlock2 = __ceruDeps.vue["createElementBlock"];
const _createCommentVNode2 = __ceruDeps.vue["createCommentVNode"];
const _renderList = __ceruDeps.vue["renderList"];
const _Fragment = __ceruDeps.vue["Fragment"];
const _toDisplayString = __ceruDeps.vue["toDisplayString"];
const _createElementVNode = __ceruDeps.vue["createElementVNode"];
const nextTick = __ceruDeps.vue["nextTick"];
const onBeforeUnmount = __ceruDeps.vue["onBeforeUnmount"];
const onMounted = __ceruDeps.vue["onMounted"];
const ref = __ceruDeps.vue["ref"];
const watch = __ceruDeps.vue["watch"];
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
var require_can_promise = __commonJS({
  "node_modules/qrcode/lib/can-promise.js"(exports, module) {
    module.exports = function() {
      return typeof Promise === "function" && Promise.prototype && Promise.prototype.then;
    };
  }
});
var require_utils = __commonJS({
  "node_modules/qrcode/lib/core/utils.js"(exports) {
    var toSJISFunction;
    var CODEWORDS_COUNT = [
      0,
      // Not used
      26,
      44,
      70,
      100,
      134,
      172,
      196,
      242,
      292,
      346,
      404,
      466,
      532,
      581,
      655,
      733,
      815,
      901,
      991,
      1085,
      1156,
      1258,
      1364,
      1474,
      1588,
      1706,
      1828,
      1921,
      2051,
      2185,
      2323,
      2465,
      2611,
      2761,
      2876,
      3034,
      3196,
      3362,
      3532,
      3706
    ];
    exports.getSymbolSize = function getSymbolSize(version) {
      if (!version) throw new Error('"version" cannot be null or undefined');
      if (version < 1 || version > 40) throw new Error('"version" should be in range from 1 to 40');
      return version * 4 + 17;
    };
    exports.getSymbolTotalCodewords = function getSymbolTotalCodewords(version) {
      return CODEWORDS_COUNT[version];
    };
    exports.getBCHDigit = function(data) {
      let digit = 0;
      while (data !== 0) {
        digit++;
        data >>>= 1;
      }
      return digit;
    };
    exports.setToSJISFunction = function setToSJISFunction(f) {
      if (typeof f !== "function") {
        throw new Error('"toSJISFunc" is not a valid function.');
      }
      toSJISFunction = f;
    };
    exports.isKanjiModeEnabled = function() {
      return typeof toSJISFunction !== "undefined";
    };
    exports.toSJIS = function toSJIS(kanji) {
      return toSJISFunction(kanji);
    };
  }
});
var require_error_correction_level = __commonJS({
  "node_modules/qrcode/lib/core/error-correction-level.js"(exports) {
    exports.L = { bit: 1 };
    exports.M = { bit: 0 };
    exports.Q = { bit: 3 };
    exports.H = { bit: 2 };
    function fromString(string) {
      if (typeof string !== "string") {
        throw new Error("Param is not a string");
      }
      const lcStr = string.toLowerCase();
      switch (lcStr) {
        case "l":
        case "low":
          return exports.L;
        case "m":
        case "medium":
          return exports.M;
        case "q":
        case "quartile":
          return exports.Q;
        case "h":
        case "high":
          return exports.H;
        default:
          throw new Error("Unknown EC Level: " + string);
      }
    }
    exports.isValid = function isValid(level) {
      return level && typeof level.bit !== "undefined" && level.bit >= 0 && level.bit < 4;
    };
    exports.from = function from(value, defaultValue) {
      if (exports.isValid(value)) {
        return value;
      }
      try {
        return fromString(value);
      } catch (e) {
        return defaultValue;
      }
    };
  }
});
var require_bit_buffer = __commonJS({
  "node_modules/qrcode/lib/core/bit-buffer.js"(exports, module) {
    function BitBuffer() {
      this.buffer = [];
      this.length = 0;
    }
    BitBuffer.prototype = {
      get: function(index) {
        const bufIndex = Math.floor(index / 8);
        return (this.buffer[bufIndex] >>> 7 - index % 8 & 1) === 1;
      },
      put: function(num, length) {
        for (let i = 0; i < length; i++) {
          this.putBit((num >>> length - i - 1 & 1) === 1);
        }
      },
      getLengthInBits: function() {
        return this.length;
      },
      putBit: function(bit) {
        const bufIndex = Math.floor(this.length / 8);
        if (this.buffer.length <= bufIndex) {
          this.buffer.push(0);
        }
        if (bit) {
          this.buffer[bufIndex] |= 128 >>> this.length % 8;
        }
        this.length++;
      }
    };
    module.exports = BitBuffer;
  }
});
var require_bit_matrix = __commonJS({
  "node_modules/qrcode/lib/core/bit-matrix.js"(exports, module) {
    function BitMatrix(size) {
      if (!size || size < 1) {
        throw new Error("BitMatrix size must be defined and greater than 0");
      }
      this.size = size;
      this.data = new Uint8Array(size * size);
      this.reservedBit = new Uint8Array(size * size);
    }
    BitMatrix.prototype.set = function(row, col, value, reserved) {
      const index = row * this.size + col;
      this.data[index] = value;
      if (reserved) this.reservedBit[index] = true;
    };
    BitMatrix.prototype.get = function(row, col) {
      return this.data[row * this.size + col];
    };
    BitMatrix.prototype.xor = function(row, col, value) {
      this.data[row * this.size + col] ^= value;
    };
    BitMatrix.prototype.isReserved = function(row, col) {
      return this.reservedBit[row * this.size + col];
    };
    module.exports = BitMatrix;
  }
});
var require_alignment_pattern = __commonJS({
  "node_modules/qrcode/lib/core/alignment-pattern.js"(exports) {
    var getSymbolSize = require_utils().getSymbolSize;
    exports.getRowColCoords = function getRowColCoords(version) {
      if (version === 1) return [];
      const posCount = Math.floor(version / 7) + 2;
      const size = getSymbolSize(version);
      const intervals = size === 145 ? 26 : Math.ceil((size - 13) / (2 * posCount - 2)) * 2;
      const positions = [size - 7];
      for (let i = 1; i < posCount - 1; i++) {
        positions[i] = positions[i - 1] - intervals;
      }
      positions.push(6);
      return positions.reverse();
    };
    exports.getPositions = function getPositions(version) {
      const coords = [];
      const pos = exports.getRowColCoords(version);
      const posLength = pos.length;
      for (let i = 0; i < posLength; i++) {
        for (let j = 0; j < posLength; j++) {
          if (i === 0 && j === 0 || // top-left
          i === 0 && j === posLength - 1 || // bottom-left
          i === posLength - 1 && j === 0) {
            continue;
          }
          coords.push([pos[i], pos[j]]);
        }
      }
      return coords;
    };
  }
});
var require_finder_pattern = __commonJS({
  "node_modules/qrcode/lib/core/finder-pattern.js"(exports) {
    var getSymbolSize = require_utils().getSymbolSize;
    var FINDER_PATTERN_SIZE = 7;
    exports.getPositions = function getPositions(version) {
      const size = getSymbolSize(version);
      return [
        // top-left
        [0, 0],
        // top-right
        [size - FINDER_PATTERN_SIZE, 0],
        // bottom-left
        [0, size - FINDER_PATTERN_SIZE]
      ];
    };
  }
});
var require_mask_pattern = __commonJS({
  "node_modules/qrcode/lib/core/mask-pattern.js"(exports) {
    exports.Patterns = {
      PATTERN000: 0,
      PATTERN001: 1,
      PATTERN010: 2,
      PATTERN011: 3,
      PATTERN100: 4,
      PATTERN101: 5,
      PATTERN110: 6,
      PATTERN111: 7
    };
    var PenaltyScores = {
      N1: 3,
      N2: 3,
      N3: 40,
      N4: 10
    };
    exports.isValid = function isValid(mask) {
      return mask != null && mask !== "" && !isNaN(mask) && mask >= 0 && mask <= 7;
    };
    exports.from = function from(value) {
      return exports.isValid(value) ? parseInt(value, 10) : void 0;
    };
    exports.getPenaltyN1 = function getPenaltyN1(data) {
      const size = data.size;
      let points = 0;
      let sameCountCol = 0;
      let sameCountRow = 0;
      let lastCol = null;
      let lastRow = null;
      for (let row = 0; row < size; row++) {
        sameCountCol = sameCountRow = 0;
        lastCol = lastRow = null;
        for (let col = 0; col < size; col++) {
          let module2 = data.get(row, col);
          if (module2 === lastCol) {
            sameCountCol++;
          } else {
            if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
            lastCol = module2;
            sameCountCol = 1;
          }
          module2 = data.get(col, row);
          if (module2 === lastRow) {
            sameCountRow++;
          } else {
            if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
            lastRow = module2;
            sameCountRow = 1;
          }
        }
        if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
        if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
      }
      return points;
    };
    exports.getPenaltyN2 = function getPenaltyN2(data) {
      const size = data.size;
      let points = 0;
      for (let row = 0; row < size - 1; row++) {
        for (let col = 0; col < size - 1; col++) {
          const last = data.get(row, col) + data.get(row, col + 1) + data.get(row + 1, col) + data.get(row + 1, col + 1);
          if (last === 4 || last === 0) points++;
        }
      }
      return points * PenaltyScores.N2;
    };
    exports.getPenaltyN3 = function getPenaltyN3(data) {
      const size = data.size;
      let points = 0;
      let bitsCol = 0;
      let bitsRow = 0;
      for (let row = 0; row < size; row++) {
        bitsCol = bitsRow = 0;
        for (let col = 0; col < size; col++) {
          bitsCol = bitsCol << 1 & 2047 | data.get(row, col);
          if (col >= 10 && (bitsCol === 1488 || bitsCol === 93)) points++;
          bitsRow = bitsRow << 1 & 2047 | data.get(col, row);
          if (col >= 10 && (bitsRow === 1488 || bitsRow === 93)) points++;
        }
      }
      return points * PenaltyScores.N3;
    };
    exports.getPenaltyN4 = function getPenaltyN4(data) {
      let darkCount = 0;
      const modulesCount = data.data.length;
      for (let i = 0; i < modulesCount; i++) darkCount += data.data[i];
      const k = Math.abs(Math.ceil(darkCount * 100 / modulesCount / 5) - 10);
      return k * PenaltyScores.N4;
    };
    function getMaskAt(maskPattern, i, j) {
      switch (maskPattern) {
        case exports.Patterns.PATTERN000:
          return (i + j) % 2 === 0;
        case exports.Patterns.PATTERN001:
          return i % 2 === 0;
        case exports.Patterns.PATTERN010:
          return j % 3 === 0;
        case exports.Patterns.PATTERN011:
          return (i + j) % 3 === 0;
        case exports.Patterns.PATTERN100:
          return (Math.floor(i / 2) + Math.floor(j / 3)) % 2 === 0;
        case exports.Patterns.PATTERN101:
          return i * j % 2 + i * j % 3 === 0;
        case exports.Patterns.PATTERN110:
          return (i * j % 2 + i * j % 3) % 2 === 0;
        case exports.Patterns.PATTERN111:
          return (i * j % 3 + (i + j) % 2) % 2 === 0;
        default:
          throw new Error("bad maskPattern:" + maskPattern);
      }
    }
    exports.applyMask = function applyMask(pattern, data) {
      const size = data.size;
      for (let col = 0; col < size; col++) {
        for (let row = 0; row < size; row++) {
          if (data.isReserved(row, col)) continue;
          data.xor(row, col, getMaskAt(pattern, row, col));
        }
      }
    };
    exports.getBestMask = function getBestMask(data, setupFormatFunc) {
      const numPatterns = Object.keys(exports.Patterns).length;
      let bestPattern = 0;
      let lowerPenalty = Infinity;
      for (let p = 0; p < numPatterns; p++) {
        setupFormatFunc(p);
        exports.applyMask(p, data);
        const penalty = exports.getPenaltyN1(data) + exports.getPenaltyN2(data) + exports.getPenaltyN3(data) + exports.getPenaltyN4(data);
        exports.applyMask(p, data);
        if (penalty < lowerPenalty) {
          lowerPenalty = penalty;
          bestPattern = p;
        }
      }
      return bestPattern;
    };
  }
});
var require_error_correction_code = __commonJS({
  "node_modules/qrcode/lib/core/error-correction-code.js"(exports) {
    var ECLevel = require_error_correction_level();
    var EC_BLOCKS_TABLE = [
      // L  M  Q  H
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
      2,
      2,
      1,
      2,
      2,
      4,
      1,
      2,
      4,
      4,
      2,
      4,
      4,
      4,
      2,
      4,
      6,
      5,
      2,
      4,
      6,
      6,
      2,
      5,
      8,
      8,
      4,
      5,
      8,
      8,
      4,
      5,
      8,
      11,
      4,
      8,
      10,
      11,
      4,
      9,
      12,
      16,
      4,
      9,
      16,
      16,
      6,
      10,
      12,
      18,
      6,
      10,
      17,
      16,
      6,
      11,
      16,
      19,
      6,
      13,
      18,
      21,
      7,
      14,
      21,
      25,
      8,
      16,
      20,
      25,
      8,
      17,
      23,
      25,
      9,
      17,
      23,
      34,
      9,
      18,
      25,
      30,
      10,
      20,
      27,
      32,
      12,
      21,
      29,
      35,
      12,
      23,
      34,
      37,
      12,
      25,
      34,
      40,
      13,
      26,
      35,
      42,
      14,
      28,
      38,
      45,
      15,
      29,
      40,
      48,
      16,
      31,
      43,
      51,
      17,
      33,
      45,
      54,
      18,
      35,
      48,
      57,
      19,
      37,
      51,
      60,
      19,
      38,
      53,
      63,
      20,
      40,
      56,
      66,
      21,
      43,
      59,
      70,
      22,
      45,
      62,
      74,
      24,
      47,
      65,
      77,
      25,
      49,
      68,
      81
    ];
    var EC_CODEWORDS_TABLE = [
      // L  M  Q  H
      7,
      10,
      13,
      17,
      10,
      16,
      22,
      28,
      15,
      26,
      36,
      44,
      20,
      36,
      52,
      64,
      26,
      48,
      72,
      88,
      36,
      64,
      96,
      112,
      40,
      72,
      108,
      130,
      48,
      88,
      132,
      156,
      60,
      110,
      160,
      192,
      72,
      130,
      192,
      224,
      80,
      150,
      224,
      264,
      96,
      176,
      260,
      308,
      104,
      198,
      288,
      352,
      120,
      216,
      320,
      384,
      132,
      240,
      360,
      432,
      144,
      280,
      408,
      480,
      168,
      308,
      448,
      532,
      180,
      338,
      504,
      588,
      196,
      364,
      546,
      650,
      224,
      416,
      600,
      700,
      224,
      442,
      644,
      750,
      252,
      476,
      690,
      816,
      270,
      504,
      750,
      900,
      300,
      560,
      810,
      960,
      312,
      588,
      870,
      1050,
      336,
      644,
      952,
      1110,
      360,
      700,
      1020,
      1200,
      390,
      728,
      1050,
      1260,
      420,
      784,
      1140,
      1350,
      450,
      812,
      1200,
      1440,
      480,
      868,
      1290,
      1530,
      510,
      924,
      1350,
      1620,
      540,
      980,
      1440,
      1710,
      570,
      1036,
      1530,
      1800,
      570,
      1064,
      1590,
      1890,
      600,
      1120,
      1680,
      1980,
      630,
      1204,
      1770,
      2100,
      660,
      1260,
      1860,
      2220,
      720,
      1316,
      1950,
      2310,
      750,
      1372,
      2040,
      2430
    ];
    exports.getBlocksCount = function getBlocksCount(version, errorCorrectionLevel) {
      switch (errorCorrectionLevel) {
        case ECLevel.L:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 0];
        case ECLevel.M:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 1];
        case ECLevel.Q:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 2];
        case ECLevel.H:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 3];
        default:
          return void 0;
      }
    };
    exports.getTotalCodewordsCount = function getTotalCodewordsCount(version, errorCorrectionLevel) {
      switch (errorCorrectionLevel) {
        case ECLevel.L:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 0];
        case ECLevel.M:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 1];
        case ECLevel.Q:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 2];
        case ECLevel.H:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 3];
        default:
          return void 0;
      }
    };
  }
});
var require_galois_field = __commonJS({
  "node_modules/qrcode/lib/core/galois-field.js"(exports) {
    var EXP_TABLE = new Uint8Array(512);
    var LOG_TABLE = new Uint8Array(256);
    (function initTables() {
      let x = 1;
      for (let i = 0; i < 255; i++) {
        EXP_TABLE[i] = x;
        LOG_TABLE[x] = i;
        x <<= 1;
        if (x & 256) {
          x ^= 285;
        }
      }
      for (let i = 255; i < 512; i++) {
        EXP_TABLE[i] = EXP_TABLE[i - 255];
      }
    })();
    exports.log = function log(n) {
      if (n < 1) throw new Error("log(" + n + ")");
      return LOG_TABLE[n];
    };
    exports.exp = function exp(n) {
      return EXP_TABLE[n];
    };
    exports.mul = function mul(x, y) {
      if (x === 0 || y === 0) return 0;
      return EXP_TABLE[LOG_TABLE[x] + LOG_TABLE[y]];
    };
  }
});
var require_polynomial = __commonJS({
  "node_modules/qrcode/lib/core/polynomial.js"(exports) {
    var GF = require_galois_field();
    exports.mul = function mul(p1, p2) {
      const coeff = new Uint8Array(p1.length + p2.length - 1);
      for (let i = 0; i < p1.length; i++) {
        for (let j = 0; j < p2.length; j++) {
          coeff[i + j] ^= GF.mul(p1[i], p2[j]);
        }
      }
      return coeff;
    };
    exports.mod = function mod(divident, divisor) {
      let result = new Uint8Array(divident);
      while (result.length - divisor.length >= 0) {
        const coeff = result[0];
        for (let i = 0; i < divisor.length; i++) {
          result[i] ^= GF.mul(divisor[i], coeff);
        }
        let offset = 0;
        while (offset < result.length && result[offset] === 0) offset++;
        result = result.slice(offset);
      }
      return result;
    };
    exports.generateECPolynomial = function generateECPolynomial(degree) {
      let poly = new Uint8Array([1]);
      for (let i = 0; i < degree; i++) {
        poly = exports.mul(poly, new Uint8Array([1, GF.exp(i)]));
      }
      return poly;
    };
  }
});
var require_reed_solomon_encoder = __commonJS({
  "node_modules/qrcode/lib/core/reed-solomon-encoder.js"(exports, module) {
    var Polynomial = require_polynomial();
    function ReedSolomonEncoder(degree) {
      this.genPoly = void 0;
      this.degree = degree;
      if (this.degree) this.initialize(this.degree);
    }
    ReedSolomonEncoder.prototype.initialize = function initialize(degree) {
      this.degree = degree;
      this.genPoly = Polynomial.generateECPolynomial(this.degree);
    };
    ReedSolomonEncoder.prototype.encode = function encode(data) {
      if (!this.genPoly) {
        throw new Error("Encoder not initialized");
      }
      const paddedData = new Uint8Array(data.length + this.degree);
      paddedData.set(data);
      const remainder = Polynomial.mod(paddedData, this.genPoly);
      const start = this.degree - remainder.length;
      if (start > 0) {
        const buff = new Uint8Array(this.degree);
        buff.set(remainder, start);
        return buff;
      }
      return remainder;
    };
    module.exports = ReedSolomonEncoder;
  }
});
var require_version_check = __commonJS({
  "node_modules/qrcode/lib/core/version-check.js"(exports) {
    exports.isValid = function isValid(version) {
      return !isNaN(version) && version >= 1 && version <= 40;
    };
  }
});
var require_regex = __commonJS({
  "node_modules/qrcode/lib/core/regex.js"(exports) {
    var numeric = "[0-9]+";
    var alphanumeric = "[A-Z $%*+\\-./:]+";
    var kanji = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
    kanji = kanji.replace(/u/g, "\\u");
    var byte = "(?:(?![A-Z0-9 $%*+\\-./:]|" + kanji + ")(?:.|[\r\n]))+";
    exports.KANJI = new RegExp(kanji, "g");
    exports.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
    exports.BYTE = new RegExp(byte, "g");
    exports.NUMERIC = new RegExp(numeric, "g");
    exports.ALPHANUMERIC = new RegExp(alphanumeric, "g");
    var TEST_KANJI = new RegExp("^" + kanji + "$");
    var TEST_NUMERIC = new RegExp("^" + numeric + "$");
    var TEST_ALPHANUMERIC = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
    exports.testKanji = function testKanji(str) {
      return TEST_KANJI.test(str);
    };
    exports.testNumeric = function testNumeric(str) {
      return TEST_NUMERIC.test(str);
    };
    exports.testAlphanumeric = function testAlphanumeric(str) {
      return TEST_ALPHANUMERIC.test(str);
    };
  }
});
var require_mode = __commonJS({
  "node_modules/qrcode/lib/core/mode.js"(exports) {
    var VersionCheck = require_version_check();
    var Regex = require_regex();
    exports.NUMERIC = {
      id: "Numeric",
      bit: 1 << 0,
      ccBits: [10, 12, 14]
    };
    exports.ALPHANUMERIC = {
      id: "Alphanumeric",
      bit: 1 << 1,
      ccBits: [9, 11, 13]
    };
    exports.BYTE = {
      id: "Byte",
      bit: 1 << 2,
      ccBits: [8, 16, 16]
    };
    exports.KANJI = {
      id: "Kanji",
      bit: 1 << 3,
      ccBits: [8, 10, 12]
    };
    exports.MIXED = {
      bit: -1
    };
    exports.getCharCountIndicator = function getCharCountIndicator(mode, version) {
      if (!mode.ccBits) throw new Error("Invalid mode: " + mode);
      if (!VersionCheck.isValid(version)) {
        throw new Error("Invalid version: " + version);
      }
      if (version >= 1 && version < 10) return mode.ccBits[0];
      else if (version < 27) return mode.ccBits[1];
      return mode.ccBits[2];
    };
    exports.getBestModeForData = function getBestModeForData(dataStr) {
      if (Regex.testNumeric(dataStr)) return exports.NUMERIC;
      else if (Regex.testAlphanumeric(dataStr)) return exports.ALPHANUMERIC;
      else if (Regex.testKanji(dataStr)) return exports.KANJI;
      else return exports.BYTE;
    };
    exports.toString = function toString(mode) {
      if (mode && mode.id) return mode.id;
      throw new Error("Invalid mode");
    };
    exports.isValid = function isValid(mode) {
      return mode && mode.bit && mode.ccBits;
    };
    function fromString(string) {
      if (typeof string !== "string") {
        throw new Error("Param is not a string");
      }
      const lcStr = string.toLowerCase();
      switch (lcStr) {
        case "numeric":
          return exports.NUMERIC;
        case "alphanumeric":
          return exports.ALPHANUMERIC;
        case "kanji":
          return exports.KANJI;
        case "byte":
          return exports.BYTE;
        default:
          throw new Error("Unknown mode: " + string);
      }
    }
    exports.from = function from(value, defaultValue) {
      if (exports.isValid(value)) {
        return value;
      }
      try {
        return fromString(value);
      } catch (e) {
        return defaultValue;
      }
    };
  }
});
var require_version = __commonJS({
  "node_modules/qrcode/lib/core/version.js"(exports) {
    var Utils = require_utils();
    var ECCode = require_error_correction_code();
    var ECLevel = require_error_correction_level();
    var Mode = require_mode();
    var VersionCheck = require_version_check();
    var G18 = 1 << 12 | 1 << 11 | 1 << 10 | 1 << 9 | 1 << 8 | 1 << 5 | 1 << 2 | 1 << 0;
    var G18_BCH = Utils.getBCHDigit(G18);
    function getBestVersionForDataLength(mode, length, errorCorrectionLevel) {
      for (let currentVersion = 1; currentVersion <= 40; currentVersion++) {
        if (length <= exports.getCapacity(currentVersion, errorCorrectionLevel, mode)) {
          return currentVersion;
        }
      }
      return void 0;
    }
    function getReservedBitsCount(mode, version) {
      return Mode.getCharCountIndicator(mode, version) + 4;
    }
    function getTotalBitsFromDataArray(segments, version) {
      let totalBits = 0;
      segments.forEach(function(data) {
        const reservedBits = getReservedBitsCount(data.mode, version);
        totalBits += reservedBits + data.getBitsLength();
      });
      return totalBits;
    }
    function getBestVersionForMixedData(segments, errorCorrectionLevel) {
      for (let currentVersion = 1; currentVersion <= 40; currentVersion++) {
        const length = getTotalBitsFromDataArray(segments, currentVersion);
        if (length <= exports.getCapacity(currentVersion, errorCorrectionLevel, Mode.MIXED)) {
          return currentVersion;
        }
      }
      return void 0;
    }
    exports.from = function from(value, defaultValue) {
      if (VersionCheck.isValid(value)) {
        return parseInt(value, 10);
      }
      return defaultValue;
    };
    exports.getCapacity = function getCapacity(version, errorCorrectionLevel, mode) {
      if (!VersionCheck.isValid(version)) {
        throw new Error("Invalid QR Code version");
      }
      if (typeof mode === "undefined") mode = Mode.BYTE;
      const totalCodewords = Utils.getSymbolTotalCodewords(version);
      const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
      const dataTotalCodewordsBits = (totalCodewords - ecTotalCodewords) * 8;
      if (mode === Mode.MIXED) return dataTotalCodewordsBits;
      const usableBits = dataTotalCodewordsBits - getReservedBitsCount(mode, version);
      switch (mode) {
        case Mode.NUMERIC:
          return Math.floor(usableBits / 10 * 3);
        case Mode.ALPHANUMERIC:
          return Math.floor(usableBits / 11 * 2);
        case Mode.KANJI:
          return Math.floor(usableBits / 13);
        case Mode.BYTE:
        default:
          return Math.floor(usableBits / 8);
      }
    };
    exports.getBestVersionForData = function getBestVersionForData(data, errorCorrectionLevel) {
      let seg;
      const ecl = ECLevel.from(errorCorrectionLevel, ECLevel.M);
      if (Array.isArray(data)) {
        if (data.length > 1) {
          return getBestVersionForMixedData(data, ecl);
        }
        if (data.length === 0) {
          return 1;
        }
        seg = data[0];
      } else {
        seg = data;
      }
      return getBestVersionForDataLength(seg.mode, seg.getLength(), ecl);
    };
    exports.getEncodedBits = function getEncodedBits(version) {
      if (!VersionCheck.isValid(version) || version < 7) {
        throw new Error("Invalid QR Code version");
      }
      let d = version << 12;
      while (Utils.getBCHDigit(d) - G18_BCH >= 0) {
        d ^= G18 << Utils.getBCHDigit(d) - G18_BCH;
      }
      return version << 12 | d;
    };
  }
});
var require_format_info = __commonJS({
  "node_modules/qrcode/lib/core/format-info.js"(exports) {
    var Utils = require_utils();
    var G15 = 1 << 10 | 1 << 8 | 1 << 5 | 1 << 4 | 1 << 2 | 1 << 1 | 1 << 0;
    var G15_MASK = 1 << 14 | 1 << 12 | 1 << 10 | 1 << 4 | 1 << 1;
    var G15_BCH = Utils.getBCHDigit(G15);
    exports.getEncodedBits = function getEncodedBits(errorCorrectionLevel, mask) {
      const data = errorCorrectionLevel.bit << 3 | mask;
      let d = data << 10;
      while (Utils.getBCHDigit(d) - G15_BCH >= 0) {
        d ^= G15 << Utils.getBCHDigit(d) - G15_BCH;
      }
      return (data << 10 | d) ^ G15_MASK;
    };
  }
});
var require_numeric_data = __commonJS({
  "node_modules/qrcode/lib/core/numeric-data.js"(exports, module) {
    var Mode = require_mode();
    function NumericData(data) {
      this.mode = Mode.NUMERIC;
      this.data = data.toString();
    }
    NumericData.getBitsLength = function getBitsLength(length) {
      return 10 * Math.floor(length / 3) + (length % 3 ? length % 3 * 3 + 1 : 0);
    };
    NumericData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    NumericData.prototype.getBitsLength = function getBitsLength() {
      return NumericData.getBitsLength(this.data.length);
    };
    NumericData.prototype.write = function write(bitBuffer) {
      let i, group, value;
      for (i = 0; i + 3 <= this.data.length; i += 3) {
        group = this.data.substr(i, 3);
        value = parseInt(group, 10);
        bitBuffer.put(value, 10);
      }
      const remainingNum = this.data.length - i;
      if (remainingNum > 0) {
        group = this.data.substr(i);
        value = parseInt(group, 10);
        bitBuffer.put(value, remainingNum * 3 + 1);
      }
    };
    module.exports = NumericData;
  }
});
var require_alphanumeric_data = __commonJS({
  "node_modules/qrcode/lib/core/alphanumeric-data.js"(exports, module) {
    var Mode = require_mode();
    var ALPHA_NUM_CHARS = [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "A",
      "B",
      "C",
      "D",
      "E",
      "F",
      "G",
      "H",
      "I",
      "J",
      "K",
      "L",
      "M",
      "N",
      "O",
      "P",
      "Q",
      "R",
      "S",
      "T",
      "U",
      "V",
      "W",
      "X",
      "Y",
      "Z",
      " ",
      "$",
      "%",
      "*",
      "+",
      "-",
      ".",
      "/",
      ":"
    ];
    function AlphanumericData(data) {
      this.mode = Mode.ALPHANUMERIC;
      this.data = data;
    }
    AlphanumericData.getBitsLength = function getBitsLength(length) {
      return 11 * Math.floor(length / 2) + 6 * (length % 2);
    };
    AlphanumericData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    AlphanumericData.prototype.getBitsLength = function getBitsLength() {
      return AlphanumericData.getBitsLength(this.data.length);
    };
    AlphanumericData.prototype.write = function write(bitBuffer) {
      let i;
      for (i = 0; i + 2 <= this.data.length; i += 2) {
        let value = ALPHA_NUM_CHARS.indexOf(this.data[i]) * 45;
        value += ALPHA_NUM_CHARS.indexOf(this.data[i + 1]);
        bitBuffer.put(value, 11);
      }
      if (this.data.length % 2) {
        bitBuffer.put(ALPHA_NUM_CHARS.indexOf(this.data[i]), 6);
      }
    };
    module.exports = AlphanumericData;
  }
});
var require_byte_data = __commonJS({
  "node_modules/qrcode/lib/core/byte-data.js"(exports, module) {
    var Mode = require_mode();
    function ByteData(data) {
      this.mode = Mode.BYTE;
      if (typeof data === "string") {
        this.data = new TextEncoder().encode(data);
      } else {
        this.data = new Uint8Array(data);
      }
    }
    ByteData.getBitsLength = function getBitsLength(length) {
      return length * 8;
    };
    ByteData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    ByteData.prototype.getBitsLength = function getBitsLength() {
      return ByteData.getBitsLength(this.data.length);
    };
    ByteData.prototype.write = function(bitBuffer) {
      for (let i = 0, l = this.data.length; i < l; i++) {
        bitBuffer.put(this.data[i], 8);
      }
    };
    module.exports = ByteData;
  }
});
var require_kanji_data = __commonJS({
  "node_modules/qrcode/lib/core/kanji-data.js"(exports, module) {
    var Mode = require_mode();
    var Utils = require_utils();
    function KanjiData(data) {
      this.mode = Mode.KANJI;
      this.data = data;
    }
    KanjiData.getBitsLength = function getBitsLength(length) {
      return length * 13;
    };
    KanjiData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    KanjiData.prototype.getBitsLength = function getBitsLength() {
      return KanjiData.getBitsLength(this.data.length);
    };
    KanjiData.prototype.write = function(bitBuffer) {
      let i;
      for (i = 0; i < this.data.length; i++) {
        let value = Utils.toSJIS(this.data[i]);
        if (value >= 33088 && value <= 40956) {
          value -= 33088;
        } else if (value >= 57408 && value <= 60351) {
          value -= 49472;
        } else {
          throw new Error(
            "Invalid SJIS character: " + this.data[i] + "\nMake sure your charset is UTF-8"
          );
        }
        value = (value >>> 8 & 255) * 192 + (value & 255);
        bitBuffer.put(value, 13);
      }
    };
    module.exports = KanjiData;
  }
});
var require_dijkstra = __commonJS({
  "node_modules/dijkstrajs/dijkstra.js"(exports, module) {
    "use strict";
    var dijkstra = {
      single_source_shortest_paths: function(graph, s, d) {
        var predecessors = {};
        var costs = {};
        costs[s] = 0;
        var open = dijkstra.PriorityQueue.make();
        open.push(s, 0);
        var closest, u, v, cost_of_s_to_u, adjacent_nodes, cost_of_e, cost_of_s_to_u_plus_cost_of_e, cost_of_s_to_v, first_visit;
        while (!open.empty()) {
          closest = open.pop();
          u = closest.value;
          cost_of_s_to_u = closest.cost;
          adjacent_nodes = graph[u] || {};
          for (v in adjacent_nodes) {
            if (adjacent_nodes.hasOwnProperty(v)) {
              cost_of_e = adjacent_nodes[v];
              cost_of_s_to_u_plus_cost_of_e = cost_of_s_to_u + cost_of_e;
              cost_of_s_to_v = costs[v];
              first_visit = typeof costs[v] === "undefined";
              if (first_visit || cost_of_s_to_v > cost_of_s_to_u_plus_cost_of_e) {
                costs[v] = cost_of_s_to_u_plus_cost_of_e;
                open.push(v, cost_of_s_to_u_plus_cost_of_e);
                predecessors[v] = u;
              }
            }
          }
        }
        if (typeof d !== "undefined" && typeof costs[d] === "undefined") {
          var msg = ["Could not find a path from ", s, " to ", d, "."].join("");
          throw new Error(msg);
        }
        return predecessors;
      },
      extract_shortest_path_from_predecessor_list: function(predecessors, d) {
        var nodes = [];
        var u = d;
        var predecessor;
        while (u) {
          nodes.push(u);
          predecessor = predecessors[u];
          u = predecessors[u];
        }
        nodes.reverse();
        return nodes;
      },
      find_path: function(graph, s, d) {
        var predecessors = dijkstra.single_source_shortest_paths(graph, s, d);
        return dijkstra.extract_shortest_path_from_predecessor_list(
          predecessors,
          d
        );
      },
      /**
       * A very naive priority queue implementation.
       */
      PriorityQueue: {
        make: function(opts) {
          var T = dijkstra.PriorityQueue, t = {}, key;
          opts = opts || {};
          for (key in T) {
            if (T.hasOwnProperty(key)) {
              t[key] = T[key];
            }
          }
          t.queue = [];
          t.sorter = opts.sorter || T.default_sorter;
          return t;
        },
        default_sorter: function(a, b) {
          return a.cost - b.cost;
        },
        /**
         * Add a new item to the queue and ensure the highest priority element
         * is at the front of the queue.
         */
        push: function(value, cost) {
          var item = { value, cost };
          this.queue.push(item);
          this.queue.sort(this.sorter);
        },
        /**
         * Return the highest priority element in the queue.
         */
        pop: function() {
          return this.queue.shift();
        },
        empty: function() {
          return this.queue.length === 0;
        }
      }
    };
    if (typeof module !== "undefined") {
      module.exports = dijkstra;
    }
  }
});
var require_segments = __commonJS({
  "node_modules/qrcode/lib/core/segments.js"(exports) {
    var Mode = require_mode();
    var NumericData = require_numeric_data();
    var AlphanumericData = require_alphanumeric_data();
    var ByteData = require_byte_data();
    var KanjiData = require_kanji_data();
    var Regex = require_regex();
    var Utils = require_utils();
    var dijkstra = require_dijkstra();
    function getStringByteLength(str) {
      return unescape(encodeURIComponent(str)).length;
    }
    function getSegments(regex, mode, str) {
      const segments = [];
      let result;
      while ((result = regex.exec(str)) !== null) {
        segments.push({
          data: result[0],
          index: result.index,
          mode,
          length: result[0].length
        });
      }
      return segments;
    }
    function getSegmentsFromString(dataStr) {
      const numSegs = getSegments(Regex.NUMERIC, Mode.NUMERIC, dataStr);
      const alphaNumSegs = getSegments(Regex.ALPHANUMERIC, Mode.ALPHANUMERIC, dataStr);
      let byteSegs;
      let kanjiSegs;
      if (Utils.isKanjiModeEnabled()) {
        byteSegs = getSegments(Regex.BYTE, Mode.BYTE, dataStr);
        kanjiSegs = getSegments(Regex.KANJI, Mode.KANJI, dataStr);
      } else {
        byteSegs = getSegments(Regex.BYTE_KANJI, Mode.BYTE, dataStr);
        kanjiSegs = [];
      }
      const segs = numSegs.concat(alphaNumSegs, byteSegs, kanjiSegs);
      return segs.sort(function(s1, s2) {
        return s1.index - s2.index;
      }).map(function(obj) {
        return {
          data: obj.data,
          mode: obj.mode,
          length: obj.length
        };
      });
    }
    function getSegmentBitsLength(length, mode) {
      switch (mode) {
        case Mode.NUMERIC:
          return NumericData.getBitsLength(length);
        case Mode.ALPHANUMERIC:
          return AlphanumericData.getBitsLength(length);
        case Mode.KANJI:
          return KanjiData.getBitsLength(length);
        case Mode.BYTE:
          return ByteData.getBitsLength(length);
      }
    }
    function mergeSegments(segs) {
      return segs.reduce(function(acc, curr) {
        const prevSeg = acc.length - 1 >= 0 ? acc[acc.length - 1] : null;
        if (prevSeg && prevSeg.mode === curr.mode) {
          acc[acc.length - 1].data += curr.data;
          return acc;
        }
        acc.push(curr);
        return acc;
      }, []);
    }
    function buildNodes(segs) {
      const nodes = [];
      for (let i = 0; i < segs.length; i++) {
        const seg = segs[i];
        switch (seg.mode) {
          case Mode.NUMERIC:
            nodes.push([
              seg,
              { data: seg.data, mode: Mode.ALPHANUMERIC, length: seg.length },
              { data: seg.data, mode: Mode.BYTE, length: seg.length }
            ]);
            break;
          case Mode.ALPHANUMERIC:
            nodes.push([
              seg,
              { data: seg.data, mode: Mode.BYTE, length: seg.length }
            ]);
            break;
          case Mode.KANJI:
            nodes.push([
              seg,
              { data: seg.data, mode: Mode.BYTE, length: getStringByteLength(seg.data) }
            ]);
            break;
          case Mode.BYTE:
            nodes.push([
              { data: seg.data, mode: Mode.BYTE, length: getStringByteLength(seg.data) }
            ]);
        }
      }
      return nodes;
    }
    function buildGraph(nodes, version) {
      const table = {};
      const graph = { start: {} };
      let prevNodeIds = ["start"];
      for (let i = 0; i < nodes.length; i++) {
        const nodeGroup = nodes[i];
        const currentNodeIds = [];
        for (let j = 0; j < nodeGroup.length; j++) {
          const node = nodeGroup[j];
          const key = "" + i + j;
          currentNodeIds.push(key);
          table[key] = { node, lastCount: 0 };
          graph[key] = {};
          for (let n = 0; n < prevNodeIds.length; n++) {
            const prevNodeId = prevNodeIds[n];
            if (table[prevNodeId] && table[prevNodeId].node.mode === node.mode) {
              graph[prevNodeId][key] = getSegmentBitsLength(table[prevNodeId].lastCount + node.length, node.mode) - getSegmentBitsLength(table[prevNodeId].lastCount, node.mode);
              table[prevNodeId].lastCount += node.length;
            } else {
              if (table[prevNodeId]) table[prevNodeId].lastCount = node.length;
              graph[prevNodeId][key] = getSegmentBitsLength(node.length, node.mode) + 4 + Mode.getCharCountIndicator(node.mode, version);
            }
          }
        }
        prevNodeIds = currentNodeIds;
      }
      for (let n = 0; n < prevNodeIds.length; n++) {
        graph[prevNodeIds[n]].end = 0;
      }
      return { map: graph, table };
    }
    function buildSingleSegment(data, modesHint) {
      let mode;
      const bestMode = Mode.getBestModeForData(data);
      mode = Mode.from(modesHint, bestMode);
      if (mode !== Mode.BYTE && mode.bit < bestMode.bit) {
        throw new Error('"' + data + '" cannot be encoded with mode ' + Mode.toString(mode) + ".\n Suggested mode is: " + Mode.toString(bestMode));
      }
      if (mode === Mode.KANJI && !Utils.isKanjiModeEnabled()) {
        mode = Mode.BYTE;
      }
      switch (mode) {
        case Mode.NUMERIC:
          return new NumericData(data);
        case Mode.ALPHANUMERIC:
          return new AlphanumericData(data);
        case Mode.KANJI:
          return new KanjiData(data);
        case Mode.BYTE:
          return new ByteData(data);
      }
    }
    exports.fromArray = function fromArray(array) {
      return array.reduce(function(acc, seg) {
        if (typeof seg === "string") {
          acc.push(buildSingleSegment(seg, null));
        } else if (seg.data) {
          acc.push(buildSingleSegment(seg.data, seg.mode));
        }
        return acc;
      }, []);
    };
    exports.fromString = function fromString(data, version) {
      const segs = getSegmentsFromString(data, Utils.isKanjiModeEnabled());
      const nodes = buildNodes(segs);
      const graph = buildGraph(nodes, version);
      const path = dijkstra.find_path(graph.map, "start", "end");
      const optimizedSegs = [];
      for (let i = 1; i < path.length - 1; i++) {
        optimizedSegs.push(graph.table[path[i]].node);
      }
      return exports.fromArray(mergeSegments(optimizedSegs));
    };
    exports.rawSplit = function rawSplit(data) {
      return exports.fromArray(
        getSegmentsFromString(data, Utils.isKanjiModeEnabled())
      );
    };
  }
});
var require_qrcode = __commonJS({
  "node_modules/qrcode/lib/core/qrcode.js"(exports) {
    var Utils = require_utils();
    var ECLevel = require_error_correction_level();
    var BitBuffer = require_bit_buffer();
    var BitMatrix = require_bit_matrix();
    var AlignmentPattern = require_alignment_pattern();
    var FinderPattern = require_finder_pattern();
    var MaskPattern = require_mask_pattern();
    var ECCode = require_error_correction_code();
    var ReedSolomonEncoder = require_reed_solomon_encoder();
    var Version = require_version();
    var FormatInfo = require_format_info();
    var Mode = require_mode();
    var Segments = require_segments();
    function setupFinderPattern(matrix, version) {
      const size = matrix.size;
      const pos = FinderPattern.getPositions(version);
      for (let i = 0; i < pos.length; i++) {
        const row = pos[i][0];
        const col = pos[i][1];
        for (let r = -1; r <= 7; r++) {
          if (row + r <= -1 || size <= row + r) continue;
          for (let c = -1; c <= 7; c++) {
            if (col + c <= -1 || size <= col + c) continue;
            if (r >= 0 && r <= 6 && (c === 0 || c === 6) || c >= 0 && c <= 6 && (r === 0 || r === 6) || r >= 2 && r <= 4 && c >= 2 && c <= 4) {
              matrix.set(row + r, col + c, true, true);
            } else {
              matrix.set(row + r, col + c, false, true);
            }
          }
        }
      }
    }
    function setupTimingPattern(matrix) {
      const size = matrix.size;
      for (let r = 8; r < size - 8; r++) {
        const value = r % 2 === 0;
        matrix.set(r, 6, value, true);
        matrix.set(6, r, value, true);
      }
    }
    function setupAlignmentPattern(matrix, version) {
      const pos = AlignmentPattern.getPositions(version);
      for (let i = 0; i < pos.length; i++) {
        const row = pos[i][0];
        const col = pos[i][1];
        for (let r = -2; r <= 2; r++) {
          for (let c = -2; c <= 2; c++) {
            if (r === -2 || r === 2 || c === -2 || c === 2 || r === 0 && c === 0) {
              matrix.set(row + r, col + c, true, true);
            } else {
              matrix.set(row + r, col + c, false, true);
            }
          }
        }
      }
    }
    function setupVersionInfo(matrix, version) {
      const size = matrix.size;
      const bits = Version.getEncodedBits(version);
      let row, col, mod;
      for (let i = 0; i < 18; i++) {
        row = Math.floor(i / 3);
        col = i % 3 + size - 8 - 3;
        mod = (bits >> i & 1) === 1;
        matrix.set(row, col, mod, true);
        matrix.set(col, row, mod, true);
      }
    }
    function setupFormatInfo(matrix, errorCorrectionLevel, maskPattern) {
      const size = matrix.size;
      const bits = FormatInfo.getEncodedBits(errorCorrectionLevel, maskPattern);
      let i, mod;
      for (i = 0; i < 15; i++) {
        mod = (bits >> i & 1) === 1;
        if (i < 6) {
          matrix.set(i, 8, mod, true);
        } else if (i < 8) {
          matrix.set(i + 1, 8, mod, true);
        } else {
          matrix.set(size - 15 + i, 8, mod, true);
        }
        if (i < 8) {
          matrix.set(8, size - i - 1, mod, true);
        } else if (i < 9) {
          matrix.set(8, 15 - i - 1 + 1, mod, true);
        } else {
          matrix.set(8, 15 - i - 1, mod, true);
        }
      }
      matrix.set(size - 8, 8, 1, true);
    }
    function setupData(matrix, data) {
      const size = matrix.size;
      let inc = -1;
      let row = size - 1;
      let bitIndex = 7;
      let byteIndex = 0;
      for (let col = size - 1; col > 0; col -= 2) {
        if (col === 6) col--;
        while (true) {
          for (let c = 0; c < 2; c++) {
            if (!matrix.isReserved(row, col - c)) {
              let dark = false;
              if (byteIndex < data.length) {
                dark = (data[byteIndex] >>> bitIndex & 1) === 1;
              }
              matrix.set(row, col - c, dark);
              bitIndex--;
              if (bitIndex === -1) {
                byteIndex++;
                bitIndex = 7;
              }
            }
          }
          row += inc;
          if (row < 0 || size <= row) {
            row -= inc;
            inc = -inc;
            break;
          }
        }
      }
    }
    function createData(version, errorCorrectionLevel, segments) {
      const buffer = new BitBuffer();
      segments.forEach(function(data) {
        buffer.put(data.mode.bit, 4);
        buffer.put(data.getLength(), Mode.getCharCountIndicator(data.mode, version));
        data.write(buffer);
      });
      const totalCodewords = Utils.getSymbolTotalCodewords(version);
      const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
      const dataTotalCodewordsBits = (totalCodewords - ecTotalCodewords) * 8;
      if (buffer.getLengthInBits() + 4 <= dataTotalCodewordsBits) {
        buffer.put(0, 4);
      }
      while (buffer.getLengthInBits() % 8 !== 0) {
        buffer.putBit(0);
      }
      const remainingByte = (dataTotalCodewordsBits - buffer.getLengthInBits()) / 8;
      for (let i = 0; i < remainingByte; i++) {
        buffer.put(i % 2 ? 17 : 236, 8);
      }
      return createCodewords(buffer, version, errorCorrectionLevel);
    }
    function createCodewords(bitBuffer, version, errorCorrectionLevel) {
      const totalCodewords = Utils.getSymbolTotalCodewords(version);
      const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
      const dataTotalCodewords = totalCodewords - ecTotalCodewords;
      const ecTotalBlocks = ECCode.getBlocksCount(version, errorCorrectionLevel);
      const blocksInGroup2 = totalCodewords % ecTotalBlocks;
      const blocksInGroup1 = ecTotalBlocks - blocksInGroup2;
      const totalCodewordsInGroup1 = Math.floor(totalCodewords / ecTotalBlocks);
      const dataCodewordsInGroup1 = Math.floor(dataTotalCodewords / ecTotalBlocks);
      const dataCodewordsInGroup2 = dataCodewordsInGroup1 + 1;
      const ecCount = totalCodewordsInGroup1 - dataCodewordsInGroup1;
      const rs = new ReedSolomonEncoder(ecCount);
      let offset = 0;
      const dcData = new Array(ecTotalBlocks);
      const ecData = new Array(ecTotalBlocks);
      let maxDataSize = 0;
      const buffer = new Uint8Array(bitBuffer.buffer);
      for (let b = 0; b < ecTotalBlocks; b++) {
        const dataSize = b < blocksInGroup1 ? dataCodewordsInGroup1 : dataCodewordsInGroup2;
        dcData[b] = buffer.slice(offset, offset + dataSize);
        ecData[b] = rs.encode(dcData[b]);
        offset += dataSize;
        maxDataSize = Math.max(maxDataSize, dataSize);
      }
      const data = new Uint8Array(totalCodewords);
      let index = 0;
      let i, r;
      for (i = 0; i < maxDataSize; i++) {
        for (r = 0; r < ecTotalBlocks; r++) {
          if (i < dcData[r].length) {
            data[index++] = dcData[r][i];
          }
        }
      }
      for (i = 0; i < ecCount; i++) {
        for (r = 0; r < ecTotalBlocks; r++) {
          data[index++] = ecData[r][i];
        }
      }
      return data;
    }
    function createSymbol(data, version, errorCorrectionLevel, maskPattern) {
      let segments;
      if (Array.isArray(data)) {
        segments = Segments.fromArray(data);
      } else if (typeof data === "string") {
        let estimatedVersion = version;
        if (!estimatedVersion) {
          const rawSegments = Segments.rawSplit(data);
          estimatedVersion = Version.getBestVersionForData(rawSegments, errorCorrectionLevel);
        }
        segments = Segments.fromString(data, estimatedVersion || 40);
      } else {
        throw new Error("Invalid data");
      }
      const bestVersion = Version.getBestVersionForData(segments, errorCorrectionLevel);
      if (!bestVersion) {
        throw new Error("The amount of data is too big to be stored in a QR Code");
      }
      if (!version) {
        version = bestVersion;
      } else if (version < bestVersion) {
        throw new Error(
          "\nThe chosen QR Code version cannot contain this amount of data.\nMinimum version required to store current data is: " + bestVersion + ".\n"
        );
      }
      const dataBits = createData(version, errorCorrectionLevel, segments);
      const moduleCount = Utils.getSymbolSize(version);
      const modules = new BitMatrix(moduleCount);
      setupFinderPattern(modules, version);
      setupTimingPattern(modules);
      setupAlignmentPattern(modules, version);
      setupFormatInfo(modules, errorCorrectionLevel, 0);
      if (version >= 7) {
        setupVersionInfo(modules, version);
      }
      setupData(modules, dataBits);
      if (isNaN(maskPattern)) {
        maskPattern = MaskPattern.getBestMask(
          modules,
          setupFormatInfo.bind(null, modules, errorCorrectionLevel)
        );
      }
      MaskPattern.applyMask(maskPattern, modules);
      setupFormatInfo(modules, errorCorrectionLevel, maskPattern);
      return {
        modules,
        version,
        errorCorrectionLevel,
        maskPattern,
        segments
      };
    }
    exports.create = function create(data, options) {
      if (typeof data === "undefined" || data === "") {
        throw new Error("No input text");
      }
      let errorCorrectionLevel = ECLevel.M;
      let version;
      let mask;
      if (typeof options !== "undefined") {
        errorCorrectionLevel = ECLevel.from(options.errorCorrectionLevel, ECLevel.M);
        version = Version.from(options.version);
        mask = MaskPattern.from(options.maskPattern);
        if (options.toSJISFunc) {
          Utils.setToSJISFunction(options.toSJISFunc);
        }
      }
      return createSymbol(data, version, errorCorrectionLevel, mask);
    };
  }
});
var require_utils2 = __commonJS({
  "node_modules/qrcode/lib/renderer/utils.js"(exports) {
    function hex2rgba(hex) {
      if (typeof hex === "number") {
        hex = hex.toString();
      }
      if (typeof hex !== "string") {
        throw new Error("Color should be defined as hex string");
      }
      let hexCode = hex.slice().replace("#", "").split("");
      if (hexCode.length < 3 || hexCode.length === 5 || hexCode.length > 8) {
        throw new Error("Invalid hex color: " + hex);
      }
      if (hexCode.length === 3 || hexCode.length === 4) {
        hexCode = Array.prototype.concat.apply([], hexCode.map(function(c) {
          return [c, c];
        }));
      }
      if (hexCode.length === 6) hexCode.push("F", "F");
      const hexValue = parseInt(hexCode.join(""), 16);
      return {
        r: hexValue >> 24 & 255,
        g: hexValue >> 16 & 255,
        b: hexValue >> 8 & 255,
        a: hexValue & 255,
        hex: "#" + hexCode.slice(0, 6).join("")
      };
    }
    exports.getOptions = function getOptions(options) {
      if (!options) options = {};
      if (!options.color) options.color = {};
      const margin = typeof options.margin === "undefined" || options.margin === null || options.margin < 0 ? 4 : options.margin;
      const width = options.width && options.width >= 21 ? options.width : void 0;
      const scale = options.scale || 4;
      return {
        width,
        scale: width ? 4 : scale,
        margin,
        color: {
          dark: hex2rgba(options.color.dark || "#000000ff"),
          light: hex2rgba(options.color.light || "#ffffffff")
        },
        type: options.type,
        rendererOpts: options.rendererOpts || {}
      };
    };
    exports.getScale = function getScale(qrSize, opts) {
      return opts.width && opts.width >= qrSize + opts.margin * 2 ? opts.width / (qrSize + opts.margin * 2) : opts.scale;
    };
    exports.getImageWidth = function getImageWidth(qrSize, opts) {
      const scale = exports.getScale(qrSize, opts);
      return Math.floor((qrSize + opts.margin * 2) * scale);
    };
    exports.qrToImageData = function qrToImageData(imgData, qr, opts) {
      const size = qr.modules.size;
      const data = qr.modules.data;
      const scale = exports.getScale(size, opts);
      const symbolSize = Math.floor((size + opts.margin * 2) * scale);
      const scaledMargin = opts.margin * scale;
      const palette = [opts.color.light, opts.color.dark];
      for (let i = 0; i < symbolSize; i++) {
        for (let j = 0; j < symbolSize; j++) {
          let posDst = (i * symbolSize + j) * 4;
          let pxColor = opts.color.light;
          if (i >= scaledMargin && j >= scaledMargin && i < symbolSize - scaledMargin && j < symbolSize - scaledMargin) {
            const iSrc = Math.floor((i - scaledMargin) / scale);
            const jSrc = Math.floor((j - scaledMargin) / scale);
            pxColor = palette[data[iSrc * size + jSrc] ? 1 : 0];
          }
          imgData[posDst++] = pxColor.r;
          imgData[posDst++] = pxColor.g;
          imgData[posDst++] = pxColor.b;
          imgData[posDst] = pxColor.a;
        }
      }
    };
  }
});
var require_canvas = __commonJS({
  "node_modules/qrcode/lib/renderer/canvas.js"(exports) {
    var Utils = require_utils2();
    function clearCanvas(ctx, canvas, size) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!canvas.style) canvas.style = {};
      canvas.height = size;
      canvas.width = size;
      canvas.style.height = size + "px";
      canvas.style.width = size + "px";
    }
    function getCanvasElement() {
      try {
        return document.createElement("canvas");
      } catch (e) {
        throw new Error("You need to specify a canvas element");
      }
    }
    exports.render = function render(qrData, canvas, options) {
      let opts = options;
      let canvasEl = canvas;
      if (typeof opts === "undefined" && (!canvas || !canvas.getContext)) {
        opts = canvas;
        canvas = void 0;
      }
      if (!canvas) {
        canvasEl = getCanvasElement();
      }
      opts = Utils.getOptions(opts);
      const size = Utils.getImageWidth(qrData.modules.size, opts);
      const ctx = canvasEl.getContext("2d");
      const image = ctx.createImageData(size, size);
      Utils.qrToImageData(image.data, qrData, opts);
      clearCanvas(ctx, canvasEl, size);
      ctx.putImageData(image, 0, 0);
      return canvasEl;
    };
    exports.renderToDataURL = function renderToDataURL(qrData, canvas, options) {
      let opts = options;
      if (typeof opts === "undefined" && (!canvas || !canvas.getContext)) {
        opts = canvas;
        canvas = void 0;
      }
      if (!opts) opts = {};
      const canvasEl = exports.render(qrData, canvas, opts);
      const type = opts.type || "image/png";
      const rendererOpts = opts.rendererOpts || {};
      return canvasEl.toDataURL(type, rendererOpts.quality);
    };
  }
});
var require_svg_tag = __commonJS({
  "node_modules/qrcode/lib/renderer/svg-tag.js"(exports) {
    var Utils = require_utils2();
    function getColorAttrib(color, attrib) {
      const alpha = color.a / 255;
      const str = attrib + '="' + color.hex + '"';
      return alpha < 1 ? str + " " + attrib + '-opacity="' + alpha.toFixed(2).slice(1) + '"' : str;
    }
    function svgCmd(cmd, x, y) {
      let str = cmd + x;
      if (typeof y !== "undefined") str += " " + y;
      return str;
    }
    function qrToPath(data, size, margin) {
      let path = "";
      let moveBy = 0;
      let newRow = false;
      let lineLength = 0;
      for (let i = 0; i < data.length; i++) {
        const col = Math.floor(i % size);
        const row = Math.floor(i / size);
        if (!col && !newRow) newRow = true;
        if (data[i]) {
          lineLength++;
          if (!(i > 0 && col > 0 && data[i - 1])) {
            path += newRow ? svgCmd("M", col + margin, 0.5 + row + margin) : svgCmd("m", moveBy, 0);
            moveBy = 0;
            newRow = false;
          }
          if (!(col + 1 < size && data[i + 1])) {
            path += svgCmd("h", lineLength);
            lineLength = 0;
          }
        } else {
          moveBy++;
        }
      }
      return path;
    }
    exports.render = function render(qrData, options, cb) {
      const opts = Utils.getOptions(options);
      const size = qrData.modules.size;
      const data = qrData.modules.data;
      const qrcodesize = size + opts.margin * 2;
      const bg = !opts.color.light.a ? "" : "<path " + getColorAttrib(opts.color.light, "fill") + ' d="M0 0h' + qrcodesize + "v" + qrcodesize + 'H0z"/>';
      const path = "<path " + getColorAttrib(opts.color.dark, "stroke") + ' d="' + qrToPath(data, size, opts.margin) + '"/>';
      const viewBox = 'viewBox="0 0 ' + qrcodesize + " " + qrcodesize + '"';
      const width = !opts.width ? "" : 'width="' + opts.width + '" height="' + opts.width + '" ';
      const svgTag = '<svg xmlns="http://www.w3.org/2000/svg" ' + width + viewBox + ' shape-rendering="crispEdges">' + bg + path + "</svg>\n";
      if (typeof cb === "function") {
        cb(null, svgTag);
      }
      return svgTag;
    };
  }
});
var require_browser = __commonJS({
  "node_modules/qrcode/lib/browser.js"(exports) {
    var canPromise = require_can_promise();
    var QRCode2 = require_qrcode();
    var CanvasRenderer = require_canvas();
    var SvgRenderer = require_svg_tag();
    function renderCanvas(renderFunc, canvas, text, opts, cb) {
      const args = [].slice.call(arguments, 1);
      const argsNum = args.length;
      const isLastArgCb = typeof args[argsNum - 1] === "function";
      if (!isLastArgCb && !canPromise()) {
        throw new Error("Callback required as last argument");
      }
      if (isLastArgCb) {
        if (argsNum < 2) {
          throw new Error("Too few arguments provided");
        }
        if (argsNum === 2) {
          cb = text;
          text = canvas;
          canvas = opts = void 0;
        } else if (argsNum === 3) {
          if (canvas.getContext && typeof cb === "undefined") {
            cb = opts;
            opts = void 0;
          } else {
            cb = opts;
            opts = text;
            text = canvas;
            canvas = void 0;
          }
        }
      } else {
        if (argsNum < 1) {
          throw new Error("Too few arguments provided");
        }
        if (argsNum === 1) {
          text = canvas;
          canvas = opts = void 0;
        } else if (argsNum === 2 && !canvas.getContext) {
          opts = text;
          text = canvas;
          canvas = void 0;
        }
        return new Promise(function(resolve, reject) {
          try {
            const data = QRCode2.create(text, opts);
            resolve(renderFunc(data, canvas, opts));
          } catch (e) {
            reject(e);
          }
        });
      }
      try {
        const data = QRCode2.create(text, opts);
        cb(null, renderFunc(data, canvas, opts));
      } catch (e) {
        cb(e);
      }
    }
    exports.create = QRCode2.create;
    exports.toCanvas = renderCanvas.bind(null, CanvasRenderer.render);
    exports.toDataURL = renderCanvas.bind(null, CanvasRenderer.renderToDataURL);
    exports.toString = renderCanvas.bind(null, function(data, _, opts) {
      return SvgRenderer.render(data, opts);
    });
  }
});
var import_qrcode = __toESM(require_browser());
var hasA11yProp = (props) => {
  for (const prop in props) {
    if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
      return true;
    }
  }
  return false;
};
var isEmptyString = (value) => value === "";
var mergeClasses = (...classes) => classes.filter((className, index, array) => {
  return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();
var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
var toCamelCase = (string) => string.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase()
);
var toPascalCase = (string) => {
  const camelCase = toCamelCase(string);
  return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
var defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": 2,
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
};
var Icon = ({
  name,
  iconNode,
  absoluteStrokeWidth,
  "absolute-stroke-width": absoluteStrokeWidthKebabCase,
  strokeWidth,
  "stroke-width": strokeWidthKebabCase,
  size = defaultAttributes.width,
  color = defaultAttributes.stroke,
  ...props
}, { slots }) => {
  return h(
    "svg",
    {
      ...defaultAttributes,
      ...props,
      width: size,
      height: size,
      stroke: color,
      "stroke-width": isEmptyString(absoluteStrokeWidth) || isEmptyString(absoluteStrokeWidthKebabCase) || absoluteStrokeWidth === true || absoluteStrokeWidthKebabCase === true ? Number(strokeWidth || strokeWidthKebabCase || defaultAttributes["stroke-width"]) * 24 / Number(size) : strokeWidth || strokeWidthKebabCase || defaultAttributes["stroke-width"],
      class: mergeClasses(
        "lucide",
        props.class,
        ...name ? [`lucide-${toKebabCase(toPascalCase(name))}-icon`, `lucide-${toKebabCase(name)}`] : ["lucide-icon"]
      ),
      ...!slots.default && !hasA11yProp(props) && { "aria-hidden": "true" }
    },
    [...iconNode.map((child) => h(...child)), ...slots.default ? [slots.default()] : []]
  );
};
var createLucideIcon = (iconName, iconNode) => (props, { slots, attrs }) => h2(
  Icon,
  {
    ...attrs,
    ...props,
    iconNode,
    name: iconName
  },
  slots
);
var CircleCheck = createLucideIcon("circle-check", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
var LoaderCircle = createLucideIcon("loader-circle", [
  ["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]
]);
var RefreshCw = createLucideIcon("refresh-cw", [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
]);
var ShieldCheck = createLucideIcon("shield-check", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
var _hoisted_1 = ["type", "disabled", "title"];
var __ceru_component = /* @__PURE__ */ _defineComponent({
  __name: "UiButton",
  props: {
    variant: { type: String, required: false },
    size: { type: String, required: false },
    pill: { type: Boolean, required: false },
    loading: { type: Boolean, required: false },
    disabled: { type: Boolean, required: false },
    title: { type: String, required: false },
    type: { type: String, required: false }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return _openBlock(), _createElementBlock("button", {
        type: __props.type || "button",
        class: _normalizeClass(["ui-btn", [__props.variant || "secondary", __props.size || "md", { pill: __props.pill, loading: __props.loading }]]),
        disabled: __props.disabled || __props.loading,
        title: __props.title
      }, [
        __props.loading ? (_openBlock(), _createBlock(_unref(LoaderCircle), {
          key: 0,
          size: 14,
          class: "am-spin"
        })) : _createCommentVNode("v-if", true),
        _renderSlot(_ctx.$slots, "default")
      ], 10, _hoisted_1);
    };
  }
});
__ceru_component.__scopeId = "data-v-7242a05de009";
var UiButton_default = __ceru_component;
var _hoisted_12 = ["aria-selected", "data-tab-val", "onClick"];
var _hoisted_2 = {
  key: 0,
  class: "ui-tabs-badge"
};
var __ceru_component2 = /* @__PURE__ */ _defineComponent2({
  __name: "UiTabs",
  props: {
    modelValue: { type: String, required: true },
    options: { type: Array, required: true },
    size: { type: String, required: false },
    block: { type: Boolean, required: false }
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const trackRef = ref(null);
    const thumbLeft = ref(0);
    const thumbWidth = ref(0);
    const ready = ref(false);
    let observer = null;
    function updateThumb() {
      const el = trackRef.value;
      if (!el) return;
      const activeBtn = el.querySelector(`[data-tab-val="${props.modelValue}"]`);
      if (!activeBtn) return;
      thumbLeft.value = activeBtn.offsetLeft;
      thumbWidth.value = activeBtn.offsetWidth;
      if (!ready.value) {
        requestAnimationFrame(() => {
          ready.value = true;
        });
      }
    }
    watch(
      () => [props.modelValue, props.options.length, props.block],
      () => {
        void nextTick(updateThumb);
      }
    );
    onMounted(() => {
      updateThumb();
      if (typeof ResizeObserver !== "undefined" && trackRef.value) {
        observer = new ResizeObserver(updateThumb);
        observer.observe(trackRef.value);
      }
    });
    onBeforeUnmount(() => {
      observer?.disconnect();
    });
    return (_ctx, _cache) => {
      return _openBlock2(), _createElementBlock2(
        "div",
        {
          ref_key: "trackRef",
          ref: trackRef,
          class: _normalizeClass2(["ui-tabs", [__props.size || "md", { block: __props.block }]]),
          role: "tablist"
        },
        [
          thumbWidth.value > 0 ? (_openBlock2(), _createElementBlock2(
            "div",
            {
              key: 0,
              class: _normalizeClass2(["ui-tabs-thumb", { animated: ready.value }]),
              style: _normalizeStyle({
                width: `${thumbWidth.value}px`,
                transform: `translate3d(${thumbLeft.value}px, 0, 0)`
              })
            },
            null,
            6
            /* CLASS, STYLE */
          )) : _createCommentVNode2("v-if", true),
          (_openBlock2(true), _createElementBlock2(
            _Fragment,
            null,
            _renderList(__props.options, (opt) => {
              return _openBlock2(), _createElementBlock2("button", {
                key: opt.value,
                type: "button",
                role: "tab",
                class: _normalizeClass2(["ui-tabs-btn", { active: __props.modelValue === opt.value }]),
                "aria-selected": __props.modelValue === opt.value,
                "data-tab-val": opt.value,
                onClick: ($event) => emit("update:modelValue", opt.value)
              }, [
                _createElementVNode(
                  "span",
                  null,
                  _toDisplayString(opt.label),
                  1
                  /* TEXT */
                ),
                opt.badge !== void 0 && opt.badge !== "" ? (_openBlock2(), _createElementBlock2(
                  "span",
                  _hoisted_2,
                  _toDisplayString(opt.badge),
                  1
                  /* TEXT */
                )) : _createCommentVNode2("v-if", true)
              ], 10, _hoisted_12);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ],
        2
        /* CLASS */
      );
    };
  }
});
__ceru_component2.__scopeId = "data-v-3eabeb6bdc65";
var UiTabs_default = __ceru_component2;
var _hoisted_13 = ["data-theme"];
var _hoisted_22 = {
  key: "qr",
  class: "wy-qr-stage"
};
var _hoisted_3 = { class: "wy-qr-glow-wrap" };
var _hoisted_4 = ["src"];
var _hoisted_5 = {
  key: 1,
  class: "wy-qr-empty am-shimmer"
};
var _hoisted_6 = {
  key: 0,
  class: "wy-qr-overlay ok"
};
var _hoisted_7 = {
  key: 1,
  class: "wy-qr-overlay ok"
};
var _hoisted_8 = {
  key: 2,
  class: "wy-qr-overlay expired"
};
var _hoisted_9 = { class: "wy-qr-copy" };
var _hoisted_10 = {
  key: "cookie",
  class: "wy-cookie-stage"
};
var _hoisted_11 = { class: "wy-cookie-card" };
var _hoisted_122 = {
  key: 0,
  class: "wy-login-status err"
};
var _hoisted_132 = {
  key: 1,
  class: "wy-login-status ok"
};
var _hoisted_14 = { class: "wy-login-trust" };
var __ceru_component3 = /* @__PURE__ */ _defineComponent3({
  __name: "LoginModal",
  setup(__props) {
    const theme = useView().theme;
    const state = useViewState();
    const loadLoginState = useAction("login.state");
    const switchChannelAction = useAction("login.switchChannel");
    const refreshQrAction = useAction("login.refreshQr");
    const submitCookieAction = useAction("login.submitCookie");
    const activeChannel = ref2("qr");
    const qrDataUrl = ref2("");
    const cookieInput = ref2("");
    const busy = ref2(false);
    const errorText = ref2("");
    const successText = ref2("");
    const tabs = [
      { value: "qr", label: "\u626B\u7801\u767B\u5F55" },
      { value: "cookie", label: "Cookie \u5BFC\u5165" }
    ];
    const headlineText = computed(() => {
      if (state.value?.status === "scanned") return "\u8BF7\u5728\u624B\u673A\u7AEF\u786E\u8BA4\u767B\u5F55";
      if (state.value?.status === "confirmed") return "\u767B\u5F55\u6210\u529F\uFF0C\u6B63\u5728\u540C\u6B65\u2026";
      if (state.value?.status === "expired") return "\u4E8C\u7EF4\u7801\u5DF2\u8FC7\u671F";
      if (state.value?.status === "error") {
        return state.value?.message?.includes("\u6743\u9650") ? "\u9700\u8981\u5F00\u542F\u63D2\u4EF6\u6743\u9650" : "\u767B\u5F55\u9047\u5230\u95EE\u9898";
      }
      return "\u6253\u5F00\u7F51\u6613\u4E91\u97F3\u4E50 App \u626B\u4E00\u626B";
    });
    const subHintText = computed(() => {
      if (errorText.value) return errorText.value;
      if (state.value?.status === "scanned") return "\u5DF2\u8BC6\u522B\u5230\u8D26\u53F7\uFF0C\u8BF7\u5728\u624B\u673A\u70B9\u51FB\u300C\u786E\u8BA4\u767B\u5F55\u300D";
      if (state.value?.status === "confirmed") return "\u6B63\u5728\u5199\u5165\u5BBF\u4E3B\u8D26\u53F7\u4FDD\u9669\u7BB1\u5E76\u540C\u6B65\u66F2\u5E93";
      if (state.value?.status === "expired" || state.value?.status === "error") {
        return state.value?.message || "\u8BF7\u70B9\u51FB\u4E0A\u65B9\u6309\u94AE\u91CD\u65B0\u83B7\u53D6\u4E8C\u7EF4\u7801";
      }
      return "\u6388\u6743\u540E\u81EA\u52A8\u540C\u6B65\u6B4C\u5355\u3001\u4E2A\u4EBA\u4E91\u76D8\u4E0E\u542C\u6B4C\u6392\u884C";
    });
    watch2(
      () => state.value?.qrUrl,
      async (url) => {
        if (!url) {
          qrDataUrl.value = "";
          return;
        }
        try {
          qrDataUrl.value = await import_qrcode.default.toDataURL(url, {
            width: 240,
            margin: 1,
            color: {
              dark: "#18181b",
              light: "#ffffff"
            },
            errorCorrectionLevel: "M"
          });
        } catch {
          qrDataUrl.value = "";
        }
      },
      { immediate: true }
    );
    watch2(
      () => state.value?.channel,
      (ch) => {
        if (ch === "qr" || ch === "cookie") activeChannel.value = ch;
      }
    );
    async function handleTabChange(val) {
      const ch = val === "cookie" ? "cookie" : "qr";
      if (activeChannel.value === ch) return;
      activeChannel.value = ch;
      errorText.value = "";
      successText.value = "";
      busy.value = true;
      try {
        await switchChannelAction({ channel: ch });
      } catch (err) {
        errorText.value = err instanceof Error ? err.message : String(err);
      } finally {
        busy.value = false;
      }
    }
    async function handleRefreshQr() {
      if (busy.value) return;
      busy.value = true;
      errorText.value = "";
      try {
        await refreshQrAction();
      } catch (err) {
        errorText.value = err instanceof Error ? err.message : String(err);
      } finally {
        busy.value = false;
      }
    }
    async function handleSubmitCookie() {
      const raw = cookieInput.value.trim();
      if (!raw) {
        errorText.value = "\u8BF7\u7C98\u8D34\u5305\u542B MUSIC_U \u7684\u7F51\u6613\u4E91 Cookie";
        return;
      }
      busy.value = true;
      errorText.value = "";
      successText.value = "";
      try {
        const res = await submitCookieAction({ cookie: raw });
        successText.value = `\u9A8C\u8BC1\u6210\u529F\uFF1A${res?.nickname || "\u7F51\u6613\u4E91\u7528\u6237"}\uFF0C\u6B63\u5728\u5199\u5165\u4FDD\u9669\u7BB1\u2026`;
      } catch (err) {
        errorText.value = err instanceof Error ? err.message : String(err);
      } finally {
        busy.value = false;
      }
    }
    onMounted2(() => {
      void loadLoginState().catch(() => {
      });
    });
    return (_ctx, _cache) => {
      return _openBlock3(), _createElementBlock3("div", {
        class: "wy-login",
        "data-theme": _unref2(theme)
      }, [
        _createVNode(UiTabs_default, {
          block: "",
          options: tabs,
          "model-value": activeChannel.value,
          "onUpdate:modelValue": handleTabChange
        }, null, 8, ["model-value"]),
        _createVNode(_Transition, {
          name: "am-fade-slide",
          mode: "out-in"
        }, {
          default: _withCtx(() => [
            activeChannel.value === "qr" ? (_openBlock3(), _createElementBlock3("div", _hoisted_22, [
              _createElementVNode2("div", _hoisted_3, [
                _cache[7] || (_cache[7] = _createElementVNode2(
                  "div",
                  {
                    class: "wy-qr-aura",
                    "aria-hidden": "true"
                  },
                  null,
                  -1
                  /* CACHED */
                )),
                _createElementVNode2(
                  "div",
                  {
                    class: _normalizeClass3(["wy-qr-box", { dimmed: _unref2(state).status === "expired" || _unref2(state).status === "error" }])
                  },
                  [
                    qrDataUrl.value ? (_openBlock3(), _createElementBlock3("img", {
                      key: 0,
                      src: qrDataUrl.value,
                      alt: "\u7F51\u6613\u4E91\u767B\u5F55\u4E8C\u7EF4\u7801",
                      class: "wy-qr-img"
                    }, null, 8, _hoisted_4)) : (_openBlock3(), _createElementBlock3("div", _hoisted_5, [
                      _createVNode(_unref2(RefreshCw), {
                        size: 20,
                        class: "wy-spin"
                      }),
                      _cache[1] || (_cache[1] = _createElementVNode2(
                        "span",
                        null,
                        "\u751F\u6210\u4E2D\u2026",
                        -1
                        /* CACHED */
                      ))
                    ])),
                    _createVNode(_Transition, { name: "am-fade-slide" }, {
                      default: _withCtx(() => [
                        _unref2(state).status === "scanned" ? (_openBlock3(), _createElementBlock3("div", _hoisted_6, [
                          _createVNode(_unref2(CircleCheck), { size: 30 }),
                          _cache[2] || (_cache[2] = _createElementVNode2(
                            "strong",
                            null,
                            "\u5DF2\u626B\u7801",
                            -1
                            /* CACHED */
                          )),
                          _cache[3] || (_cache[3] = _createElementVNode2(
                            "span",
                            null,
                            "\u8BF7\u5728\u624B\u673A\u786E\u8BA4\u767B\u5F55",
                            -1
                            /* CACHED */
                          ))
                        ])) : _unref2(state).status === "confirmed" ? (_openBlock3(), _createElementBlock3("div", _hoisted_7, [
                          _createVNode(_unref2(CircleCheck), { size: 30 }),
                          _cache[4] || (_cache[4] = _createElementVNode2(
                            "strong",
                            null,
                            "\u767B\u5F55\u6210\u529F",
                            -1
                            /* CACHED */
                          )),
                          _cache[5] || (_cache[5] = _createElementVNode2(
                            "span",
                            null,
                            "\u6B63\u5728\u540C\u6B65\u8D26\u53F7\u8D44\u6599\u2026",
                            -1
                            /* CACHED */
                          ))
                        ])) : _unref2(state).status === "expired" || _unref2(state).status === "error" ? (_openBlock3(), _createElementBlock3("div", _hoisted_8, [
                          _createElementVNode2(
                            "span",
                            null,
                            _toDisplayString2(_unref2(state).status === "expired" ? "\u4E8C\u7EF4\u7801\u5DF2\u8FC7\u671F" : "\u83B7\u53D6\u4E8C\u7EF4\u7801\u5931\u8D25"),
                            1
                            /* TEXT */
                          ),
                          _createVNode(UiButton_default, {
                            variant: "primary",
                            size: "sm",
                            pill: "",
                            loading: busy.value,
                            onClick: handleRefreshQr
                          }, {
                            default: _withCtx(() => [
                              !busy.value ? (_openBlock3(), _createBlock2(_unref2(RefreshCw), {
                                key: 0,
                                size: 13
                              })) : _createCommentVNode3("v-if", true),
                              _cache[6] || (_cache[6] = _createElementVNode2(
                                "span",
                                null,
                                "\u91CD\u65B0\u83B7\u53D6",
                                -1
                                /* CACHED */
                              ))
                            ]),
                            _: 1
                            /* STABLE */
                          }, 8, ["loading"])
                        ])) : _createCommentVNode3("v-if", true)
                      ]),
                      _: 1
                      /* STABLE */
                    })
                  ],
                  2
                  /* CLASS */
                )
              ]),
              _createElementVNode2("div", _hoisted_9, [
                _createElementVNode2(
                  "div",
                  {
                    class: _normalizeClass3(["wy-qr-headline", {
                      ok: _unref2(state).status === "scanned" || _unref2(state).status === "confirmed",
                      err: _unref2(state).status === "error"
                    }])
                  },
                  _toDisplayString2(headlineText.value),
                  3
                  /* TEXT, CLASS */
                ),
                _createElementVNode2(
                  "p",
                  {
                    class: _normalizeClass3(["wy-login-status", { err: Boolean(errorText.value) || _unref2(state).status === "error" }])
                  },
                  _toDisplayString2(subHintText.value),
                  3
                  /* TEXT, CLASS */
                )
              ]),
              _createVNode(UiButton_default, {
                variant: "secondary",
                size: "sm",
                pill: "",
                loading: busy.value,
                onClick: handleRefreshQr
              }, {
                default: _withCtx(() => [
                  !busy.value ? (_openBlock3(), _createBlock2(_unref2(RefreshCw), {
                    key: 0,
                    size: 13
                  })) : _createCommentVNode3("v-if", true),
                  _cache[8] || (_cache[8] = _createElementVNode2(
                    "span",
                    null,
                    "\u5237\u65B0\u4E8C\u7EF4\u7801",
                    -1
                    /* CACHED */
                  ))
                ]),
                _: 1
                /* STABLE */
              }, 8, ["loading"])
            ])) : (_openBlock3(), _createElementBlock3("div", _hoisted_10, [
              _createElementVNode2("div", _hoisted_11, [
                _cache[9] || (_cache[9] = _createElementVNode2(
                  "label",
                  { class: "wy-cookie-label" },
                  "\u7C98\u8D34 Cookie \u6216 MUSIC_U",
                  -1
                  /* CACHED */
                )),
                _withDirectives(_createElementVNode2(
                  "textarea",
                  {
                    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => cookieInput.value = $event),
                    class: "wy-cookie-input",
                    rows: "5",
                    placeholder: "MUSIC_U=xxxx; __csrf=yyyy"
                  },
                  null,
                  512
                  /* NEED_PATCH */
                ), [
                  [_vModelText, cookieInput.value]
                ]),
                _cache[10] || (_cache[10] = _createElementVNode2(
                  "p",
                  { class: "wy-cookie-tip" },
                  [
                    _createTextVNode(" \u5728\u6D4F\u89C8\u5668\u767B\u5F55 "),
                    _createElementVNode2("code", null, "music.163.com"),
                    _createTextVNode(" \u540E\uFF0C\u4ECE\u5F00\u53D1\u8005\u5DE5\u5177 Application \u2192 Cookies \u590D\u5236 "),
                    _createElementVNode2("code", null, "MUSIC_U"),
                    _createTextVNode(" \u5B57\u6BB5\u5373\u53EF\u3002 ")
                  ],
                  -1
                  /* CACHED */
                ))
              ]),
              errorText.value ? (_openBlock3(), _createElementBlock3(
                "p",
                _hoisted_122,
                _toDisplayString2(errorText.value),
                1
                /* TEXT */
              )) : _createCommentVNode3("v-if", true),
              successText.value ? (_openBlock3(), _createElementBlock3(
                "p",
                _hoisted_132,
                _toDisplayString2(successText.value),
                1
                /* TEXT */
              )) : _createCommentVNode3("v-if", true),
              _createVNode(UiButton_default, {
                variant: "primary",
                size: "md",
                pill: "",
                style: { "width": "100%" },
                loading: busy.value,
                onClick: handleSubmitCookie
              }, {
                default: _withCtx(() => [..._cache[11] || (_cache[11] = [
                  _createTextVNode(
                    " \u9A8C\u8BC1\u5E76\u767B\u5F55 ",
                    -1
                    /* CACHED */
                  )
                ])]),
                _: 1
                /* STABLE */
              }, 8, ["loading"])
            ]))
          ]),
          _: 1
          /* STABLE */
        }),
        _createElementVNode2("div", _hoisted_14, [
          _createVNode(_unref2(ShieldCheck), { size: 12.5 }),
          _cache[12] || (_cache[12] = _createElementVNode2(
            "span",
            null,
            "\u51ED\u636E\u7ECF\u5BBF\u4E3B\u8D26\u53F7\u4FDD\u9669\u7BB1\u52A0\u5BC6\u6258\u7BA1\uFF0C\u4EC5\u7528\u4E8E\u76F4\u8FDE\u7F51\u6613\u4E91\u5B98\u65B9\u63A5\u53E3",
            -1
            /* CACHED */
          ))
        ])
      ], 8, _hoisted_13);
    };
  }
});
__ceru_component3.__scopeId = "data-v-6706aa668e2b";
var LoginModal_default = __ceru_component3;
return function(bridge){const style=bridge.root.ownerDocument.createElement("style");style.textContent="/* <stdin> */\n.wy-login[data-v-6706aa668e2b] {\n  display: flex;\n  flex-direction: column;\n  gap: 18px;\n  padding: 6px 18px 18px;\n  color: var(--am-fg);\n}\n.wy-qr-stage[data-v-6706aa668e2b] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 14px;\n  padding: 4px 0 0;\n}\n.wy-qr-glow-wrap[data-v-6706aa668e2b] {\n  position: relative;\n  display: grid;\n  place-items: center;\n  padding: 6px;\n}\n.wy-qr-aura[data-v-6706aa668e2b] {\n  position: absolute;\n  inset: -8px;\n  border-radius: 30px;\n  background:\n    radial-gradient(\n      circle at 50% 45%,\n      color-mix(in srgb, var(--am-accent) 26%, transparent),\n      transparent 70%);\n  filter: blur(18px);\n  pointer-events: none;\n  z-index: 0;\n}\n.wy-qr-box[data-v-6706aa668e2b] {\n  position: relative;\n  z-index: 1;\n  display: grid;\n  place-items: center;\n  width: 212px;\n  height: 212px;\n  padding: 12px;\n  border-radius: 20px;\n  background: #ffffff;\n  border: 1px solid rgba(255, 255, 255, 0.22);\n  box-shadow: 0 16px 36px -10px rgba(0, 0, 0, 0.42), 0 2px 8px rgba(0, 0, 0, 0.14);\n  overflow: hidden;\n  transition: transform 240ms var(--am-spring), box-shadow 240ms var(--am-spring);\n}\n.wy-qr-box[data-v-6706aa668e2b]:hover {\n  transform: translateY(-1.5px);\n}\n.wy-qr-box.dimmed .wy-qr-img[data-v-6706aa668e2b] {\n  opacity: 0.16;\n  filter: blur(1.5px);\n}\n.wy-qr-img[data-v-6706aa668e2b] {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n  border-radius: 8px;\n  transition: opacity 200ms ease, filter 200ms ease;\n}\n.wy-qr-empty[data-v-6706aa668e2b] {\n  width: 100%;\n  height: 100%;\n  border-radius: 10px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  font-size: 12px;\n  color: #71717a;\n}\n.wy-qr-overlay[data-v-6706aa668e2b] {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  font-size: 13px;\n  font-weight: 600;\n  backdrop-filter: blur(10px);\n  -webkit-backdrop-filter: blur(10px);\n  background: rgba(255, 255, 255, 0.9);\n  color: #18181b;\n}\n.wy-qr-overlay strong[data-v-6706aa668e2b] {\n  font-size: 14.5px;\n  font-weight: 700;\n}\n.wy-qr-overlay.ok[data-v-6706aa668e2b] {\n  color: var(--am-accent);\n}\n.wy-qr-copy[data-v-6706aa668e2b] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n  text-align: center;\n}\n.wy-qr-headline[data-v-6706aa668e2b] {\n  font-size: 14px;\n  font-weight: 670;\n  letter-spacing: -0.015em;\n  color: var(--am-fg);\n}\n.wy-qr-headline.ok[data-v-6706aa668e2b] {\n  color: #10b981;\n}\n.wy-qr-headline.err[data-v-6706aa668e2b] {\n  color: var(--am-danger);\n}\n.wy-cookie-stage[data-v-6706aa668e2b] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  min-height: 292px;\n  justify-content: space-between;\n}\n.wy-cookie-card[data-v-6706aa668e2b] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  padding: 14px;\n  border-radius: 14px;\n  border: 1px solid var(--am-border);\n  background: var(--am-surface);\n}\n.wy-cookie-label[data-v-6706aa668e2b] {\n  font-size: 12.5px;\n  font-weight: 640;\n  color: var(--am-fg);\n}\n.wy-cookie-input[data-v-6706aa668e2b] {\n  width: 100%;\n  resize: none;\n  min-height: 126px;\n  border-radius: 11px;\n  border: 1px solid var(--am-border-strong);\n  background: var(--am-input-bg);\n  color: var(--am-fg);\n  padding: 10px 12px;\n  font-size: 12px;\n  line-height: 1.5;\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    monospace;\n  outline: none;\n  box-sizing: border-box;\n  transition:\n    border-color 160ms var(--am-spring),\n    box-shadow 160ms var(--am-spring),\n    background-color 160ms ease;\n}\n.wy-cookie-input[data-v-6706aa668e2b]:focus {\n  background: var(--am-input-focus-bg);\n  border-color: var(--am-accent);\n  box-shadow: 0 0 0 3px var(--am-accent-ring);\n}\n.wy-cookie-tip[data-v-6706aa668e2b] {\n  margin: 0;\n  font-size: 11.5px;\n  color: var(--am-fg-muted);\n  line-height: 1.5;\n}\n.wy-cookie-tip code[data-v-6706aa668e2b] {\n  padding: 1px 4px;\n  border-radius: 4px;\n  background: var(--am-muted-surface);\n  color: var(--am-fg-secondary);\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    monospace;\n  font-size: 11px;\n}\n.wy-login-status[data-v-6706aa668e2b] {\n  margin: 0;\n  max-width: 290px;\n  font-size: 12px;\n  line-height: 1.45;\n  color: var(--am-fg-secondary);\n  text-align: center;\n}\n.wy-login-status.err[data-v-6706aa668e2b] {\n  color: var(--am-danger);\n}\n.wy-login-status.ok[data-v-6706aa668e2b] {\n  color: #10b981;\n}\n.wy-login-trust[data-v-6706aa668e2b] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  padding-top: 8px;\n  border-top: 1px solid var(--am-hairline);\n  font-size: 11px;\n  color: var(--am-fg-muted);\n  text-align: center;\n}\n.wy-spin[data-v-6706aa668e2b] {\n  animation: wy-rotate-6706aa668e2b 1s linear infinite;\n}\n@keyframes wy-rotate-6706aa668e2b {\n  to {\n    transform: rotate(360deg);\n  }\n}\n\n/* <stdin> */\n.ui-btn[data-v-7242a05de009] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  border-radius: 9px;\n  border: 1px solid transparent;\n  font: inherit;\n  font-size: 12.5px;\n  font-weight: 560;\n  line-height: 1;\n  white-space: nowrap;\n  cursor: pointer;\n  user-select: none;\n  outline: none;\n  transition:\n    background-color 170ms var(--am-spring),\n    border-color 170ms var(--am-spring),\n    color 170ms var(--am-spring),\n    transform 130ms var(--am-spring),\n    box-shadow 170ms var(--am-spring),\n    opacity 150ms ease;\n}\n.ui-btn[data-v-7242a05de009]:active:not(:disabled) {\n  transform: scale(0.965);\n}\n.ui-btn[data-v-7242a05de009]:focus-visible {\n  box-shadow: 0 0 0 3px var(--am-accent-ring);\n}\n.ui-btn[data-v-7242a05de009]:disabled {\n  opacity: 0.46;\n  cursor: not-allowed;\n}\n.ui-btn.sm[data-v-7242a05de009] {\n  height: 30px;\n  padding: 0 11px;\n  font-size: 12px;\n  border-radius: 8px;\n}\n.ui-btn.md[data-v-7242a05de009] {\n  height: 34px;\n  padding: 0 14px;\n}\n.ui-btn.lg[data-v-7242a05de009] {\n  height: 40px;\n  padding: 0 18px;\n  font-size: 13.5px;\n  border-radius: 10px;\n}\n.ui-btn.icon[data-v-7242a05de009] {\n  width: 32px;\n  height: 32px;\n  padding: 0;\n  border-radius: 8px;\n}\n.ui-btn.pill[data-v-7242a05de009] {\n  border-radius: 999px;\n}\n.ui-btn.primary[data-v-7242a05de009] {\n  background: var(--am-accent);\n  color: var(--am-accent-fg);\n  box-shadow: 0 2px 8px color-mix(in srgb, var(--am-accent) 28%, transparent);\n}\n.ui-btn.primary[data-v-7242a05de009]:hover:not(:disabled) {\n  filter: brightness(1.06);\n}\n.ui-btn.secondary[data-v-7242a05de009] {\n  background: var(--am-muted-surface);\n  color: var(--am-fg);\n}\n.ui-btn.secondary[data-v-7242a05de009]:hover:not(:disabled) {\n  background: var(--am-surface-active);\n}\n.ui-btn.outline[data-v-7242a05de009] {\n  background: transparent;\n  border-color: var(--am-border-strong);\n  color: var(--am-fg);\n}\n.ui-btn.outline[data-v-7242a05de009]:hover:not(:disabled) {\n  background: var(--am-surface-hover);\n}\n.ui-btn.ghost[data-v-7242a05de009] {\n  background: transparent;\n  color: var(--am-fg-secondary);\n}\n.ui-btn.ghost[data-v-7242a05de009]:hover:not(:disabled) {\n  background: var(--am-surface-hover);\n  color: var(--am-fg);\n}\n.ui-btn.glass[data-v-7242a05de009] {\n  background: rgba(255, 255, 255, 0.16);\n  backdrop-filter: blur(16px) saturate(160%);\n  -webkit-backdrop-filter: blur(16px) saturate(160%);\n  border-color: rgba(255, 255, 255, 0.18);\n  color: #ffffff;\n}\n.ui-btn.glass[data-v-7242a05de009]:hover:not(:disabled) {\n  background: rgba(255, 255, 255, 0.25);\n}\n.ui-btn.destructive[data-v-7242a05de009] {\n  background: var(--am-danger-soft);\n  color: var(--am-danger);\n}\n.ui-btn.destructive[data-v-7242a05de009]:hover:not(:disabled) {\n  filter: brightness(1.08);\n}\n\n/* <stdin> */\n:host {\n  display: block;\n  width: 100%;\n  max-width: 100%;\n  min-width: 0;\n  height: 100%;\n  min-height: 0;\n  contain: inline-size;\n  overflow-x: clip;\n  font-family:\n    -apple-system,\n    BlinkMacSystemFont,\n    \"SF Pro Display\",\n    \"SF Pro Text\",\n    \"PingFang SC\",\n    \"Hiragino Sans GB\",\n    \"Microsoft YaHei UI\",\n    system-ui,\n    sans-serif;\n  -webkit-font-smoothing: antialiased;\n  -moz-osx-font-smoothing: grayscale;\n  text-rendering: optimizeLegibility;\n  --am-accent: #ec4141;\n  --am-accent-fg: #ffffff;\n  --am-accent-soft: color-mix(in srgb, var(--am-accent) 13%, transparent);\n  --am-accent-ring: color-mix(in srgb, var(--am-accent) 32%, transparent);\n  --am-bg: transparent;\n  --am-fg: var(--td-text-color-primary, #09090b);\n  --am-fg-secondary: var(--td-text-color-secondary, #52525b);\n  --am-fg-muted: var(--td-text-color-placeholder, #71717a);\n  --am-surface: rgba(255, 255, 255, 0.76);\n  --am-surface-solid: var(--td-bg-color-container, #ffffff);\n  --am-surface-hover: rgba(0, 0, 0, 0.042);\n  --am-surface-active: rgba(0, 0, 0, 0.068);\n  --am-muted-surface: rgba(0, 0, 0, 0.045);\n  --am-header-glass: rgba(250, 250, 250, 0.78);\n  --am-border: rgba(0, 0, 0, 0.075);\n  --am-border-strong: rgba(0, 0, 0, 0.13);\n  --am-hairline: rgba(0, 0, 0, 0.055);\n  --am-input-bg: rgba(0, 0, 0, 0.04);\n  --am-input-focus-bg: #ffffff;\n  --am-tab-track: rgba(0, 0, 0, 0.06);\n  --am-tab-thumb: #ffffff;\n  --am-tab-active-fg: #09090b;\n  --am-tab-thumb-shadow: 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06);\n  --am-scrollbar-thumb: rgba(0, 0, 0, 0.16);\n  --am-scrollbar-thumb-hover: rgba(0, 0, 0, 0.3);\n  --am-cover-shadow: 0 8px 22px -6px rgba(0, 0, 0, 0.16), 0 2px 6px rgba(0, 0, 0, 0.06);\n  --am-cover-shadow-hover: 0 16px 34px -8px rgba(0, 0, 0, 0.24), 0 4px 10px rgba(0, 0, 0, 0.08);\n  --am-modal-shadow: 0 24px 64px -12px rgba(0, 0, 0, 0.28);\n  --am-backdrop: rgba(9, 9, 11, 0.36);\n  --am-danger: #e11d48;\n  --am-danger-soft: rgba(225, 29, 72, 0.12);\n  --am-gold: #d97706;\n  --am-gold-soft: rgba(217, 119, 6, 0.13);\n  --am-spring: cubic-bezier(0.22, 1, 0.36, 1);\n  --am-ease-out: cubic-bezier(0.16, 1, 0.3, 1);\n}\n:host([theme-mode=\"dark\"]),\n[data-theme=dark] {\n  color-scheme: dark;\n  --am-accent: #fa2d48;\n  --am-fg: var(--td-text-color-primary, #f4f4f5);\n  --am-fg-secondary: var(--td-text-color-secondary, #a1a1aa);\n  --am-fg-muted: var(--td-text-color-placeholder, #71717a);\n  --am-surface: rgba(255, 255, 255, 0.042);\n  --am-surface-solid: var(--td-bg-color-container, #1c1c1f);\n  --am-surface-hover: rgba(255, 255, 255, 0.064);\n  --am-surface-active: rgba(255, 255, 255, 0.096);\n  --am-muted-surface: rgba(255, 255, 255, 0.056);\n  --am-header-glass: rgba(24, 24, 27, 0.74);\n  --am-border: rgba(255, 255, 255, 0.08);\n  --am-border-strong: rgba(255, 255, 255, 0.15);\n  --am-hairline: rgba(255, 255, 255, 0.06);\n  --am-input-bg: rgba(255, 255, 255, 0.058);\n  --am-input-focus-bg: rgba(255, 255, 255, 0.09);\n  --am-tab-track: rgba(255, 255, 255, 0.075);\n  --am-tab-thumb: rgba(255, 255, 255, 0.16);\n  --am-tab-active-fg: #ffffff;\n  --am-tab-thumb-shadow: 0 1px 3px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.09);\n  --am-scrollbar-thumb: rgba(255, 255, 255, 0.16);\n  --am-scrollbar-thumb-hover: rgba(255, 255, 255, 0.3);\n  --am-cover-shadow: 0 10px 26px -6px rgba(0, 0, 0, 0.48), 0 2px 6px rgba(0, 0, 0, 0.28);\n  --am-cover-shadow-hover: 0 18px 38px -8px rgba(0, 0, 0, 0.62), 0 4px 12px rgba(0, 0, 0, 0.35);\n  --am-modal-shadow: 0 28px 72px -12px rgba(0, 0, 0, 0.72);\n  --am-backdrop: rgba(0, 0, 0, 0.58);\n  --am-danger: #fb7185;\n  --am-danger-soft: rgba(251, 113, 133, 0.15);\n  --am-gold: #fbbf24;\n  --am-gold-soft: rgba(251, 191, 36, 0.15);\n}\n:host > div {\n  width: 100%;\n  max-width: 100%;\n  height: 100%;\n  min-width: 0;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n  box-sizing: border-box;\n}\n*,\n*::before,\n*::after {\n  box-sizing: border-box;\n}\n.am-viewport {\n  position: relative;\n  flex: 1 1 auto;\n  width: 100%;\n  height: 100%;\n  min-width: 0;\n  min-height: 0;\n  contain: inline-size;\n  overflow-y: auto;\n  overflow-x: hidden;\n  overscroll-behavior: contain;\n  scroll-behavior: auto;\n  color: var(--am-fg);\n  scrollbar-width: auto;\n  scrollbar-color: auto;\n}\n.am-viewport:not(.am-home-bleed) {\n  max-width: 100%;\n}\n.am-viewport.am-home-bleed {\n  width: auto;\n  max-width: none;\n  margin-left: -2rem;\n  margin-right: -2rem;\n}\n.am-viewport::-webkit-scrollbar {\n  width: 0.375rem;\n  height: 0.375rem;\n}\n.am-viewport::-webkit-scrollbar-button {\n  display: none;\n  width: 0;\n  height: 0;\n}\n.am-viewport::-webkit-scrollbar-track {\n  background: transparent;\n}\n.am-viewport::-webkit-scrollbar-thumb {\n  background: var(--td-scrollbar-color, var(--am-scrollbar-thumb));\n  border-radius: 999px;\n}\n.am-viewport::-webkit-scrollbar-thumb:hover {\n  background: var(--td-scrollbar-hover-color, var(--am-scrollbar-thumb-hover));\n}\n.am-page-inner {\n  width: 100%;\n  max-width: 100%;\n  min-width: 0;\n  contain: inline-size;\n  overflow-x: clip;\n  padding: 6px 2rem 72px;\n}\n.am-input-wrap {\n  position: relative;\n  display: flex;\n  align-items: center;\n  width: 100%;\n}\n.am-input-icon {\n  position: absolute;\n  left: 12px;\n  color: var(--am-fg-muted);\n  pointer-events: none;\n  display: flex;\n  align-items: center;\n}\n.am-input {\n  width: 100%;\n  height: 36px;\n  padding: 0 12px;\n  border-radius: 9px;\n  border: 1px solid var(--am-border);\n  background: var(--am-input-bg);\n  color: var(--am-fg);\n  font: inherit;\n  font-size: 13px;\n  outline: none;\n  transition:\n    background-color 180ms var(--am-spring),\n    border-color 180ms var(--am-spring),\n    box-shadow 180ms var(--am-spring);\n}\n.am-input.with-icon {\n  padding-left: 36px;\n}\n.am-input::placeholder {\n  color: var(--am-fg-muted);\n}\n.am-input:focus {\n  background: var(--am-input-focus-bg);\n  border-color: var(--am-accent);\n  box-shadow: 0 0 0 3px var(--am-accent-soft);\n}\n.am-textarea {\n  width: 100%;\n  min-height: 112px;\n  padding: 10px 12px;\n  border-radius: 10px;\n  border: 1px solid var(--am-border);\n  background: var(--am-input-bg);\n  color: var(--am-fg);\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    monospace;\n  font-size: 12px;\n  line-height: 1.55;\n  resize: vertical;\n  outline: none;\n  transition:\n    background-color 180ms var(--am-spring),\n    border-color 180ms var(--am-spring),\n    box-shadow 180ms var(--am-spring);\n}\n.am-textarea:focus {\n  background: var(--am-input-focus-bg);\n  border-color: var(--am-accent);\n  box-shadow: 0 0 0 3px var(--am-accent-soft);\n}\n.am-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  height: 20px;\n  padding: 0 7px;\n  border-radius: 6px;\n  font-size: 11px;\n  font-weight: 600;\n  letter-spacing: 0.01em;\n  line-height: 1;\n  white-space: nowrap;\n}\n.am-badge.default {\n  background: var(--am-muted-surface);\n  color: var(--am-fg-secondary);\n}\n.am-badge.accent {\n  background: var(--am-accent-soft);\n  color: var(--am-accent);\n}\n.am-badge.gold {\n  background: var(--am-gold-soft);\n  color: var(--am-gold);\n}\n.am-badge.danger {\n  background: var(--am-danger-soft);\n  color: var(--am-danger);\n}\n.am-section {\n  margin-top: 28px;\n}\n.am-section-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 14px;\n  flex-wrap: wrap;\n}\n.am-section-title {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 700;\n  letter-spacing: -0.02em;\n  color: var(--am-fg);\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n}\n.am-section-sub {\n  font-size: 12.5px;\n  font-weight: 400;\n  color: var(--am-fg-secondary);\n}\n.am-cover-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(156px, 1fr));\n  gap: 20px 18px;\n}\n.am-tracks-two-col {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  column-gap: 28px;\n  row-gap: 2px;\n}\n@media (max-width: 780px) {\n  .am-page-inner {\n    padding: 8px 18px 60px;\n  }\n  .am-tracks-two-col {\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .am-cover-grid {\n    grid-template-columns: repeat(auto-fill, minmax(136px, 1fr));\n    gap: 16px 14px;\n  }\n}\n.am-fade-slide-enter-active {\n  transition: opacity 180ms var(--am-spring), transform 180ms var(--am-spring);\n}\n.am-fade-slide-leave-active {\n  transition: opacity 105ms ease-out, transform 105ms ease-out;\n}\n.am-fade-slide-enter-from {\n  opacity: 0;\n  transform: translateY(6px);\n}\n.am-fade-slide-leave-to {\n  opacity: 0;\n  transform: translateY(-4px);\n}\n.am-nav-push-enter-active,\n.am-nav-pop-enter-active {\n  transition: opacity 195ms var(--am-spring), transform 210ms var(--am-spring);\n  will-change: opacity, transform;\n}\n.am-nav-push-leave-active,\n.am-nav-pop-leave-active {\n  transition: opacity 110ms ease-out, transform 115ms ease-out;\n  will-change: opacity, transform;\n}\n.am-nav-push-enter-from {\n  opacity: 0;\n  transform: translate3d(22px, 0, 0);\n}\n.am-nav-push-leave-to {\n  opacity: 0;\n  transform: translate3d(-14px, 0, 0);\n}\n.am-nav-pop-enter-from {\n  opacity: 0;\n  transform: translate3d(-22px, 0, 0);\n}\n.am-nav-pop-leave-to {\n  opacity: 0;\n  transform: translate3d(14px, 0, 0);\n}\n.am-eq {\n  display: inline-flex;\n  align-items: flex-end;\n  gap: 2px;\n  height: 12px;\n}\n.am-eq span {\n  width: 2.5px;\n  border-radius: 2px;\n  background: currentColor;\n  animation: am-eq-bounce 1s ease-in-out infinite;\n}\n.am-eq span:nth-child(1) {\n  height: 55%;\n  animation-delay: 0ms;\n}\n.am-eq span:nth-child(2) {\n  height: 100%;\n  animation-delay: 180ms;\n}\n.am-eq span:nth-child(3) {\n  height: 40%;\n  animation-delay: 340ms;\n}\n.am-eq span:nth-child(4) {\n  height: 80%;\n  animation-delay: 110ms;\n}\n@keyframes am-eq-bounce {\n  0%, 100% {\n    transform: scaleY(0.35);\n  }\n  50% {\n    transform: scaleY(1);\n  }\n}\n@keyframes am-spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.am-spin {\n  animation: am-spin 680ms linear infinite;\n}\n\n/* <stdin> */\n.ui-tabs[data-v-3eabeb6bdc65] {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  padding: 3px;\n  border-radius: 10px;\n  background: var(--am-tab-track);\n  user-select: none;\n  max-width: 100%;\n}\n.ui-tabs.block[data-v-3eabeb6bdc65] {\n  display: flex;\n  width: 100%;\n}\n.ui-tabs.sm[data-v-3eabeb6bdc65] {\n  padding: 2.5px;\n  border-radius: 8px;\n}\n.ui-tabs-thumb[data-v-3eabeb6bdc65] {\n  position: absolute;\n  top: 3px;\n  bottom: 3px;\n  left: 0;\n  border-radius: 7.5px;\n  background: var(--am-tab-thumb);\n  box-shadow: var(--am-tab-thumb-shadow);\n  pointer-events: none;\n  z-index: 0;\n}\n.ui-tabs.sm .ui-tabs-thumb[data-v-3eabeb6bdc65] {\n  top: 2.5px;\n  bottom: 2.5px;\n  border-radius: 6px;\n}\n.ui-tabs-thumb.animated[data-v-3eabeb6bdc65] {\n  transition: transform 240ms var(--am-spring), width 240ms var(--am-spring);\n}\n.ui-tabs-btn[data-v-3eabeb6bdc65] {\n  position: relative;\n  z-index: 1;\n  border: 0;\n  background: transparent;\n  color: var(--am-fg-secondary);\n  height: 28px;\n  padding: 0 13px;\n  border-radius: 7.5px;\n  font: inherit;\n  font-size: 12.5px;\n  font-weight: 550;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  white-space: nowrap;\n  transition: color 160ms ease;\n}\n.ui-tabs.block .ui-tabs-btn[data-v-3eabeb6bdc65] {\n  flex: 1 1 0;\n  height: 30px;\n}\n.ui-tabs.sm .ui-tabs-btn[data-v-3eabeb6bdc65] {\n  height: 25px;\n  padding: 0 10px;\n  font-size: 12px;\n}\n.ui-tabs-btn[data-v-3eabeb6bdc65]:hover {\n  color: var(--am-fg);\n}\n.ui-tabs-btn.active[data-v-3eabeb6bdc65] {\n  color: var(--am-tab-active-fg, var(--am-fg));\n  font-weight: 600;\n}\n.ui-tabs-badge[data-v-3eabeb6bdc65] {\n  font-size: 10.5px;\n  font-weight: 600;\n  padding: 1px 5px;\n  border-radius: 999px;\n  background: var(--am-muted-surface);\n  color: var(--am-fg-secondary);\n  font-variant-numeric: tabular-nums;\n}\n";bridge.root.append(style);bridge.onDispose(()=>style.remove());return __ceruDeps.sdk.mountComponent(LoginModal_default,bridge);};};

// Visible plugin surface: recommend
const ViewRecommendSurface = /* @ceru-self-contained */ function ViewRecommendSurface(__ceruDeps){
const _defineComponent6 = __ceruDeps.vue["defineComponent"];
const _unref5 = __ceruDeps.vue["unref"];
const _createCommentVNode6 = __ceruDeps.vue["createCommentVNode"];
const _createElementVNode5 = __ceruDeps.vue["createElementVNode"];
const _toDisplayString5 = __ceruDeps.vue["toDisplayString"];
const _withCtx2 = __ceruDeps.vue["withCtx"];
const _createVNode3 = __ceruDeps.vue["createVNode"];
const _openBlock6 = __ceruDeps.vue["openBlock"];
const _createBlock4 = __ceruDeps.vue["createBlock"];
const _renderList3 = __ceruDeps.vue["renderList"];
const _Fragment5 = __ceruDeps.vue["Fragment"];
const _createElementBlock6 = __ceruDeps.vue["createElementBlock"];
const _createTextVNode = __ceruDeps.vue["createTextVNode"];
const _withModifiers4 = __ceruDeps.vue["withModifiers"];
const _normalizeClass5 = __ceruDeps.vue["normalizeClass"];
const _Transition2 = __ceruDeps.vue["Transition"];
const _normalizeStyle3 = __ceruDeps.vue["normalizeStyle"];
const computed = __ceruDeps.vue["computed"];
const markRaw = __ceruDeps.vue["markRaw"];
const onBeforeUnmount4 = __ceruDeps.vue["onBeforeUnmount"];
const onMounted4 = __ceruDeps.vue["onMounted"];
const ref4 = __ceruDeps.vue["ref"];
const useAction = __ceruDeps.sdk["useAction"];
const useView = __ceruDeps.sdk["useView"];
const useViewState = __ceruDeps.sdk["useViewState"];
const h2 = __ceruDeps.vue["h"];
const h = __ceruDeps.vue["h"];
const _defineComponent = __ceruDeps.vue["defineComponent"];
const _normalizeClass = __ceruDeps.vue["normalizeClass"];
const _normalizeStyle = __ceruDeps.vue["normalizeStyle"];
const _openBlock = __ceruDeps.vue["openBlock"];
const _createElementBlock = __ceruDeps.vue["createElementBlock"];
const _createCommentVNode = __ceruDeps.vue["createCommentVNode"];
const _renderList = __ceruDeps.vue["renderList"];
const _Fragment = __ceruDeps.vue["Fragment"];
const _toDisplayString = __ceruDeps.vue["toDisplayString"];
const _createElementVNode = __ceruDeps.vue["createElementVNode"];
const nextTick = __ceruDeps.vue["nextTick"];
const onBeforeUnmount = __ceruDeps.vue["onBeforeUnmount"];
const onMounted = __ceruDeps.vue["onMounted"];
const ref = __ceruDeps.vue["ref"];
const watch = __ceruDeps.vue["watch"];
const _defineComponent2 = __ceruDeps.vue["defineComponent"];
const _unref = __ceruDeps.vue["unref"];
const _openBlock2 = __ceruDeps.vue["openBlock"];
const _createBlock = __ceruDeps.vue["createBlock"];
const _createCommentVNode2 = __ceruDeps.vue["createCommentVNode"];
const _renderSlot = __ceruDeps.vue["renderSlot"];
const _normalizeClass2 = __ceruDeps.vue["normalizeClass"];
const _createElementBlock2 = __ceruDeps.vue["createElementBlock"];
const _defineComponent3 = __ceruDeps.vue["defineComponent"];
const _openBlock3 = __ceruDeps.vue["openBlock"];
const _createElementBlock3 = __ceruDeps.vue["createElementBlock"];
const _createCommentVNode3 = __ceruDeps.vue["createCommentVNode"];
const _unref2 = __ceruDeps.vue["unref"];
const _createBlock2 = __ceruDeps.vue["createBlock"];
const _normalizeClass3 = __ceruDeps.vue["normalizeClass"];
const _createElementVNode2 = __ceruDeps.vue["createElementVNode"];
const _toDisplayString2 = __ceruDeps.vue["toDisplayString"];
const _renderList2 = __ceruDeps.vue["renderList"];
const _Fragment2 = __ceruDeps.vue["Fragment"];
const _resolveDynamicComponent = __ceruDeps.vue["resolveDynamicComponent"];
const _withModifiers = __ceruDeps.vue["withModifiers"];
const _normalizeStyle2 = __ceruDeps.vue["normalizeStyle"];
const _Transition = __ceruDeps.vue["Transition"];
const _withCtx = __ceruDeps.vue["withCtx"];
const nextTick2 = __ceruDeps.vue["nextTick"];
const onBeforeUnmount2 = __ceruDeps.vue["onBeforeUnmount"];
const onMounted2 = __ceruDeps.vue["onMounted"];
const ref2 = __ceruDeps.vue["ref"];
const watch2 = __ceruDeps.vue["watch"];
const _defineComponent4 = __ceruDeps.vue["defineComponent"];
const _normalizeClass4 = __ceruDeps.vue["normalizeClass"];
const _openBlock4 = __ceruDeps.vue["openBlock"];
const _createElementBlock4 = __ceruDeps.vue["createElementBlock"];
const _createCommentVNode4 = __ceruDeps.vue["createCommentVNode"];
const _unref3 = __ceruDeps.vue["unref"];
const _createBlock3 = __ceruDeps.vue["createBlock"];
const _toDisplayString3 = __ceruDeps.vue["toDisplayString"];
const _createVNode = __ceruDeps.vue["createVNode"];
const _Fragment3 = __ceruDeps.vue["Fragment"];
const _withModifiers2 = __ceruDeps.vue["withModifiers"];
const _createElementVNode3 = __ceruDeps.vue["createElementVNode"];
const nextTick3 = __ceruDeps.vue["nextTick"];
const onBeforeUnmount3 = __ceruDeps.vue["onBeforeUnmount"];
const onMounted3 = __ceruDeps.vue["onMounted"];
const ref3 = __ceruDeps.vue["ref"];
const watch3 = __ceruDeps.vue["watch"];
const _defineComponent5 = __ceruDeps.vue["defineComponent"];
const _openBlock5 = __ceruDeps.vue["openBlock"];
const _createElementBlock5 = __ceruDeps.vue["createElementBlock"];
const _createCommentVNode5 = __ceruDeps.vue["createCommentVNode"];
const _unref4 = __ceruDeps.vue["unref"];
const _createVNode2 = __ceruDeps.vue["createVNode"];
const _createElementVNode4 = __ceruDeps.vue["createElementVNode"];
const _toDisplayString4 = __ceruDeps.vue["toDisplayString"];
const _withModifiers3 = __ceruDeps.vue["withModifiers"];
const _Fragment4 = __ceruDeps.vue["Fragment"];
var hasA11yProp = (props) => {
  for (const prop in props) {
    if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
      return true;
    }
  }
  return false;
};
var isEmptyString = (value) => value === "";
var mergeClasses = (...classes) => classes.filter((className, index, array) => {
  return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();
var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
var toCamelCase = (string) => string.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase()
);
var toPascalCase = (string) => {
  const camelCase = toCamelCase(string);
  return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
var defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": 2,
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
};
var Icon = ({
  name,
  iconNode,
  absoluteStrokeWidth,
  "absolute-stroke-width": absoluteStrokeWidthKebabCase,
  strokeWidth,
  "stroke-width": strokeWidthKebabCase,
  size = defaultAttributes.width,
  color = defaultAttributes.stroke,
  ...props
}, { slots }) => {
  return h(
    "svg",
    {
      ...defaultAttributes,
      ...props,
      width: size,
      height: size,
      stroke: color,
      "stroke-width": isEmptyString(absoluteStrokeWidth) || isEmptyString(absoluteStrokeWidthKebabCase) || absoluteStrokeWidth === true || absoluteStrokeWidthKebabCase === true ? Number(strokeWidth || strokeWidthKebabCase || defaultAttributes["stroke-width"]) * 24 / Number(size) : strokeWidth || strokeWidthKebabCase || defaultAttributes["stroke-width"],
      class: mergeClasses(
        "lucide",
        props.class,
        ...name ? [`lucide-${toKebabCase(toPascalCase(name))}-icon`, `lucide-${toKebabCase(name)}`] : ["lucide-icon"]
      ),
      ...!slots.default && !hasA11yProp(props) && { "aria-hidden": "true" }
    },
    [...iconNode.map((child) => h(...child)), ...slots.default ? [slots.default()] : []]
  );
};
var createLucideIcon = (iconName, iconNode) => (props, { slots, attrs }) => h2(
  Icon,
  {
    ...attrs,
    ...props,
    iconNode,
    name: iconName
  },
  slots
);
var ChevronDown = createLucideIcon("chevron-down", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
var ChevronUp = createLucideIcon("chevron-up", [
  ["path", { d: "m18 15-6-6-6 6", key: "153udz" }]
]);
var Compass = createLucideIcon("compass", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  [
    "path",
    {
      d: "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",
      key: "9ktpf1"
    }
  ]
]);
var Copy = createLucideIcon("copy", [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
]);
var Disc3 = createLucideIcon("disc-3", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M6 12c0-1.7.7-3.2 1.8-4.2", key: "oqkarx" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ["path", { d: "M18 12c0 1.7-.7 3.2-1.8 4.2", key: "1eah9h" }]
]);
var Download = createLucideIcon("download", [
  ["path", { d: "M12 15V3", key: "m9g1x1" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
]);
var Ellipsis = createLucideIcon("ellipsis", [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
  ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
]);
var ExternalLink = createLucideIcon("external-link", [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
]);
var Flame = createLucideIcon("flame", [
  [
    "path",
    {
      d: "M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",
      key: "1slcih"
    }
  ]
]);
var HeartPulse = createLucideIcon("heart-pulse", [
  [
    "path",
    {
      d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
      key: "mvr1a0"
    }
  ],
  ["path", { d: "M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27", key: "auskq0" }]
]);
var Heart = createLucideIcon("heart", [
  [
    "path",
    {
      d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
      key: "mvr1a0"
    }
  ]
]);
var ListPlus = createLucideIcon("list-plus", [
  ["path", { d: "M16 5H3", key: "m91uny" }],
  ["path", { d: "M11 12H3", key: "51ecnj" }],
  ["path", { d: "M16 19H3", key: "zzsher" }],
  ["path", { d: "M18 9v6", key: "1twb98" }],
  ["path", { d: "M21 12h-6", key: "bt1uis" }]
]);
var LoaderCircle = createLucideIcon("loader-circle", [
  ["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]
]);
var Music2 = createLucideIcon("music-2", [
  ["circle", { cx: "8", cy: "18", r: "4", key: "1fc0mg" }],
  ["path", { d: "M12 18V2l7 4", key: "g04rme" }]
]);
var Music = createLucideIcon("music", [
  ["path", { d: "M9 18V5l12-2v13", key: "1jmyc2" }],
  ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
  ["circle", { cx: "18", cy: "16", r: "3", key: "1hluhg" }]
]);
var Play = createLucideIcon("play", [
  [
    "path",
    {
      d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
      key: "10ikf1"
    }
  ]
]);
var Radio = createLucideIcon("radio", [
  ["path", { d: "M16.247 7.761a6 6 0 0 1 0 8.478", key: "1fwjs5" }],
  ["path", { d: "M19.075 4.933a10 10 0 0 1 0 14.134", key: "ehdyv1" }],
  ["path", { d: "M4.925 19.067a10 10 0 0 1 0-14.134", key: "1q22gi" }],
  ["path", { d: "M7.753 16.239a6 6 0 0 1 0-8.478", key: "r2q7qm" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
]);
var RefreshCw = createLucideIcon("refresh-cw", [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
]);
var RotateCcw = createLucideIcon("rotate-ccw", [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
]);
var Sparkles = createLucideIcon("sparkles", [
  [
    "path",
    {
      d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
      key: "1s2grr"
    }
  ],
  ["path", { d: "M20 2v4", key: "1rf3ol" }],
  ["path", { d: "M22 4h-4", key: "gwowj6" }],
  ["circle", { cx: "4", cy: "20", r: "2", key: "6kqj1y" }]
]);
var Trash2 = createLucideIcon("trash-2", [
  ["path", { d: "M10 11v6", key: "nco0om" }],
  ["path", { d: "M14 11v6", key: "outv1u" }],
  ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }]
]);
var UserRound = createLucideIcon("user-round", [
  ["circle", { cx: "12", cy: "8", r: "5", key: "1hypcn" }],
  ["path", { d: "M20 21a8 8 0 0 0-16 0", key: "rfgkzh" }]
]);
var PERMISSION_KEYS = {
  NETWORK: "wy.network",
  CREDENTIAL: "wy.credential",
  PLAYER_CONTROL: "wy.player.control",
  PLAYER_READ: "wy.player.read",
  LIBRARY_READ: "wy.library.read",
  LIBRARY_WRITE: "wy.library.write",
  LIBRARY_DELETE: "wy.library.delete",
  LIBRARY_INTERCEPT: "wy.library.intercept"
};
var PERMISSION_LABELS = {
  [PERMISSION_KEYS.NETWORK]: "\u7F51\u7EDC\u8BBF\u95EE",
  [PERMISSION_KEYS.CREDENTIAL]: "\u8D26\u53F7\u51ED\u636E",
  [PERMISSION_KEYS.PLAYER_CONTROL]: "\u64AD\u653E\u63A7\u5236",
  [PERMISSION_KEYS.PLAYER_READ]: "\u64AD\u653E\u72B6\u6001\u8BFB\u53D6",
  [PERMISSION_KEYS.LIBRARY_READ]: "\u6B4C\u5355\u8BFB\u53D6",
  [PERMISSION_KEYS.LIBRARY_WRITE]: "\u6B4C\u5355\u4FEE\u6539",
  [PERMISSION_KEYS.LIBRARY_DELETE]: "\u6B4C\u5355\u5220\u9664",
  [PERMISSION_KEYS.LIBRARY_INTERCEPT]: "\u7EA2\u5FC3\u540C\u6B65\u62E6\u622A"
};
var NEW_SONG_AREAS = [
  { id: 0, label: "\u5168\u90E8" },
  { id: 7, label: "\u534E\u8BED" },
  { id: 96, label: "\u6B27\u7F8E" },
  { id: 8, label: "\u65E5\u672C" },
  { id: 16, label: "\u97E9\u56FD" }
];
function toPlainJson(value) {
  if (value === null || typeof value !== "object") {
    return value;
  }
  return JSON.parse(JSON.stringify(value));
}
function toCompactTrackRef(rawRef, fallbackTitle, fallbackArtist) {
  const src = rawRef && typeof rawRef === "object" ? rawRef : {};
  const srcData = src.data && typeof src.data === "object" ? src.data : {};
  const title = String(fallbackTitle ?? srcData.title ?? "").trim();
  const artistName = String(fallbackArtist ?? srcData.artistName ?? "").trim();
  const data = {};
  if (title) data.title = title;
  if (artistName) data.artistName = artistName;
  const plain = {
    pluginId: String(src.pluginId || ""),
    providerId: String(src.providerId || ""),
    kind: String(src.kind || "track"),
    id: String(src.id || "")
  };
  if (src.scope !== void 0) {
    plain.scope = String(src.scope);
  }
  if (src.connectionId !== void 0) {
    plain.connectionId = String(src.connectionId);
  }
  if (Object.keys(data).length > 0) {
    plain.data = data;
  }
  return plain;
}
var _hoisted_1 = ["aria-selected", "data-tab-val", "onClick"];
var _hoisted_2 = {
  key: 0,
  class: "ui-tabs-badge"
};
var __ceru_component = /* @__PURE__ */ _defineComponent({
  __name: "UiTabs",
  props: {
    modelValue: { type: String, required: true },
    options: { type: Array, required: true },
    size: { type: String, required: false },
    block: { type: Boolean, required: false }
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const trackRef = ref(null);
    const thumbLeft = ref(0);
    const thumbWidth = ref(0);
    const ready = ref(false);
    let observer = null;
    function updateThumb() {
      const el = trackRef.value;
      if (!el) return;
      const activeBtn = el.querySelector(`[data-tab-val="${props.modelValue}"]`);
      if (!activeBtn) return;
      thumbLeft.value = activeBtn.offsetLeft;
      thumbWidth.value = activeBtn.offsetWidth;
      if (!ready.value) {
        requestAnimationFrame(() => {
          ready.value = true;
        });
      }
    }
    watch(
      () => [props.modelValue, props.options.length, props.block],
      () => {
        void nextTick(updateThumb);
      }
    );
    onMounted(() => {
      updateThumb();
      if (typeof ResizeObserver !== "undefined" && trackRef.value) {
        observer = new ResizeObserver(updateThumb);
        observer.observe(trackRef.value);
      }
    });
    onBeforeUnmount(() => {
      observer?.disconnect();
    });
    return (_ctx, _cache) => {
      return _openBlock(), _createElementBlock(
        "div",
        {
          ref_key: "trackRef",
          ref: trackRef,
          class: _normalizeClass(["ui-tabs", [__props.size || "md", { block: __props.block }]]),
          role: "tablist"
        },
        [
          thumbWidth.value > 0 ? (_openBlock(), _createElementBlock(
            "div",
            {
              key: 0,
              class: _normalizeClass(["ui-tabs-thumb", { animated: ready.value }]),
              style: _normalizeStyle({
                width: `${thumbWidth.value}px`,
                transform: `translate3d(${thumbLeft.value}px, 0, 0)`
              })
            },
            null,
            6
            /* CLASS, STYLE */
          )) : _createCommentVNode("v-if", true),
          (_openBlock(true), _createElementBlock(
            _Fragment,
            null,
            _renderList(__props.options, (opt) => {
              return _openBlock(), _createElementBlock("button", {
                key: opt.value,
                type: "button",
                role: "tab",
                class: _normalizeClass(["ui-tabs-btn", { active: __props.modelValue === opt.value }]),
                "aria-selected": __props.modelValue === opt.value,
                "data-tab-val": opt.value,
                onClick: ($event) => emit("update:modelValue", opt.value)
              }, [
                _createElementVNode(
                  "span",
                  null,
                  _toDisplayString(opt.label),
                  1
                  /* TEXT */
                ),
                opt.badge !== void 0 && opt.badge !== "" ? (_openBlock(), _createElementBlock(
                  "span",
                  _hoisted_2,
                  _toDisplayString(opt.badge),
                  1
                  /* TEXT */
                )) : _createCommentVNode("v-if", true)
              ], 10, _hoisted_1);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ],
        2
        /* CLASS */
      );
    };
  }
});
__ceru_component.__scopeId = "data-v-3eabeb6bdc65";
var UiTabs_default = __ceru_component;
var _hoisted_12 = ["type", "disabled", "title"];
var __ceru_component2 = /* @__PURE__ */ _defineComponent2({
  __name: "UiButton",
  props: {
    variant: { type: String, required: false },
    size: { type: String, required: false },
    pill: { type: Boolean, required: false },
    loading: { type: Boolean, required: false },
    disabled: { type: Boolean, required: false },
    title: { type: String, required: false },
    type: { type: String, required: false }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return _openBlock2(), _createElementBlock2("button", {
        type: __props.type || "button",
        class: _normalizeClass2(["ui-btn", [__props.variant || "secondary", __props.size || "md", { pill: __props.pill, loading: __props.loading }]]),
        disabled: __props.disabled || __props.loading,
        title: __props.title
      }, [
        __props.loading ? (_openBlock2(), _createBlock(_unref(LoaderCircle), {
          key: 0,
          size: 14,
          class: "am-spin"
        })) : _createCommentVNode2("v-if", true),
        _renderSlot(_ctx.$slots, "default")
      ], 10, _hoisted_12);
    };
  }
});
__ceru_component2.__scopeId = "data-v-7242a05de009";
var UiButton_default = __ceru_component2;
var _hoisted_13 = {
  key: 0,
  class: "ui-ctx-header"
};
var _hoisted_22 = ["src", "alt"];
var _hoisted_3 = { class: "ui-ctx-head-copy" };
var _hoisted_4 = ["title"];
var _hoisted_5 = ["title"];
var _hoisted_6 = { class: "ui-ctx-list" };
var _hoisted_7 = {
  key: 0,
  class: "ui-ctx-divider"
};
var _hoisted_8 = ["disabled", "onClick"];
var _hoisted_9 = { class: "ui-ctx-label" };
var __ceru_component3 = /* @__PURE__ */ _defineComponent3({
  __name: "UiContextMenu",
  props: {
    open: { type: Boolean, required: true },
    x: { type: Number, required: true },
    y: { type: Number, required: true },
    header: { type: Object, required: false },
    items: { type: Array, required: true }
  },
  emits: ["close", "select"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const backdropRef = ref2(null);
    const panelRef = ref2(null);
    const posLeft = ref2(12);
    const posTop = ref2(12);
    async function updatePosition() {
      if (!props.open) return;
      posLeft.value = Math.max(8, props.x);
      posTop.value = Math.max(8, props.y);
      await nextTick2();
      const backdrop = backdropRef.value;
      const panel = panelRef.value;
      if (!backdrop || !panel) return;
      const bRect = backdrop.getBoundingClientRect();
      const pRect = panel.getBoundingClientRect();
      const localX = props.x - bRect.left;
      const localY = props.y - bRect.top;
      const maxLeft = Math.max(8, bRect.width - pRect.width - 8);
      const maxTop = Math.max(8, bRect.height - pRect.height - 8);
      posLeft.value = Math.max(8, Math.min(localX, maxLeft));
      posTop.value = Math.max(8, Math.min(localY, maxTop));
    }
    watch2(
      () => [props.open, props.x, props.y, props.items.length],
      () => {
        void updatePosition();
      },
      { immediate: true }
    );
    function onKeydown(e) {
      if (props.open && e.key === "Escape") {
        emit("close");
      }
    }
    function onWindowBlur() {
      if (props.open) {
        emit("close");
      }
    }
    onMounted2(() => {
      window.addEventListener("keydown", onKeydown);
      window.addEventListener("blur", onWindowBlur);
    });
    onBeforeUnmount2(() => {
      window.removeEventListener("keydown", onKeydown);
      window.removeEventListener("blur", onWindowBlur);
    });
    function handleSelect(item) {
      if (item.disabled) return;
      emit("select", item.id);
      emit("close");
    }
    return (_ctx, _cache) => {
      return _openBlock3(), _createBlock2(_Transition, { name: "ui-ctx-pop" }, {
        default: _withCtx(() => [
          __props.open ? (_openBlock3(), _createElementBlock3(
            "div",
            {
              key: 0,
              ref_key: "backdropRef",
              ref: backdropRef,
              class: "ui-ctx-backdrop",
              onClick: _cache[1] || (_cache[1] = _withModifiers(($event) => emit("close"), ["self"])),
              onContextmenu: _cache[2] || (_cache[2] = _withModifiers(($event) => emit("close"), ["prevent", "self"]))
            },
            [
              _createElementVNode2(
                "div",
                {
                  ref_key: "panelRef",
                  ref: panelRef,
                  class: "ui-ctx-panel",
                  role: "menu",
                  style: _normalizeStyle2({ left: `${posLeft.value}px`, top: `${posTop.value}px` }),
                  onContextmenu: _cache[0] || (_cache[0] = _withModifiers(() => {
                  }, ["prevent"]))
                },
                [
                  __props.header ? (_openBlock3(), _createElementBlock3("div", _hoisted_13, [
                    _createElementVNode2(
                      "div",
                      {
                        class: _normalizeClass3(["ui-ctx-thumb", { favorite: __props.header.favorite }])
                      },
                      [
                        __props.header.coverUrl ? (_openBlock3(), _createElementBlock3("img", {
                          key: 0,
                          src: __props.header.coverUrl,
                          alt: __props.header.title
                        }, null, 8, _hoisted_22)) : __props.header.favorite ? (_openBlock3(), _createBlock2(_unref2(Heart), {
                          key: 1,
                          size: 15,
                          fill: "currentColor"
                        })) : (_openBlock3(), _createBlock2(_unref2(Music2), {
                          key: 2,
                          size: 15
                        }))
                      ],
                      2
                      /* CLASS */
                    ),
                    _createElementVNode2("div", _hoisted_3, [
                      _createElementVNode2("div", {
                        class: "ui-ctx-head-title",
                        title: __props.header.title
                      }, _toDisplayString2(__props.header.title), 9, _hoisted_4),
                      __props.header.subtitle ? (_openBlock3(), _createElementBlock3("div", {
                        key: 0,
                        class: "ui-ctx-head-sub",
                        title: __props.header.subtitle
                      }, _toDisplayString2(__props.header.subtitle), 9, _hoisted_5)) : _createCommentVNode3("v-if", true)
                    ])
                  ])) : _createCommentVNode3("v-if", true),
                  _createElementVNode2("div", _hoisted_6, [
                    (_openBlock3(true), _createElementBlock3(
                      _Fragment2,
                      null,
                      _renderList2(__props.items, (item) => {
                        return _openBlock3(), _createElementBlock3(
                          _Fragment2,
                          {
                            key: item.id
                          },
                          [
                            item.dividerBefore ? (_openBlock3(), _createElementBlock3("div", _hoisted_7)) : _createCommentVNode3("v-if", true),
                            _createElementVNode2("button", {
                              type: "button",
                              role: "menuitem",
                              class: _normalizeClass3(["ui-ctx-item", { danger: item.danger, disabled: item.disabled }]),
                              disabled: item.disabled,
                              onClick: ($event) => handleSelect(item)
                            }, [
                              item.icon ? (_openBlock3(), _createBlock2(_resolveDynamicComponent(item.icon), {
                                key: 0,
                                size: 14,
                                class: "ui-ctx-ico"
                              })) : _createCommentVNode3("v-if", true),
                              _createElementVNode2(
                                "span",
                                _hoisted_9,
                                _toDisplayString2(item.label),
                                1
                                /* TEXT */
                              )
                            ], 10, _hoisted_8)
                          ],
                          64
                          /* STABLE_FRAGMENT */
                        );
                      }),
                      128
                      /* KEYED_FRAGMENT */
                    ))
                  ])
                ],
                36
                /* STYLE, NEED_HYDRATION */
              )
            ],
            544
            /* NEED_HYDRATION, NEED_PATCH */
          )) : _createCommentVNode3("v-if", true)
        ]),
        _: 1
        /* STABLE */
      });
    };
  }
});
__ceru_component3.__scopeId = "data-v-292fa8417e40";
var UiContextMenu_default = __ceru_component3;
var _hoisted_14 = ["src", "alt"];
var _hoisted_23 = {
  key: 1,
  class: "am-art-fallback"
};
var _hoisted_32 = {
  key: 2,
  class: "am-art-badge"
};
var _hoisted_42 = ["aria-label", "title"];
var _hoisted_52 = { class: "am-art-meta" };
var _hoisted_62 = ["title"];
var _hoisted_72 = ["title"];
var __ceru_component4 = /* @__PURE__ */ _defineComponent4({
  __name: "ArtworkCard",
  props: {
    title: { type: String, required: true },
    subtitle: { type: String, required: false },
    artworkUrl: { type: String, required: false },
    badge: { type: String, required: false },
    favoriteCard: { type: Boolean, required: false },
    showImport: { type: Boolean, required: false },
    showDelete: { type: Boolean, required: false },
    separatePlayAction: { type: Boolean, required: false },
    playLoading: { type: Boolean, required: false },
    showMenuButton: { type: Boolean, required: false }
  },
  emits: ["open", "play", "import", "delete", "contextmenu", "prefetch"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const imgRef = ref3(null);
    const imgLoaded = ref3(false);
    const imgError = ref3(false);
    let prefetchTimer = null;
    function syncCachedImgLoaded() {
      const el = imgRef.value;
      if (el && el.complete && el.naturalWidth > 0) {
        imgLoaded.value = true;
      }
    }
    watch3(
      () => props.artworkUrl,
      () => {
        imgLoaded.value = false;
        imgError.value = false;
        void nextTick3(syncCachedImgLoaded);
      }
    );
    function onPointerEnter() {
      if (prefetchTimer) clearTimeout(prefetchTimer);
      prefetchTimer = setTimeout(() => {
        prefetchTimer = null;
        emit("prefetch");
      }, 110);
    }
    function onPointerLeave() {
      if (prefetchTimer) {
        clearTimeout(prefetchTimer);
        prefetchTimer = null;
      }
    }
    onMounted3(() => {
      syncCachedImgLoaded();
    });
    onBeforeUnmount3(() => {
      onPointerLeave();
    });
    function handlePlayClick() {
      if (props.separatePlayAction) {
        emit("play");
      } else {
        emit("open");
      }
    }
    return (_ctx, _cache) => {
      return _openBlock4(), _createElementBlock4(
        "article",
        {
          class: "am-art-card",
          onClick: _cache[6] || (_cache[6] = ($event) => emit("open")),
          onContextmenu: _cache[7] || (_cache[7] = _withModifiers2((e) => emit("contextmenu", e), ["prevent"])),
          onPointerenter: onPointerEnter,
          onPointerleave: onPointerLeave
        },
        [
          _createElementVNode3(
            "div",
            {
              class: _normalizeClass4(["am-art-frame", { favorite: __props.favoriteCard }])
            },
            [
              __props.artworkUrl && !imgError.value ? (_openBlock4(), _createElementBlock4("img", {
                key: 0,
                ref_key: "imgRef",
                ref: imgRef,
                src: __props.artworkUrl,
                alt: __props.title,
                decoding: "async",
                class: _normalizeClass4(["am-art-img", { loaded: imgLoaded.value }]),
                onLoad: _cache[0] || (_cache[0] = ($event) => imgLoaded.value = true),
                onError: _cache[1] || (_cache[1] = ($event) => imgError.value = true)
              }, null, 42, _hoisted_14)) : (_openBlock4(), _createElementBlock4("div", _hoisted_23, [
                __props.favoriteCard ? (_openBlock4(), _createBlock3(_unref3(Heart), {
                  key: 0,
                  size: 36,
                  fill: "currentColor"
                })) : (_openBlock4(), _createBlock3(_unref3(Music2), {
                  key: 1,
                  size: 34
                }))
              ])),
              __props.badge ? (_openBlock4(), _createElementBlock4(
                "span",
                _hoisted_32,
                _toDisplayString3(__props.badge),
                1
                /* TEXT */
              )) : _createCommentVNode4("v-if", true),
              __props.showMenuButton || __props.showImport || __props.showDelete ? (_openBlock4(), _createElementBlock4("div", {
                key: 3,
                class: "am-art-top-actions",
                onClick: _cache[5] || (_cache[5] = _withModifiers2(() => {
                }, ["stop"]))
              }, [
                __props.showMenuButton ? (_openBlock4(), _createElementBlock4("button", {
                  key: 0,
                  type: "button",
                  class: "am-art-mini-btn",
                  title: "\u66F4\u591A\u64CD\u4F5C",
                  "aria-label": "\u66F4\u591A\u64CD\u4F5C",
                  onClick: _cache[2] || (_cache[2] = (e) => emit("contextmenu", e))
                }, [
                  _createVNode(_unref3(Ellipsis), { size: 14 })
                ])) : (_openBlock4(), _createElementBlock4(
                  _Fragment3,
                  { key: 1 },
                  [
                    __props.showImport ? (_openBlock4(), _createElementBlock4("button", {
                      key: 0,
                      type: "button",
                      class: "am-art-mini-btn",
                      title: "\u540C\u6B65/\u5BFC\u5165\u5230\u6F9C\u97F3\u672C\u5730\u6B4C\u5355",
                      onClick: _cache[3] || (_cache[3] = ($event) => emit("import"))
                    }, [
                      _createVNode(_unref3(Download), { size: 13 })
                    ])) : _createCommentVNode4("v-if", true),
                    __props.showDelete ? (_openBlock4(), _createElementBlock4("button", {
                      key: 1,
                      type: "button",
                      class: "am-art-mini-btn danger",
                      title: "\u5220\u9664\u6B64\u81EA\u5EFA\u6B4C\u5355",
                      onClick: _cache[4] || (_cache[4] = ($event) => emit("delete"))
                    }, [
                      _createVNode(_unref3(Trash2), { size: 13 })
                    ])) : _createCommentVNode4("v-if", true)
                  ],
                  64
                  /* STABLE_FRAGMENT */
                ))
              ])) : _createCommentVNode4("v-if", true),
              _createElementVNode3("button", {
                type: "button",
                class: "am-art-play",
                "aria-label": __props.separatePlayAction ? "\u64AD\u653E\u6B4C\u5355" : "\u6253\u5F00",
                title: __props.separatePlayAction ? "\u76F4\u63A5\u64AD\u653E\u6B64\u6B4C\u5355" : "\u6253\u5F00",
                onClick: _withModifiers2(handlePlayClick, ["stop"])
              }, [
                __props.playLoading ? (_openBlock4(), _createBlock3(_unref3(LoaderCircle), {
                  key: 0,
                  size: 15,
                  class: "am-spin"
                })) : (_openBlock4(), _createBlock3(_unref3(Play), {
                  key: 1,
                  size: 16,
                  fill: "currentColor",
                  style: { "margin-left": "1.5px" }
                }))
              ], 8, _hoisted_42)
            ],
            2
            /* CLASS */
          ),
          _createElementVNode3("div", _hoisted_52, [
            _createElementVNode3("div", {
              class: "am-art-title",
              title: __props.title
            }, _toDisplayString3(__props.title), 9, _hoisted_62),
            __props.subtitle ? (_openBlock4(), _createElementBlock4("div", {
              key: 0,
              class: "am-art-sub",
              title: __props.subtitle
            }, _toDisplayString3(__props.subtitle), 9, _hoisted_72)) : _createCommentVNode4("v-if", true)
          ])
        ],
        32
        /* NEED_HYDRATION */
      );
    };
  }
});
__ceru_component4.__scopeId = "data-v-7460909f9863";
var ArtworkCard_default = __ceru_component4;
var _hoisted_15 = {
  key: 0,
  class: "am-track-thumb"
};
var _hoisted_24 = ["src", "alt"];
var _hoisted_33 = {
  key: 1,
  class: "am-track-thumb-fallback"
};
var _hoisted_43 = { class: "am-track-thumb-overlay" };
var _hoisted_53 = {
  key: 1,
  class: "am-track-num"
};
var _hoisted_63 = { class: "num-txt" };
var _hoisted_73 = { class: "am-track-body" };
var _hoisted_82 = { class: "am-track-title-line" };
var _hoisted_92 = ["title"];
var _hoisted_10 = {
  key: 0,
  class: "am-badge gold"
};
var _hoisted_11 = { class: "am-track-sub-line" };
var _hoisted_122 = { key: 1 };
var _hoisted_132 = { key: 1 };
var _hoisted_142 = { class: "am-track-time" };
var __ceru_component5 = /* @__PURE__ */ _defineComponent5({
  __name: "TrackRow",
  props: {
    track: { type: null, required: true },
    index: { type: Number, required: false },
    showCover: { type: Boolean, required: false }
  },
  emits: ["play", "openArtist", "openAlbum", "contextmenu"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    function formatDuration(ms) {
      if (!ms || ms <= 0) return "";
      const sec = Math.floor(ms / 1e3);
      const mm = Math.floor(sec / 60);
      const ss = String(sec % 60).padStart(2, "0");
      return `${mm}:${ss}`;
    }
    return (_ctx, _cache) => {
      return _openBlock5(), _createElementBlock5(
        "div",
        {
          class: "am-track-row",
          onClick: _cache[3] || (_cache[3] = ($event) => emit("play", __props.track)),
          onContextmenu: _cache[4] || (_cache[4] = _withModifiers3((e) => emit("contextmenu", e, __props.track), ["prevent"]))
        },
        [
          __props.showCover !== false ? (_openBlock5(), _createElementBlock5("div", _hoisted_15, [
            __props.track.artworkUrl ? (_openBlock5(), _createElementBlock5("img", {
              key: 0,
              src: __props.track.artworkUrl,
              alt: __props.track.title,
              loading: "lazy"
            }, null, 8, _hoisted_24)) : (_openBlock5(), _createElementBlock5("div", _hoisted_33, [
              _createVNode2(_unref4(Music), { size: 16 })
            ])),
            _createElementVNode4("div", _hoisted_43, [
              _createVNode2(_unref4(Play), {
                size: 14,
                fill: "currentColor",
                style: { "margin-left": "1px" }
              })
            ])
          ])) : (_openBlock5(), _createElementBlock5("div", _hoisted_53, [
            _createElementVNode4(
              "span",
              _hoisted_63,
              _toDisplayString4((__props.index ?? 0) + 1),
              1
              /* TEXT */
            ),
            _createVNode2(_unref4(Play), {
              size: 13,
              fill: "currentColor",
              class: "num-play"
            })
          ])),
          _createElementVNode4("div", _hoisted_73, [
            _createElementVNode4("div", _hoisted_82, [
              _createElementVNode4("span", {
                class: "am-track-name",
                title: __props.track.title
              }, _toDisplayString4(__props.track.title), 9, _hoisted_92),
              __props.track.vip ? (_openBlock5(), _createElementBlock5("span", _hoisted_10, "VIP")) : _createCommentVNode5("v-if", true)
            ]),
            _createElementVNode4("div", _hoisted_11, [
              __props.track.artists?.[0]?.mid ? (_openBlock5(), _createElementBlock5(
                "span",
                {
                  key: 0,
                  class: "am-link",
                  onClick: _cache[0] || (_cache[0] = _withModifiers3(($event) => emit("openArtist", __props.track.artists[0].mid, __props.track.artists[0].name || __props.track.artist), ["stop"]))
                },
                _toDisplayString4(__props.track.artist),
                1
                /* TEXT */
              )) : (_openBlock5(), _createElementBlock5(
                "span",
                _hoisted_122,
                _toDisplayString4(__props.track.artist),
                1
                /* TEXT */
              )),
              __props.track.albumTitle ? (_openBlock5(), _createElementBlock5(
                _Fragment4,
                { key: 2 },
                [
                  _cache[5] || (_cache[5] = _createElementVNode4(
                    "span",
                    { class: "am-dot" },
                    "\xB7",
                    -1
                    /* CACHED */
                  )),
                  __props.track.albumMid ? (_openBlock5(), _createElementBlock5(
                    "span",
                    {
                      key: 0,
                      class: "am-link",
                      onClick: _cache[1] || (_cache[1] = _withModifiers3(($event) => emit("openAlbum", __props.track.albumMid, __props.track.albumTitle, __props.track.artworkUrl, __props.track.artist), ["stop"]))
                    },
                    _toDisplayString4(__props.track.albumTitle),
                    1
                    /* TEXT */
                  )) : (_openBlock5(), _createElementBlock5(
                    "span",
                    _hoisted_132,
                    _toDisplayString4(__props.track.albumTitle),
                    1
                    /* TEXT */
                  ))
                ],
                64
                /* STABLE_FRAGMENT */
              )) : _createCommentVNode5("v-if", true)
            ])
          ]),
          _createElementVNode4("button", {
            type: "button",
            class: "am-track-more",
            title: "\u66F4\u591A\u64CD\u4F5C",
            "aria-label": "\u66F4\u591A\u64CD\u4F5C",
            onClick: _cache[2] || (_cache[2] = _withModifiers3((e) => emit("contextmenu", e, __props.track), ["stop"]))
          }, [
            _createVNode2(_unref4(Ellipsis), { size: 14.5 })
          ]),
          _createElementVNode4(
            "span",
            _hoisted_142,
            _toDisplayString4(formatDuration(__props.track.durationMs)),
            1
            /* TEXT */
          )
        ],
        32
        /* NEED_HYDRATION */
      );
    };
  }
});
__ceru_component5.__scopeId = "data-v-6003af81080a";
var TrackRow_default = __ceru_component5;
var _hoisted_16 = ["data-theme"];
var _hoisted_25 = { class: "am-discover-topbar" };
var _hoisted_34 = { class: "am-discover-greeting" };
var _hoisted_44 = { class: "am-section-sub" };
var _hoisted_54 = { class: "am-topbar-actions" };
var _hoisted_64 = {
  key: 0,
  class: "am-skeleton-grid"
};
var _hoisted_74 = { class: "am-station-grid" };
var _hoisted_83 = { class: "am-station-top" };
var _hoisted_93 = { class: "am-station-eyebrow" };
var _hoisted_102 = { class: "am-station-name" };
var _hoisted_112 = { class: "am-station-caption" };
var _hoisted_123 = {
  key: 0,
  class: "am-mosaic"
};
var _hoisted_133 = ["src"];
var _hoisted_143 = {
  key: 1,
  class: "am-single-art"
};
var _hoisted_152 = ["src"];
var _hoisted_162 = { class: "am-station-foot" };
var _hoisted_17 = { class: "am-station-meta" };
var _hoisted_18 = {
  type: "button",
  class: "am-station-play",
  "aria-label": "\u64AD\u653E\u6BCF\u65E5\u63A8\u8350"
};
var _hoisted_19 = { class: "am-station-top" };
var _hoisted_20 = { class: "am-station-eyebrow" };
var _hoisted_21 = {
  key: 0,
  class: "am-eq"
};
var _hoisted_222 = { class: "am-station-caption" };
var _hoisted_232 = { class: "am-station-chips" };
var _hoisted_242 = ["disabled"];
var _hoisted_252 = ["disabled"];
var _hoisted_26 = ["disabled"];
var _hoisted_27 = ["disabled"];
var _hoisted_28 = ["disabled", "aria-label"];
var _hoisted_29 = { class: "am-station-top" };
var _hoisted_30 = { class: "am-station-eyebrow" };
var _hoisted_31 = {
  key: 0,
  class: "am-single-art"
};
var _hoisted_322 = ["src"];
var _hoisted_332 = ["disabled"];
var _hoisted_342 = {
  key: 2,
  class: "am-section"
};
var _hoisted_35 = { class: "am-section-head" };
var _hoisted_36 = { class: "am-section-title" };
var _hoisted_37 = { class: "am-cover-grid" };
var _hoisted_38 = {
  key: 3,
  class: "am-section"
};
var _hoisted_39 = { class: "am-section-head" };
var _hoisted_40 = { class: "am-shelf-left" };
var _hoisted_41 = {
  key: 1,
  class: "wy-area-pills"
};
var _hoisted_422 = ["onClick"];
var _hoisted_432 = { class: "am-shelf-right" };
var _hoisted_442 = {
  key: 4,
  class: "am-section"
};
var _hoisted_45 = { class: "am-cover-grid" };
var _hoisted_46 = {
  key: 5,
  class: "am-section"
};
var _hoisted_47 = { class: "am-section-head" };
var _hoisted_48 = { class: "am-section-title" };
var _hoisted_49 = { class: "wy-hot-wrap" };
var _hoisted_50 = ["title", "onClick"];
var __ceru_component6 = /* @__PURE__ */ _defineComponent6({
  __name: "DiscoverRecommendView",
  setup(__props) {
    const theme = useView().theme;
    const isIsolatedFrame = typeof window !== "undefined" && window.self !== window.top;
    const state = useViewState();
    const loadRecommendState = useAction("recommend.state");
    const refreshAllAction = useAction("recommend.refresh");
    const switchNewSongsArea = useAction("recommend.newSongsArea");
    const playAction = useAction("play");
    const openPlaylistAction = useAction("playlist.open");
    const prefetchPlaylistAction = useAction("playlist.prefetch");
    const playPlaylistAction = useAction("playlist.play");
    const importPlaylistCardAction = useAction("playlist.import.card");
    const likeWyTrackAction = useAction("track.likeWy");
    const startRadioAction = useAction("radio.start");
    const stopRadioAction = useAction("radio.stop");
    const trashRadioAction = useAction("radio.trash");
    const openHubAction = useAction("hub.open");
    const toastAction = useAction("ui.toast");
    const activeTrackShelf = ref4("daily");
    const showAllTracks = ref4(false);
    const loadingInitial = ref4(false);
    const refreshing = ref4(false);
    const switchingArea = ref4(false);
    const radioBusy = ref4(false);
    const playingPlaylistId = ref4(null);
    const ctxMenu = ref4({
      open: false,
      x: 0,
      y: 0,
      items: [],
      handlers: {}
    });
    function closeCtxMenu() {
      if (ctxMenu.value.open) ctxMenu.value.open = false;
    }
    async function handleCtxMenuSelect(id) {
      const fn = ctxMenu.value.handlers[id];
      if (fn) await fn();
    }
    function notify(level, msg) {
      const text = String(msg || "").trim();
      if (!text) return;
      void toastAction({ level, message: text }).catch(() => {
      });
    }
    const shelfTabs = computed(() => {
      const tabs = [];
      if (state.value?.dailyTracks?.length) {
        tabs.push({ value: "daily", label: "\u6BCF\u65E5\u63A8\u8350", badge: state.value.dailyTracks.length });
      }
      tabs.push({ value: "new", label: "\u65B0\u6B4C\u9996\u53D1", badge: state.value?.newSongs?.length || void 0 });
      return tabs;
    });
    const effectiveShelf = computed(() => {
      if (activeTrackShelf.value === "daily" && state.value?.dailyTracks?.length) return "daily";
      return "new";
    });
    const activeTracks = computed(
      () => effectiveShelf.value === "daily" ? state.value?.dailyTracks || [] : state.value?.newSongs || []
    );
    const visibleTracks = computed(
      () => showAllTracks.value ? activeTracks.value : activeTracks.value.slice(0, 12)
    );
    const dailyCollageCovers = computed(() => {
      const pool = state.value?.dailyTracks?.length ? state.value.dailyTracks : state.value?.newSongs || [];
      const urls = [];
      for (const t of pool) {
        if (t.artworkUrl && !urls.includes(t.artworkUrl)) {
          urls.push(t.artworkUrl);
          if (urls.length >= 4) break;
        }
      }
      return urls;
    });
    const newSongHeroCover = computed(() => {
      const firstTrackCover = state.value?.newSongs?.find((t) => Boolean(t.artworkUrl))?.artworkUrl;
      if (firstTrackCover) return firstTrackCover;
      return state.value?.newAlbums?.find((a) => Boolean(a.artworkUrl))?.artworkUrl || "";
    });
    const currentAreaLabel = computed(() => {
      const cur = NEW_SONG_AREAS.find((a) => a.id === (state.value?.newSongsAreaId ?? 0));
      return cur?.label || "\u5168\u90E8";
    });
    const radioModeLabel = computed(() => {
      const r = state.value?.radio;
      if (!r?.active) return "PERSONAL STATION";
      if (r.mode === "intelligence") return "ON AIR \xB7 \u5FC3\u52A8\u6A21\u5F0F";
      if (r.mode === "current") return "ON AIR \xB7 \u76F8\u4F3C\u6F2B\u6E38";
      return "ON AIR \xB7 \u79C1\u4EBA FM";
    });
    async function handleRefresh() {
      if (refreshing.value) return;
      refreshing.value = true;
      try {
        await refreshAllAction();
        notify("success", "\u5DF2\u5237\u65B0\u7F51\u6613\u4E91\u63A8\u8350\u5185\u5BB9");
      } catch (err) {
        notify("error", err instanceof Error ? err.message : "\u5237\u65B0\u5931\u8D25");
      } finally {
        refreshing.value = false;
      }
    }
    async function handleAreaSwitch(areaId) {
      if (switchingArea.value) return;
      switchingArea.value = true;
      try {
        await switchNewSongsArea({ areaId });
      } catch (err) {
        notify("error", err instanceof Error ? err.message : "\u5207\u6362\u5730\u533A\u5931\u8D25");
      } finally {
        switchingArea.value = false;
      }
    }
    async function cycleNewSongsArea() {
      const curIdx = NEW_SONG_AREAS.findIndex((a) => a.id === (state.value?.newSongsAreaId ?? 0));
      const next = NEW_SONG_AREAS[(curIdx + 1) % NEW_SONG_AREAS.length] || NEW_SONG_AREAS[0];
      await handleAreaSwitch(next.id);
    }
    function playTrackList(list, selected) {
      if (!list.length) return;
      const target = selected || list[0];
      void playAction({
        refs: list.map((t) => toCompactTrackRef(t.ref, t.title, t.artist)),
        ref: toCompactTrackRef(target.ref, target.title, target.artist)
      });
    }
    async function toggleRadio(mode) {
      if (radioBusy.value) return;
      if (state.value?.radio?.active && state.value.radio.mode === mode) {
        await stopRadio();
        return;
      }
      await startRadio(mode);
    }
    async function startRadio(mode) {
      if (radioBusy.value) return;
      radioBusy.value = true;
      try {
        await startRadioAction({ mode });
      } catch (err) {
        notify("error", err instanceof Error ? err.message : "\u5F00\u542F\u7535\u53F0\u5931\u8D25");
      } finally {
        radioBusy.value = false;
      }
    }
    async function stopRadio() {
      if (radioBusy.value) return;
      radioBusy.value = true;
      try {
        await stopRadioAction({ restore: true });
      } finally {
        radioBusy.value = false;
      }
    }
    async function trashCurrentFm() {
      if (radioBusy.value) return;
      radioBusy.value = true;
      try {
        const res = await trashRadioAction();
        notify("info", res?.message || "\u5DF2\u8DF3\u8FC7\u5E76\u52A0\u5165\u5783\u573E\u6876");
      } catch (err) {
        notify("error", err instanceof Error ? err.message : "\u64CD\u4F5C\u5931\u8D25");
      } finally {
        radioBusy.value = false;
      }
    }
    function openPlaylist(pl) {
      void openPlaylistAction({
        ref: toPlainJson(pl.ref),
        title: pl.title,
        cover: pl.artworkUrl,
        ...pl.author ? { author: pl.author } : {},
        ...pl.trackCount ? { trackCount: pl.trackCount } : {},
        ...pl.description ? { description: pl.description } : {}
      });
    }
    function importPlaylist(pl) {
      void importPlaylistCardAction({ ref: toPlainJson(pl.ref) });
    }
    function handlePrefetchPlaylist(pl) {
      void prefetchPlaylistAction({ ref: toPlainJson(pl.ref), id: pl.id }).catch(() => void 0);
    }
    async function handleDirectPlayPlaylist(pl) {
      if (playingPlaylistId.value) return;
      playingPlaylistId.value = pl.id;
      try {
        const res = await playPlaylistAction({ ref: toPlainJson(pl.ref), id: pl.id });
        notify(
          "success",
          res?.count ? `\u5DF2\u5F00\u59CB\u64AD\u653E\u300C${pl.title}\u300D(${res.count} \u9996)` : `\u5DF2\u5F00\u59CB\u64AD\u653E\u300C${pl.title}\u300D`
        );
      } catch (err) {
        notify("error", err instanceof Error ? err.message : "\u64AD\u653E\u6B4C\u5355\u5931\u8D25");
      } finally {
        if (playingPlaylistId.value === pl.id) playingPlaylistId.value = null;
      }
    }
    function jumpToArtist(id, name) {
      void openHubAction({
        tab: "explore",
        pendingExploreTarget: { kind: "artist", mid: id, name }
      });
    }
    function jumpToAlbumByArgs(id, title, artworkUrl, artistName) {
      void openHubAction({
        tab: "explore",
        pendingExploreTarget: {
          kind: "album",
          mid: id,
          title,
          artistName,
          artworkUrl
        }
      });
    }
    function jumpToAlbum(al) {
      jumpToAlbumByArgs(al.id, al.title, al.artworkUrl, al.artistName);
    }
    async function copyText(text, label) {
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
          notify("success", `\u5DF2\u590D\u5236${label}`);
          return;
        }
      } catch {
      }
      notify("info", `${label}\uFF1A${text}`);
    }
    function openPlaylistMenu(e, pl) {
      const shareUrl = `https://music.163.com/#/playlist?id=${encodeURIComponent(pl.id)}`;
      ctxMenu.value = {
        open: true,
        x: e.clientX,
        y: e.clientY,
        header: {
          title: pl.title,
          subtitle: pl.author || pl.subtitle,
          coverUrl: pl.artworkUrl || void 0
        },
        items: [
          { id: "play", label: "\u7ACB\u5373\u64AD\u653E\u6B4C\u5355", icon: markRaw(Play) },
          { id: "open", label: "\u6253\u5F00\u6B4C\u5355\u8BE6\u60C5", icon: markRaw(ExternalLink) },
          { id: "import", label: "\u5BFC\u5165\u5230\u6F9C\u97F3\u672C\u5730\u6B4C\u5355", icon: markRaw(ListPlus), dividerBefore: true },
          { id: "copy", label: "\u590D\u5236\u6B4C\u5355\u94FE\u63A5", icon: markRaw(Copy), dividerBefore: true }
        ],
        handlers: {
          play: () => handleDirectPlayPlaylist(pl),
          open: () => openPlaylist(pl),
          import: () => importPlaylist(pl),
          copy: () => copyText(shareUrl, "\u6B4C\u5355\u94FE\u63A5")
        }
      };
    }
    function openAlbumMenu(e, al) {
      const shareUrl = `https://music.163.com/#/album?id=${encodeURIComponent(al.id)}`;
      ctxMenu.value = {
        open: true,
        x: e.clientX,
        y: e.clientY,
        header: {
          title: al.title,
          subtitle: [al.artistName, al.releaseDate].filter(Boolean).join(" \xB7 "),
          coverUrl: al.artworkUrl || void 0
        },
        items: [
          { id: "open", label: "\u67E5\u770B\u4E13\u8F91\u66F2\u76EE", icon: markRaw(Disc3) },
          {
            id: "artist",
            label: al.artistName ? `\u67E5\u770B\u6B4C\u624B \xB7 ${al.artistName}` : "\u67E5\u770B\u6B4C\u624B",
            icon: markRaw(UserRound),
            disabled: !al.artistId && !al.artistName,
            dividerBefore: true
          },
          { id: "copy", label: "\u590D\u5236\u4E13\u8F91\u94FE\u63A5", icon: markRaw(Copy), dividerBefore: true }
        ],
        handlers: {
          open: () => jumpToAlbum(al),
          artist: () => {
            if (al.artistId || al.artistName) {
              jumpToArtist(al.artistId || al.artistName, al.artistName);
            }
          },
          copy: () => copyText(shareUrl, "\u4E13\u8F91\u94FE\u63A5")
        }
      };
    }
    function openTrackMenu(e, track, list) {
      const artist = track.artists?.[0];
      const shareUrl = `https://music.163.com/#/song?id=${encodeURIComponent(track.id)}`;
      ctxMenu.value = {
        open: true,
        x: e.clientX,
        y: e.clientY,
        header: {
          title: track.title,
          subtitle: track.artist || track.albumTitle,
          coverUrl: track.artworkUrl || void 0
        },
        items: [
          { id: "play", label: "\u7ACB\u5373\u64AD\u653E", icon: markRaw(Play) },
          { id: "radio", label: "\u4EE5\u6B64\u66F2\u5F00\u542F\u76F8\u4F3C\u6F2B\u6E38", icon: markRaw(Radio) },
          {
            id: "like",
            label: "\u7EA2\u5FC3\u6536\u85CF\u5230\u7F51\u6613\u4E91",
            icon: markRaw(Heart),
            disabled: !state.value?.signedIn,
            dividerBefore: true
          },
          {
            id: "artist",
            label: artist?.name ? `\u67E5\u770B\u6B4C\u624B \xB7 ${artist.name}` : "\u67E5\u770B\u6B4C\u624B",
            icon: markRaw(UserRound),
            disabled: !artist?.mid,
            dividerBefore: true
          },
          {
            id: "album",
            label: track.albumTitle ? `\u67E5\u770B\u4E13\u8F91 \xB7 ${track.albumTitle}` : "\u67E5\u770B\u4E13\u8F91",
            icon: markRaw(Disc3),
            disabled: !track.albumMid
          },
          { id: "copy", label: "\u590D\u5236\u6B4C\u66F2\u94FE\u63A5", icon: markRaw(Copy), dividerBefore: true }
        ],
        handlers: {
          play: async () => {
            await playAction({
              refs: list.map((it) => toCompactTrackRef(it.ref, it.title, it.artist)),
              ref: toCompactTrackRef(track.ref, track.title, track.artist)
            });
          },
          radio: async () => {
            try {
              const snap = await startRadioAction({
                mode: "current",
                seedMid: String(track.id || ""),
                ...typeof track.songId === "number" && track.songId > 0 ? { seedSongId: track.songId } : {},
                seedTitle: String(track.title || "")
              });
              notify("success", `\u5DF2\u56F4\u7ED5\u300C${snap?.seedTitle || track.title}\u300D\u5F00\u542F\u76F8\u4F3C\u6F2B\u6E38`);
            } catch (err) {
              notify("error", err instanceof Error ? err.message : "\u5F00\u542F\u76F8\u4F3C\u6F2B\u6E38\u5931\u8D25");
            }
          },
          like: async () => {
            try {
              const res = await likeWyTrackAction({ songId: track.songId, liked: true });
              notify("success", res?.message || "\u5DF2\u6536\u85CF\u5230\u7F51\u6613\u4E91");
            } catch (err) {
              notify("error", err instanceof Error ? err.message : "\u6536\u85CF\u5931\u8D25");
            }
          },
          artist: () => {
            if (artist?.mid) jumpToArtist(artist.mid, artist.name);
          },
          album: () => {
            if (track.albumMid) {
              jumpToAlbumByArgs(track.albumMid, track.albumTitle, track.artworkUrl, track.artist);
            }
          },
          copy: () => copyText(shareUrl, "\u6B4C\u66F2\u94FE\u63A5")
        }
      };
    }
    const viewportRef = ref4(null);
    let viewportResizeObserver = null;
    let isViewportVisible = true;
    let isProgrammaticScroll = false;
    let savedScrollTop = 0;
    function setViewportScrollInstant(top) {
      const el = viewportRef.value;
      if (!el) return;
      isProgrammaticScroll = true;
      el.scrollTop = top;
      queueMicrotask(() => {
        isProgrammaticScroll = false;
      });
    }
    function handleViewportScroll() {
      closeCtxMenu();
      if (isProgrammaticScroll) return;
      const el = viewportRef.value;
      if (!el || !isViewportVisible || el.clientHeight <= 0) return;
      savedScrollTop = el.scrollTop;
    }
    onMounted4(async () => {
      if (typeof ResizeObserver !== "undefined" && viewportRef.value) {
        viewportResizeObserver = new ResizeObserver((entries) => {
          const rect = entries[0]?.contentRect;
          const nowVisible = Boolean(rect && rect.width > 0 && rect.height > 0);
          const wasVisible = isViewportVisible;
          isViewportVisible = nowVisible;
          if (!wasVisible && nowVisible && savedScrollTop > 0) {
            setViewportScrollInstant(savedScrollTop);
          }
        });
        viewportResizeObserver.observe(viewportRef.value);
      }
      if (!state.value?.loaded) {
        loadingInitial.value = true;
      }
      try {
        await loadRecommendState();
        if (!state.value?.dailyTracks?.length && state.value?.newSongs?.length) {
          activeTrackShelf.value = "new";
        }
      } finally {
        loadingInitial.value = false;
      }
    });
    onBeforeUnmount4(() => {
      if (viewportResizeObserver) {
        viewportResizeObserver.disconnect();
        viewportResizeObserver = null;
      }
    });
    return (_ctx, _cache) => {
      return _openBlock6(), _createElementBlock6("div", {
        ref_key: "viewportRef",
        ref: viewportRef,
        class: _normalizeClass5(["am-viewport", { "am-home-bleed": !_unref5(isIsolatedFrame) }]),
        "data-theme": _unref5(theme),
        onScrollPassive: handleViewportScroll
      }, [
        _createElementVNode5(
          "div",
          {
            class: "am-page-inner",
            style: _normalizeStyle3(_unref5(isIsolatedFrame) ? { paddingInline: "4px" } : void 0)
          },
          [
            _createCommentVNode6(" Subtle Editorial Subheader "),
            _createElementVNode5("div", _hoisted_25, [
              _createElementVNode5("div", _hoisted_34, [
                _cache[15] || (_cache[15] = _createElementVNode5(
                  "span",
                  { class: "am-greeting-title" },
                  "\u7CBE\u9009\u7535\u53F0\u4E0E\u79C1\u4EAB",
                  -1
                  /* CACHED */
                )),
                _createElementVNode5(
                  "span",
                  _hoisted_44,
                  _toDisplayString5(_unref5(state).signedIn ? `\u4E3A ${_unref5(state).nickname || "\u4F60"} \u5B9E\u65F6\u5B9A\u5236` : "\u767B\u5F55\u53F3\u4E0A\u89D2\u7F51\u6613\u4E91\u97F3\u4E50\u8D26\u53F7\u53EF\u89E3\u9501\u4E13\u5C5E\u65E5\u63A8\u3001\u79C1\u4EBA FM \u4E0E\u4E2A\u4EBA\u4E91\u76D8"),
                  1
                  /* TEXT */
                )
              ]),
              _createElementVNode5("div", _hoisted_54, [
                _createVNode3(UiButton_default, {
                  variant: "secondary",
                  size: "sm",
                  pill: "",
                  onClick: _cache[0] || (_cache[0] = ($event) => _unref5(openHubAction)({ tab: "library" }))
                }, {
                  default: _withCtx2(() => [..._cache[16] || (_cache[16] = [
                    _createElementVNode5(
                      "span",
                      null,
                      "\u6211\u7684\u66F2\u5E93\u4E0E\u4E91\u76D8",
                      -1
                      /* CACHED */
                    )
                  ])]),
                  _: 1
                  /* STABLE */
                }),
                _createVNode3(UiButton_default, {
                  variant: "ghost",
                  size: "sm",
                  loading: refreshing.value,
                  title: "\u5237\u65B0\u5168\u90E8\u63A8\u8350",
                  onClick: handleRefresh
                }, {
                  default: _withCtx2(() => [
                    !refreshing.value ? (_openBlock6(), _createBlock4(_unref5(RefreshCw), {
                      key: 0,
                      size: 13.5
                    })) : _createCommentVNode6("v-if", true),
                    _cache[17] || (_cache[17] = _createElementVNode5(
                      "span",
                      null,
                      "\u5237\u65B0",
                      -1
                      /* CACHED */
                    ))
                  ]),
                  _: 1
                  /* STABLE */
                }, 8, ["loading"])
              ])
            ]),
            _createCommentVNode6(" Loading Skeleton "),
            loadingInitial.value && !_unref5(state).loaded ? (_openBlock6(), _createElementBlock6("div", _hoisted_64, [
              (_openBlock6(), _createElementBlock6(
                _Fragment5,
                null,
                _renderList3(3, (n) => {
                  return _createElementVNode5("div", {
                    key: n,
                    class: "am-skeleton-station"
                  });
                }),
                64
                /* STABLE_FRAGMENT */
              ))
            ])) : (_openBlock6(), _createElementBlock6(
              _Fragment5,
              { key: 1 },
              [
                _createCommentVNode6(" Apple Music Editorial 3-Column Station Hero Cards "),
                _createElementVNode5("section", _hoisted_74, [
                  _createCommentVNode6(" Card 1: Daily 30 / Featured Mix "),
                  _createElementVNode5("article", {
                    class: "am-station-card daily",
                    onClick: _cache[1] || (_cache[1] = ($event) => playTrackList(
                      _unref5(state).dailyTracks?.length ? _unref5(state).dailyTracks : activeTracks.value
                    ))
                  }, [
                    _createElementVNode5("div", _hoisted_83, [
                      _createElementVNode5("div", null, [
                        _createElementVNode5("div", _hoisted_93, [
                          _createVNode3(_unref5(Sparkles), { size: 12 }),
                          _createElementVNode5(
                            "span",
                            null,
                            _toDisplayString5(_unref5(state).signedIn ? "DAILY PICKS \xB7 \u6BCF\u65E5 6:00 \u66F4\u65B0" : "NETEASE EDITORIAL"),
                            1
                            /* TEXT */
                          )
                        ]),
                        _createElementVNode5(
                          "h3",
                          _hoisted_102,
                          _toDisplayString5(_unref5(state).signedIn ? "\u6BCF\u65E5\u6B4C\u66F2\u63A8\u8350" : "\u70ED\u95E8\u65B0\u58F0\u7CBE\u9009"),
                          1
                          /* TEXT */
                        ),
                        _createElementVNode5(
                          "p",
                          _hoisted_112,
                          _toDisplayString5(_unref5(state).signedIn ? "\u6839\u636E\u4F60\u7684\u7F51\u6613\u4E91\u542C\u6B4C\u53E3\u5473\u5B9A\u5236\uFF0C\u4E00\u952E\u7545\u542C\u4ECA\u65E5\u79C1\u4EAB" : `\u7CBE\u9009 ${activeTracks.value.length || 24} \u9996\u5F53\u4E0B\u70ED\u64AD\u4E0E\u9996\u53D1\u5355\u66F2`),
                          1
                          /* TEXT */
                        )
                      ]),
                      dailyCollageCovers.value.length >= 4 ? (_openBlock6(), _createElementBlock6("div", _hoisted_123, [
                        (_openBlock6(true), _createElementBlock6(
                          _Fragment5,
                          null,
                          _renderList3(dailyCollageCovers.value, (url, idx) => {
                            return _openBlock6(), _createElementBlock6("img", {
                              key: idx,
                              src: url,
                              alt: ""
                            }, null, 8, _hoisted_133);
                          }),
                          128
                          /* KEYED_FRAGMENT */
                        ))
                      ])) : dailyCollageCovers.value[0] ? (_openBlock6(), _createElementBlock6("div", _hoisted_143, [
                        _createElementVNode5("img", {
                          src: dailyCollageCovers.value[0],
                          alt: ""
                        }, null, 8, _hoisted_152)
                      ])) : _createCommentVNode6("v-if", true)
                    ]),
                    _createElementVNode5("div", _hoisted_162, [
                      _createElementVNode5(
                        "span",
                        _hoisted_17,
                        _toDisplayString5(_unref5(state).dailyTracks?.length || activeTracks.value.length || 0) + " \u9996\u5355\u66F2 ",
                        1
                        /* TEXT */
                      ),
                      _createElementVNode5("button", _hoisted_18, [
                        _createVNode3(_unref5(Play), {
                          size: 16,
                          fill: "currentColor",
                          style: { "margin-left": "1.5px" }
                        })
                      ])
                    ])
                  ]),
                  _createCommentVNode6(" Card 2: Personal FM / Heartbeat Intelligence / Similar Roaming "),
                  _createElementVNode5(
                    "article",
                    {
                      class: _normalizeClass5(["am-station-card radio", { live: _unref5(state).radio?.active }]),
                      onClick: _cache[6] || (_cache[6] = ($event) => toggleRadio("fm"))
                    },
                    [
                      _createElementVNode5("div", _hoisted_19, [
                        _createElementVNode5("div", null, [
                          _createElementVNode5("div", _hoisted_20, [
                            _unref5(state).radio?.active ? (_openBlock6(), _createElementBlock6("span", _hoisted_21, [..._cache[18] || (_cache[18] = [
                              _createElementVNode5(
                                "span",
                                null,
                                null,
                                -1
                                /* CACHED */
                              ),
                              _createElementVNode5(
                                "span",
                                null,
                                null,
                                -1
                                /* CACHED */
                              ),
                              _createElementVNode5(
                                "span",
                                null,
                                null,
                                -1
                                /* CACHED */
                              ),
                              _createElementVNode5(
                                "span",
                                null,
                                null,
                                -1
                                /* CACHED */
                              )
                            ])])) : (_openBlock6(), _createBlock4(_unref5(Radio), {
                              key: 1,
                              size: 12
                            })),
                            _createElementVNode5(
                              "span",
                              null,
                              _toDisplayString5(radioModeLabel.value),
                              1
                              /* TEXT */
                            )
                          ]),
                          _cache[19] || (_cache[19] = _createElementVNode5(
                            "h3",
                            { class: "am-station-name" },
                            "\u79C1\u4EBA FM \xB7 \u5FC3\u52A8\u6A21\u5F0F",
                            -1
                            /* CACHED */
                          )),
                          _createElementVNode5("p", _hoisted_222, [
                            _unref5(state).radio?.active ? (_openBlock6(), _createElementBlock6(
                              _Fragment5,
                              { key: 0 },
                              [
                                _createTextVNode(
                                  _toDisplayString5(_unref5(state).radio.mode === "current" && _unref5(state).radio.seedTitle ? `\u57FA\u4E8E\u300A${_unref5(state).radio.seedTitle}\u300B\u6F2B\u6E38 \xB7 \u5DF2\u7EED ${_unref5(state).radio.totalAppended} \u9996` : `\u65E0\u9650\u7535\u53F0\u7EED\u64AD\u4E2D \xB7 \u5DF2\u7EED ${_unref5(state).radio.totalAppended} \u9996`),
                                  1
                                  /* TEXT */
                                )
                              ],
                              64
                              /* STABLE_FRAGMENT */
                            )) : (_openBlock6(), _createElementBlock6(
                              _Fragment5,
                              { key: 1 },
                              [
                                _createTextVNode(" \u961F\u5C3E\u81EA\u52A8\u65E0\u611F\u7EED\u6B4C\uFF0C\u9000\u51FA\u4E00\u952E\u6062\u590D\u539F\u64AD\u653E\u961F\u5217 ")
                              ],
                              64
                              /* STABLE_FRAGMENT */
                            ))
                          ])
                        ])
                      ]),
                      _createElementVNode5("div", {
                        class: "am-station-foot",
                        onClick: _cache[5] || (_cache[5] = _withModifiers4(() => {
                        }, ["stop"]))
                      }, [
                        _createElementVNode5("div", _hoisted_232, [
                          !_unref5(state).radio?.active ? (_openBlock6(), _createElementBlock6(
                            _Fragment5,
                            { key: 0 },
                            [
                              _createElementVNode5("button", {
                                type: "button",
                                class: "am-station-chip",
                                disabled: radioBusy.value,
                                onClick: _cache[2] || (_cache[2] = ($event) => startRadio("intelligence"))
                              }, [
                                _createVNode3(_unref5(HeartPulse), { size: 12 }),
                                _cache[20] || (_cache[20] = _createElementVNode5(
                                  "span",
                                  null,
                                  "\u5FC3\u52A8\u6A21\u5F0F",
                                  -1
                                  /* CACHED */
                                ))
                              ], 8, _hoisted_242),
                              _createElementVNode5("button", {
                                type: "button",
                                class: "am-station-chip",
                                disabled: radioBusy.value,
                                onClick: _cache[3] || (_cache[3] = ($event) => startRadio("current"))
                              }, [..._cache[21] || (_cache[21] = [
                                _createElementVNode5(
                                  "span",
                                  null,
                                  "\u6309\u5F53\u524D\u66F2\u6F2B\u6E38",
                                  -1
                                  /* CACHED */
                                )
                              ])], 8, _hoisted_252)
                            ],
                            64
                            /* STABLE_FRAGMENT */
                          )) : (_openBlock6(), _createElementBlock6(
                            _Fragment5,
                            { key: 1 },
                            [
                              _unref5(state).radio.mode === "fm" ? (_openBlock6(), _createElementBlock6("button", {
                                key: 0,
                                type: "button",
                                class: "am-station-chip",
                                disabled: radioBusy.value,
                                onClick: trashCurrentFm
                              }, [
                                _createVNode3(_unref5(Trash2), { size: 12 }),
                                _cache[22] || (_cache[22] = _createElementVNode5(
                                  "span",
                                  null,
                                  "\u4E0D\u559C\u6B22",
                                  -1
                                  /* CACHED */
                                ))
                              ], 8, _hoisted_26)) : _createCommentVNode6("v-if", true),
                              _createElementVNode5("button", {
                                type: "button",
                                class: "am-station-chip",
                                disabled: radioBusy.value,
                                onClick: stopRadio
                              }, [
                                _createVNode3(_unref5(RotateCcw), { size: 12 }),
                                _cache[23] || (_cache[23] = _createElementVNode5(
                                  "span",
                                  null,
                                  "\u9000\u51FA\u8FD8\u539F",
                                  -1
                                  /* CACHED */
                                ))
                              ], 8, _hoisted_27)
                            ],
                            64
                            /* STABLE_FRAGMENT */
                          ))
                        ]),
                        _createElementVNode5("button", {
                          type: "button",
                          class: "am-station-play",
                          disabled: radioBusy.value,
                          "aria-label": _unref5(state).radio?.active ? "\u9000\u51FA\u7535\u53F0" : "\u5F00\u542F\u79C1\u4EBA FM",
                          onClick: _cache[4] || (_cache[4] = ($event) => toggleRadio("fm"))
                        }, [
                          _unref5(state).radio?.active ? (_openBlock6(), _createBlock4(_unref5(RotateCcw), {
                            key: 0,
                            size: 15
                          })) : (_openBlock6(), _createBlock4(_unref5(Play), {
                            key: 1,
                            size: 16,
                            fill: "currentColor",
                            style: { "margin-left": "1.5px" }
                          }))
                        ], 8, _hoisted_28)
                      ])
                    ],
                    2
                    /* CLASS */
                  ),
                  _createCommentVNode6(" Card 3: New Song Express Radar "),
                  _createElementVNode5("article", {
                    class: "am-station-card radar",
                    onClick: _cache[9] || (_cache[9] = ($event) => playTrackList(_unref5(state).newSongs?.length ? _unref5(state).newSongs : activeTracks.value))
                  }, [
                    _createElementVNode5("div", _hoisted_29, [
                      _createElementVNode5("div", null, [
                        _createElementVNode5("div", _hoisted_30, [
                          _createVNode3(_unref5(Compass), { size: 12 }),
                          _createElementVNode5(
                            "span",
                            null,
                            "NEW RELEASES \xB7 " + _toDisplayString5(currentAreaLabel.value),
                            1
                            /* TEXT */
                          )
                        ]),
                        _cache[24] || (_cache[24] = _createElementVNode5(
                          "h3",
                          { class: "am-station-name" },
                          "\u65B0\u6B4C\u901F\u9012\u96F7\u8FBE",
                          -1
                          /* CACHED */
                        )),
                        _cache[25] || (_cache[25] = _createElementVNode5(
                          "p",
                          { class: "am-station-caption" },
                          "\u540C\u6B65\u534E\u8BED\u3001\u6B27\u7F8E\u3001\u65E5\u97E9\u6700\u65B0\u4E0A\u67B6\u5355\u66F2\u4E0E\u65B0\u789F",
                          -1
                          /* CACHED */
                        ))
                      ]),
                      newSongHeroCover.value ? (_openBlock6(), _createElementBlock6("div", _hoisted_31, [
                        _createElementVNode5("img", {
                          src: newSongHeroCover.value,
                          alt: ""
                        }, null, 8, _hoisted_322)
                      ])) : _createCommentVNode6("v-if", true)
                    ]),
                    _createElementVNode5("div", {
                      class: "am-station-foot",
                      onClick: _cache[8] || (_cache[8] = _withModifiers4(() => {
                      }, ["stop"]))
                    }, [
                      _createElementVNode5("button", {
                        type: "button",
                        class: "am-station-chip",
                        disabled: switchingArea.value,
                        onClick: cycleNewSongsArea
                      }, [
                        _createVNode3(_unref5(RefreshCw), {
                          size: 12,
                          class: _normalizeClass5({ "am-spin": switchingArea.value })
                        }, null, 8, ["class"]),
                        _createElementVNode5(
                          "span",
                          null,
                          "\u5207\u6362\u5730\u533A \xB7 " + _toDisplayString5(currentAreaLabel.value),
                          1
                          /* TEXT */
                        )
                      ], 8, _hoisted_332),
                      _createElementVNode5("button", {
                        type: "button",
                        class: "am-station-play",
                        "aria-label": "\u64AD\u653E\u65B0\u6B4C\u901F\u9012",
                        onClick: _cache[7] || (_cache[7] = ($event) => playTrackList(_unref5(state).newSongs?.length ? _unref5(state).newSongs : activeTracks.value))
                      }, [
                        _createVNode3(_unref5(Play), {
                          size: 16,
                          fill: "currentColor",
                          style: { "margin-left": "1.5px" }
                        })
                      ])
                    ])
                  ])
                ])
              ],
              2112
              /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
            )),
            _createCommentVNode6(" Shelf 2: Recommended Playlists "),
            _unref5(state).playlists?.length ? (_openBlock6(), _createElementBlock6("section", _hoisted_342, [
              _createElementVNode5("div", _hoisted_35, [
                _createElementVNode5(
                  "h2",
                  _hoisted_36,
                  _toDisplayString5(_unref5(state).signedIn ? "\u4E3A\u4F60\u63A8\u8350\u6B4C\u5355" : "\u7CBE\u9009\u6B4C\u5355"),
                  1
                  /* TEXT */
                )
              ]),
              _createElementVNode5("div", _hoisted_37, [
                (_openBlock6(true), _createElementBlock6(
                  _Fragment5,
                  null,
                  _renderList3(_unref5(state).playlists.slice(0, 12), (pl) => {
                    return _openBlock6(), _createBlock4(ArtworkCard_default, {
                      key: pl.id,
                      title: pl.title,
                      subtitle: pl.subtitle,
                      "artwork-url": pl.artworkUrl,
                      badge: pl.trackCount ? `${pl.trackCount} \u9996` : void 0,
                      "show-import": "",
                      "separate-play-action": "",
                      "play-loading": playingPlaylistId.value === pl.id,
                      "show-menu-button": "",
                      onOpen: ($event) => openPlaylist(pl),
                      onPlay: ($event) => handleDirectPlayPlaylist(pl),
                      onPrefetch: ($event) => handlePrefetchPlaylist(pl),
                      onImport: ($event) => importPlaylist(pl),
                      onContextmenu: (e) => openPlaylistMenu(e, pl)
                    }, null, 8, ["title", "subtitle", "artwork-url", "badge", "play-loading", "onOpen", "onPlay", "onPrefetch", "onImport", "onContextmenu"]);
                  }),
                  128
                  /* KEYED_FRAGMENT */
                ))
              ])
            ])) : _createCommentVNode6("v-if", true),
            _createCommentVNode6(" Shelf 3: 2-Column Apple Music Quick-Pick Track Grid "),
            activeTracks.value.length ? (_openBlock6(), _createElementBlock6("section", _hoisted_38, [
              _createElementVNode5("div", _hoisted_39, [
                _createElementVNode5("div", _hoisted_40, [
                  _cache[26] || (_cache[26] = _createElementVNode5(
                    "h2",
                    { class: "am-section-title" },
                    "\u7CBE\u9009\u5355\u66F2",
                    -1
                    /* CACHED */
                  )),
                  shelfTabs.value.length > 1 ? (_openBlock6(), _createBlock4(UiTabs_default, {
                    key: 0,
                    options: shelfTabs.value,
                    "model-value": effectiveShelf.value,
                    size: "sm",
                    "onUpdate:modelValue": _cache[10] || (_cache[10] = (v) => {
                      activeTrackShelf.value = v === "daily" ? "daily" : "new";
                      showAllTracks.value = false;
                    })
                  }, null, 8, ["options", "model-value"])) : _createCommentVNode6("v-if", true),
                  effectiveShelf.value === "new" ? (_openBlock6(), _createElementBlock6("div", _hoisted_41, [
                    (_openBlock6(true), _createElementBlock6(
                      _Fragment5,
                      null,
                      _renderList3(_unref5(NEW_SONG_AREAS), (area) => {
                        return _openBlock6(), _createElementBlock6("button", {
                          key: area.id,
                          type: "button",
                          class: _normalizeClass5(["wy-pill", { active: _unref5(state).newSongsAreaId === area.id }]),
                          onClick: ($event) => handleAreaSwitch(area.id)
                        }, _toDisplayString5(area.label), 11, _hoisted_422);
                      }),
                      128
                      /* KEYED_FRAGMENT */
                    ))
                  ])) : _createCommentVNode6("v-if", true)
                ]),
                _createElementVNode5("div", _hoisted_432, [
                  activeTracks.value.length > 12 ? (_openBlock6(), _createBlock4(UiButton_default, {
                    key: 0,
                    variant: "ghost",
                    size: "sm",
                    onClick: _cache[11] || (_cache[11] = ($event) => showAllTracks.value = !showAllTracks.value)
                  }, {
                    default: _withCtx2(() => [
                      _createElementVNode5(
                        "span",
                        null,
                        _toDisplayString5(showAllTracks.value ? "\u6536\u8D77" : `\u5C55\u5F00\u5168\u90E8 ${activeTracks.value.length} \u9996`),
                        1
                        /* TEXT */
                      ),
                      showAllTracks.value ? (_openBlock6(), _createBlock4(_unref5(ChevronUp), {
                        key: 0,
                        size: 14
                      })) : (_openBlock6(), _createBlock4(_unref5(ChevronDown), {
                        key: 1,
                        size: 14
                      }))
                    ]),
                    _: 1
                    /* STABLE */
                  })) : _createCommentVNode6("v-if", true),
                  _createVNode3(UiButton_default, {
                    variant: "secondary",
                    size: "sm",
                    pill: "",
                    onClick: _cache[12] || (_cache[12] = ($event) => playTrackList(activeTracks.value))
                  }, {
                    default: _withCtx2(() => [
                      _createVNode3(_unref5(Play), {
                        size: 12.5,
                        fill: "currentColor"
                      }),
                      _cache[27] || (_cache[27] = _createElementVNode5(
                        "span",
                        null,
                        "\u64AD\u653E\u5168\u90E8",
                        -1
                        /* CACHED */
                      ))
                    ]),
                    _: 1
                    /* STABLE */
                  })
                ])
              ]),
              _createVNode3(_Transition2, {
                name: "am-fade-slide",
                mode: "out-in"
              }, {
                default: _withCtx2(() => [
                  (_openBlock6(), _createElementBlock6("div", {
                    key: `${effectiveShelf.value}:${_unref5(state).newSongsAreaId}`,
                    class: "am-tracks-two-col"
                  }, [
                    (_openBlock6(true), _createElementBlock6(
                      _Fragment5,
                      null,
                      _renderList3(visibleTracks.value, (track, idx) => {
                        return _openBlock6(), _createBlock4(TrackRow_default, {
                          key: track.id,
                          track,
                          index: idx,
                          onPlay: _cache[13] || (_cache[13] = (t) => playTrackList(activeTracks.value, t)),
                          onOpenArtist: jumpToArtist,
                          onOpenAlbum: jumpToAlbumByArgs,
                          onContextmenu: _cache[14] || (_cache[14] = (e, t) => openTrackMenu(e, t, activeTracks.value))
                        }, null, 8, ["track", "index"]);
                      }),
                      128
                      /* KEYED_FRAGMENT */
                    ))
                  ]))
                ]),
                _: 1
                /* STABLE */
              })
            ])) : _createCommentVNode6("v-if", true),
            _createCommentVNode6(" Shelf 4: New Albums "),
            _unref5(state).newAlbums?.length ? (_openBlock6(), _createElementBlock6("section", _hoisted_442, [
              _cache[28] || (_cache[28] = _createElementVNode5(
                "div",
                { class: "am-section-head" },
                [
                  _createElementVNode5("h2", { class: "am-section-title" }, "\u65B0\u789F\u4E0A\u67B6")
                ],
                -1
                /* CACHED */
              )),
              _createElementVNode5("div", _hoisted_45, [
                (_openBlock6(true), _createElementBlock6(
                  _Fragment5,
                  null,
                  _renderList3(_unref5(state).newAlbums.slice(0, 12), (al) => {
                    return _openBlock6(), _createBlock4(ArtworkCard_default, {
                      key: al.id,
                      title: al.title,
                      subtitle: [al.artistName, al.releaseDate].filter(Boolean).join(" \xB7 "),
                      "artwork-url": al.artworkUrl,
                      "show-menu-button": "",
                      onOpen: ($event) => jumpToAlbum(al),
                      onContextmenu: (e) => openAlbumMenu(e, al)
                    }, null, 8, ["title", "subtitle", "artwork-url", "onOpen", "onContextmenu"]);
                  }),
                  128
                  /* KEYED_FRAGMENT */
                ))
              ])
            ])) : _createCommentVNode6("v-if", true),
            _createCommentVNode6(" Shelf 5: Hot Search Pills "),
            _unref5(state).hotKeywords?.length ? (_openBlock6(), _createElementBlock6("section", _hoisted_46, [
              _createElementVNode5("div", _hoisted_47, [
                _createElementVNode5("h2", _hoisted_48, [
                  _createVNode3(_unref5(Flame), {
                    size: 16,
                    class: "wy-flame"
                  }),
                  _cache[29] || (_cache[29] = _createElementVNode5(
                    "span",
                    null,
                    "\u7F51\u6613\u4E91\u70ED\u641C\u98CE\u5411\u6807",
                    -1
                    /* CACHED */
                  ))
                ])
              ]),
              _createElementVNode5("div", _hoisted_49, [
                (_openBlock6(true), _createElementBlock6(
                  _Fragment5,
                  null,
                  _renderList3(_unref5(state).hotKeywords.slice(0, 16), (item, idx) => {
                    return _openBlock6(), _createElementBlock6("button", {
                      key: item.keyword,
                      type: "button",
                      class: "wy-hot-pill",
                      title: item.content || item.keyword,
                      onClick: ($event) => copyText(item.keyword, "\u70ED\u641C\u8BCD")
                    }, [
                      _createElementVNode5(
                        "span",
                        {
                          class: _normalizeClass5(["wy-hot-idx", { top: idx < 3 }])
                        },
                        _toDisplayString5(idx + 1),
                        3
                        /* TEXT, CLASS */
                      ),
                      _createElementVNode5(
                        "span",
                        null,
                        _toDisplayString5(item.keyword),
                        1
                        /* TEXT */
                      )
                    ], 8, _hoisted_50);
                  }),
                  128
                  /* KEYED_FRAGMENT */
                ))
              ])
            ])) : _createCommentVNode6("v-if", true)
          ],
          4
          /* STYLE */
        ),
        _createVNode3(UiContextMenu_default, {
          open: ctxMenu.value.open,
          x: ctxMenu.value.x,
          y: ctxMenu.value.y,
          header: ctxMenu.value.header,
          items: ctxMenu.value.items,
          onClose: closeCtxMenu,
          onSelect: handleCtxMenuSelect
        }, null, 8, ["open", "x", "y", "header", "items"])
      ], 42, _hoisted_16);
    };
  }
});
__ceru_component6.__scopeId = "data-v-d8acbcebaea6";
var DiscoverRecommendView_default = __ceru_component6;
return function(bridge){const style=bridge.root.ownerDocument.createElement("style");style.textContent="/* <stdin> */\n.am-discover-topbar[data-v-d8acbcebaea6] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 14px;\n  flex-wrap: wrap;\n}\n.am-discover-greeting[data-v-d8acbcebaea6] {\n  display: flex;\n  align-items: baseline;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n.am-greeting-title[data-v-d8acbcebaea6] {\n  font-size: 18px;\n  font-weight: 700;\n  letter-spacing: -0.02em;\n  color: var(--am-fg);\n}\n.am-topbar-actions[data-v-d8acbcebaea6] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.am-skeleton-grid[data-v-d8acbcebaea6],\n.am-station-grid[data-v-d8acbcebaea6] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 16px;\n}\n@media (max-width: 980px) {\n  .am-skeleton-grid[data-v-d8acbcebaea6],\n  .am-station-grid[data-v-d8acbcebaea6] {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n.am-skeleton-station[data-v-d8acbcebaea6] {\n  height: 170px;\n  border-radius: 16px;\n  background: var(--am-muted-surface);\n  animation: wy-pulse-d8acbcebaea6 1.5s ease-in-out infinite;\n}\n@keyframes wy-pulse-d8acbcebaea6 {\n  0%, 100% {\n    opacity: 0.55;\n  }\n  50% {\n    opacity: 0.92;\n  }\n}\n.am-station-card[data-v-d8acbcebaea6] {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  min-height: 172px;\n  padding: 18px 18px 15px;\n  border-radius: 16px;\n  color: #ffffff;\n  overflow: hidden;\n  cursor: pointer;\n  box-shadow: var(--am-cover-shadow);\n  transition: transform 240ms var(--am-spring), box-shadow 240ms var(--am-spring);\n}\n.am-station-card[data-v-d8acbcebaea6]::after {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n  border-radius: 16px;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18);\n  pointer-events: none;\n}\n.am-station-card[data-v-d8acbcebaea6]:hover {\n  transform: translateY(-2.5px);\n  box-shadow: var(--am-cover-shadow-hover);\n}\n.am-station-card[data-v-d8acbcebaea6]:active {\n  transform: scale(0.988);\n}\n.am-station-card.daily[data-v-d8acbcebaea6] {\n  background:\n    linear-gradient(\n      135deg,\n      #dc2626 0%,\n      #b91c1c 50%,\n      #7f1d1d 100%);\n}\n.am-station-card.radio[data-v-d8acbcebaea6] {\n  background:\n    linear-gradient(\n      135deg,\n      #9f1239 0%,\n      #881337 52%,\n      #4c0519 100%);\n}\n.am-station-card.radio.live[data-v-d8acbcebaea6] {\n  background:\n    linear-gradient(\n      135deg,\n      #f43f5e 0%,\n      #e11d48 52%,\n      #9f1239 100%);\n}\n.am-station-card.radar[data-v-d8acbcebaea6] {\n  background:\n    linear-gradient(\n      135deg,\n      #3730a3 0%,\n      #312e81 52%,\n      #1e1b4b 100%);\n}\n.am-station-top[data-v-d8acbcebaea6] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 14px;\n}\n.am-station-eyebrow[data-v-d8acbcebaea6] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 10.5px;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n  color: rgba(255, 255, 255, 0.78);\n}\n.am-station-name[data-v-d8acbcebaea6] {\n  margin: 6px 0 4px;\n  font-size: 19px;\n  font-weight: 730;\n  letter-spacing: -0.022em;\n  line-height: 1.25;\n}\n.am-station-caption[data-v-d8acbcebaea6] {\n  margin: 0;\n  font-size: 12.2px;\n  line-height: 1.45;\n  color: rgba(255, 255, 255, 0.82);\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.am-mosaic[data-v-d8acbcebaea6] {\n  width: 68px;\n  height: 68px;\n  border-radius: 11px;\n  overflow: hidden;\n  flex-shrink: 0;\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  grid-template-rows: 1fr 1fr;\n  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.32);\n}\n.am-mosaic img[data-v-d8acbcebaea6],\n.am-single-art img[data-v-d8acbcebaea6] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n.am-single-art[data-v-d8acbcebaea6] {\n  width: 68px;\n  height: 68px;\n  border-radius: 11px;\n  overflow: hidden;\n  flex-shrink: 0;\n  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.32);\n}\n.am-station-foot[data-v-d8acbcebaea6] {\n  margin-top: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n}\n.am-station-chips[data-v-d8acbcebaea6] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex-wrap: wrap;\n}\n.am-station-meta[data-v-d8acbcebaea6] {\n  font-size: 11.5px;\n  font-weight: 560;\n  color: rgba(255, 255, 255, 0.78);\n}\n.am-station-chip[data-v-d8acbcebaea6] {\n  height: 28px;\n  padding: 0 10px;\n  border-radius: 999px;\n  border: 1px solid rgba(255, 255, 255, 0.2);\n  background: rgba(255, 255, 255, 0.14);\n  backdrop-filter: blur(12px);\n  -webkit-backdrop-filter: blur(12px);\n  color: #ffffff;\n  font: inherit;\n  font-size: 11.5px;\n  font-weight: 580;\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  cursor: pointer;\n  transition: background-color 160ms ease, transform 130ms var(--am-spring);\n}\n.am-station-chip[data-v-d8acbcebaea6]:hover:not(:disabled) {\n  background: rgba(255, 255, 255, 0.25);\n}\n.am-station-chip[data-v-d8acbcebaea6]:active:not(:disabled) {\n  transform: scale(0.96);\n}\n.am-station-play[data-v-d8acbcebaea6] {\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  border: 0;\n  background: rgba(255, 255, 255, 0.24);\n  backdrop-filter: blur(14px);\n  -webkit-backdrop-filter: blur(14px);\n  color: #ffffff;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  cursor: pointer;\n  transition: transform 180ms var(--am-spring), background-color 160ms ease;\n}\n.am-station-card:hover .am-station-play[data-v-d8acbcebaea6] {\n  background: rgba(255, 255, 255, 0.34);\n  transform: scale(1.06);\n}\n.am-shelf-left[data-v-d8acbcebaea6],\n.am-shelf-right[data-v-d8acbcebaea6] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.wy-area-pills[data-v-d8acbcebaea6] {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  flex-wrap: wrap;\n}\n.wy-pill[data-v-d8acbcebaea6] {\n  height: 27px;\n  padding: 0 11px;\n  border-radius: 999px;\n  border: 1px solid var(--am-border);\n  background: var(--am-surface);\n  color: var(--am-fg-secondary);\n  font: inherit;\n  font-size: 12px;\n  font-weight: 540;\n  cursor: pointer;\n  transition: all 160ms var(--am-spring);\n}\n.wy-pill[data-v-d8acbcebaea6]:hover {\n  color: var(--am-fg);\n  border-color: var(--am-border-strong);\n}\n.wy-pill.active[data-v-d8acbcebaea6] {\n  background: var(--am-accent);\n  border-color: var(--am-accent);\n  color: #ffffff;\n  font-weight: 620;\n}\n.wy-flame[data-v-d8acbcebaea6] {\n  color: var(--am-accent);\n  vertical-align: -2px;\n  margin-right: 4px;\n}\n.wy-hot-wrap[data-v-d8acbcebaea6] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.wy-hot-pill[data-v-d8acbcebaea6] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 6px 12px;\n  border-radius: 999px;\n  border: 1px solid var(--am-border);\n  background: var(--am-surface);\n  color: var(--am-fg);\n  font: inherit;\n  font-size: 12.5px;\n  cursor: pointer;\n  transition: all 150ms var(--am-spring);\n}\n.wy-hot-pill[data-v-d8acbcebaea6]:hover {\n  border-color: var(--am-accent);\n  background: var(--am-accent-soft);\n}\n.wy-hot-idx[data-v-d8acbcebaea6] {\n  font-weight: 700;\n  font-size: 11.5px;\n  color: var(--am-fg-muted);\n}\n.wy-hot-idx.top[data-v-d8acbcebaea6] {\n  color: var(--am-accent);\n}\n\n/* <stdin> */\n.am-track-row[data-v-6003af81080a] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 7px 10px;\n  border-radius: 10px;\n  cursor: pointer;\n  min-width: 0;\n  max-width: 100%;\n  overflow: hidden;\n  transition: background-color 160ms var(--am-spring), transform 120ms var(--am-spring);\n}\n.am-track-row[data-v-6003af81080a]::after {\n  content: \"\";\n  position: absolute;\n  left: 66px;\n  right: 10px;\n  bottom: 0;\n  height: 1px;\n  background: var(--am-hairline);\n  pointer-events: none;\n}\n.am-track-row[data-v-6003af81080a]:hover {\n  background: var(--am-surface-hover);\n}\n.am-track-row[data-v-6003af81080a]:active {\n  transform: scale(0.992);\n}\n.am-track-thumb[data-v-6003af81080a] {\n  position: relative;\n  width: 44px;\n  height: 44px;\n  border-radius: 8px;\n  overflow: hidden;\n  flex-shrink: 0;\n  background: var(--am-muted-surface);\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.14);\n}\n.am-track-thumb img[data-v-6003af81080a] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n.am-track-thumb-fallback[data-v-6003af81080a] {\n  width: 100%;\n  height: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--am-fg-muted);\n}\n.am-track-thumb-overlay[data-v-6003af81080a] {\n  position: absolute;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.44);\n  color: #ffffff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  opacity: 0;\n  transition: opacity 160ms ease;\n}\n.am-track-row:hover .am-track-thumb-overlay[data-v-6003af81080a] {\n  opacity: 1;\n}\n.am-track-num[data-v-6003af81080a] {\n  width: 26px;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 12.5px;\n  color: var(--am-fg-muted);\n  font-variant-numeric: tabular-nums;\n}\n.am-track-num .num-play[data-v-6003af81080a] {\n  display: none;\n  color: var(--am-accent);\n}\n.am-track-row:hover .am-track-num .num-txt[data-v-6003af81080a] {\n  display: none;\n}\n.am-track-row:hover .am-track-num .num-play[data-v-6003af81080a] {\n  display: block;\n}\n.am-track-body[data-v-6003af81080a] {\n  flex: 1 1 0%;\n  min-width: 0;\n  contain: inline-size;\n  overflow: hidden;\n}\n.am-track-title-line[data-v-6003af81080a] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  min-width: 0;\n}\n.am-track-name[data-v-6003af81080a] {\n  flex: 0 1 auto;\n  min-width: 0;\n  font-size: 13.5px;\n  font-weight: 540;\n  color: var(--am-fg);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.am-track-sub-line[data-v-6003af81080a] {\n  margin-top: 2px;\n  font-size: 12px;\n  color: var(--am-fg-secondary);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.am-dot[data-v-6003af81080a] {\n  margin: 0 4px;\n  opacity: 0.6;\n}\n.am-link[data-v-6003af81080a]:hover {\n  color: var(--am-fg);\n  text-decoration: underline;\n}\n.am-track-more[data-v-6003af81080a] {\n  width: 26px;\n  height: 26px;\n  border-radius: 50%;\n  border: 0;\n  background: transparent;\n  color: var(--am-fg-secondary);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  flex-shrink: 0;\n  opacity: 0;\n  transition:\n    opacity 140ms ease,\n    background-color 140ms ease,\n    color 140ms ease;\n}\n.am-track-row:hover .am-track-more[data-v-6003af81080a],\n.am-track-row:focus-within .am-track-more[data-v-6003af81080a] {\n  opacity: 1;\n}\n.am-track-more[data-v-6003af81080a]:hover {\n  background: var(--am-muted-surface);\n  color: var(--am-fg);\n}\n.am-track-time[data-v-6003af81080a] {\n  font-size: 12px;\n  color: var(--am-fg-muted);\n  font-variant-numeric: tabular-nums;\n  flex-shrink: 0;\n  padding-left: 4px;\n}\n\n/* <stdin> */\n.ui-btn[data-v-7242a05de009] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  border-radius: 9px;\n  border: 1px solid transparent;\n  font: inherit;\n  font-size: 12.5px;\n  font-weight: 560;\n  line-height: 1;\n  white-space: nowrap;\n  cursor: pointer;\n  user-select: none;\n  outline: none;\n  transition:\n    background-color 170ms var(--am-spring),\n    border-color 170ms var(--am-spring),\n    color 170ms var(--am-spring),\n    transform 130ms var(--am-spring),\n    box-shadow 170ms var(--am-spring),\n    opacity 150ms ease;\n}\n.ui-btn[data-v-7242a05de009]:active:not(:disabled) {\n  transform: scale(0.965);\n}\n.ui-btn[data-v-7242a05de009]:focus-visible {\n  box-shadow: 0 0 0 3px var(--am-accent-ring);\n}\n.ui-btn[data-v-7242a05de009]:disabled {\n  opacity: 0.46;\n  cursor: not-allowed;\n}\n.ui-btn.sm[data-v-7242a05de009] {\n  height: 30px;\n  padding: 0 11px;\n  font-size: 12px;\n  border-radius: 8px;\n}\n.ui-btn.md[data-v-7242a05de009] {\n  height: 34px;\n  padding: 0 14px;\n}\n.ui-btn.lg[data-v-7242a05de009] {\n  height: 40px;\n  padding: 0 18px;\n  font-size: 13.5px;\n  border-radius: 10px;\n}\n.ui-btn.icon[data-v-7242a05de009] {\n  width: 32px;\n  height: 32px;\n  padding: 0;\n  border-radius: 8px;\n}\n.ui-btn.pill[data-v-7242a05de009] {\n  border-radius: 999px;\n}\n.ui-btn.primary[data-v-7242a05de009] {\n  background: var(--am-accent);\n  color: var(--am-accent-fg);\n  box-shadow: 0 2px 8px color-mix(in srgb, var(--am-accent) 28%, transparent);\n}\n.ui-btn.primary[data-v-7242a05de009]:hover:not(:disabled) {\n  filter: brightness(1.06);\n}\n.ui-btn.secondary[data-v-7242a05de009] {\n  background: var(--am-muted-surface);\n  color: var(--am-fg);\n}\n.ui-btn.secondary[data-v-7242a05de009]:hover:not(:disabled) {\n  background: var(--am-surface-active);\n}\n.ui-btn.outline[data-v-7242a05de009] {\n  background: transparent;\n  border-color: var(--am-border-strong);\n  color: var(--am-fg);\n}\n.ui-btn.outline[data-v-7242a05de009]:hover:not(:disabled) {\n  background: var(--am-surface-hover);\n}\n.ui-btn.ghost[data-v-7242a05de009] {\n  background: transparent;\n  color: var(--am-fg-secondary);\n}\n.ui-btn.ghost[data-v-7242a05de009]:hover:not(:disabled) {\n  background: var(--am-surface-hover);\n  color: var(--am-fg);\n}\n.ui-btn.glass[data-v-7242a05de009] {\n  background: rgba(255, 255, 255, 0.16);\n  backdrop-filter: blur(16px) saturate(160%);\n  -webkit-backdrop-filter: blur(16px) saturate(160%);\n  border-color: rgba(255, 255, 255, 0.18);\n  color: #ffffff;\n}\n.ui-btn.glass[data-v-7242a05de009]:hover:not(:disabled) {\n  background: rgba(255, 255, 255, 0.25);\n}\n.ui-btn.destructive[data-v-7242a05de009] {\n  background: var(--am-danger-soft);\n  color: var(--am-danger);\n}\n.ui-btn.destructive[data-v-7242a05de009]:hover:not(:disabled) {\n  filter: brightness(1.08);\n}\n\n/* <stdin> */\n:host {\n  display: block;\n  width: 100%;\n  max-width: 100%;\n  min-width: 0;\n  height: 100%;\n  min-height: 0;\n  contain: inline-size;\n  overflow-x: clip;\n  font-family:\n    -apple-system,\n    BlinkMacSystemFont,\n    \"SF Pro Display\",\n    \"SF Pro Text\",\n    \"PingFang SC\",\n    \"Hiragino Sans GB\",\n    \"Microsoft YaHei UI\",\n    system-ui,\n    sans-serif;\n  -webkit-font-smoothing: antialiased;\n  -moz-osx-font-smoothing: grayscale;\n  text-rendering: optimizeLegibility;\n  --am-accent: #ec4141;\n  --am-accent-fg: #ffffff;\n  --am-accent-soft: color-mix(in srgb, var(--am-accent) 13%, transparent);\n  --am-accent-ring: color-mix(in srgb, var(--am-accent) 32%, transparent);\n  --am-bg: transparent;\n  --am-fg: var(--td-text-color-primary, #09090b);\n  --am-fg-secondary: var(--td-text-color-secondary, #52525b);\n  --am-fg-muted: var(--td-text-color-placeholder, #71717a);\n  --am-surface: rgba(255, 255, 255, 0.76);\n  --am-surface-solid: var(--td-bg-color-container, #ffffff);\n  --am-surface-hover: rgba(0, 0, 0, 0.042);\n  --am-surface-active: rgba(0, 0, 0, 0.068);\n  --am-muted-surface: rgba(0, 0, 0, 0.045);\n  --am-header-glass: rgba(250, 250, 250, 0.78);\n  --am-border: rgba(0, 0, 0, 0.075);\n  --am-border-strong: rgba(0, 0, 0, 0.13);\n  --am-hairline: rgba(0, 0, 0, 0.055);\n  --am-input-bg: rgba(0, 0, 0, 0.04);\n  --am-input-focus-bg: #ffffff;\n  --am-tab-track: rgba(0, 0, 0, 0.06);\n  --am-tab-thumb: #ffffff;\n  --am-tab-active-fg: #09090b;\n  --am-tab-thumb-shadow: 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06);\n  --am-scrollbar-thumb: rgba(0, 0, 0, 0.16);\n  --am-scrollbar-thumb-hover: rgba(0, 0, 0, 0.3);\n  --am-cover-shadow: 0 8px 22px -6px rgba(0, 0, 0, 0.16), 0 2px 6px rgba(0, 0, 0, 0.06);\n  --am-cover-shadow-hover: 0 16px 34px -8px rgba(0, 0, 0, 0.24), 0 4px 10px rgba(0, 0, 0, 0.08);\n  --am-modal-shadow: 0 24px 64px -12px rgba(0, 0, 0, 0.28);\n  --am-backdrop: rgba(9, 9, 11, 0.36);\n  --am-danger: #e11d48;\n  --am-danger-soft: rgba(225, 29, 72, 0.12);\n  --am-gold: #d97706;\n  --am-gold-soft: rgba(217, 119, 6, 0.13);\n  --am-spring: cubic-bezier(0.22, 1, 0.36, 1);\n  --am-ease-out: cubic-bezier(0.16, 1, 0.3, 1);\n}\n:host([theme-mode=\"dark\"]),\n[data-theme=dark] {\n  color-scheme: dark;\n  --am-accent: #fa2d48;\n  --am-fg: var(--td-text-color-primary, #f4f4f5);\n  --am-fg-secondary: var(--td-text-color-secondary, #a1a1aa);\n  --am-fg-muted: var(--td-text-color-placeholder, #71717a);\n  --am-surface: rgba(255, 255, 255, 0.042);\n  --am-surface-solid: var(--td-bg-color-container, #1c1c1f);\n  --am-surface-hover: rgba(255, 255, 255, 0.064);\n  --am-surface-active: rgba(255, 255, 255, 0.096);\n  --am-muted-surface: rgba(255, 255, 255, 0.056);\n  --am-header-glass: rgba(24, 24, 27, 0.74);\n  --am-border: rgba(255, 255, 255, 0.08);\n  --am-border-strong: rgba(255, 255, 255, 0.15);\n  --am-hairline: rgba(255, 255, 255, 0.06);\n  --am-input-bg: rgba(255, 255, 255, 0.058);\n  --am-input-focus-bg: rgba(255, 255, 255, 0.09);\n  --am-tab-track: rgba(255, 255, 255, 0.075);\n  --am-tab-thumb: rgba(255, 255, 255, 0.16);\n  --am-tab-active-fg: #ffffff;\n  --am-tab-thumb-shadow: 0 1px 3px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.09);\n  --am-scrollbar-thumb: rgba(255, 255, 255, 0.16);\n  --am-scrollbar-thumb-hover: rgba(255, 255, 255, 0.3);\n  --am-cover-shadow: 0 10px 26px -6px rgba(0, 0, 0, 0.48), 0 2px 6px rgba(0, 0, 0, 0.28);\n  --am-cover-shadow-hover: 0 18px 38px -8px rgba(0, 0, 0, 0.62), 0 4px 12px rgba(0, 0, 0, 0.35);\n  --am-modal-shadow: 0 28px 72px -12px rgba(0, 0, 0, 0.72);\n  --am-backdrop: rgba(0, 0, 0, 0.58);\n  --am-danger: #fb7185;\n  --am-danger-soft: rgba(251, 113, 133, 0.15);\n  --am-gold: #fbbf24;\n  --am-gold-soft: rgba(251, 191, 36, 0.15);\n}\n:host > div {\n  width: 100%;\n  max-width: 100%;\n  height: 100%;\n  min-width: 0;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n  box-sizing: border-box;\n}\n*,\n*::before,\n*::after {\n  box-sizing: border-box;\n}\n.am-viewport {\n  position: relative;\n  flex: 1 1 auto;\n  width: 100%;\n  height: 100%;\n  min-width: 0;\n  min-height: 0;\n  contain: inline-size;\n  overflow-y: auto;\n  overflow-x: hidden;\n  overscroll-behavior: contain;\n  scroll-behavior: auto;\n  color: var(--am-fg);\n  scrollbar-width: auto;\n  scrollbar-color: auto;\n}\n.am-viewport:not(.am-home-bleed) {\n  max-width: 100%;\n}\n.am-viewport.am-home-bleed {\n  width: auto;\n  max-width: none;\n  margin-left: -2rem;\n  margin-right: -2rem;\n}\n.am-viewport::-webkit-scrollbar {\n  width: 0.375rem;\n  height: 0.375rem;\n}\n.am-viewport::-webkit-scrollbar-button {\n  display: none;\n  width: 0;\n  height: 0;\n}\n.am-viewport::-webkit-scrollbar-track {\n  background: transparent;\n}\n.am-viewport::-webkit-scrollbar-thumb {\n  background: var(--td-scrollbar-color, var(--am-scrollbar-thumb));\n  border-radius: 999px;\n}\n.am-viewport::-webkit-scrollbar-thumb:hover {\n  background: var(--td-scrollbar-hover-color, var(--am-scrollbar-thumb-hover));\n}\n.am-page-inner {\n  width: 100%;\n  max-width: 100%;\n  min-width: 0;\n  contain: inline-size;\n  overflow-x: clip;\n  padding: 6px 2rem 72px;\n}\n.am-input-wrap {\n  position: relative;\n  display: flex;\n  align-items: center;\n  width: 100%;\n}\n.am-input-icon {\n  position: absolute;\n  left: 12px;\n  color: var(--am-fg-muted);\n  pointer-events: none;\n  display: flex;\n  align-items: center;\n}\n.am-input {\n  width: 100%;\n  height: 36px;\n  padding: 0 12px;\n  border-radius: 9px;\n  border: 1px solid var(--am-border);\n  background: var(--am-input-bg);\n  color: var(--am-fg);\n  font: inherit;\n  font-size: 13px;\n  outline: none;\n  transition:\n    background-color 180ms var(--am-spring),\n    border-color 180ms var(--am-spring),\n    box-shadow 180ms var(--am-spring);\n}\n.am-input.with-icon {\n  padding-left: 36px;\n}\n.am-input::placeholder {\n  color: var(--am-fg-muted);\n}\n.am-input:focus {\n  background: var(--am-input-focus-bg);\n  border-color: var(--am-accent);\n  box-shadow: 0 0 0 3px var(--am-accent-soft);\n}\n.am-textarea {\n  width: 100%;\n  min-height: 112px;\n  padding: 10px 12px;\n  border-radius: 10px;\n  border: 1px solid var(--am-border);\n  background: var(--am-input-bg);\n  color: var(--am-fg);\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    monospace;\n  font-size: 12px;\n  line-height: 1.55;\n  resize: vertical;\n  outline: none;\n  transition:\n    background-color 180ms var(--am-spring),\n    border-color 180ms var(--am-spring),\n    box-shadow 180ms var(--am-spring);\n}\n.am-textarea:focus {\n  background: var(--am-input-focus-bg);\n  border-color: var(--am-accent);\n  box-shadow: 0 0 0 3px var(--am-accent-soft);\n}\n.am-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  height: 20px;\n  padding: 0 7px;\n  border-radius: 6px;\n  font-size: 11px;\n  font-weight: 600;\n  letter-spacing: 0.01em;\n  line-height: 1;\n  white-space: nowrap;\n}\n.am-badge.default {\n  background: var(--am-muted-surface);\n  color: var(--am-fg-secondary);\n}\n.am-badge.accent {\n  background: var(--am-accent-soft);\n  color: var(--am-accent);\n}\n.am-badge.gold {\n  background: var(--am-gold-soft);\n  color: var(--am-gold);\n}\n.am-badge.danger {\n  background: var(--am-danger-soft);\n  color: var(--am-danger);\n}\n.am-section {\n  margin-top: 28px;\n}\n.am-section-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 14px;\n  flex-wrap: wrap;\n}\n.am-section-title {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 700;\n  letter-spacing: -0.02em;\n  color: var(--am-fg);\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n}\n.am-section-sub {\n  font-size: 12.5px;\n  font-weight: 400;\n  color: var(--am-fg-secondary);\n}\n.am-cover-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(156px, 1fr));\n  gap: 20px 18px;\n}\n.am-tracks-two-col {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  column-gap: 28px;\n  row-gap: 2px;\n}\n@media (max-width: 780px) {\n  .am-page-inner {\n    padding: 8px 18px 60px;\n  }\n  .am-tracks-two-col {\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .am-cover-grid {\n    grid-template-columns: repeat(auto-fill, minmax(136px, 1fr));\n    gap: 16px 14px;\n  }\n}\n.am-fade-slide-enter-active {\n  transition: opacity 180ms var(--am-spring), transform 180ms var(--am-spring);\n}\n.am-fade-slide-leave-active {\n  transition: opacity 105ms ease-out, transform 105ms ease-out;\n}\n.am-fade-slide-enter-from {\n  opacity: 0;\n  transform: translateY(6px);\n}\n.am-fade-slide-leave-to {\n  opacity: 0;\n  transform: translateY(-4px);\n}\n.am-nav-push-enter-active,\n.am-nav-pop-enter-active {\n  transition: opacity 195ms var(--am-spring), transform 210ms var(--am-spring);\n  will-change: opacity, transform;\n}\n.am-nav-push-leave-active,\n.am-nav-pop-leave-active {\n  transition: opacity 110ms ease-out, transform 115ms ease-out;\n  will-change: opacity, transform;\n}\n.am-nav-push-enter-from {\n  opacity: 0;\n  transform: translate3d(22px, 0, 0);\n}\n.am-nav-push-leave-to {\n  opacity: 0;\n  transform: translate3d(-14px, 0, 0);\n}\n.am-nav-pop-enter-from {\n  opacity: 0;\n  transform: translate3d(-22px, 0, 0);\n}\n.am-nav-pop-leave-to {\n  opacity: 0;\n  transform: translate3d(14px, 0, 0);\n}\n.am-eq {\n  display: inline-flex;\n  align-items: flex-end;\n  gap: 2px;\n  height: 12px;\n}\n.am-eq span {\n  width: 2.5px;\n  border-radius: 2px;\n  background: currentColor;\n  animation: am-eq-bounce 1s ease-in-out infinite;\n}\n.am-eq span:nth-child(1) {\n  height: 55%;\n  animation-delay: 0ms;\n}\n.am-eq span:nth-child(2) {\n  height: 100%;\n  animation-delay: 180ms;\n}\n.am-eq span:nth-child(3) {\n  height: 40%;\n  animation-delay: 340ms;\n}\n.am-eq span:nth-child(4) {\n  height: 80%;\n  animation-delay: 110ms;\n}\n@keyframes am-eq-bounce {\n  0%, 100% {\n    transform: scaleY(0.35);\n  }\n  50% {\n    transform: scaleY(1);\n  }\n}\n@keyframes am-spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.am-spin {\n  animation: am-spin 680ms linear infinite;\n}\n\n/* <stdin> */\n.ui-tabs[data-v-3eabeb6bdc65] {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  padding: 3px;\n  border-radius: 10px;\n  background: var(--am-tab-track);\n  user-select: none;\n  max-width: 100%;\n}\n.ui-tabs.block[data-v-3eabeb6bdc65] {\n  display: flex;\n  width: 100%;\n}\n.ui-tabs.sm[data-v-3eabeb6bdc65] {\n  padding: 2.5px;\n  border-radius: 8px;\n}\n.ui-tabs-thumb[data-v-3eabeb6bdc65] {\n  position: absolute;\n  top: 3px;\n  bottom: 3px;\n  left: 0;\n  border-radius: 7.5px;\n  background: var(--am-tab-thumb);\n  box-shadow: var(--am-tab-thumb-shadow);\n  pointer-events: none;\n  z-index: 0;\n}\n.ui-tabs.sm .ui-tabs-thumb[data-v-3eabeb6bdc65] {\n  top: 2.5px;\n  bottom: 2.5px;\n  border-radius: 6px;\n}\n.ui-tabs-thumb.animated[data-v-3eabeb6bdc65] {\n  transition: transform 240ms var(--am-spring), width 240ms var(--am-spring);\n}\n.ui-tabs-btn[data-v-3eabeb6bdc65] {\n  position: relative;\n  z-index: 1;\n  border: 0;\n  background: transparent;\n  color: var(--am-fg-secondary);\n  height: 28px;\n  padding: 0 13px;\n  border-radius: 7.5px;\n  font: inherit;\n  font-size: 12.5px;\n  font-weight: 550;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  white-space: nowrap;\n  transition: color 160ms ease;\n}\n.ui-tabs.block .ui-tabs-btn[data-v-3eabeb6bdc65] {\n  flex: 1 1 0;\n  height: 30px;\n}\n.ui-tabs.sm .ui-tabs-btn[data-v-3eabeb6bdc65] {\n  height: 25px;\n  padding: 0 10px;\n  font-size: 12px;\n}\n.ui-tabs-btn[data-v-3eabeb6bdc65]:hover {\n  color: var(--am-fg);\n}\n.ui-tabs-btn.active[data-v-3eabeb6bdc65] {\n  color: var(--am-tab-active-fg, var(--am-fg));\n  font-weight: 600;\n}\n.ui-tabs-badge[data-v-3eabeb6bdc65] {\n  font-size: 10.5px;\n  font-weight: 600;\n  padding: 1px 5px;\n  border-radius: 999px;\n  background: var(--am-muted-surface);\n  color: var(--am-fg-secondary);\n  font-variant-numeric: tabular-nums;\n}\n\n/* <stdin> */\n.ui-ctx-backdrop[data-v-292fa8417e40] {\n  position: fixed;\n  inset: 0;\n  z-index: 120;\n  background: transparent;\n}\n.ui-ctx-panel[data-v-292fa8417e40] {\n  position: absolute;\n  min-width: 214px;\n  max-width: 272px;\n  padding: 6px;\n  border-radius: 13px;\n  border: 1px solid var(--am-border-strong);\n  background: var(--am-header-glass);\n  backdrop-filter: blur(26px) saturate(190%);\n  -webkit-backdrop-filter: blur(26px) saturate(190%);\n  box-shadow: var(--am-modal-shadow);\n  color: var(--am-fg);\n  transform-origin: top left;\n}\n.ui-ctx-header[data-v-292fa8417e40] {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  padding: 6px 8px 8px;\n  margin-bottom: 4px;\n  border-bottom: 1px solid var(--am-hairline);\n}\n.ui-ctx-thumb[data-v-292fa8417e40] {\n  width: 34px;\n  height: 34px;\n  border-radius: 8px;\n  overflow: hidden;\n  flex-shrink: 0;\n  background: var(--am-muted-surface);\n  color: var(--am-fg-muted);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.ui-ctx-thumb.favorite[data-v-292fa8417e40] {\n  background:\n    linear-gradient(\n      140deg,\n      #f43f5e 0%,\n      #e11d48 52%,\n      #9f1239 100%);\n  color: #ffffff;\n}\n.ui-ctx-thumb img[data-v-292fa8417e40] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n.ui-ctx-head-copy[data-v-292fa8417e40] {\n  flex: 1;\n  min-width: 0;\n}\n.ui-ctx-head-title[data-v-292fa8417e40] {\n  font-size: 12.5px;\n  font-weight: 650;\n  color: var(--am-fg);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.ui-ctx-head-sub[data-v-292fa8417e40] {\n  margin-top: 1px;\n  font-size: 11px;\n  color: var(--am-fg-secondary);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.ui-ctx-list[data-v-292fa8417e40] {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n}\n.ui-ctx-divider[data-v-292fa8417e40] {\n  height: 1px;\n  margin: 4px 6px;\n  background: var(--am-hairline);\n}\n.ui-ctx-item[data-v-292fa8417e40] {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  padding: 7.5px 9px;\n  border: 0;\n  border-radius: 8px;\n  background: transparent;\n  color: var(--am-fg);\n  font: inherit;\n  font-size: 12.5px;\n  font-weight: 510;\n  text-align: left;\n  cursor: pointer;\n  transition: background-color 120ms ease, color 120ms ease;\n}\n.ui-ctx-item[data-v-292fa8417e40]:hover:not(.disabled) {\n  background: var(--am-surface-hover);\n}\n.ui-ctx-item.danger[data-v-292fa8417e40] {\n  color: var(--am-danger);\n}\n.ui-ctx-item.danger[data-v-292fa8417e40]:hover:not(.disabled) {\n  background: var(--am-danger-soft);\n}\n.ui-ctx-item.disabled[data-v-292fa8417e40] {\n  opacity: 0.45;\n  cursor: default;\n}\n.ui-ctx-ico[data-v-292fa8417e40] {\n  flex-shrink: 0;\n  opacity: 0.88;\n}\n.ui-ctx-label[data-v-292fa8417e40] {\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.ui-ctx-pop-enter-active[data-v-292fa8417e40],\n.ui-ctx-pop-leave-active[data-v-292fa8417e40] {\n  transition: opacity 130ms var(--am-spring);\n}\n.ui-ctx-pop-enter-active .ui-ctx-panel[data-v-292fa8417e40],\n.ui-ctx-pop-leave-active .ui-ctx-panel[data-v-292fa8417e40] {\n  transition: transform 140ms var(--am-spring), opacity 130ms var(--am-spring);\n}\n.ui-ctx-pop-enter-from[data-v-292fa8417e40],\n.ui-ctx-pop-leave-to[data-v-292fa8417e40] {\n  opacity: 0;\n}\n.ui-ctx-pop-enter-from .ui-ctx-panel[data-v-292fa8417e40],\n.ui-ctx-pop-leave-to .ui-ctx-panel[data-v-292fa8417e40] {\n  opacity: 0;\n  transform: scale(0.95) translateY(-3px);\n}\n\n/* <stdin> */\n.am-art-card[data-v-7460909f9863] {\n  display: flex;\n  flex-direction: column;\n  gap: 9px;\n  cursor: pointer;\n  min-width: 0;\n}\n.am-art-frame[data-v-7460909f9863] {\n  position: relative;\n  width: 100%;\n  aspect-ratio: 1 / 1;\n  border-radius: 13px;\n  overflow: hidden;\n  background: var(--am-muted-surface);\n  box-shadow: var(--am-cover-shadow);\n  transition: transform 260ms var(--am-spring), box-shadow 260ms var(--am-spring);\n}\n.am-art-frame[data-v-7460909f9863]::after {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n  border-radius: 13px;\n  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.09);\n  pointer-events: none;\n}\n.am-art-frame.favorite[data-v-7460909f9863] {\n  background:\n    linear-gradient(\n      140deg,\n      #f43f5e 0%,\n      #e11d48 52%,\n      #9f1239 100%);\n}\n.am-art-card:hover .am-art-frame[data-v-7460909f9863] {\n  transform: translateY(-2px);\n  box-shadow: var(--am-cover-shadow-hover);\n}\n.am-art-img[data-v-7460909f9863] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  opacity: 0;\n  transform: scale(1.01);\n  transition: opacity 260ms ease, transform 340ms var(--am-spring);\n}\n.am-art-img.loaded[data-v-7460909f9863] {\n  opacity: 1;\n  transform: scale(1);\n}\n.am-art-card:hover .am-art-img.loaded[data-v-7460909f9863] {\n  transform: scale(1.045);\n}\n.am-art-fallback[data-v-7460909f9863] {\n  width: 100%;\n  height: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--am-fg-muted);\n}\n.am-art-frame.favorite .am-art-fallback[data-v-7460909f9863] {\n  color: rgba(255, 255, 255, 0.94);\n}\n.am-art-badge[data-v-7460909f9863] {\n  position: absolute;\n  top: 8px;\n  left: 8px;\n  padding: 3px 7px;\n  border-radius: 999px;\n  background: rgba(15, 15, 18, 0.56);\n  backdrop-filter: blur(12px);\n  -webkit-backdrop-filter: blur(12px);\n  color: rgba(255, 255, 255, 0.95);\n  font-size: 10.5px;\n  font-weight: 600;\n  letter-spacing: 0.01em;\n}\n.am-art-top-actions[data-v-7460909f9863] {\n  position: absolute;\n  top: 8px;\n  right: 8px;\n  display: flex;\n  gap: 5px;\n  opacity: 0;\n  transform: translateY(-3px);\n  transition: opacity 190ms var(--am-spring), transform 190ms var(--am-spring);\n}\n.am-art-card:hover .am-art-top-actions[data-v-7460909f9863],\n.am-art-card:focus-within .am-art-top-actions[data-v-7460909f9863] {\n  opacity: 1;\n  transform: translateY(0);\n}\n.am-art-mini-btn[data-v-7460909f9863] {\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  border: 0;\n  background: rgba(18, 18, 22, 0.62);\n  backdrop-filter: blur(14px);\n  -webkit-backdrop-filter: blur(14px);\n  color: #ffffff;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: transform 150ms var(--am-spring), background-color 150ms ease;\n}\n.am-art-mini-btn[data-v-7460909f9863]:hover {\n  transform: scale(1.08);\n  background: rgba(18, 18, 22, 0.85);\n}\n.am-art-mini-btn.danger[data-v-7460909f9863]:hover {\n  background: #e11d48;\n}\n.am-art-play[data-v-7460909f9863] {\n  position: absolute;\n  left: 10px;\n  bottom: 10px;\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  border: 0;\n  background: rgba(255, 255, 255, 0.24);\n  backdrop-filter: blur(16px) saturate(180%);\n  -webkit-backdrop-filter: blur(16px) saturate(180%);\n  color: #ffffff;\n  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.28);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  opacity: 0;\n  transform: scale(0.86);\n  transition:\n    opacity 200ms var(--am-spring),\n    transform 200ms var(--am-spring),\n    background-color 160ms ease;\n}\n.am-art-card:hover .am-art-play[data-v-7460909f9863],\n.am-art-card:focus-within .am-art-play[data-v-7460909f9863] {\n  opacity: 1;\n  transform: scale(1);\n}\n.am-art-play[data-v-7460909f9863]:hover {\n  background: var(--am-accent);\n  transform: scale(1.07) !important;\n}\n.am-spin[data-v-7460909f9863] {\n  animation: amSpin-7460909f9863 0.8s linear infinite;\n}\n@keyframes amSpin-7460909f9863 {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.am-art-meta[data-v-7460909f9863] {\n  min-width: 0;\n  padding: 0 2px;\n}\n.am-art-title[data-v-7460909f9863] {\n  font-size: 13.5px;\n  font-weight: 580;\n  line-height: 1.35;\n  color: var(--am-fg);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.am-art-sub[data-v-7460909f9863] {\n  margin-top: 2px;\n  font-size: 12px;\n  color: var(--am-fg-secondary);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n";bridge.root.append(style);bridge.onDispose(()=>style.remove());return __ceruDeps.sdk.mountComponent(DiscoverRecommendView_default,bridge);};};

// Visible plugin surface: hub
const ViewHubSurface = /* @ceru-self-contained */ function ViewHubSurface(__ceruDeps){
const _defineComponent9 = __ceruDeps.vue["defineComponent"];
const _unref6 = __ceruDeps.vue["unref"];
const _createCommentVNode8 = __ceruDeps.vue["createCommentVNode"];
const _openBlock9 = __ceruDeps.vue["openBlock"];
const _createElementBlock9 = __ceruDeps.vue["createElementBlock"];
const _createVNode4 = __ceruDeps.vue["createVNode"];
const _toDisplayString6 = __ceruDeps.vue["toDisplayString"];
const _createElementVNode8 = __ceruDeps.vue["createElementVNode"];
const _createBlock5 = __ceruDeps.vue["createBlock"];
const _withCtx3 = __ceruDeps.vue["withCtx"];
const _normalizeStyle5 = __ceruDeps.vue["normalizeStyle"];
const _normalizeClass7 = __ceruDeps.vue["normalizeClass"];
const _vModelText = __ceruDeps.vue["vModelText"];
const _withDirectives = __ceruDeps.vue["withDirectives"];
const _renderList4 = __ceruDeps.vue["renderList"];
const _Fragment6 = __ceruDeps.vue["Fragment"];
const _Transition3 = __ceruDeps.vue["Transition"];
const _createTextVNode = __ceruDeps.vue["createTextVNode"];
const _withModifiers5 = __ceruDeps.vue["withModifiers"];
const computed = __ceruDeps.vue["computed"];
const markRaw = __ceruDeps.vue["markRaw"];
const nextTick4 = __ceruDeps.vue["nextTick"];
const onBeforeUnmount5 = __ceruDeps.vue["onBeforeUnmount"];
const onMounted5 = __ceruDeps.vue["onMounted"];
const ref4 = __ceruDeps.vue["ref"];
const watch4 = __ceruDeps.vue["watch"];
const useAction = __ceruDeps.sdk["useAction"];
const useView = __ceruDeps.sdk["useView"];
const useViewState = __ceruDeps.sdk["useViewState"];
const h2 = __ceruDeps.vue["h"];
const h = __ceruDeps.vue["h"];
const _defineComponent = __ceruDeps.vue["defineComponent"];
const _normalizeClass = __ceruDeps.vue["normalizeClass"];
const _normalizeStyle = __ceruDeps.vue["normalizeStyle"];
const _openBlock = __ceruDeps.vue["openBlock"];
const _createElementBlock = __ceruDeps.vue["createElementBlock"];
const _createCommentVNode = __ceruDeps.vue["createCommentVNode"];
const _renderList = __ceruDeps.vue["renderList"];
const _Fragment = __ceruDeps.vue["Fragment"];
const _toDisplayString = __ceruDeps.vue["toDisplayString"];
const _createElementVNode = __ceruDeps.vue["createElementVNode"];
const nextTick = __ceruDeps.vue["nextTick"];
const onBeforeUnmount = __ceruDeps.vue["onBeforeUnmount"];
const onMounted = __ceruDeps.vue["onMounted"];
const ref = __ceruDeps.vue["ref"];
const watch = __ceruDeps.vue["watch"];
const _defineComponent2 = __ceruDeps.vue["defineComponent"];
const _unref = __ceruDeps.vue["unref"];
const _openBlock2 = __ceruDeps.vue["openBlock"];
const _createBlock = __ceruDeps.vue["createBlock"];
const _createCommentVNode2 = __ceruDeps.vue["createCommentVNode"];
const _renderSlot = __ceruDeps.vue["renderSlot"];
const _normalizeClass2 = __ceruDeps.vue["normalizeClass"];
const _createElementBlock2 = __ceruDeps.vue["createElementBlock"];
const _defineComponent3 = __ceruDeps.vue["defineComponent"];
const _createElementVNode2 = __ceruDeps.vue["createElementVNode"];
const _normalizeClass3 = __ceruDeps.vue["normalizeClass"];
const _openBlock3 = __ceruDeps.vue["openBlock"];
const _createElementBlock3 = __ceruDeps.vue["createElementBlock"];
const _defineComponent4 = __ceruDeps.vue["defineComponent"];
const _toDisplayString2 = __ceruDeps.vue["toDisplayString"];
const _createElementVNode3 = __ceruDeps.vue["createElementVNode"];
const _openBlock4 = __ceruDeps.vue["openBlock"];
const _createElementBlock4 = __ceruDeps.vue["createElementBlock"];
const _createCommentVNode3 = __ceruDeps.vue["createCommentVNode"];
const _unref2 = __ceruDeps.vue["unref"];
const _createVNode = __ceruDeps.vue["createVNode"];
const _renderSlot2 = __ceruDeps.vue["renderSlot"];
const _normalizeStyle2 = __ceruDeps.vue["normalizeStyle"];
const _withModifiers = __ceruDeps.vue["withModifiers"];
const _Transition = __ceruDeps.vue["Transition"];
const _withCtx = __ceruDeps.vue["withCtx"];
const _createBlock2 = __ceruDeps.vue["createBlock"];
const onBeforeUnmount2 = __ceruDeps.vue["onBeforeUnmount"];
const onMounted2 = __ceruDeps.vue["onMounted"];
const _defineComponent5 = __ceruDeps.vue["defineComponent"];
const _openBlock5 = __ceruDeps.vue["openBlock"];
const _createElementBlock5 = __ceruDeps.vue["createElementBlock"];
const _createCommentVNode4 = __ceruDeps.vue["createCommentVNode"];
const _unref3 = __ceruDeps.vue["unref"];
const _createBlock3 = __ceruDeps.vue["createBlock"];
const _normalizeClass4 = __ceruDeps.vue["normalizeClass"];
const _createElementVNode4 = __ceruDeps.vue["createElementVNode"];
const _toDisplayString3 = __ceruDeps.vue["toDisplayString"];
const _renderList2 = __ceruDeps.vue["renderList"];
const _Fragment2 = __ceruDeps.vue["Fragment"];
const _resolveDynamicComponent = __ceruDeps.vue["resolveDynamicComponent"];
const _withModifiers2 = __ceruDeps.vue["withModifiers"];
const _normalizeStyle3 = __ceruDeps.vue["normalizeStyle"];
const _Transition2 = __ceruDeps.vue["Transition"];
const _withCtx2 = __ceruDeps.vue["withCtx"];
const nextTick2 = __ceruDeps.vue["nextTick"];
const onBeforeUnmount3 = __ceruDeps.vue["onBeforeUnmount"];
const onMounted3 = __ceruDeps.vue["onMounted"];
const ref2 = __ceruDeps.vue["ref"];
const watch2 = __ceruDeps.vue["watch"];
const _defineComponent6 = __ceruDeps.vue["defineComponent"];
const _normalizeClass5 = __ceruDeps.vue["normalizeClass"];
const _openBlock6 = __ceruDeps.vue["openBlock"];
const _createElementBlock6 = __ceruDeps.vue["createElementBlock"];
const _createCommentVNode5 = __ceruDeps.vue["createCommentVNode"];
const _unref4 = __ceruDeps.vue["unref"];
const _createBlock4 = __ceruDeps.vue["createBlock"];
const _toDisplayString4 = __ceruDeps.vue["toDisplayString"];
const _createVNode2 = __ceruDeps.vue["createVNode"];
const _Fragment3 = __ceruDeps.vue["Fragment"];
const _withModifiers3 = __ceruDeps.vue["withModifiers"];
const _createElementVNode5 = __ceruDeps.vue["createElementVNode"];
const nextTick3 = __ceruDeps.vue["nextTick"];
const onBeforeUnmount4 = __ceruDeps.vue["onBeforeUnmount"];
const onMounted4 = __ceruDeps.vue["onMounted"];
const ref3 = __ceruDeps.vue["ref"];
const watch3 = __ceruDeps.vue["watch"];
const _defineComponent7 = __ceruDeps.vue["defineComponent"];
const _openBlock7 = __ceruDeps.vue["openBlock"];
const _createElementBlock7 = __ceruDeps.vue["createElementBlock"];
const _createCommentVNode6 = __ceruDeps.vue["createCommentVNode"];
const _unref5 = __ceruDeps.vue["unref"];
const _createVNode3 = __ceruDeps.vue["createVNode"];
const _createElementVNode6 = __ceruDeps.vue["createElementVNode"];
const _toDisplayString5 = __ceruDeps.vue["toDisplayString"];
const _withModifiers4 = __ceruDeps.vue["withModifiers"];
const _Fragment4 = __ceruDeps.vue["Fragment"];
const _defineComponent8 = __ceruDeps.vue["defineComponent"];
const _renderList3 = __ceruDeps.vue["renderList"];
const _Fragment5 = __ceruDeps.vue["Fragment"];
const _openBlock8 = __ceruDeps.vue["openBlock"];
const _createElementBlock8 = __ceruDeps.vue["createElementBlock"];
const _normalizeStyle4 = __ceruDeps.vue["normalizeStyle"];
const _createElementVNode7 = __ceruDeps.vue["createElementVNode"];
const _normalizeClass6 = __ceruDeps.vue["normalizeClass"];
var hasA11yProp = (props) => {
  for (const prop in props) {
    if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
      return true;
    }
  }
  return false;
};
var isEmptyString = (value) => value === "";
var mergeClasses = (...classes) => classes.filter((className, index, array) => {
  return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();
var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
var toCamelCase = (string) => string.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase()
);
var toPascalCase = (string) => {
  const camelCase = toCamelCase(string);
  return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
var defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": 2,
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
};
var Icon = ({
  name,
  iconNode,
  absoluteStrokeWidth,
  "absolute-stroke-width": absoluteStrokeWidthKebabCase,
  strokeWidth,
  "stroke-width": strokeWidthKebabCase,
  size = defaultAttributes.width,
  color = defaultAttributes.stroke,
  ...props
}, { slots }) => {
  return h(
    "svg",
    {
      ...defaultAttributes,
      ...props,
      width: size,
      height: size,
      stroke: color,
      "stroke-width": isEmptyString(absoluteStrokeWidth) || isEmptyString(absoluteStrokeWidthKebabCase) || absoluteStrokeWidth === true || absoluteStrokeWidthKebabCase === true ? Number(strokeWidth || strokeWidthKebabCase || defaultAttributes["stroke-width"]) * 24 / Number(size) : strokeWidth || strokeWidthKebabCase || defaultAttributes["stroke-width"],
      class: mergeClasses(
        "lucide",
        props.class,
        ...name ? [`lucide-${toKebabCase(toPascalCase(name))}-icon`, `lucide-${toKebabCase(name)}`] : ["lucide-icon"]
      ),
      ...!slots.default && !hasA11yProp(props) && { "aria-hidden": "true" }
    },
    [...iconNode.map((child) => h(...child)), ...slots.default ? [slots.default()] : []]
  );
};
var createLucideIcon = (iconName, iconNode) => (props, { slots, attrs }) => h2(
  Icon,
  {
    ...attrs,
    ...props,
    iconNode,
    name: iconName
  },
  slots
);
var Activity = createLucideIcon("activity", [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
]);
var ArrowLeft = createLucideIcon("arrow-left", [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
]);
var ArrowRight = createLucideIcon("arrow-right", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
]);
var CalendarCheck2 = createLucideIcon("calendar-check-2", [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["path", { d: "M21 14V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8", key: "bce9hv" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "m16 20 2 2 4-4", key: "13tcca" }]
]);
var ChartColumn = createLucideIcon("chart-column", [
  ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
  ["path", { d: "M18 17V9", key: "2bz60n" }],
  ["path", { d: "M13 17V5", key: "1frdt8" }],
  ["path", { d: "M8 17v-3", key: "17ska0" }]
]);
var Check = createLucideIcon("check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
var ChevronRight = createLucideIcon("chevron-right", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
var Cloud = createLucideIcon("cloud", [
  ["path", { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z", key: "p7xjir" }]
]);
var Copy = createLucideIcon("copy", [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
]);
var Disc3 = createLucideIcon("disc-3", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M6 12c0-1.7.7-3.2 1.8-4.2", key: "oqkarx" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ["path", { d: "M18 12c0 1.7-.7 3.2-1.8 4.2", key: "1eah9h" }]
]);
var Download = createLucideIcon("download", [
  ["path", { d: "M12 15V3", key: "m9g1x1" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
]);
var Ellipsis = createLucideIcon("ellipsis", [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
  ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
]);
var ExternalLink = createLucideIcon("external-link", [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
]);
var Heart = createLucideIcon("heart", [
  [
    "path",
    {
      d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
      key: "mvr1a0"
    }
  ]
]);
var Link2 = createLucideIcon("link-2", [
  ["path", { d: "M9 17H7A5 5 0 0 1 7 7h2", key: "8i5ue5" }],
  ["path", { d: "M15 7h2a5 5 0 1 1 0 10h-2", key: "1b9ql8" }],
  ["line", { x1: "8", x2: "16", y1: "12", y2: "12", key: "1jonct" }]
]);
var LoaderCircle = createLucideIcon("loader-circle", [
  ["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]
]);
var Music2 = createLucideIcon("music-2", [
  ["circle", { cx: "8", cy: "18", r: "4", key: "1fc0mg" }],
  ["path", { d: "M12 18V2l7 4", key: "g04rme" }]
]);
var Music = createLucideIcon("music", [
  ["path", { d: "M9 18V5l12-2v13", key: "1jmyc2" }],
  ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
  ["circle", { cx: "18", cy: "16", r: "3", key: "1hluhg" }]
]);
var Play = createLucideIcon("play", [
  [
    "path",
    {
      d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
      key: "10ikf1"
    }
  ]
]);
var Plus = createLucideIcon("plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
var Radio = createLucideIcon("radio", [
  ["path", { d: "M16.247 7.761a6 6 0 0 1 0 8.478", key: "1fwjs5" }],
  ["path", { d: "M19.075 4.933a10 10 0 0 1 0 14.134", key: "ehdyv1" }],
  ["path", { d: "M4.925 19.067a10 10 0 0 1 0-14.134", key: "1q22gi" }],
  ["path", { d: "M7.753 16.239a6 6 0 0 1 0-8.478", key: "r2q7qm" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
]);
var RefreshCw = createLucideIcon("refresh-cw", [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
]);
var RotateCcw = createLucideIcon("rotate-ccw", [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
]);
var Search = createLucideIcon("search", [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
]);
var Sparkles = createLucideIcon("sparkles", [
  [
    "path",
    {
      d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
      key: "1s2grr"
    }
  ],
  ["path", { d: "M20 2v4", key: "1rf3ol" }],
  ["path", { d: "M22 4h-4", key: "gwowj6" }],
  ["circle", { cx: "4", cy: "20", r: "2", key: "6kqj1y" }]
]);
var Trash2 = createLucideIcon("trash-2", [
  ["path", { d: "M10 11v6", key: "nco0om" }],
  ["path", { d: "M14 11v6", key: "outv1u" }],
  ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }]
]);
var Upload = createLucideIcon("upload", [
  ["path", { d: "M12 3v12", key: "1x0j5s" }],
  ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
]);
var UserRound = createLucideIcon("user-round", [
  ["circle", { cx: "12", cy: "8", r: "5", key: "1hypcn" }],
  ["path", { d: "M20 21a8 8 0 0 0-16 0", key: "rfgkzh" }]
]);
var X = createLucideIcon("x", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
function toCompactTrackRef(rawRef, fallbackTitle, fallbackArtist) {
  const src = rawRef && typeof rawRef === "object" ? rawRef : {};
  const srcData = src.data && typeof src.data === "object" ? src.data : {};
  const title = String(fallbackTitle ?? srcData.title ?? "").trim();
  const artistName = String(fallbackArtist ?? srcData.artistName ?? "").trim();
  const data = {};
  if (title) data.title = title;
  if (artistName) data.artistName = artistName;
  const plain = {
    pluginId: String(src.pluginId || ""),
    providerId: String(src.providerId || ""),
    kind: String(src.kind || "track"),
    id: String(src.id || "")
  };
  if (src.scope !== void 0) {
    plain.scope = String(src.scope);
  }
  if (src.connectionId !== void 0) {
    plain.connectionId = String(src.connectionId);
  }
  if (Object.keys(data).length > 0) {
    plain.data = data;
  }
  return plain;
}
function formatBytes(bytes) {
  if (!bytes || bytes <= 0) return "0 B";
  const gb = 1024 * 1024 * 1024;
  const mb = 1024 * 1024;
  if (bytes >= gb) return `${(bytes / gb).toFixed(2)} GB`;
  if (bytes >= mb) return `${(bytes / mb).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}
var _hoisted_1 = ["aria-selected", "data-tab-val", "onClick"];
var _hoisted_2 = {
  key: 0,
  class: "ui-tabs-badge"
};
var __ceru_component = /* @__PURE__ */ _defineComponent({
  __name: "UiTabs",
  props: {
    modelValue: { type: String, required: true },
    options: { type: Array, required: true },
    size: { type: String, required: false },
    block: { type: Boolean, required: false }
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const trackRef = ref(null);
    const thumbLeft = ref(0);
    const thumbWidth = ref(0);
    const ready = ref(false);
    let observer = null;
    function updateThumb() {
      const el = trackRef.value;
      if (!el) return;
      const activeBtn = el.querySelector(`[data-tab-val="${props.modelValue}"]`);
      if (!activeBtn) return;
      thumbLeft.value = activeBtn.offsetLeft;
      thumbWidth.value = activeBtn.offsetWidth;
      if (!ready.value) {
        requestAnimationFrame(() => {
          ready.value = true;
        });
      }
    }
    watch(
      () => [props.modelValue, props.options.length, props.block],
      () => {
        void nextTick(updateThumb);
      }
    );
    onMounted(() => {
      updateThumb();
      if (typeof ResizeObserver !== "undefined" && trackRef.value) {
        observer = new ResizeObserver(updateThumb);
        observer.observe(trackRef.value);
      }
    });
    onBeforeUnmount(() => {
      observer?.disconnect();
    });
    return (_ctx, _cache) => {
      return _openBlock(), _createElementBlock(
        "div",
        {
          ref_key: "trackRef",
          ref: trackRef,
          class: _normalizeClass(["ui-tabs", [__props.size || "md", { block: __props.block }]]),
          role: "tablist"
        },
        [
          thumbWidth.value > 0 ? (_openBlock(), _createElementBlock(
            "div",
            {
              key: 0,
              class: _normalizeClass(["ui-tabs-thumb", { animated: ready.value }]),
              style: _normalizeStyle({
                width: `${thumbWidth.value}px`,
                transform: `translate3d(${thumbLeft.value}px, 0, 0)`
              })
            },
            null,
            6
            /* CLASS, STYLE */
          )) : _createCommentVNode("v-if", true),
          (_openBlock(true), _createElementBlock(
            _Fragment,
            null,
            _renderList(__props.options, (opt) => {
              return _openBlock(), _createElementBlock("button", {
                key: opt.value,
                type: "button",
                role: "tab",
                class: _normalizeClass(["ui-tabs-btn", { active: __props.modelValue === opt.value }]),
                "aria-selected": __props.modelValue === opt.value,
                "data-tab-val": opt.value,
                onClick: ($event) => emit("update:modelValue", opt.value)
              }, [
                _createElementVNode(
                  "span",
                  null,
                  _toDisplayString(opt.label),
                  1
                  /* TEXT */
                ),
                opt.badge !== void 0 && opt.badge !== "" ? (_openBlock(), _createElementBlock(
                  "span",
                  _hoisted_2,
                  _toDisplayString(opt.badge),
                  1
                  /* TEXT */
                )) : _createCommentVNode("v-if", true)
              ], 10, _hoisted_1);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ],
        2
        /* CLASS */
      );
    };
  }
});
__ceru_component.__scopeId = "data-v-3eabeb6bdc65";
var UiTabs_default = __ceru_component;
var _hoisted_12 = ["type", "disabled", "title"];
var __ceru_component2 = /* @__PURE__ */ _defineComponent2({
  __name: "UiButton",
  props: {
    variant: { type: String, required: false },
    size: { type: String, required: false },
    pill: { type: Boolean, required: false },
    loading: { type: Boolean, required: false },
    disabled: { type: Boolean, required: false },
    title: { type: String, required: false },
    type: { type: String, required: false }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return _openBlock2(), _createElementBlock2("button", {
        type: __props.type || "button",
        class: _normalizeClass2(["ui-btn", [__props.variant || "secondary", __props.size || "md", { pill: __props.pill, loading: __props.loading }]]),
        disabled: __props.disabled || __props.loading,
        title: __props.title
      }, [
        __props.loading ? (_openBlock2(), _createBlock(_unref(LoaderCircle), {
          key: 0,
          size: 14,
          class: "am-spin"
        })) : _createCommentVNode2("v-if", true),
        _renderSlot(_ctx.$slots, "default")
      ], 10, _hoisted_12);
    };
  }
});
__ceru_component2.__scopeId = "data-v-7242a05de009";
var UiButton_default = __ceru_component2;
var _hoisted_13 = ["aria-checked", "disabled"];
var __ceru_component3 = /* @__PURE__ */ _defineComponent3({
  __name: "UiSwitch",
  props: {
    modelValue: { type: Boolean, required: true },
    disabled: { type: Boolean, required: false }
  },
  emits: ["update:modelValue", "change"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    function toggle() {
      if (props.disabled) return;
      const next = !props.modelValue;
      emit("update:modelValue", next);
      emit("change", next);
    }
    return (_ctx, _cache) => {
      return _openBlock3(), _createElementBlock3("button", {
        type: "button",
        role: "switch",
        class: _normalizeClass3(["ui-switch", { checked: __props.modelValue }]),
        "aria-checked": __props.modelValue,
        disabled: __props.disabled,
        onClick: toggle
      }, [..._cache[0] || (_cache[0] = [
        _createElementVNode2(
          "span",
          { class: "ui-switch-thumb" },
          null,
          -1
          /* CACHED */
        )
      ])], 10, _hoisted_13);
    };
  }
});
__ceru_component3.__scopeId = "data-v-6713ac5446b4";
var UiSwitch_default = __ceru_component3;
var _hoisted_14 = { class: "ui-modal-head" };
var _hoisted_22 = { class: "ui-modal-title" };
var _hoisted_3 = {
  key: 0,
  class: "ui-modal-desc"
};
var _hoisted_4 = { class: "ui-modal-body" };
var _hoisted_5 = {
  key: 0,
  class: "ui-modal-foot"
};
var __ceru_component4 = /* @__PURE__ */ _defineComponent4({
  __name: "UiModal",
  props: {
    open: { type: Boolean, required: true },
    title: { type: String, required: true },
    description: { type: String, required: false },
    maxWidth: { type: String, required: false }
  },
  emits: ["close"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    function onKeydown(e) {
      if (props.open && e.key === "Escape") {
        emit("close");
      }
    }
    onMounted2(() => {
      window.addEventListener("keydown", onKeydown);
    });
    onBeforeUnmount2(() => {
      window.removeEventListener("keydown", onKeydown);
    });
    return (_ctx, _cache) => {
      return _openBlock4(), _createBlock2(_Transition, { name: "ui-modal-anim" }, {
        default: _withCtx(() => [
          __props.open ? (_openBlock4(), _createElementBlock4("div", {
            key: 0,
            class: "ui-modal-backdrop",
            role: "dialog",
            "aria-modal": "true",
            onClick: _cache[1] || (_cache[1] = _withModifiers(($event) => emit("close"), ["self"]))
          }, [
            _createElementVNode3(
              "div",
              {
                class: "ui-modal-panel",
                style: _normalizeStyle2(__props.maxWidth ? { maxWidth: __props.maxWidth } : void 0)
              },
              [
                _createElementVNode3("header", _hoisted_14, [
                  _createElementVNode3("div", null, [
                    _createElementVNode3(
                      "h3",
                      _hoisted_22,
                      _toDisplayString2(__props.title),
                      1
                      /* TEXT */
                    ),
                    __props.description ? (_openBlock4(), _createElementBlock4(
                      "p",
                      _hoisted_3,
                      _toDisplayString2(__props.description),
                      1
                      /* TEXT */
                    )) : _createCommentVNode3("v-if", true)
                  ]),
                  _createElementVNode3("button", {
                    type: "button",
                    class: "ui-modal-close",
                    "aria-label": "\u5173\u95ED",
                    onClick: _cache[0] || (_cache[0] = ($event) => emit("close"))
                  }, [
                    _createVNode(_unref2(X), { size: 16 })
                  ])
                ]),
                _createElementVNode3("div", _hoisted_4, [
                  _renderSlot2(_ctx.$slots, "default")
                ]),
                _ctx.$slots.footer ? (_openBlock4(), _createElementBlock4("footer", _hoisted_5, [
                  _renderSlot2(_ctx.$slots, "footer")
                ])) : _createCommentVNode3("v-if", true)
              ],
              4
              /* STYLE */
            )
          ])) : _createCommentVNode3("v-if", true)
        ]),
        _: 3
        /* FORWARDED */
      });
    };
  }
});
__ceru_component4.__scopeId = "data-v-5d844ec0461e";
var UiModal_default = __ceru_component4;
var _hoisted_15 = {
  key: 0,
  class: "ui-ctx-header"
};
var _hoisted_23 = ["src", "alt"];
var _hoisted_32 = { class: "ui-ctx-head-copy" };
var _hoisted_42 = ["title"];
var _hoisted_52 = ["title"];
var _hoisted_6 = { class: "ui-ctx-list" };
var _hoisted_7 = {
  key: 0,
  class: "ui-ctx-divider"
};
var _hoisted_8 = ["disabled", "onClick"];
var _hoisted_9 = { class: "ui-ctx-label" };
var __ceru_component5 = /* @__PURE__ */ _defineComponent5({
  __name: "UiContextMenu",
  props: {
    open: { type: Boolean, required: true },
    x: { type: Number, required: true },
    y: { type: Number, required: true },
    header: { type: Object, required: false },
    items: { type: Array, required: true }
  },
  emits: ["close", "select"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const backdropRef = ref2(null);
    const panelRef = ref2(null);
    const posLeft = ref2(12);
    const posTop = ref2(12);
    async function updatePosition() {
      if (!props.open) return;
      posLeft.value = Math.max(8, props.x);
      posTop.value = Math.max(8, props.y);
      await nextTick2();
      const backdrop = backdropRef.value;
      const panel = panelRef.value;
      if (!backdrop || !panel) return;
      const bRect = backdrop.getBoundingClientRect();
      const pRect = panel.getBoundingClientRect();
      const localX = props.x - bRect.left;
      const localY = props.y - bRect.top;
      const maxLeft = Math.max(8, bRect.width - pRect.width - 8);
      const maxTop = Math.max(8, bRect.height - pRect.height - 8);
      posLeft.value = Math.max(8, Math.min(localX, maxLeft));
      posTop.value = Math.max(8, Math.min(localY, maxTop));
    }
    watch2(
      () => [props.open, props.x, props.y, props.items.length],
      () => {
        void updatePosition();
      },
      { immediate: true }
    );
    function onKeydown(e) {
      if (props.open && e.key === "Escape") {
        emit("close");
      }
    }
    function onWindowBlur() {
      if (props.open) {
        emit("close");
      }
    }
    onMounted3(() => {
      window.addEventListener("keydown", onKeydown);
      window.addEventListener("blur", onWindowBlur);
    });
    onBeforeUnmount3(() => {
      window.removeEventListener("keydown", onKeydown);
      window.removeEventListener("blur", onWindowBlur);
    });
    function handleSelect(item) {
      if (item.disabled) return;
      emit("select", item.id);
      emit("close");
    }
    return (_ctx, _cache) => {
      return _openBlock5(), _createBlock3(_Transition2, { name: "ui-ctx-pop" }, {
        default: _withCtx2(() => [
          __props.open ? (_openBlock5(), _createElementBlock5(
            "div",
            {
              key: 0,
              ref_key: "backdropRef",
              ref: backdropRef,
              class: "ui-ctx-backdrop",
              onClick: _cache[1] || (_cache[1] = _withModifiers2(($event) => emit("close"), ["self"])),
              onContextmenu: _cache[2] || (_cache[2] = _withModifiers2(($event) => emit("close"), ["prevent", "self"]))
            },
            [
              _createElementVNode4(
                "div",
                {
                  ref_key: "panelRef",
                  ref: panelRef,
                  class: "ui-ctx-panel",
                  role: "menu",
                  style: _normalizeStyle3({ left: `${posLeft.value}px`, top: `${posTop.value}px` }),
                  onContextmenu: _cache[0] || (_cache[0] = _withModifiers2(() => {
                  }, ["prevent"]))
                },
                [
                  __props.header ? (_openBlock5(), _createElementBlock5("div", _hoisted_15, [
                    _createElementVNode4(
                      "div",
                      {
                        class: _normalizeClass4(["ui-ctx-thumb", { favorite: __props.header.favorite }])
                      },
                      [
                        __props.header.coverUrl ? (_openBlock5(), _createElementBlock5("img", {
                          key: 0,
                          src: __props.header.coverUrl,
                          alt: __props.header.title
                        }, null, 8, _hoisted_23)) : __props.header.favorite ? (_openBlock5(), _createBlock3(_unref3(Heart), {
                          key: 1,
                          size: 15,
                          fill: "currentColor"
                        })) : (_openBlock5(), _createBlock3(_unref3(Music2), {
                          key: 2,
                          size: 15
                        }))
                      ],
                      2
                      /* CLASS */
                    ),
                    _createElementVNode4("div", _hoisted_32, [
                      _createElementVNode4("div", {
                        class: "ui-ctx-head-title",
                        title: __props.header.title
                      }, _toDisplayString3(__props.header.title), 9, _hoisted_42),
                      __props.header.subtitle ? (_openBlock5(), _createElementBlock5("div", {
                        key: 0,
                        class: "ui-ctx-head-sub",
                        title: __props.header.subtitle
                      }, _toDisplayString3(__props.header.subtitle), 9, _hoisted_52)) : _createCommentVNode4("v-if", true)
                    ])
                  ])) : _createCommentVNode4("v-if", true),
                  _createElementVNode4("div", _hoisted_6, [
                    (_openBlock5(true), _createElementBlock5(
                      _Fragment2,
                      null,
                      _renderList2(__props.items, (item) => {
                        return _openBlock5(), _createElementBlock5(
                          _Fragment2,
                          {
                            key: item.id
                          },
                          [
                            item.dividerBefore ? (_openBlock5(), _createElementBlock5("div", _hoisted_7)) : _createCommentVNode4("v-if", true),
                            _createElementVNode4("button", {
                              type: "button",
                              role: "menuitem",
                              class: _normalizeClass4(["ui-ctx-item", { danger: item.danger, disabled: item.disabled }]),
                              disabled: item.disabled,
                              onClick: ($event) => handleSelect(item)
                            }, [
                              item.icon ? (_openBlock5(), _createBlock3(_resolveDynamicComponent(item.icon), {
                                key: 0,
                                size: 14,
                                class: "ui-ctx-ico"
                              })) : _createCommentVNode4("v-if", true),
                              _createElementVNode4(
                                "span",
                                _hoisted_9,
                                _toDisplayString3(item.label),
                                1
                                /* TEXT */
                              )
                            ], 10, _hoisted_8)
                          ],
                          64
                          /* STABLE_FRAGMENT */
                        );
                      }),
                      128
                      /* KEYED_FRAGMENT */
                    ))
                  ])
                ],
                36
                /* STYLE, NEED_HYDRATION */
              )
            ],
            544
            /* NEED_HYDRATION, NEED_PATCH */
          )) : _createCommentVNode4("v-if", true)
        ]),
        _: 1
        /* STABLE */
      });
    };
  }
});
__ceru_component5.__scopeId = "data-v-292fa8417e40";
var UiContextMenu_default = __ceru_component5;
var _hoisted_16 = ["src", "alt"];
var _hoisted_24 = {
  key: 1,
  class: "am-art-fallback"
};
var _hoisted_33 = {
  key: 2,
  class: "am-art-badge"
};
var _hoisted_43 = ["aria-label", "title"];
var _hoisted_53 = { class: "am-art-meta" };
var _hoisted_62 = ["title"];
var _hoisted_72 = ["title"];
var __ceru_component6 = /* @__PURE__ */ _defineComponent6({
  __name: "ArtworkCard",
  props: {
    title: { type: String, required: true },
    subtitle: { type: String, required: false },
    artworkUrl: { type: String, required: false },
    badge: { type: String, required: false },
    favoriteCard: { type: Boolean, required: false },
    showImport: { type: Boolean, required: false },
    showDelete: { type: Boolean, required: false },
    separatePlayAction: { type: Boolean, required: false },
    playLoading: { type: Boolean, required: false },
    showMenuButton: { type: Boolean, required: false }
  },
  emits: ["open", "play", "import", "delete", "contextmenu", "prefetch"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const imgRef = ref3(null);
    const imgLoaded = ref3(false);
    const imgError = ref3(false);
    let prefetchTimer = null;
    function syncCachedImgLoaded() {
      const el = imgRef.value;
      if (el && el.complete && el.naturalWidth > 0) {
        imgLoaded.value = true;
      }
    }
    watch3(
      () => props.artworkUrl,
      () => {
        imgLoaded.value = false;
        imgError.value = false;
        void nextTick3(syncCachedImgLoaded);
      }
    );
    function onPointerEnter() {
      if (prefetchTimer) clearTimeout(prefetchTimer);
      prefetchTimer = setTimeout(() => {
        prefetchTimer = null;
        emit("prefetch");
      }, 110);
    }
    function onPointerLeave() {
      if (prefetchTimer) {
        clearTimeout(prefetchTimer);
        prefetchTimer = null;
      }
    }
    onMounted4(() => {
      syncCachedImgLoaded();
    });
    onBeforeUnmount4(() => {
      onPointerLeave();
    });
    function handlePlayClick() {
      if (props.separatePlayAction) {
        emit("play");
      } else {
        emit("open");
      }
    }
    return (_ctx, _cache) => {
      return _openBlock6(), _createElementBlock6(
        "article",
        {
          class: "am-art-card",
          onClick: _cache[6] || (_cache[6] = ($event) => emit("open")),
          onContextmenu: _cache[7] || (_cache[7] = _withModifiers3((e) => emit("contextmenu", e), ["prevent"])),
          onPointerenter: onPointerEnter,
          onPointerleave: onPointerLeave
        },
        [
          _createElementVNode5(
            "div",
            {
              class: _normalizeClass5(["am-art-frame", { favorite: __props.favoriteCard }])
            },
            [
              __props.artworkUrl && !imgError.value ? (_openBlock6(), _createElementBlock6("img", {
                key: 0,
                ref_key: "imgRef",
                ref: imgRef,
                src: __props.artworkUrl,
                alt: __props.title,
                decoding: "async",
                class: _normalizeClass5(["am-art-img", { loaded: imgLoaded.value }]),
                onLoad: _cache[0] || (_cache[0] = ($event) => imgLoaded.value = true),
                onError: _cache[1] || (_cache[1] = ($event) => imgError.value = true)
              }, null, 42, _hoisted_16)) : (_openBlock6(), _createElementBlock6("div", _hoisted_24, [
                __props.favoriteCard ? (_openBlock6(), _createBlock4(_unref4(Heart), {
                  key: 0,
                  size: 36,
                  fill: "currentColor"
                })) : (_openBlock6(), _createBlock4(_unref4(Music2), {
                  key: 1,
                  size: 34
                }))
              ])),
              __props.badge ? (_openBlock6(), _createElementBlock6(
                "span",
                _hoisted_33,
                _toDisplayString4(__props.badge),
                1
                /* TEXT */
              )) : _createCommentVNode5("v-if", true),
              __props.showMenuButton || __props.showImport || __props.showDelete ? (_openBlock6(), _createElementBlock6("div", {
                key: 3,
                class: "am-art-top-actions",
                onClick: _cache[5] || (_cache[5] = _withModifiers3(() => {
                }, ["stop"]))
              }, [
                __props.showMenuButton ? (_openBlock6(), _createElementBlock6("button", {
                  key: 0,
                  type: "button",
                  class: "am-art-mini-btn",
                  title: "\u66F4\u591A\u64CD\u4F5C",
                  "aria-label": "\u66F4\u591A\u64CD\u4F5C",
                  onClick: _cache[2] || (_cache[2] = (e) => emit("contextmenu", e))
                }, [
                  _createVNode2(_unref4(Ellipsis), { size: 14 })
                ])) : (_openBlock6(), _createElementBlock6(
                  _Fragment3,
                  { key: 1 },
                  [
                    __props.showImport ? (_openBlock6(), _createElementBlock6("button", {
                      key: 0,
                      type: "button",
                      class: "am-art-mini-btn",
                      title: "\u540C\u6B65/\u5BFC\u5165\u5230\u6F9C\u97F3\u672C\u5730\u6B4C\u5355",
                      onClick: _cache[3] || (_cache[3] = ($event) => emit("import"))
                    }, [
                      _createVNode2(_unref4(Download), { size: 13 })
                    ])) : _createCommentVNode5("v-if", true),
                    __props.showDelete ? (_openBlock6(), _createElementBlock6("button", {
                      key: 1,
                      type: "button",
                      class: "am-art-mini-btn danger",
                      title: "\u5220\u9664\u6B64\u81EA\u5EFA\u6B4C\u5355",
                      onClick: _cache[4] || (_cache[4] = ($event) => emit("delete"))
                    }, [
                      _createVNode2(_unref4(Trash2), { size: 13 })
                    ])) : _createCommentVNode5("v-if", true)
                  ],
                  64
                  /* STABLE_FRAGMENT */
                ))
              ])) : _createCommentVNode5("v-if", true),
              _createElementVNode5("button", {
                type: "button",
                class: "am-art-play",
                "aria-label": __props.separatePlayAction ? "\u64AD\u653E\u6B4C\u5355" : "\u6253\u5F00",
                title: __props.separatePlayAction ? "\u76F4\u63A5\u64AD\u653E\u6B64\u6B4C\u5355" : "\u6253\u5F00",
                onClick: _withModifiers3(handlePlayClick, ["stop"])
              }, [
                __props.playLoading ? (_openBlock6(), _createBlock4(_unref4(LoaderCircle), {
                  key: 0,
                  size: 15,
                  class: "am-spin"
                })) : (_openBlock6(), _createBlock4(_unref4(Play), {
                  key: 1,
                  size: 16,
                  fill: "currentColor",
                  style: { "margin-left": "1.5px" }
                }))
              ], 8, _hoisted_43)
            ],
            2
            /* CLASS */
          ),
          _createElementVNode5("div", _hoisted_53, [
            _createElementVNode5("div", {
              class: "am-art-title",
              title: __props.title
            }, _toDisplayString4(__props.title), 9, _hoisted_62),
            __props.subtitle ? (_openBlock6(), _createElementBlock6("div", {
              key: 0,
              class: "am-art-sub",
              title: __props.subtitle
            }, _toDisplayString4(__props.subtitle), 9, _hoisted_72)) : _createCommentVNode5("v-if", true)
          ])
        ],
        32
        /* NEED_HYDRATION */
      );
    };
  }
});
__ceru_component6.__scopeId = "data-v-7460909f9863";
var ArtworkCard_default = __ceru_component6;
var _hoisted_17 = {
  key: 0,
  class: "am-track-thumb"
};
var _hoisted_25 = ["src", "alt"];
var _hoisted_34 = {
  key: 1,
  class: "am-track-thumb-fallback"
};
var _hoisted_44 = { class: "am-track-thumb-overlay" };
var _hoisted_54 = {
  key: 1,
  class: "am-track-num"
};
var _hoisted_63 = { class: "num-txt" };
var _hoisted_73 = { class: "am-track-body" };
var _hoisted_82 = { class: "am-track-title-line" };
var _hoisted_92 = ["title"];
var _hoisted_10 = {
  key: 0,
  class: "am-badge gold"
};
var _hoisted_11 = { class: "am-track-sub-line" };
var _hoisted_122 = { key: 1 };
var _hoisted_132 = { key: 1 };
var _hoisted_142 = { class: "am-track-time" };
var __ceru_component7 = /* @__PURE__ */ _defineComponent7({
  __name: "TrackRow",
  props: {
    track: { type: null, required: true },
    index: { type: Number, required: false },
    showCover: { type: Boolean, required: false }
  },
  emits: ["play", "openArtist", "openAlbum", "contextmenu"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    function formatDuration(ms) {
      if (!ms || ms <= 0) return "";
      const sec = Math.floor(ms / 1e3);
      const mm = Math.floor(sec / 60);
      const ss = String(sec % 60).padStart(2, "0");
      return `${mm}:${ss}`;
    }
    return (_ctx, _cache) => {
      return _openBlock7(), _createElementBlock7(
        "div",
        {
          class: "am-track-row",
          onClick: _cache[3] || (_cache[3] = ($event) => emit("play", __props.track)),
          onContextmenu: _cache[4] || (_cache[4] = _withModifiers4((e) => emit("contextmenu", e, __props.track), ["prevent"]))
        },
        [
          __props.showCover !== false ? (_openBlock7(), _createElementBlock7("div", _hoisted_17, [
            __props.track.artworkUrl ? (_openBlock7(), _createElementBlock7("img", {
              key: 0,
              src: __props.track.artworkUrl,
              alt: __props.track.title,
              loading: "lazy"
            }, null, 8, _hoisted_25)) : (_openBlock7(), _createElementBlock7("div", _hoisted_34, [
              _createVNode3(_unref5(Music), { size: 16 })
            ])),
            _createElementVNode6("div", _hoisted_44, [
              _createVNode3(_unref5(Play), {
                size: 14,
                fill: "currentColor",
                style: { "margin-left": "1px" }
              })
            ])
          ])) : (_openBlock7(), _createElementBlock7("div", _hoisted_54, [
            _createElementVNode6(
              "span",
              _hoisted_63,
              _toDisplayString5((__props.index ?? 0) + 1),
              1
              /* TEXT */
            ),
            _createVNode3(_unref5(Play), {
              size: 13,
              fill: "currentColor",
              class: "num-play"
            })
          ])),
          _createElementVNode6("div", _hoisted_73, [
            _createElementVNode6("div", _hoisted_82, [
              _createElementVNode6("span", {
                class: "am-track-name",
                title: __props.track.title
              }, _toDisplayString5(__props.track.title), 9, _hoisted_92),
              __props.track.vip ? (_openBlock7(), _createElementBlock7("span", _hoisted_10, "VIP")) : _createCommentVNode6("v-if", true)
            ]),
            _createElementVNode6("div", _hoisted_11, [
              __props.track.artists?.[0]?.mid ? (_openBlock7(), _createElementBlock7(
                "span",
                {
                  key: 0,
                  class: "am-link",
                  onClick: _cache[0] || (_cache[0] = _withModifiers4(($event) => emit("openArtist", __props.track.artists[0].mid, __props.track.artists[0].name || __props.track.artist), ["stop"]))
                },
                _toDisplayString5(__props.track.artist),
                1
                /* TEXT */
              )) : (_openBlock7(), _createElementBlock7(
                "span",
                _hoisted_122,
                _toDisplayString5(__props.track.artist),
                1
                /* TEXT */
              )),
              __props.track.albumTitle ? (_openBlock7(), _createElementBlock7(
                _Fragment4,
                { key: 2 },
                [
                  _cache[5] || (_cache[5] = _createElementVNode6(
                    "span",
                    { class: "am-dot" },
                    "\xB7",
                    -1
                    /* CACHED */
                  )),
                  __props.track.albumMid ? (_openBlock7(), _createElementBlock7(
                    "span",
                    {
                      key: 0,
                      class: "am-link",
                      onClick: _cache[1] || (_cache[1] = _withModifiers4(($event) => emit("openAlbum", __props.track.albumMid, __props.track.albumTitle, __props.track.artworkUrl, __props.track.artist), ["stop"]))
                    },
                    _toDisplayString5(__props.track.albumTitle),
                    1
                    /* TEXT */
                  )) : (_openBlock7(), _createElementBlock7(
                    "span",
                    _hoisted_132,
                    _toDisplayString5(__props.track.albumTitle),
                    1
                    /* TEXT */
                  ))
                ],
                64
                /* STABLE_FRAGMENT */
              )) : _createCommentVNode6("v-if", true)
            ])
          ]),
          _createElementVNode6("button", {
            type: "button",
            class: "am-track-more",
            title: "\u66F4\u591A\u64CD\u4F5C",
            "aria-label": "\u66F4\u591A\u64CD\u4F5C",
            onClick: _cache[2] || (_cache[2] = _withModifiers4((e) => emit("contextmenu", e, __props.track), ["stop"]))
          }, [
            _createVNode3(_unref5(Ellipsis), { size: 14.5 })
          ]),
          _createElementVNode6(
            "span",
            _hoisted_142,
            _toDisplayString5(formatDuration(__props.track.durationMs)),
            1
            /* TEXT */
          )
        ],
        32
        /* NEED_HYDRATION */
      );
    };
  }
});
__ceru_component7.__scopeId = "data-v-6003af81080a";
var TrackRow_default = __ceru_component7;
var _hoisted_18 = {
  key: 0,
  class: "am-skel-thumb am-shimmer"
};
var _hoisted_26 = {
  key: 1,
  class: "am-skel-num am-shimmer"
};
var _hoisted_35 = { class: "am-skel-body" };
var __ceru_component8 = /* @__PURE__ */ _defineComponent8({
  __name: "TrackListSkeleton",
  props: {
    count: { type: Number, required: false, default: 8 },
    showCover: { type: Boolean, required: false, default: true },
    twoCol: { type: Boolean, required: false, default: false }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return _openBlock8(), _createElementBlock8(
        "div",
        {
          class: _normalizeClass6(__props.twoCol ? "am-tracks-two-col" : "am-skel-list"),
          "aria-busy": "true"
        },
        [
          (_openBlock8(true), _createElementBlock8(
            _Fragment5,
            null,
            _renderList3(__props.count, (i) => {
              return _openBlock8(), _createElementBlock8("div", {
                key: i,
                class: "am-skel-row"
              }, [
                __props.showCover ? (_openBlock8(), _createElementBlock8("div", _hoisted_18)) : (_openBlock8(), _createElementBlock8("div", _hoisted_26)),
                _createElementVNode7("div", _hoisted_35, [
                  _createElementVNode7(
                    "div",
                    {
                      class: "am-skel-line title am-shimmer",
                      style: _normalizeStyle4({ width: `${52 + i * 19 % 32}%` })
                    },
                    null,
                    4
                    /* STYLE */
                  ),
                  _createElementVNode7(
                    "div",
                    {
                      class: "am-skel-line sub am-shimmer",
                      style: _normalizeStyle4({ width: `${32 + i * 13 % 28}%` })
                    },
                    null,
                    4
                    /* STYLE */
                  )
                ]),
                _cache[0] || (_cache[0] = _createElementVNode7(
                  "div",
                  { class: "am-skel-time am-shimmer" },
                  null,
                  -1
                  /* CACHED */
                ))
              ]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ],
        2
        /* CLASS */
      );
    };
  }
});
__ceru_component8.__scopeId = "data-v-b78882ef1743";
var TrackListSkeleton_default = __ceru_component8;
var _hoisted_19 = ["data-theme"];
var _hoisted_27 = { class: "am-hub-sticky" };
var _hoisted_36 = { class: "am-hub-sticky-inner" };
var _hoisted_45 = { class: "am-profile-chip" };
var _hoisted_55 = ["src"];
var _hoisted_64 = {
  key: 1,
  class: "am-profile-avatar fallback"
};
var _hoisted_74 = { class: "am-profile-meta" };
var _hoisted_83 = { class: "am-profile-name-row" };
var _hoisted_93 = { class: "am-profile-name" };
var _hoisted_102 = {
  key: 0,
  class: "am-badge gold"
};
var _hoisted_112 = {
  key: 1,
  class: "am-badge accent"
};
var _hoisted_123 = { class: "am-profile-sub" };
var _hoisted_133 = { class: "am-hub-nav-right" };
var _hoisted_143 = { class: "am-page-inner" };
var _hoisted_152 = {
  key: "library",
  class: "am-tab-body"
};
var _hoisted_162 = { class: "am-breadcrumb-bar" };
var _hoisted_172 = { class: "am-editorial-hero" };
var _hoisted_182 = ["src"];
var _hoisted_192 = {
  key: 2,
  class: "am-editorial-art album fallback favorite-hero"
};
var _hoisted_20 = {
  key: 3,
  class: "am-editorial-art album fallback"
};
var _hoisted_21 = { class: "am-editorial-copy" };
var _hoisted_222 = { class: "am-editorial-eyebrow" };
var _hoisted_232 = { class: "am-editorial-title" };
var _hoisted_242 = { class: "am-editorial-meta" };
var _hoisted_252 = { class: "am-editorial-actions" };
var _hoisted_262 = {
  key: 0,
  class: "am-inline-filter-row"
};
var _hoisted_272 = {
  class: "am-input-wrap",
  style: { "max-width": "300px" }
};
var _hoisted_28 = {
  key: 2,
  class: "am-empty-box"
};
var _hoisted_29 = {
  key: 3,
  class: "am-album-tracklist"
};
var _hoisted_30 = {
  key: 0,
  class: "am-empty-inline"
};
var _hoisted_31 = {
  key: 0,
  class: "am-infinite-status"
};
var _hoisted_322 = { key: "library-root" };
var _hoisted_332 = { class: "am-library-toolbar" };
var _hoisted_342 = { class: "am-filter-pills" };
var _hoisted_352 = ["onClick"];
var _hoisted_362 = {
  key: 1,
  class: "am-pill-count"
};
var _hoisted_37 = {
  key: 0,
  class: "am-autosync-dot",
  title: "\u524D\u53F0\u6FC0\u6D3B\u4E2D\uFF1A\u6B4C\u5355\u4E0E\u4E91\u76D8\u72B6\u6001\u81EA\u52A8\u4FDD\u6301\u540C\u6B65"
};
var _hoisted_38 = { class: "am-library-actions" };
var _hoisted_39 = {
  key: 0,
  class: "am-empty-box"
};
var _hoisted_40 = { class: "am-cloud-stage" };
var _hoisted_41 = { class: "am-cloud-card" };
var _hoisted_422 = { class: "am-cloud-info" };
var _hoisted_432 = { class: "am-cloud-title-row" };
var _hoisted_442 = { class: "am-badge accent" };
var _hoisted_452 = { class: "am-cloud-quota-text" };
var _hoisted_46 = { class: "am-cloud-bar" };
var _hoisted_47 = { class: "am-cloud-actions" };
var _hoisted_48 = {
  key: 0,
  class: "am-input-wrap",
  style: { "width": "210px" }
};
var _hoisted_49 = {
  key: 1,
  class: "am-album-tracklist"
};
var _hoisted_50 = {
  key: 0,
  class: "am-infinite-status"
};
var _hoisted_51 = {
  key: 2,
  class: "am-empty-box"
};
var _hoisted_522 = { class: "am-cover-grid" };
var _hoisted_532 = {
  key: 3,
  class: "am-empty-box"
};
var _hoisted_542 = {
  key: "report",
  class: "am-tab-body"
};
var _hoisted_552 = {
  key: 0,
  class: "am-empty-box"
};
var _hoisted_56 = { class: "am-replay-hero-grid" };
var _hoisted_57 = { class: "am-replay-card primary" };
var _hoisted_58 = { class: "am-replay-card-top" };
var _hoisted_59 = { class: "am-replay-big-value" };
var _hoisted_60 = { class: "am-replay-sub" };
var _hoisted_61 = { class: "am-level-bar" };
var _hoisted_622 = { class: "am-replay-card" };
var _hoisted_632 = { class: "am-replay-card-top" };
var _hoisted_642 = { class: "am-replay-big-value" };
var _hoisted_65 = { class: "am-replay-sub" };
var _hoisted_66 = { class: "am-replay-card" };
var _hoisted_67 = { class: "am-replay-card-top" };
var _hoisted_68 = { class: "am-replay-artist-row" };
var _hoisted_69 = ["src"];
var _hoisted_70 = { class: "am-replay-artist-text" };
var _hoisted_71 = { class: "am-replay-big-value artist-name" };
var _hoisted_722 = { class: "am-scrobble-strip" };
var _hoisted_732 = { class: "am-scrobble-left" };
var _hoisted_742 = { key: 0 };
var _hoisted_75 = { key: 1 };
var _hoisted_76 = { class: "am-scrobble-actions" };
var _hoisted_77 = {
  key: 0,
  class: "am-replay-chart-card"
};
var _hoisted_78 = { class: "am-replay-chart-head" };
var _hoisted_79 = { class: "am-replay-chart-title" };
var _hoisted_80 = { class: "am-replay-bars" };
var _hoisted_81 = ["title"];
var _hoisted_822 = { class: "am-replay-bar-num" };
var _hoisted_832 = { class: "am-replay-bar-track" };
var _hoisted_84 = { class: "am-replay-bar-label" };
var _hoisted_85 = {
  class: "am-section",
  style: { "margin-top": "22px" }
};
var _hoisted_86 = { class: "am-report-list-toolbar" };
var _hoisted_87 = {
  key: 1,
  class: "am-album-tracklist",
  style: { "margin-top": "12px" }
};
var _hoisted_88 = {
  key: 2,
  class: "am-empty-inline",
  style: { "margin-top": "14px" }
};
var _hoisted_89 = {
  key: "explore",
  class: "am-tab-body"
};
var _hoisted_90 = { class: "am-breadcrumb-bar" };
var _hoisted_91 = { class: "am-editorial-hero" };
var _hoisted_922 = ["src"];
var _hoisted_932 = {
  key: 2,
  class: "am-editorial-art album fallback"
};
var _hoisted_94 = { class: "am-editorial-copy" };
var _hoisted_95 = { class: "am-editorial-title" };
var _hoisted_96 = { class: "am-editorial-meta" };
var _hoisted_97 = { key: 1 };
var _hoisted_98 = { key: 2 };
var _hoisted_99 = { class: "am-editorial-actions" };
var _hoisted_100 = {
  key: 1,
  class: "am-empty-box"
};
var _hoisted_101 = {
  key: 2,
  class: "am-album-tracklist"
};
var _hoisted_1022 = { class: "am-breadcrumb-bar" };
var _hoisted_103 = { class: "am-editorial-hero" };
var _hoisted_104 = ["src"];
var _hoisted_105 = {
  key: 2,
  class: "am-editorial-art artist fallback"
};
var _hoisted_106 = { class: "am-editorial-copy" };
var _hoisted_107 = { class: "am-editorial-title" };
var _hoisted_108 = { class: "am-editorial-meta" };
var _hoisted_109 = { key: 0 };
var _hoisted_110 = { key: 1 };
var _hoisted_111 = { class: "am-editorial-actions" };
var _hoisted_1122 = {
  key: 1,
  class: "am-empty-box"
};
var _hoisted_113 = {
  class: "am-section",
  style: { "margin-top": "22px" }
};
var _hoisted_114 = { class: "am-tracks-two-col" };
var _hoisted_115 = {
  key: 0,
  class: "am-section",
  style: { "margin-top": "26px" }
};
var _hoisted_116 = { class: "am-cover-grid" };
var _hoisted_117 = { class: "am-spotlight-header" };
var _hoisted_118 = ["disabled"];
var _hoisted_119 = { key: 0 };
var _hoisted_120 = { class: "am-search-summary-bar" };
var _hoisted_121 = { class: "am-section-sub" };
var _hoisted_1222 = {
  key: 0,
  class: "am-section",
  style: { "margin-top": "14px" }
};
var _hoisted_1232 = { class: "am-artist-grid" };
var _hoisted_124 = ["onClick"];
var _hoisted_125 = ["src", "alt"];
var _hoisted_126 = {
  key: 1,
  class: "am-artist-circle-fallback"
};
var _hoisted_127 = { class: "am-artist-cname" };
var _hoisted_128 = {
  key: 2,
  class: "am-artist-csub"
};
var _hoisted_129 = {
  key: 1,
  class: "am-section"
};
var _hoisted_130 = { class: "am-cover-grid" };
var _hoisted_131 = {
  key: 2,
  class: "am-empty-box"
};
var _hoisted_1322 = {
  key: 0,
  class: "am-nowplaying-card"
};
var _hoisted_1332 = { class: "am-nowplaying-left" };
var _hoisted_134 = ["src"];
var _hoisted_135 = {
  key: 1,
  class: "am-nowplaying-art fallback"
};
var _hoisted_136 = { class: "am-nowplaying-meta" };
var _hoisted_137 = { class: "am-nowplaying-title" };
var _hoisted_138 = { class: "am-nowplaying-sub" };
var _hoisted_139 = { class: "am-nowplaying-actions" };
var _hoisted_140 = { class: "am-artist-grid" };
var _hoisted_141 = ["onClick"];
var _hoisted_1422 = ["src", "alt"];
var _hoisted_1432 = { class: "am-artist-cname" };
var _hoisted_144 = { class: "am-artist-csub" };
var _hoisted_145 = {
  key: "settings",
  class: "am-tab-body"
};
var _hoisted_146 = { class: "am-settings-panel" };
var _hoisted_147 = { class: "am-setting-row" };
var _hoisted_148 = { class: "am-setting-row" };
var _hoisted_149 = { class: "am-setting-row" };
var _hoisted_150 = { class: "am-setting-row" };
var _hoisted_151 = { class: "am-setting-row" };
var _hoisted_1522 = { class: "am-setting-row last" };
var _hoisted_153 = { class: "am-modal-option-row" };
var _hoisted_154 = { class: "am-push-studio" };
var _hoisted_155 = { class: "am-push-col" };
var _hoisted_156 = { class: "am-pick-list" };
var _hoisted_157 = ["onClick"];
var _hoisted_158 = { class: "am-pick-main" };
var _hoisted_159 = { class: "am-pick-name" };
var _hoisted_160 = { class: "am-pick-sub" };
var _hoisted_161 = {
  key: 0,
  class: "am-pick-empty"
};
var _hoisted_1622 = { class: "am-push-arrow" };
var _hoisted_163 = { class: "am-push-col" };
var _hoisted_164 = { class: "am-pick-list" };
var _hoisted_165 = ["onClick"];
var _hoisted_166 = { class: "am-pick-main" };
var _hoisted_167 = { class: "am-pick-name" };
var _hoisted_168 = { class: "am-pick-sub" };
var _hoisted_169 = {
  class: "am-modal-option-row",
  style: { "margin-top": "10px" }
};
var SWR_TTL_MS = 12e4;
var __ceru_component9 = /* @__PURE__ */ _defineComponent9({
  __name: "MusicHubDrawer",
  setup(__props) {
    const CURATED_ARTISTS = [
      {
        name: "\u5468\u6770\u4F26",
        id: "6452",
        tag: "\u534E\u8BED\u6D41\u884C",
        avatarUrl: "https://p1.music.126.net/_ECPuM0s0qtWhkpQOSTZUg==/109951169164936940.jpg?param=300y300"
      },
      {
        name: "\u9648\u5955\u8FC5",
        id: "2116",
        tag: "\u7CA4\u8BED\u7ECF\u5178",
        avatarUrl: "https://p1.music.126.net/jj0EasWfUZpf1LW2SFeN-A==/109951173289562420.jpg?param=300y300"
      },
      {
        name: "\u6797\u4FCA\u6770",
        id: "3684",
        tag: "\u5531\u4F5C\u91D1\u66F2",
        avatarUrl: "https://p2.music.126.net/UYo8SK1aBaEMlIoEY-qHiQ==/109951174390339810.jpg?param=300y300"
      },
      {
        name: "\u9093\u7D2B\u68CB",
        id: "7763",
        tag: "\u5B9E\u529B\u5531\u4F5C",
        avatarUrl: "https://p1.music.126.net/oJorrgJ3IotZUAbZkBMuFw==/109951167771736533.jpg?param=300y300"
      },
      {
        name: "\u738B\u83F2",
        id: "9621",
        tag: "\u65F6\u4EE3\u5929\u540E",
        avatarUrl: "https://p1.music.126.net/WIyAKwbyda4rBouVXz5-YQ==/109951174412411005.jpg?param=300y300"
      },
      {
        name: "\u859B\u4E4B\u8C26",
        id: "5781",
        tag: "\u6DF1\u60C5\u60C5\u6B4C",
        avatarUrl: "https://p1.music.126.net/PLrMsE0bTG2p1lL6QfKC9g==/109951172414278510.jpg?param=300y300"
      },
      {
        name: "\u9676\u5586",
        id: "5196",
        tag: "R&B \u6559\u7236",
        avatarUrl: "https://p1.music.126.net/ZxYbcFQcEElDjER_5Pq6Tg==/109951170606719006.jpg?param=300y300"
      },
      {
        name: "\u6BDB\u4E0D\u6613",
        id: "12138269",
        tag: "\u53D9\u4E8B\u6C11\u8C23",
        avatarUrl: "https://p1.music.126.net/svHK8nEPa8J42tJ1by7jrw==/109951169875194361.jpg?param=300y300"
      },
      {
        name: "\u674E\u8363\u6D69",
        id: "4292",
        tag: "\u90FD\u5E02\u5531\u4F5C",
        avatarUrl: "https://p1.music.126.net/YSeeLcOZcHKaL42XcpLyPg==/109951170316912578.jpg?param=300y300"
      },
      {
        name: "\u5B59\u71D5\u59FF",
        id: "9272",
        tag: "\u91D1\u66F2\u5973\u58F0",
        avatarUrl: "https://p2.music.126.net/4egsgJXURoPcBNjj00YQHQ==/109951170045684137.jpg?param=300y300"
      },
      {
        name: "\u8521\u4F9D\u6797",
        id: "7219",
        tag: "\u6D41\u884C\u821E\u66F2",
        avatarUrl: "https://p1.music.126.net/09GUy0j4V7EwyhXVIdqhDg==/109951171072766317.jpg?param=300y300"
      },
      {
        name: "\u6881\u9759\u8339",
        id: "8325",
        tag: "\u6E29\u6696\u6CBB\u6108",
        avatarUrl: "https://p1.music.126.net/RsBGuqdnEgMSSZuohnwg7w==/109951164078000677.jpg?param=300y300"
      }
    ];
    const theme = useView().theme;
    const state = useViewState();
    const loadHubState = useAction("hub.state");
    const pollHubAction = useAction("hub.poll");
    const refreshReportAction = useAction("hub.refreshReport");
    const dailySignInAction = useAction(
      "hub.dailySignIn"
    );
    const fetchPlaylistTracksAction = useAction("hub.fetchPlaylistTracks");
    const fetchCloudTracksAction = useAction(
      "hub.fetchCloudTracks"
    );
    const fetchArtistDetailAction = useAction(
      "hub.fetchArtistDetail"
    );
    const fetchAlbumDetailAction = useAction("hub.fetchAlbumDetail");
    const openPlaylistAction = useAction("playlist.open");
    const prefetchPlaylistAction = useAction("playlist.prefetch");
    const playPlaylistAction = useAction("playlist.play");
    const likeWyTrackAction = useAction(
      "track.likeWy"
    );
    const searchArtistsAlbums = useAction("hub.searchArtistsAlbums");
    const playTracksAction = useAction("hub.playTracks");
    const openImportDialog = useAction("playlist.import.open");
    const syncFavoritesAction = useAction("library.syncFavorites");
    const pullPlaylistAction = useAction(
      "hub.pullPlaylistToLocal"
    );
    const pushPlaylistAction = useAction("hub.pushLocalToWy");
    const createWyPlaylistAction = useAction(
      "hub.createWyPlaylist"
    );
    const deleteWyPlaylistAction = useAction(
      "hub.deleteWyPlaylist"
    );
    const subscribePlaylistAction = useAction(
      "hub.subscribePlaylist"
    );
    const startRadioAction = useAction("radio.start");
    const stopRadioAction = useAction("radio.stop");
    const updateSettingsAction = useAction("hub.updateSettings");
    const toastAction = useAction("ui.toast");
    function notify(level, message) {
      const text = String(message || "").trim();
      if (!text) return;
      void toastAction({ level, message: text }).catch(() => {
      });
    }
    const viewportRef = ref4(null);
    const currentTab = ref4("library");
    const tabTransitionName = ref4("am-fade-slide");
    const libraryTransitionName = ref4("am-nav-push");
    const exploreTransitionName = ref4("am-nav-push");
    const libraryFilter = ref4("all");
    const reportSegment = ref4("recent");
    const reportRefreshing = ref4(false);
    const signingInDaily = ref4(false);
    const searchQuery = ref4("");
    const playlistTrackFilter = ref4("");
    const cloudTrackFilter = ref4("");
    const bioExpanded = ref4(false);
    const busy = ref4(false);
    const playingPlaylistId = ref4(null);
    const activePlaylist = ref4(null);
    const cloudState = ref4({
      count: 0,
      sizeBytes: 0,
      maxSizeBytes: 0,
      hasMore: false,
      tracks: [],
      loading: false,
      loadingMore: false
    });
    const clientArtistView = ref4(null);
    const clientAlbumView = ref4(null);
    const exploreClientActive = ref4(false);
    const previousArtistId = ref4("");
    const crossTabOrigin = ref4(null);
    const playlistCache = /* @__PURE__ */ new Map();
    const artistCache = /* @__PURE__ */ new Map();
    const albumCache = /* @__PURE__ */ new Map();
    let playlistFetchSeq = 0;
    let exploreFetchSeq = 0;
    let lastHandledOpenSeq = 0;
    let lastHandledExploreSeq = 0;
    const scrollPositions = /* @__PURE__ */ new Map();
    const pendingScrollTop = ref4(0);
    let isTransitioningStage = false;
    let userScrolledDuringEnter = false;
    let isProgrammaticScroll = false;
    const isPageVisible = ref4(true);
    const isAppForeground = ref4(
      typeof document === "undefined" ? true : document.visibilityState === "visible"
    );
    const pollInflight = ref4(false);
    const lastPollAt = ref4(0);
    let pollTimer = null;
    let viewportResizeObserver = null;
    let loadMoreObserver = null;
    const playlistSentinelRef = ref4(null);
    const cloudSentinelRef = ref4(null);
    const playlistLoadMoreFailed = ref4(false);
    const cloudLoadMoreFailed = ref4(false);
    const showSyncLikesModal = ref4(false);
    const removeStaleLikes = ref4(false);
    const syncingLikes = ref4(false);
    const showCreateModal = ref4(false);
    const newPlaylistName = ref4("");
    const newPlaylistPrivate = ref4(false);
    const showPushModal = ref4(false);
    const localFilterText = ref4("");
    const selectedLocalId = ref4("");
    const selectedWyTarget = ref4("__new__");
    const pushNewName = ref4("");
    const pendingDeletePlaylist = ref4(null);
    const ctxMenu = ref4({
      open: false,
      x: 0,
      y: 0,
      items: [],
      handlers: {}
    });
    function closeCtxMenu() {
      if (ctxMenu.value.open) ctxMenu.value.open = false;
    }
    async function handleCtxMenuSelect(id) {
      const fn = ctxMenu.value.handlers[id];
      if (fn) await fn();
    }
    const autoSyncActive = computed(
      () => Boolean(
        state.value?.signedIn && isPageVisible.value && isAppForeground.value && (currentTab.value === "library" || currentTab.value === "report")
      )
    );
    const navTabs = computed(() => [
      { value: "library", label: "\u6211\u7684\u66F2\u5E93", badge: state.value?.wyPlaylists?.length || void 0 },
      { value: "report", label: "\u542C\u6B4C\u62A5\u544A" },
      { value: "explore", label: "\u6B4C\u624B\u4E0E\u4E13\u8F91" },
      { value: "settings", label: "\u504F\u597D\u8BBE\u7F6E" }
    ]);
    const libraryFilterTabs = computed(() => [
      { value: "all", label: "\u5168\u90E8\u6B4C\u5355", count: state.value?.wyPlaylists?.length || 0 },
      {
        value: "owned",
        label: "\u6211\u521B\u5EFA",
        count: (state.value?.wyPlaylists || []).filter((p) => p.owned).length
      },
      {
        value: "collected",
        label: "\u6536\u85CF\u7684",
        count: (state.value?.wyPlaylists || []).filter((p) => !p.owned).length
      },
      {
        value: "cloud",
        label: "\u97F3\u4E50\u4E91\u76D8",
        count: state.value?.cloudSummary?.count || cloudState.value.count || 0
      }
    ]);
    const filteredPlaylists = computed(() => {
      const list = state.value?.wyPlaylists || [];
      if (libraryFilter.value === "owned") return list.filter((p) => p.owned);
      if (libraryFilter.value === "collected") return list.filter((p) => !p.owned);
      return list;
    });
    const ownedPlaylists = computed(
      () => (state.value?.wyPlaylists || []).filter((p) => p.owned && !p.isFavorite)
    );
    const filteredLocalPlaylists = computed(() => {
      const q = localFilterText.value.trim().toLowerCase();
      const list = state.value?.localPlaylists || [];
      if (!q) return list;
      return list.filter((p) => p.name.toLowerCase().includes(q));
    });
    const filteredPlaylistTracks = computed(() => {
      const pl = activePlaylist.value;
      if (!pl) return [];
      const q = playlistTrackFilter.value.trim().toLowerCase();
      if (!q) return pl.tracks;
      return pl.tracks.filter(
        (t) => t.title.toLowerCase().includes(q) || t.artist.toLowerCase().includes(q) || t.albumTitle.toLowerCase().includes(q)
      );
    });
    const filteredCloudTracks = computed(() => {
      const q = cloudTrackFilter.value.trim().toLowerCase();
      if (!q) return cloudState.value.tracks;
      return cloudState.value.tracks.filter(
        (t) => t.title.toLowerCase().includes(q) || t.artist.toLowerCase().includes(q) || t.albumTitle.toLowerCase().includes(q)
      );
    });
    const reportTabs = computed(() => {
      const rep = state.value?.listeningReport;
      return [
        { value: "recent", label: "\u6700\u8FD1\u64AD\u653E", badge: rep?.recentTracks?.length || void 0 },
        { value: "week", label: "\u672C\u5468\u70ED\u64AD", badge: rep?.weekTracks?.length || void 0 },
        { value: "all", label: "\u5168\u90E8\u6392\u884C", badge: rep?.allTracks?.length || void 0 }
      ];
    });
    const activeReportTracks = computed(() => {
      const rep = state.value?.listeningReport;
      if (!rep) return [];
      if (reportSegment.value === "week") return rep.weekTracks || [];
      if (reportSegment.value === "all") return rep.allTracks || [];
      return rep.recentTracks || [];
    });
    const maxWeekChartValue = computed(() => {
      const vals = (state.value?.listeningReport?.weekChart || []).map((b) => b.value);
      return Math.max(1, ...vals);
    });
    const displayAlbumDetail = computed(() => {
      if (exploreClientActive.value) return clientAlbumView.value;
      const srv = state.value?.albumDetail;
      return srv ? { album: srv.album, tracks: srv.tracks, loading: false } : null;
    });
    const displayArtistDetail = computed(() => {
      if (exploreClientActive.value) return clientArtistView.value;
      const srv = state.value?.artistDetail;
      return srv ? { artist: srv.artist, topTracks: srv.topTracks, albums: srv.albums, loading: false } : null;
    });
    const cloudPercent = computed(() => {
      const max = cloudState.value.maxSizeBytes || state.value?.cloudSummary?.maxSizeBytes || 0;
      const used = cloudState.value.sizeBytes || state.value?.cloudSummary?.sizeBytes || 0;
      if (!max) return 0;
      return Math.min(100, Math.round(used / max * 100));
    });
    const exploreStageKey = computed(() => {
      if (displayAlbumDetail.value) {
        return `album:${displayAlbumDetail.value.album.id || displayAlbumDetail.value.album.title}`;
      }
      if (displayArtistDetail.value) {
        return `artist:${displayArtistDetail.value.artist.id || displayArtistDetail.value.artist.name}`;
      }
      if (state.value?.searchResults) {
        return `search:${state.value.searchResults.keyword}`;
      }
      return "explore:home";
    });
    function getActiveStageScrollKey(tab = currentTab.value) {
      if (tab === "library") {
        return activePlaylist.value ? `lib-playlist:${activePlaylist.value.id}` : `library:${libraryFilter.value}`;
      }
      if (tab === "report") return "report:root";
      if (tab === "explore") return exploreStageKey.value;
      return "settings:root";
    }
    function saveCurrentStageScroll(key = getActiveStageScrollKey()) {
      const el = viewportRef.value;
      if (!el || !isPageVisible.value || el.clientHeight <= 0) return;
      scrollPositions.set(key, el.scrollTop);
    }
    function setViewportScrollInstant(top) {
      const el = viewportRef.value;
      if (!el) return;
      const target = Math.max(0, top);
      isProgrammaticScroll = true;
      try {
        el.scrollTo({ top: target, behavior: "instant" });
      } catch {
        el.scrollTop = target;
      }
      if (Math.abs(el.scrollTop - target) > 1) {
        el.scrollTop = target;
      }
      queueMicrotask(() => {
        isProgrammaticScroll = false;
      });
    }
    function isNearBottomOrSentinelVisible(sentinel) {
      const el = viewportRef.value;
      if (!el || el.clientHeight <= 0) return false;
      if (el.scrollHeight - el.scrollTop - el.clientHeight <= 320) return true;
      if (sentinel) {
        const vpRect = el.getBoundingClientRect();
        const sRect = sentinel.getBoundingClientRect();
        if (vpRect.height > 0 && sRect.top <= vpRect.bottom + 320) return true;
      }
      return false;
    }
    function checkAutoLoadMore() {
      if (isTransitioningStage || !isPageVisible.value || currentTab.value !== "library") return;
      const pl = activePlaylist.value;
      if (pl) {
        if (pl.hasMore && !playlistTrackFilter.value && !pl.loading && !pl.loadingMore && !playlistLoadMoreFailed.value && isNearBottomOrSentinelVisible(playlistSentinelRef.value)) {
          void loadMorePlaylistTracks(false);
        }
        return;
      }
      if (libraryFilter.value === "cloud" && cloudState.value.hasMore && !cloudTrackFilter.value && !cloudState.value.loading && !cloudState.value.loadingMore && !cloudLoadMoreFailed.value && isNearBottomOrSentinelVisible(cloudSentinelRef.value)) {
        void loadMoreCloudDrive(false);
      }
    }
    function handleViewportScroll() {
      closeCtxMenu();
      if (isProgrammaticScroll) return;
      if (isTransitioningStage) {
        userScrolledDuringEnter = true;
        return;
      }
      const el = viewportRef.value;
      if (!el || !isPageVisible.value || el.clientHeight <= 0) return;
      scrollPositions.set(getActiveStageScrollKey(), el.scrollTop);
      checkAutoLoadMore();
    }
    function onStageBeforeLeave() {
      isTransitioningStage = true;
    }
    function onStageEnter() {
      userScrolledDuringEnter = false;
      setViewportScrollInstant(pendingScrollTop.value);
    }
    function onStageAfterEnter() {
      isTransitioningStage = false;
      if (!userScrolledDuringEnter && viewportRef.value && Math.abs(viewportRef.value.scrollTop - pendingScrollTop.value) > 2) {
        setViewportScrollInstant(pendingScrollTop.value);
      }
      checkAutoLoadMore();
    }
    async function runTask(fn, okText, opts) {
      if (busy.value) return;
      busy.value = true;
      try {
        const res = await fn();
        if (!opts?.silentToast) {
          if (okText) notify("success", okText);
          else if (res?.message) notify("success", String(res.message));
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        if (!/^未开启「.+?」权限/.test(msg)) {
          notify("error", msg);
        }
      } finally {
        busy.value = false;
      }
    }
    function hasOpenModal() {
      return Boolean(
        showPushModal.value || showCreateModal.value || showSyncLikesModal.value || pendingDeletePlaylist.value || ctxMenu.value.open
      );
    }
    function getPollIntervalMs(tab = currentTab.value) {
      if (tab === "report") return 2e4;
      if (tab === "library") return 25e3;
      if (tab === "explore") return 35e3;
      return 0;
    }
    function clearPollTimer() {
      if (pollTimer) {
        clearTimeout(pollTimer);
        pollTimer = null;
      }
    }
    function scheduleNextPoll() {
      clearPollTimer();
      const interval = getPollIntervalMs();
      if (!interval || !state.value?.signedIn || !isPageVisible.value || !isAppForeground.value) {
        return;
      }
      pollTimer = setTimeout(() => {
        void triggerSilentPoll(false).finally(() => {
          scheduleNextPoll();
        });
      }, interval);
    }
    async function triggerSilentPoll(force = false) {
      if (!state.value?.signedIn || !isPageVisible.value || !isAppForeground.value || pollInflight.value || busy.value || hasOpenModal() || currentTab.value === "settings") {
        return;
      }
      if (!force && Date.now() - lastPollAt.value < 8e3) return;
      pollInflight.value = true;
      try {
        await pollHubAction({ tab: currentTab.value });
        lastPollAt.value = Date.now();
      } catch {
      } finally {
        pollInflight.value = false;
      }
    }
    function handleDocumentVisibilityChange() {
      const visible = typeof document === "undefined" ? true : document.visibilityState === "visible";
      const wasForeground = isAppForeground.value;
      isAppForeground.value = visible;
      if (!wasForeground && visible) {
        void triggerSilentPoll(false);
        scheduleNextPoll();
      } else if (!visible) {
        clearPollTimer();
      }
    }
    function playTrackFromList(list, selected) {
      if (!list.length) return;
      const target = selected || list[0];
      void runTask(
        () => playTracksAction({
          refs: list.map((t) => toCompactTrackRef(t.ref, t.title, t.artist)),
          selectedRef: toCompactTrackRef(target.ref, target.title, target.artist)
        })
      );
    }
    function handleTabSelect(val) {
      const next = ["library", "report", "explore", "settings"].includes(val) ? val : "library";
      if (next === currentTab.value) return;
      saveCurrentStageScroll();
      crossTabOrigin.value = null;
      tabTransitionName.value = "am-fade-slide";
      currentTab.value = next;
      pendingScrollTop.value = scrollPositions.get(getActiveStageScrollKey(next)) ?? 0;
      if (next === "report" && state.value?.signedIn && !state.value?.listeningReport?.loaded) {
        void ensureReportLoaded(false);
      }
      if (next === "library" && libraryFilter.value === "cloud" && !cloudState.value.tracks.length) {
        void loadCloudDrive(false);
      }
      scheduleNextPoll();
    }
    function handleLibraryFilterChange(val) {
      if (libraryFilter.value === val) return;
      saveCurrentStageScroll();
      libraryFilter.value = val;
      const targetScroll = scrollPositions.get(getActiveStageScrollKey()) ?? 0;
      setViewportScrollInstant(targetScroll);
      if (val === "cloud" && state.value?.signedIn && !cloudState.value.tracks.length) {
        void loadCloudDrive(false);
      }
    }
    async function ensureReportLoaded(force = false) {
      if (!state.value?.signedIn || reportRefreshing.value) return;
      if (!force && state.value?.listeningReport?.loaded) return;
      reportRefreshing.value = true;
      try {
        await refreshReportAction();
        lastPollAt.value = Date.now();
      } catch (err) {
        notify("error", err instanceof Error ? err.message : String(err));
      } finally {
        reportRefreshing.value = false;
      }
    }
    async function handleDailySignIn() {
      if (signingInDaily.value) return;
      signingInDaily.value = true;
      try {
        const res = await dailySignInAction({});
        notify("success", res?.message || "\u7B7E\u5230\u6210\u529F");
      } catch (err) {
        notify("error", err instanceof Error ? err.message : String(err));
      } finally {
        signingInDaily.value = false;
      }
    }
    async function loadCloudDrive(force = false) {
      if (!state.value?.signedIn) return;
      if (!force && cloudState.value.tracks.length > 0) return;
      cloudState.value.loading = true;
      cloudLoadMoreFailed.value = false;
      try {
        const res = await fetchCloudTracksAction({
          limit: 50,
          offset: 0
        });
        cloudState.value = {
          ...res,
          loading: false,
          loadingMore: false
        };
        if (res.hasMore) {
          void nextTick4(() => checkAutoLoadMore());
        }
      } catch (err) {
        cloudState.value.loading = false;
        notify("error", err instanceof Error ? err.message : "\u52A0\u8F7D\u97F3\u4E50\u4E91\u76D8\u5931\u8D25");
      }
    }
    async function loadMoreCloudDrive(manual = false) {
      if (cloudState.value.loading || cloudState.value.loadingMore || !cloudState.value.hasMore) return;
      if (!manual && cloudLoadMoreFailed.value) return;
      cloudLoadMoreFailed.value = false;
      cloudState.value.loadingMore = true;
      try {
        const prevCount = cloudState.value.tracks.length;
        const res = await fetchCloudTracksAction({
          limit: 50,
          offset: prevCount
        });
        const seen = new Set(cloudState.value.tracks.map((t) => t.id));
        const appended = res.tracks.filter((t) => !seen.has(t.id));
        const merged = [...cloudState.value.tracks, ...appended];
        const effectiveHasMore = Boolean(res.hasMore && appended.length > 0);
        cloudState.value = {
          ...res,
          hasMore: effectiveHasMore,
          tracks: merged,
          loading: false,
          loadingMore: false
        };
        if (effectiveHasMore) {
          void nextTick4(() => checkAutoLoadMore());
        }
      } catch (err) {
        cloudLoadMoreFailed.value = true;
        const msg = err instanceof Error ? err.message : "\u52A0\u8F7D\u66F4\u591A\u4E91\u76D8\u66F2\u76EE\u5931\u8D25";
        if (!/^未开启「.+?」权限/.test(msg)) {
          notify("error", msg);
        }
      } finally {
        cloudState.value.loadingMore = false;
      }
    }
    function openPlaylistDetail(pl) {
      saveCurrentStageScroll(`library:${libraryFilter.value}`);
      playlistTrackFilter.value = "";
      playlistLoadMoreFailed.value = false;
      libraryTransitionName.value = "am-nav-push";
      pendingScrollTop.value = 0;
      const cached = playlistCache.get(pl.id);
      const cacheValid = Boolean(cached && Date.now() - cached.at < SWR_TTL_MS);
      if (cacheValid && cached) {
        activePlaylist.value = {
          ...cached.data,
          loading: false,
          loadingMore: false,
          error: void 0
        };
        if (cached.data.hasMore) {
          void nextTick4(() => checkAutoLoadMore());
        }
      } else {
        activePlaylist.value = {
          id: pl.id,
          title: pl.name,
          cover: pl.artworkUrl,
          author: pl.author,
          description: pl.description,
          trackCount: pl.trackCount,
          owned: pl.owned,
          isFavorite: pl.isFavorite,
          tracks: [],
          page: 1,
          hasMore: false,
          loading: true,
          loadingMore: false
        };
        void fetchPlaylistTracks(pl.id, 1, false);
      }
    }
    async function fetchPlaylistTracks(playlistId, page = 1, force = false) {
      const seq = ++playlistFetchSeq;
      try {
        const res = await fetchPlaylistTracksAction({ playlistId, page, force });
        if (seq !== playlistFetchSeq || !activePlaylist.value || activePlaylist.value.id !== playlistId) {
          return;
        }
        const existingIds = new Set(page > 1 ? activePlaylist.value.tracks.map((t) => t.id) : []);
        const appended = page > 1 ? res.tracks.filter((t) => !existingIds.has(t.id)) : res.tracks;
        const mergedTracks = page > 1 ? [...activePlaylist.value.tracks, ...appended] : res.tracks;
        const effectiveHasMore = Boolean(res.hasMore && (page === 1 || appended.length > 0));
        const next = {
          id: res.playlist.id,
          title: res.playlist.name || activePlaylist.value.title,
          cover: res.playlist.artworkUrl || activePlaylist.value.cover,
          author: res.playlist.author || activePlaylist.value.author,
          description: res.playlist.description || activePlaylist.value.description,
          trackCount: res.total || res.playlist.trackCount || mergedTracks.length,
          owned: res.playlist.owned,
          isFavorite: res.playlist.isFavorite,
          tracks: mergedTracks,
          page: res.page,
          hasMore: effectiveHasMore,
          loading: false,
          loadingMore: false
        };
        playlistLoadMoreFailed.value = false;
        activePlaylist.value = next;
        playlistCache.set(playlistId, { data: next, at: Date.now() });
        if (effectiveHasMore) {
          void nextTick4(() => checkAutoLoadMore());
        }
      } catch (err) {
        if (seq !== playlistFetchSeq || activePlaylist.value?.id !== playlistId) return;
        const msg = err instanceof Error ? err.message : "\u52A0\u8F7D\u6B4C\u5355\u5931\u8D25";
        if (page > 1 && activePlaylist.value.tracks.length > 0) {
          playlistLoadMoreFailed.value = true;
          activePlaylist.value = {
            ...activePlaylist.value,
            loading: false,
            loadingMore: false
          };
          if (!/^未开启「.+?」权限/.test(msg)) {
            notify("error", msg);
          }
          return;
        }
        activePlaylist.value = {
          ...activePlaylist.value,
          loading: false,
          loadingMore: false,
          error: msg
        };
      }
    }
    async function loadMorePlaylistTracks(manual = false) {
      const pl = activePlaylist.value;
      if (!pl || pl.loading || pl.loadingMore || !pl.hasMore) return;
      if (!manual && playlistLoadMoreFailed.value) return;
      playlistLoadMoreFailed.value = false;
      pl.loadingMore = true;
      await fetchPlaylistTracks(pl.id, pl.page + 1, false);
    }
    function closePlaylistDetail() {
      if (!activePlaylist.value) return;
      playlistFetchSeq += 1;
      libraryTransitionName.value = "am-nav-pop";
      pendingScrollTop.value = scrollPositions.get(`library:${libraryFilter.value}`) ?? 0;
      activePlaylist.value = null;
    }
    async function handleDirectPlayCard(pl) {
      if (playingPlaylistId.value) return;
      playingPlaylistId.value = pl.id;
      try {
        await playPlaylistAction({ id: pl.id });
      } catch (err) {
        notify("error", err instanceof Error ? err.message : "\u64AD\u653E\u6B4C\u5355\u5931\u8D25");
      } finally {
        if (playingPlaylistId.value === pl.id) playingPlaylistId.value = null;
      }
    }
    function openHostPlaylist(pl) {
      void openPlaylistAction({
        id: pl.id,
        title: pl.title,
        cover: pl.cover,
        author: pl.author,
        trackCount: pl.trackCount,
        description: pl.description
      });
    }
    function openArtist(artistIdRaw, opts) {
      const artistId = String(artistIdRaw || "").trim();
      if (!artistId) return;
      saveCurrentStageScroll();
      bioExpanded.value = false;
      if (currentTab.value === "library" || currentTab.value === "report") {
        crossTabOrigin.value = {
          tab: currentTab.value,
          label: currentTab.value === "library" ? "\u6211\u7684\u66F2\u5E93" : "\u542C\u6B4C\u62A5\u544A",
          scrollTop: viewportRef.value?.scrollTop || 0
        };
        tabTransitionName.value = "am-nav-push";
        currentTab.value = "explore";
      } else {
        exploreTransitionName.value = opts?.direction === "pop" ? "am-nav-pop" : "am-nav-push";
      }
      pendingScrollTop.value = opts?.direction === "pop" ? scrollPositions.get(`artist:${artistId}`) ?? 0 : 0;
      exploreClientActive.value = true;
      clientAlbumView.value = null;
      const curated = CURATED_ARTISTS.find((a) => a.id === artistId || a.name === artistId);
      const cached = !opts?.force ? artistCache.get(artistId) : void 0;
      const cacheValid = Boolean(cached && Date.now() - cached.at < SWR_TTL_MS);
      if (cacheValid && cached) {
        clientArtistView.value = { ...cached.data, loading: false, error: void 0 };
        return;
      }
      clientArtistView.value = {
        artist: {
          id: curated?.id || artistId,
          name: opts?.name || curated?.name || "\u6B4C\u624B\u4E3B\u9875",
          avatarUrl: opts?.avatarUrl || curated?.avatarUrl || ""
        },
        topTracks: [],
        albums: [],
        loading: true
      };
      void hydrateArtist(curated?.id || artistId, Boolean(opts?.force));
    }
    async function hydrateArtist(artistId, force = false) {
      const seq = ++exploreFetchSeq;
      try {
        const res = await fetchArtistDetailAction({ singerMid: artistId, limit: 30 });
        if (!res?.artist) throw new Error("\u672A\u627E\u5230\u5BF9\u5E94\u6B4C\u624B\u8BE6\u60C5");
        const next = {
          artist: res.artist,
          topTracks: res.topTracks || [],
          albums: res.albums || [],
          loading: false
        };
        artistCache.set(artistId, { data: next, at: Date.now() });
        if (res.artist.id) artistCache.set(res.artist.id, { data: next, at: Date.now() });
        if (seq !== exploreFetchSeq || !clientArtistView.value) return;
        clientArtistView.value = next;
      } catch (err) {
        if (seq !== exploreFetchSeq || !clientArtistView.value) return;
        clientArtistView.value = {
          ...clientArtistView.value,
          loading: false,
          error: err instanceof Error ? err.message : "\u52A0\u8F7D\u6B4C\u624B\u8BE6\u60C5\u5931\u8D25"
        };
      }
    }
    function openAlbum(albumIdRaw, opts) {
      const albumId = String(albumIdRaw || "").trim();
      if (!albumId) return;
      saveCurrentStageScroll();
      bioExpanded.value = false;
      if (currentTab.value === "library" || currentTab.value === "report") {
        crossTabOrigin.value = {
          tab: currentTab.value,
          label: currentTab.value === "library" ? "\u6211\u7684\u66F2\u5E93" : "\u542C\u6B4C\u62A5\u544A",
          scrollTop: viewportRef.value?.scrollTop || 0
        };
        previousArtistId.value = "";
        tabTransitionName.value = "am-nav-push";
        currentTab.value = "explore";
      } else {
        previousArtistId.value = opts?.fromArtistId || displayArtistDetail.value?.artist.id || "";
        exploreTransitionName.value = "am-nav-push";
      }
      pendingScrollTop.value = 0;
      exploreClientActive.value = true;
      const cached = !opts?.force ? albumCache.get(albumId) : void 0;
      const cacheValid = Boolean(cached && Date.now() - cached.at < SWR_TTL_MS);
      if (cacheValid && cached) {
        clientAlbumView.value = { ...cached.data, loading: false, error: void 0 };
        return;
      }
      clientAlbumView.value = {
        album: {
          id: albumId,
          title: opts?.title || "\u4E13\u8F91\u8BE6\u60C5",
          artistName: opts?.artistName || "",
          ...opts?.artistId ? { artistId: opts.artistId } : {},
          artworkUrl: opts?.artworkUrl || "",
          ...opts?.releaseDate ? { releaseDate: opts.releaseDate } : {}
        },
        tracks: [],
        loading: true
      };
      void hydrateAlbum(albumId, Boolean(opts?.force));
    }
    async function hydrateAlbum(albumId, force = false) {
      const seq = ++exploreFetchSeq;
      try {
        const res = await fetchAlbumDetailAction({ albumMid: albumId });
        if (!res?.album) throw new Error("\u672A\u627E\u5230\u5BF9\u5E94\u4E13\u8F91\u8BE6\u60C5");
        const next = {
          album: res.album,
          tracks: res.tracks || [],
          loading: false
        };
        albumCache.set(albumId, { data: next, at: Date.now() });
        if (res.album.id) albumCache.set(res.album.id, { data: next, at: Date.now() });
        if (seq !== exploreFetchSeq || !clientAlbumView.value) return;
        clientAlbumView.value = next;
      } catch (err) {
        if (seq !== exploreFetchSeq || !clientAlbumView.value) return;
        clientAlbumView.value = {
          ...clientAlbumView.value,
          loading: false,
          error: err instanceof Error ? err.message : "\u52A0\u8F7D\u4E13\u8F91\u8BE6\u60C5\u5931\u8D25"
        };
      }
    }
    function closeArtistDetail() {
      exploreFetchSeq += 1;
      if (crossTabOrigin.value) {
        const origin = crossTabOrigin.value;
        crossTabOrigin.value = null;
        tabTransitionName.value = "am-nav-pop";
        pendingScrollTop.value = origin.scrollTop;
        clientArtistView.value = null;
        clientAlbumView.value = null;
        exploreClientActive.value = false;
        currentTab.value = origin.tab;
        return;
      }
      exploreTransitionName.value = "am-nav-pop";
      const homeKey = state.value?.searchResults ? `search:${state.value.searchResults.keyword}` : "explore:home";
      pendingScrollTop.value = scrollPositions.get(homeKey) ?? 0;
      clientArtistView.value = null;
      exploreClientActive.value = false;
    }
    function backFromAlbum() {
      exploreFetchSeq += 1;
      const prevId = previousArtistId.value;
      previousArtistId.value = "";
      if (prevId) {
        clientAlbumView.value = null;
        openArtist(prevId, { direction: "pop" });
        return;
      }
      if (crossTabOrigin.value) {
        const origin = crossTabOrigin.value;
        crossTabOrigin.value = null;
        tabTransitionName.value = "am-nav-pop";
        pendingScrollTop.value = origin.scrollTop;
        clientAlbumView.value = null;
        clientArtistView.value = null;
        exploreClientActive.value = false;
        currentTab.value = origin.tab;
        return;
      }
      exploreTransitionName.value = "am-nav-pop";
      const homeKey = state.value?.searchResults ? `search:${state.value.searchResults.keyword}` : "explore:home";
      pendingScrollTop.value = scrollPositions.get(homeKey) ?? 0;
      clientAlbumView.value = null;
      exploreClientActive.value = false;
    }
    function resetExploreToHome() {
      exploreFetchSeq += 1;
      searchQuery.value = "";
      exploreTransitionName.value = "am-nav-pop";
      pendingScrollTop.value = scrollPositions.get("explore:home") ?? 0;
      clientArtistView.value = null;
      clientAlbumView.value = null;
      exploreClientActive.value = false;
      void loadHubState({ activeTab: "explore", resetExplore: true }).catch(() => {
      });
    }
    function handleSearchSubmit() {
      const q = searchQuery.value.trim();
      if (!q) return;
      saveCurrentStageScroll();
      exploreTransitionName.value = "am-nav-push";
      pendingScrollTop.value = 0;
      exploreClientActive.value = false;
      clientArtistView.value = null;
      clientAlbumView.value = null;
      void runTask(() => searchArtistsAlbums({ query: q }));
    }
    async function forceRefreshCurrentView() {
      if (currentTab.value === "library") {
        if (activePlaylist.value) {
          playlistCache.delete(activePlaylist.value.id);
          activePlaylist.value.loading = true;
          activePlaylist.value.error = void 0;
          await fetchPlaylistTracks(activePlaylist.value.id, 1, true);
          return;
        }
        if (libraryFilter.value === "cloud") {
          await loadCloudDrive(true);
          return;
        }
      }
      if (currentTab.value === "explore") {
        if (displayAlbumDetail.value) {
          const id = displayAlbumDetail.value.album.id;
          albumCache.delete(id);
          openAlbum(id, {
            title: displayAlbumDetail.value.album.title,
            artworkUrl: displayAlbumDetail.value.album.artworkUrl,
            artistName: displayAlbumDetail.value.album.artistName,
            artistId: displayAlbumDetail.value.album.artistId,
            fromArtistId: previousArtistId.value || void 0,
            force: true
          });
          return;
        }
        if (displayArtistDetail.value) {
          const id = displayArtistDetail.value.artist.id;
          artistCache.delete(id);
          openArtist(id, {
            name: displayArtistDetail.value.artist.name,
            avatarUrl: displayArtistDetail.value.artist.avatarUrl,
            force: true
          });
          return;
        }
      }
      if (currentTab.value === "report") {
        await ensureReportLoaded(true);
        return;
      }
      await runTask(() => loadHubState({ activeTab: currentTab.value, force: true }), "\u5DF2\u5237\u65B0");
    }
    async function copyTextSafe(text, label) {
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
          notify("success", `\u5DF2\u590D\u5236${label}`);
          return;
        }
      } catch {
      }
      notify("info", `${label}\uFF1A${text}`);
    }
    function openPlaylistMenu(e, pl) {
      const shareUrl = `https://music.163.com/#/playlist?id=${encodeURIComponent(pl.id)}`;
      const items = [
        { id: "play", label: "\u7ACB\u5373\u64AD\u653E\u6B4C\u5355", icon: markRaw(Play) },
        { id: "detail", label: "\u5728\u62BD\u5C49\u4E2D\u67E5\u770B\u66F2\u76EE", icon: markRaw(Music2) },
        { id: "host", label: "\u5728\u4E3B\u754C\u9762\u6253\u5F00\u6B4C\u5355", icon: markRaw(ExternalLink) },
        { id: "pull", label: "\u540C\u6B65\u5230\u6F9C\u97F3\u672C\u5730\u6B4C\u5355", icon: markRaw(Download), dividerBefore: true }
      ];
      if (pl.owned && !pl.isFavorite) {
        items.push({
          id: "delete",
          label: "\u5220\u9664\u81EA\u5EFA\u6B4C\u5355",
          icon: markRaw(Trash2),
          danger: true,
          dividerBefore: true
        });
      } else if (!pl.owned) {
        items.push({ id: "unsub", label: "\u53D6\u6D88\u6536\u85CF\u8BE5\u6B4C\u5355", icon: markRaw(X), dividerBefore: true });
      }
      items.push({ id: "copy", label: "\u590D\u5236\u6B4C\u5355\u94FE\u63A5", icon: markRaw(Copy), dividerBefore: true });
      ctxMenu.value = {
        open: true,
        x: e.clientX,
        y: e.clientY,
        header: {
          title: pl.name,
          subtitle: `${pl.author || "\u7F51\u6613\u4E91\u6B4C\u5355"} \xB7 ${pl.trackCount} \u9996`,
          coverUrl: pl.artworkUrl || void 0,
          favorite: pl.isFavorite
        },
        items,
        handlers: {
          play: () => handleDirectPlayCard(pl),
          detail: () => openPlaylistDetail(pl),
          host: () => openHostPlaylist({
            id: pl.id,
            title: pl.name,
            cover: pl.artworkUrl,
            author: pl.author,
            trackCount: pl.trackCount,
            description: pl.description
          }),
          pull: () => runTask(() => pullPlaylistAction({ playlistId: pl.id, name: pl.name })),
          delete: () => {
            pendingDeletePlaylist.value = pl;
          },
          unsub: () => runTask(async () => {
            const res = await subscribePlaylistAction({ playlistId: pl.id, subscribe: false });
            playlistCache.delete(pl.id);
            return res;
          }),
          copy: () => copyTextSafe(shareUrl, "\u6B4C\u5355\u94FE\u63A5")
        }
      };
    }
    function openAlbumCardMenu(e, al, fromArtistId) {
      const shareUrl = `https://music.163.com/#/album?id=${encodeURIComponent(al.id)}`;
      ctxMenu.value = {
        open: true,
        x: e.clientX,
        y: e.clientY,
        header: {
          title: al.title,
          subtitle: [al.artistName, al.releaseDate].filter(Boolean).join(" \xB7 "),
          coverUrl: al.artworkUrl || void 0
        },
        items: [
          { id: "open", label: "\u67E5\u770B\u4E13\u8F91\u66F2\u76EE", icon: markRaw(Disc3) },
          {
            id: "artist",
            label: al.artistName ? `\u67E5\u770B\u6B4C\u624B \xB7 ${al.artistName}` : "\u67E5\u770B\u6B4C\u624B",
            icon: markRaw(UserRound),
            disabled: !al.artistId && !al.artistName,
            dividerBefore: true
          },
          { id: "copy", label: "\u590D\u5236\u4E13\u8F91\u94FE\u63A5", icon: markRaw(Copy), dividerBefore: true }
        ],
        handlers: {
          open: () => openAlbum(al.id, {
            title: al.title,
            artworkUrl: al.artworkUrl,
            artistName: al.artistName,
            artistId: al.artistId,
            releaseDate: al.releaseDate,
            fromArtistId
          }),
          artist: () => {
            if (al.artistId || al.artistName) {
              openArtist(al.artistId || al.artistName, { name: al.artistName });
            }
          },
          copy: () => copyTextSafe(shareUrl, "\u4E13\u8F91\u94FE\u63A5")
        }
      };
    }
    function openTrackMenu(e, track, list) {
      const artist = track.artists?.[0];
      const shareUrl = `https://music.163.com/#/song?id=${encodeURIComponent(track.id)}`;
      ctxMenu.value = {
        open: true,
        x: e.clientX,
        y: e.clientY,
        header: {
          title: track.title,
          subtitle: track.artist || track.albumTitle,
          coverUrl: track.artworkUrl || void 0
        },
        items: [
          { id: "play", label: "\u7ACB\u5373\u64AD\u653E", icon: markRaw(Play) },
          { id: "radio", label: "\u4EE5\u6B64\u66F2\u5F00\u542F\u76F8\u4F3C\u6F2B\u6E38", icon: markRaw(Radio) },
          {
            id: "like",
            label: "\u7EA2\u5FC3\u6536\u85CF\u5230\u7F51\u6613\u4E91",
            icon: markRaw(Heart),
            disabled: !state.value?.signedIn,
            dividerBefore: true
          },
          {
            id: "artist",
            label: artist?.name ? `\u67E5\u770B\u6B4C\u624B \xB7 ${artist.name}` : "\u67E5\u770B\u6B4C\u624B",
            icon: markRaw(UserRound),
            disabled: !artist?.mid,
            dividerBefore: true
          },
          {
            id: "album",
            label: track.albumTitle ? `\u67E5\u770B\u4E13\u8F91 \xB7 ${track.albumTitle}` : "\u67E5\u770B\u4E13\u8F91",
            icon: markRaw(Disc3),
            disabled: !track.albumMid
          },
          { id: "copy", label: "\u590D\u5236\u6B4C\u66F2\u94FE\u63A5", icon: markRaw(Copy), dividerBefore: true }
        ],
        handlers: {
          play: () => playTrackFromList(list, track),
          radio: () => runTask(async () => {
            const snap = await startRadioAction({
              mode: "current",
              seedMid: String(track.id || ""),
              ...typeof track.songId === "number" && track.songId > 0 ? { seedSongId: track.songId } : {},
              seedTitle: String(track.title || "")
            });
            return { message: `\u5DF2\u56F4\u7ED5\u300C${snap?.seedTitle || track.title}\u300D\u5F00\u542F\u76F8\u4F3C\u6F2B\u6E38` };
          }),
          like: () => runTask(async () => {
            const res = await likeWyTrackAction({ songId: track.songId, liked: true });
            const fav = state.value?.wyPlaylists?.find((p) => p.isFavorite);
            if (fav) playlistCache.delete(fav.id);
            return res;
          }),
          artist: () => {
            if (artist?.mid) openArtist(artist.mid, { name: artist.name });
          },
          album: () => {
            if (track.albumMid) {
              openAlbum(track.albumMid, {
                title: track.albumTitle,
                artworkUrl: track.artworkUrl,
                artistName: track.artist,
                artistId: artist?.mid
              });
            }
          },
          copy: () => copyTextSafe(shareUrl, "\u6B4C\u66F2\u94FE\u63A5")
        }
      };
    }
    async function openPushDialog() {
      showPushModal.value = true;
      try {
        const refreshed = await loadHubState({
          activeTab: currentTab.value,
          ensureLibraryRead: true
        });
        const locals = refreshed?.localPlaylists || [];
        if (!selectedLocalId.value && locals.length > 0) {
          selectedLocalId.value = locals[0].id;
        }
      } catch {
      }
    }
    async function handleConfirmSyncLikes() {
      syncingLikes.value = true;
      try {
        await syncFavoritesAction({ removeStale: removeStaleLikes.value });
        showSyncLikesModal.value = false;
      } catch (err) {
        notify("error", err instanceof Error ? err.message : String(err));
      } finally {
        syncingLikes.value = false;
      }
    }
    async function handleConfirmCreatePlaylist() {
      const name = newPlaylistName.value.trim();
      if (!name) return;
      await runTask(async () => {
        const res = await createWyPlaylistAction({ name, privacy: newPlaylistPrivate.value });
        newPlaylistName.value = "";
        newPlaylistPrivate.value = false;
        showCreateModal.value = false;
        return res;
      });
    }
    async function handleConfirmPush() {
      const lp = (state.value?.localPlaylists || []).find((p) => p.id === selectedLocalId.value);
      if (!lp) return;
      await runTask(async () => {
        const res = await pushPlaylistAction({
          localPlaylistId: lp.id,
          localLocation: lp.location,
          ...selectedWyTarget.value === "__new__" ? { createNewName: pushNewName.value.trim() || lp.name } : {
            targetPlaylistId: selectedWyTarget.value,
            targetName: ownedPlaylists.value.find((p) => p.id === selectedWyTarget.value)?.name
          }
        });
        showPushModal.value = false;
        return res;
      });
    }
    async function handleConfirmDelete() {
      const target = pendingDeletePlaylist.value;
      if (!target) return;
      pendingDeletePlaylist.value = null;
      playlistCache.delete(target.id);
      if (activePlaylist.value?.id === target.id) activePlaylist.value = null;
      await runTask(() => deleteWyPlaylistAction({ playlistId: target.id, name: target.name }));
    }
    function toggleSetting(patch) {
      void runTask(() => updateSettingsAction(patch));
    }
    watch4(
      () => state.value?.openSeq,
      (seq) => {
        if (!seq || seq <= lastHandledOpenSeq) return;
        lastHandledOpenSeq = seq;
        if (state.value?.activeTab) {
          currentTab.value = state.value.activeTab;
          if (state.value.activeTab === "report" && state.value?.signedIn) {
            void ensureReportLoaded(false);
          }
        }
        scheduleNextPoll();
      },
      { immediate: true }
    );
    watch4(
      () => state.value?.pendingExploreTarget,
      (target) => {
        if (!target?.seq || target.seq <= lastHandledExploreSeq) return;
        lastHandledExploreSeq = target.seq;
        crossTabOrigin.value = null;
        if (target.kind === "artist") {
          openArtist(target.mid, { name: target.name, avatarUrl: target.avatarUrl });
        } else if (target.kind === "album") {
          openAlbum(target.mid, {
            title: target.title,
            artworkUrl: target.artworkUrl,
            artistName: target.artistName,
            artistId: target.artistMid,
            releaseDate: target.releaseDate
          });
        }
      },
      { immediate: true }
    );
    watch4(
      () => state.value?.signedIn,
      (signed) => {
        if (signed) scheduleNextPoll();
        else clearPollTimer();
      }
    );
    function disconnectLoadMoreObserver() {
      if (loadMoreObserver) {
        loadMoreObserver.disconnect();
        loadMoreObserver = null;
      }
    }
    function syncLoadMoreObserver() {
      disconnectLoadMoreObserver();
      if (typeof IntersectionObserver === "undefined") return;
      const root = viewportRef.value;
      const targets = [playlistSentinelRef.value, cloudSentinelRef.value].filter(
        (el) => Boolean(el)
      );
      if (!root || !targets.length) return;
      loadMoreObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            checkAutoLoadMore();
          }
        },
        {
          root,
          rootMargin: "0px 0px 320px 0px",
          threshold: 0
        }
      );
      for (const target of targets) {
        loadMoreObserver.observe(target);
      }
    }
    watch4(
      [viewportRef, playlistSentinelRef, cloudSentinelRef],
      () => {
        syncLoadMoreObserver();
        checkAutoLoadMore();
      },
      { flush: "post" }
    );
    watch4([playlistTrackFilter, cloudTrackFilter], ([plFilter, clFilter]) => {
      if (!plFilter || !clFilter) {
        void nextTick4(() => checkAutoLoadMore());
      }
    });
    onMounted5(() => {
      if (typeof document !== "undefined") {
        document.addEventListener("visibilitychange", handleDocumentVisibilityChange);
      }
      if (typeof ResizeObserver !== "undefined" && viewportRef.value) {
        viewportResizeObserver = new ResizeObserver((entries) => {
          const rect = entries[0]?.contentRect;
          const nowVisible = Boolean(rect && rect.width > 0 && rect.height > 0);
          const wasVisible = isPageVisible.value;
          isPageVisible.value = nowVisible;
          if (!wasVisible && nowVisible) {
            const saved = scrollPositions.get(getActiveStageScrollKey()) ?? 0;
            if (saved > 0) setViewportScrollInstant(saved);
            void triggerSilentPoll(false);
            scheduleNextPoll();
            checkAutoLoadMore();
          } else if (!nowVisible) {
            clearPollTimer();
          }
        });
        viewportResizeObserver.observe(viewportRef.value);
      }
      syncLoadMoreObserver();
      void loadHubState({ activeTab: currentTab.value }).then(() => {
        lastPollAt.value = Date.now();
        scheduleNextPoll();
      }).catch(() => {
      });
    });
    onBeforeUnmount5(() => {
      clearPollTimer();
      disconnectLoadMoreObserver();
      if (typeof document !== "undefined") {
        document.removeEventListener("visibilitychange", handleDocumentVisibilityChange);
      }
      if (viewportResizeObserver) {
        viewportResizeObserver.disconnect();
        viewportResizeObserver = null;
      }
    });
    return (_ctx, _cache) => {
      return _openBlock9(), _createElementBlock9("div", {
        ref_key: "viewportRef",
        ref: viewportRef,
        class: "am-viewport",
        "data-theme": _unref6(theme),
        onScrollPassive: handleViewportScroll
      }, [
        _createCommentVNode8(" Frosted Glass Sticky Header (Single Outer Viewport Scrollbar) "),
        _createElementVNode8("header", _hoisted_27, [
          _createElementVNode8("div", _hoisted_36, [
            _createElementVNode8("div", _hoisted_45, [
              _unref6(state).account?.avatarUrl ? (_openBlock9(), _createElementBlock9("img", {
                key: 0,
                src: _unref6(state).account.avatarUrl,
                class: "am-profile-avatar",
                alt: ""
              }, null, 8, _hoisted_55)) : (_openBlock9(), _createElementBlock9("div", _hoisted_64, [
                _createVNode4(_unref6(UserRound), { size: 18 })
              ])),
              _createElementVNode8("div", _hoisted_74, [
                _createElementVNode8("div", _hoisted_83, [
                  _createElementVNode8(
                    "span",
                    _hoisted_93,
                    _toDisplayString6(_unref6(state).signedIn ? _unref6(state).account?.nickname : "\u7F51\u6613\u4E91\u97F3\u4E50"),
                    1
                    /* TEXT */
                  ),
                  _unref6(state).signedIn && _unref6(state).account?.vipLevel === "SVIP" ? (_openBlock9(), _createElementBlock9("span", _hoisted_102, " SVIP ")) : _unref6(state).signedIn && _unref6(state).account?.vipLevel === "VIP" ? (_openBlock9(), _createElementBlock9(
                    "span",
                    _hoisted_112,
                    _toDisplayString6(_unref6(state).account?.vipLabel || "\u9ED1\u80F6 VIP"),
                    1
                    /* TEXT */
                  )) : _createCommentVNode8("v-if", true)
                ]),
                _createElementVNode8(
                  "span",
                  _hoisted_123,
                  _toDisplayString6(_unref6(state).signedIn ? `UID ${_unref6(state).account?.userId}` : "\u53F3\u4E0A\u89D2\u8D26\u53F7\u83DC\u5355\u626B\u7801\u767B\u5F55\u53EF\u540C\u6B65\u6B4C\u5355\u3001\u4E91\u76D8\u4E0E\u9ED1\u80F6\u66F2\u5E93"),
                  1
                  /* TEXT */
                )
              ])
            ]),
            _createElementVNode8("div", _hoisted_133, [
              _unref6(state).radio?.active ? (_openBlock9(), _createElementBlock9("button", {
                key: 0,
                type: "button",
                class: "am-live-radio-pill",
                title: "\u70B9\u51FB\u9000\u51FA\u6F2B\u6E38\u5E76\u8FD8\u539F\u539F\u961F\u5217",
                onClick: _cache[0] || (_cache[0] = ($event) => runTask(() => _unref6(stopRadioAction)({ restore: true }), void 0, { silentToast: true }))
              }, [
                _cache[70] || (_cache[70] = _createElementVNode8(
                  "span",
                  { class: "am-eq" },
                  [
                    _createElementVNode8("span"),
                    _createElementVNode8("span"),
                    _createElementVNode8("span"),
                    _createElementVNode8("span")
                  ],
                  -1
                  /* CACHED */
                )),
                _cache[71] || (_cache[71] = _createElementVNode8(
                  "span",
                  null,
                  "\u6F2B\u6E38\u4E2D \xB7 \u9000\u51FA\u8FD8\u539F",
                  -1
                  /* CACHED */
                )),
                _createVNode4(_unref6(RotateCcw), { size: 12 })
              ])) : _createCommentVNode8("v-if", true),
              _createVNode4(UiTabs_default, {
                "model-value": currentTab.value,
                options: navTabs.value,
                "onUpdate:modelValue": handleTabSelect
              }, null, 8, ["model-value", "options"]),
              _createVNode4(UiButton_default, {
                variant: "ghost",
                size: "icon",
                loading: busy.value,
                title: "\u5237\u65B0\u5F53\u524D\u89C6\u56FE",
                onClick: forceRefreshCurrentView
              }, {
                default: _withCtx3(() => [
                  !busy.value ? (_openBlock9(), _createBlock5(_unref6(RefreshCw), {
                    key: 0,
                    size: 14.5
                  })) : _createCommentVNode8("v-if", true)
                ]),
                _: 1
                /* STABLE */
              }, 8, ["loading"])
            ])
          ])
        ]),
        _createElementVNode8("div", _hoisted_143, [
          _createVNode4(_Transition3, {
            name: tabTransitionName.value,
            mode: "out-in",
            onBeforeLeave: onStageBeforeLeave,
            onEnter: onStageEnter,
            onAfterEnter: onStageAfterEnter,
            onEnterCancelled: onStageAfterEnter
          }, {
            default: _withCtx3(() => [
              currentTab.value === "library" ? (_openBlock9(), _createElementBlock9("section", _hoisted_152, [
                _createVNode4(_Transition3, {
                  name: libraryTransitionName.value,
                  mode: "out-in",
                  onBeforeLeave: onStageBeforeLeave,
                  onEnter: onStageEnter,
                  onAfterEnter: onStageAfterEnter,
                  onEnterCancelled: onStageAfterEnter
                }, {
                  default: _withCtx3(() => [
                    activePlaylist.value ? (_openBlock9(), _createElementBlock9("div", {
                      key: `lib-playlist:${activePlaylist.value.id}`,
                      class: "am-detail-page"
                    }, [
                      _createElementVNode8("nav", _hoisted_162, [
                        _createElementVNode8("button", {
                          type: "button",
                          class: "am-back-pill",
                          onClick: closePlaylistDetail
                        }, [
                          _createVNode4(_unref6(ArrowLeft), { size: 14.5 }),
                          _cache[72] || (_cache[72] = _createElementVNode8(
                            "span",
                            null,
                            "\u6211\u7684\u66F2\u5E93",
                            -1
                            /* CACHED */
                          ))
                        ])
                      ]),
                      _createElementVNode8("div", _hoisted_172, [
                        activePlaylist.value.cover ? (_openBlock9(), _createElementBlock9(
                          "div",
                          {
                            key: 0,
                            class: "am-editorial-glow",
                            style: _normalizeStyle5({ backgroundImage: `url(${activePlaylist.value.cover})` })
                          },
                          null,
                          4
                          /* STYLE */
                        )) : _createCommentVNode8("v-if", true),
                        activePlaylist.value.cover ? (_openBlock9(), _createElementBlock9("img", {
                          key: 1,
                          src: activePlaylist.value.cover,
                          class: "am-editorial-art album",
                          alt: ""
                        }, null, 8, _hoisted_182)) : activePlaylist.value.isFavorite ? (_openBlock9(), _createElementBlock9("div", _hoisted_192, [
                          _createVNode4(_unref6(Heart), {
                            size: 40,
                            fill: "currentColor"
                          })
                        ])) : (_openBlock9(), _createElementBlock9("div", _hoisted_20, [
                          _createVNode4(_unref6(Music2), { size: 36 })
                        ])),
                        _createElementVNode8("div", _hoisted_21, [
                          _createElementVNode8(
                            "span",
                            _hoisted_222,
                            _toDisplayString6(activePlaylist.value.isFavorite ? "FAVORITES \xB7 \u6211\u559C\u6B22\u7684\u97F3\u4E50" : activePlaylist.value.owned ? "PLAYLIST \xB7 \u81EA\u5EFA\u6B4C\u5355" : "COLLECTION \xB7 \u6536\u85CF\u6B4C\u5355"),
                            1
                            /* TEXT */
                          ),
                          _createElementVNode8(
                            "h1",
                            _hoisted_232,
                            _toDisplayString6(activePlaylist.value.title),
                            1
                            /* TEXT */
                          ),
                          _createElementVNode8("div", _hoisted_242, [
                            _createElementVNode8(
                              "span",
                              null,
                              _toDisplayString6(activePlaylist.value.author || _unref6(state).account?.nickname || "\u7F51\u6613\u4E91\u97F3\u4E50"),
                              1
                              /* TEXT */
                            ),
                            _createElementVNode8(
                              "span",
                              null,
                              " \xB7 " + _toDisplayString6(activePlaylist.value.loading && !activePlaylist.value.tracks.length ? activePlaylist.value.trackCount ? `${activePlaylist.value.trackCount} \u9996 \xB7 \u6B63\u5728\u540C\u6B65\u66F2\u76EE\u2026` : "\u6B63\u5728\u540C\u6B65\u66F2\u76EE\u2026" : `${activePlaylist.value.trackCount || activePlaylist.value.tracks.length} \u9996\u6B4C\u66F2`),
                              1
                              /* TEXT */
                            )
                          ]),
                          activePlaylist.value.description ? (_openBlock9(), _createElementBlock9(
                            "p",
                            {
                              key: 0,
                              class: _normalizeClass7(["am-editorial-bio", { expanded: bioExpanded.value }]),
                              onClick: _cache[1] || (_cache[1] = ($event) => bioExpanded.value = !bioExpanded.value)
                            },
                            _toDisplayString6(activePlaylist.value.description),
                            3
                            /* TEXT, CLASS */
                          )) : _createCommentVNode8("v-if", true),
                          _createElementVNode8("div", _hoisted_252, [
                            _createVNode4(UiButton_default, {
                              variant: "primary",
                              size: "md",
                              pill: "",
                              disabled: !activePlaylist.value.tracks.length,
                              onClick: _cache[2] || (_cache[2] = ($event) => playTrackFromList(activePlaylist.value.tracks))
                            }, {
                              default: _withCtx3(() => [
                                _createVNode4(_unref6(Play), {
                                  size: 14,
                                  fill: "currentColor"
                                }),
                                _cache[73] || (_cache[73] = _createElementVNode8(
                                  "span",
                                  null,
                                  "\u64AD\u653E\u5168\u90E8",
                                  -1
                                  /* CACHED */
                                ))
                              ]),
                              _: 1
                              /* STABLE */
                            }, 8, ["disabled"]),
                            _createVNode4(UiButton_default, {
                              variant: "secondary",
                              size: "md",
                              pill: "",
                              loading: busy.value,
                              onClick: _cache[3] || (_cache[3] = ($event) => runTask(
                                () => _unref6(pullPlaylistAction)({
                                  playlistId: activePlaylist.value.id,
                                  name: activePlaylist.value.title
                                })
                              ))
                            }, {
                              default: _withCtx3(() => [
                                _createVNode4(_unref6(Download), { size: 13.5 }),
                                _cache[74] || (_cache[74] = _createElementVNode8(
                                  "span",
                                  null,
                                  "\u540C\u6B65\u5230\u672C\u5730",
                                  -1
                                  /* CACHED */
                                ))
                              ]),
                              _: 1
                              /* STABLE */
                            }, 8, ["loading"]),
                            _createVNode4(UiButton_default, {
                              variant: "ghost",
                              size: "sm",
                              pill: "",
                              onClick: _cache[4] || (_cache[4] = ($event) => openHostPlaylist({
                                id: activePlaylist.value.id,
                                title: activePlaylist.value.title,
                                cover: activePlaylist.value.cover,
                                author: activePlaylist.value.author,
                                trackCount: activePlaylist.value.trackCount,
                                description: activePlaylist.value.description
                              }))
                            }, {
                              default: _withCtx3(() => [
                                _createVNode4(_unref6(ExternalLink), { size: 13 }),
                                _cache[75] || (_cache[75] = _createElementVNode8(
                                  "span",
                                  null,
                                  "\u4E3B\u754C\u9762\u6253\u5F00",
                                  -1
                                  /* CACHED */
                                ))
                              ]),
                              _: 1
                              /* STABLE */
                            })
                          ])
                        ])
                      ]),
                      activePlaylist.value.tracks.length > 8 ? (_openBlock9(), _createElementBlock9("div", _hoisted_262, [
                        _createElementVNode8("div", _hoisted_272, [
                          _createVNode4(_unref6(Search), {
                            size: 13.5,
                            class: "am-input-icon"
                          }),
                          _withDirectives(_createElementVNode8(
                            "input",
                            {
                              "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => playlistTrackFilter.value = $event),
                              type: "text",
                              class: "am-input with-icon",
                              placeholder: "\u7B5B\u9009\u6B4C\u5355\u5185\u6B4C\u66F2\u6216\u6B4C\u624B\u2026"
                            },
                            null,
                            512
                            /* NEED_PATCH */
                          ), [
                            [_vModelText, playlistTrackFilter.value]
                          ])
                        ])
                      ])) : _createCommentVNode8("v-if", true),
                      activePlaylist.value.loading && !activePlaylist.value.tracks.length ? (_openBlock9(), _createBlock5(TrackListSkeleton_default, {
                        key: 1,
                        count: 8,
                        style: { "margin-top": "18px" }
                      })) : activePlaylist.value.error && !activePlaylist.value.tracks.length ? (_openBlock9(), _createElementBlock9("div", _hoisted_28, [
                        _createVNode4(_unref6(Music2), { size: 32 }),
                        _cache[77] || (_cache[77] = _createElementVNode8(
                          "h3",
                          null,
                          "\u8BFB\u53D6\u6B4C\u5355\u66F2\u76EE\u5931\u8D25",
                          -1
                          /* CACHED */
                        )),
                        _createElementVNode8(
                          "p",
                          null,
                          _toDisplayString6(activePlaylist.value.error),
                          1
                          /* TEXT */
                        ),
                        _createVNode4(UiButton_default, {
                          variant: "secondary",
                          size: "sm",
                          pill: "",
                          onClick: _cache[6] || (_cache[6] = () => {
                            activePlaylist.value.loading = true;
                            activePlaylist.value.error = void 0;
                            fetchPlaylistTracks(activePlaylist.value.id, 1, true);
                          })
                        }, {
                          default: _withCtx3(() => [
                            _createVNode4(_unref6(RefreshCw), { size: 13 }),
                            _cache[76] || (_cache[76] = _createElementVNode8(
                              "span",
                              null,
                              "\u91CD\u8BD5",
                              -1
                              /* CACHED */
                            ))
                          ]),
                          _: 1
                          /* STABLE */
                        })
                      ])) : (_openBlock9(), _createElementBlock9("div", _hoisted_29, [
                        (_openBlock9(true), _createElementBlock9(
                          _Fragment6,
                          null,
                          _renderList4(filteredPlaylistTracks.value, (track, idx) => {
                            return _openBlock9(), _createBlock5(TrackRow_default, {
                              key: track.id,
                              track,
                              index: idx,
                              onPlay: _cache[7] || (_cache[7] = (t) => playTrackFromList(filteredPlaylistTracks.value, t)),
                              onOpenArtist: _cache[8] || (_cache[8] = (id, name) => openArtist(id, { name })),
                              onOpenAlbum: _cache[9] || (_cache[9] = (id, title, cover, artist) => openAlbum(id, { title, artworkUrl: cover, artistName: artist })),
                              onContextmenu: _cache[10] || (_cache[10] = (e, t) => openTrackMenu(e, t, filteredPlaylistTracks.value))
                            }, null, 8, ["track", "index"]);
                          }),
                          128
                          /* KEYED_FRAGMENT */
                        )),
                        !filteredPlaylistTracks.value.length ? (_openBlock9(), _createElementBlock9(
                          "div",
                          _hoisted_30,
                          _toDisplayString6(playlistTrackFilter.value ? "\u6CA1\u6709\u5339\u914D\u7684\u6B4C\u5355\u66F2\u76EE" : "\u8BE5\u6B4C\u5355\u6682\u65E0\u53EF\u663E\u793A\u7684\u66F2\u76EE"),
                          1
                          /* TEXT */
                        )) : _createCommentVNode8("v-if", true),
                        activePlaylist.value.hasMore && !playlistTrackFilter.value ? (_openBlock9(), _createElementBlock9(
                          "div",
                          {
                            key: 1,
                            ref_key: "playlistSentinelRef",
                            ref: playlistSentinelRef,
                            class: "am-load-more-row"
                          },
                          [
                            activePlaylist.value.loadingMore ? (_openBlock9(), _createElementBlock9("div", _hoisted_31, [
                              _createVNode4(_unref6(LoaderCircle), {
                                size: 14,
                                class: "am-spin"
                              }),
                              _cache[78] || (_cache[78] = _createElementVNode8(
                                "span",
                                null,
                                "\u6B63\u5728\u52A0\u8F7D\u66F4\u591A\u66F2\u76EE\u2026",
                                -1
                                /* CACHED */
                              ))
                            ])) : playlistLoadMoreFailed.value ? (_openBlock9(), _createBlock5(UiButton_default, {
                              key: 1,
                              variant: "secondary",
                              size: "sm",
                              pill: "",
                              onClick: _cache[11] || (_cache[11] = ($event) => loadMorePlaylistTracks(true))
                            }, {
                              default: _withCtx3(() => [
                                _createVNode4(_unref6(RefreshCw), { size: 13 }),
                                _cache[79] || (_cache[79] = _createElementVNode8(
                                  "span",
                                  null,
                                  "\u52A0\u8F7D\u5931\u8D25\uFF0C\u70B9\u51FB\u91CD\u8BD5",
                                  -1
                                  /* CACHED */
                                ))
                              ]),
                              _: 1
                              /* STABLE */
                            })) : (_openBlock9(), _createElementBlock9("button", {
                              key: 2,
                              type: "button",
                              class: "am-infinite-hint",
                              onClick: _cache[12] || (_cache[12] = ($event) => loadMorePlaylistTracks(true))
                            }, [..._cache[80] || (_cache[80] = [
                              _createElementVNode8(
                                "span",
                                null,
                                "\u7EE7\u7EED\u4E0B\u6ED1\u81EA\u52A8\u52A0\u8F7D\u66F4\u591A\u2026",
                                -1
                                /* CACHED */
                              )
                            ])]))
                          ],
                          512
                          /* NEED_PATCH */
                        )) : _createCommentVNode8("v-if", true)
                      ]))
                    ])) : (_openBlock9(), _createElementBlock9("div", _hoisted_322, [
                      _createElementVNode8("div", _hoisted_332, [
                        _createElementVNode8("div", _hoisted_342, [
                          (_openBlock9(true), _createElementBlock9(
                            _Fragment6,
                            null,
                            _renderList4(libraryFilterTabs.value, (tab) => {
                              return _openBlock9(), _createElementBlock9("button", {
                                key: tab.value,
                                type: "button",
                                class: _normalizeClass7(["am-pill", { active: libraryFilter.value === tab.value }]),
                                onClick: ($event) => handleLibraryFilterChange(tab.value)
                              }, [
                                tab.value === "cloud" ? (_openBlock9(), _createBlock5(_unref6(Cloud), {
                                  key: 0,
                                  size: 12.5,
                                  style: { "margin-right": "4px" }
                                })) : _createCommentVNode8("v-if", true),
                                _createElementVNode8(
                                  "span",
                                  null,
                                  _toDisplayString6(tab.label),
                                  1
                                  /* TEXT */
                                ),
                                _unref6(state).signedIn && tab.count ? (_openBlock9(), _createElementBlock9(
                                  "span",
                                  _hoisted_362,
                                  _toDisplayString6(tab.count),
                                  1
                                  /* TEXT */
                                )) : _createCommentVNode8("v-if", true)
                              ], 10, _hoisted_352);
                            }),
                            128
                            /* KEYED_FRAGMENT */
                          )),
                          autoSyncActive.value ? (_openBlock9(), _createElementBlock9("span", _hoisted_37)) : _createCommentVNode8("v-if", true)
                        ]),
                        _createElementVNode8("div", _hoisted_38, [
                          _unref6(state).signedIn ? (_openBlock9(), _createBlock5(UiButton_default, {
                            key: 0,
                            variant: "primary",
                            size: "sm",
                            pill: "",
                            onClick: _cache[13] || (_cache[13] = ($event) => showSyncLikesModal.value = true)
                          }, {
                            default: _withCtx3(() => [
                              _createVNode4(_unref6(Heart), {
                                size: 13,
                                fill: "currentColor"
                              }),
                              _cache[81] || (_cache[81] = _createElementVNode8(
                                "span",
                                null,
                                "\u540C\u6B65\u6211\u559C\u6B22",
                                -1
                                /* CACHED */
                              ))
                            ]),
                            _: 1
                            /* STABLE */
                          })) : _createCommentVNode8("v-if", true),
                          _unref6(state).signedIn ? (_openBlock9(), _createBlock5(UiButton_default, {
                            key: 1,
                            variant: "secondary",
                            size: "sm",
                            pill: "",
                            onClick: openPushDialog
                          }, {
                            default: _withCtx3(() => [
                              _createVNode4(_unref6(Upload), { size: 13 }),
                              _cache[82] || (_cache[82] = _createElementVNode8(
                                "span",
                                null,
                                "\u63A8\u9001\u672C\u5730\u6B4C\u5355",
                                -1
                                /* CACHED */
                              ))
                            ]),
                            _: 1
                            /* STABLE */
                          })) : _createCommentVNode8("v-if", true),
                          _unref6(state).signedIn ? (_openBlock9(), _createBlock5(UiButton_default, {
                            key: 2,
                            variant: "outline",
                            size: "sm",
                            pill: "",
                            onClick: _cache[14] || (_cache[14] = ($event) => showCreateModal.value = true)
                          }, {
                            default: _withCtx3(() => [
                              _createVNode4(_unref6(Plus), { size: 13.5 }),
                              _cache[83] || (_cache[83] = _createElementVNode8(
                                "span",
                                null,
                                "\u65B0\u5EFA\u6B4C\u5355",
                                -1
                                /* CACHED */
                              ))
                            ]),
                            _: 1
                            /* STABLE */
                          })) : _createCommentVNode8("v-if", true),
                          _createVNode4(UiButton_default, {
                            variant: "ghost",
                            size: "sm",
                            onClick: _cache[15] || (_cache[15] = ($event) => _unref6(openImportDialog)())
                          }, {
                            default: _withCtx3(() => [
                              _createVNode4(_unref6(Link2), { size: 13.5 }),
                              _cache[84] || (_cache[84] = _createElementVNode8(
                                "span",
                                null,
                                "\u94FE\u63A5\u5BFC\u5165",
                                -1
                                /* CACHED */
                              ))
                            ]),
                            _: 1
                            /* STABLE */
                          })
                        ])
                      ]),
                      _createCommentVNode8(" Empty State when signed out "),
                      !_unref6(state).signedIn ? (_openBlock9(), _createElementBlock9("div", _hoisted_39, [
                        _createVNode4(_unref6(Heart), { size: 36 }),
                        _cache[85] || (_cache[85] = _createElementVNode8(
                          "h3",
                          null,
                          "\u8FDE\u63A5\u4F60\u7684\u7F51\u6613\u4E91\u97F3\u4E50\u66F2\u5E93\u4E0E\u4E2A\u4EBA\u4E91\u76D8",
                          -1
                          /* CACHED */
                        )),
                        _cache[86] || (_cache[86] = _createElementVNode8(
                          "p",
                          null,
                          " \u70B9\u51FB\u6F9C\u97F3\u53F3\u4E0A\u89D2\u8D26\u53F7\u80F6\u56CA\u4E2D\u7684\u300C\u7F51\u6613\u4E91\u97F3\u4E50\u8D26\u53F7\u300D\u626B\u7801\u6216\u5BFC\u5165 Cookie\uFF0C\u5373\u53EF\u540C\u6B65\u300C\u6211\u559C\u6B22\u7684\u97F3\u4E50\u300D\u3001\u81EA\u5EFA/\u6536\u85CF\u6B4C\u5355\u4E0E\u4E2A\u4EBA\u97F3\u4E50\u4E91\u76D8\u3002\u516C\u5F00\u6B4C\u5355\u4E5F\u53EF\u76F4\u63A5\u901A\u8FC7\u53F3\u4E0A\u89D2\u300C\u94FE\u63A5\u5BFC\u5165\u300D\u514D\u767B\u5F55\u62C9\u53D6\u3002 ",
                          -1
                          /* CACHED */
                        ))
                      ])) : libraryFilter.value === "cloud" ? (_openBlock9(), _createElementBlock9(
                        _Fragment6,
                        { key: 1 },
                        [
                          _createCommentVNode8(" Cloud Drive View "),
                          _createElementVNode8("div", _hoisted_40, [
                            _createElementVNode8("div", _hoisted_41, [
                              _createElementVNode8("div", _hoisted_422, [
                                _createElementVNode8("div", _hoisted_432, [
                                  _createVNode4(_unref6(Cloud), {
                                    size: 18,
                                    class: "am-accent-ico"
                                  }),
                                  _cache[87] || (_cache[87] = _createElementVNode8(
                                    "strong",
                                    null,
                                    "\u7F51\u6613\u4E91\u4E2A\u4EBA\u97F3\u4E50\u4E91\u76D8",
                                    -1
                                    /* CACHED */
                                  )),
                                  _createElementVNode8(
                                    "span",
                                    _hoisted_442,
                                    _toDisplayString6(cloudState.value.count || _unref6(state).cloudSummary?.count || 0) + " \u9996\u4E91\u76D8\u97F3\u8F68 ",
                                    1
                                    /* TEXT */
                                  )
                                ]),
                                _createElementVNode8(
                                  "div",
                                  _hoisted_452,
                                  " \u5DF2\u7528 " + _toDisplayString6(_unref6(formatBytes)(cloudState.value.sizeBytes || _unref6(state).cloudSummary?.sizeBytes || 0)) + " / " + _toDisplayString6(_unref6(formatBytes)(
                                    cloudState.value.maxSizeBytes || _unref6(state).cloudSummary?.maxSizeBytes || 0
                                  )) + " \uFF08" + _toDisplayString6(cloudPercent.value) + "%\uFF09 ",
                                  1
                                  /* TEXT */
                                ),
                                _createElementVNode8("div", _hoisted_46, [
                                  _createElementVNode8(
                                    "div",
                                    {
                                      class: "am-cloud-bar-fill",
                                      style: _normalizeStyle5({ width: `${cloudPercent.value}%` })
                                    },
                                    null,
                                    4
                                    /* STYLE */
                                  )
                                ])
                              ]),
                              _createElementVNode8("div", _hoisted_47, [
                                cloudState.value.tracks.length > 6 ? (_openBlock9(), _createElementBlock9("div", _hoisted_48, [
                                  _createVNode4(_unref6(Search), {
                                    size: 13.5,
                                    class: "am-input-icon"
                                  }),
                                  _withDirectives(_createElementVNode8(
                                    "input",
                                    {
                                      "onUpdate:modelValue": _cache[16] || (_cache[16] = ($event) => cloudTrackFilter.value = $event),
                                      type: "text",
                                      class: "am-input with-icon",
                                      placeholder: "\u641C\u7D22\u4E91\u76D8\u66F2\u76EE\u2026"
                                    },
                                    null,
                                    512
                                    /* NEED_PATCH */
                                  ), [
                                    [_vModelText, cloudTrackFilter.value]
                                  ])
                                ])) : _createCommentVNode8("v-if", true),
                                _createVNode4(UiButton_default, {
                                  variant: "primary",
                                  size: "sm",
                                  pill: "",
                                  disabled: !filteredCloudTracks.value.length,
                                  onClick: _cache[17] || (_cache[17] = ($event) => playTrackFromList(filteredCloudTracks.value))
                                }, {
                                  default: _withCtx3(() => [
                                    _createVNode4(_unref6(Play), {
                                      size: 13,
                                      fill: "currentColor"
                                    }),
                                    _cache[88] || (_cache[88] = _createElementVNode8(
                                      "span",
                                      null,
                                      "\u64AD\u653E\u4E91\u76D8",
                                      -1
                                      /* CACHED */
                                    ))
                                  ]),
                                  _: 1
                                  /* STABLE */
                                }, 8, ["disabled"])
                              ])
                            ]),
                            cloudState.value.loading && !cloudState.value.tracks.length ? (_openBlock9(), _createBlock5(TrackListSkeleton_default, {
                              key: 0,
                              count: 8,
                              style: { "margin-top": "16px" }
                            })) : filteredCloudTracks.value.length ? (_openBlock9(), _createElementBlock9("div", _hoisted_49, [
                              (_openBlock9(true), _createElementBlock9(
                                _Fragment6,
                                null,
                                _renderList4(filteredCloudTracks.value, (track, idx) => {
                                  return _openBlock9(), _createBlock5(TrackRow_default, {
                                    key: track.id,
                                    track,
                                    index: idx,
                                    onPlay: _cache[18] || (_cache[18] = (t) => playTrackFromList(filteredCloudTracks.value, t)),
                                    onOpenArtist: _cache[19] || (_cache[19] = (id, name) => openArtist(id, { name })),
                                    onOpenAlbum: _cache[20] || (_cache[20] = (id, title, cover, artist) => openAlbum(id, { title, artworkUrl: cover, artistName: artist })),
                                    onContextmenu: _cache[21] || (_cache[21] = (e, t) => openTrackMenu(e, t, filteredCloudTracks.value))
                                  }, null, 8, ["track", "index"]);
                                }),
                                128
                                /* KEYED_FRAGMENT */
                              )),
                              cloudState.value.hasMore && !cloudTrackFilter.value ? (_openBlock9(), _createElementBlock9(
                                "div",
                                {
                                  key: 0,
                                  ref_key: "cloudSentinelRef",
                                  ref: cloudSentinelRef,
                                  class: "am-load-more-row"
                                },
                                [
                                  cloudState.value.loadingMore ? (_openBlock9(), _createElementBlock9("div", _hoisted_50, [
                                    _createVNode4(_unref6(LoaderCircle), {
                                      size: 14,
                                      class: "am-spin"
                                    }),
                                    _cache[89] || (_cache[89] = _createElementVNode8(
                                      "span",
                                      null,
                                      "\u6B63\u5728\u52A0\u8F7D\u66F4\u591A\u4E91\u76D8\u66F2\u76EE\u2026",
                                      -1
                                      /* CACHED */
                                    ))
                                  ])) : cloudLoadMoreFailed.value ? (_openBlock9(), _createBlock5(UiButton_default, {
                                    key: 1,
                                    variant: "secondary",
                                    size: "sm",
                                    pill: "",
                                    onClick: _cache[22] || (_cache[22] = ($event) => loadMoreCloudDrive(true))
                                  }, {
                                    default: _withCtx3(() => [
                                      _createVNode4(_unref6(RefreshCw), { size: 13 }),
                                      _cache[90] || (_cache[90] = _createElementVNode8(
                                        "span",
                                        null,
                                        "\u52A0\u8F7D\u5931\u8D25\uFF0C\u70B9\u51FB\u91CD\u8BD5",
                                        -1
                                        /* CACHED */
                                      ))
                                    ]),
                                    _: 1
                                    /* STABLE */
                                  })) : (_openBlock9(), _createElementBlock9("button", {
                                    key: 2,
                                    type: "button",
                                    class: "am-infinite-hint",
                                    onClick: _cache[23] || (_cache[23] = ($event) => loadMoreCloudDrive(true))
                                  }, [..._cache[91] || (_cache[91] = [
                                    _createElementVNode8(
                                      "span",
                                      null,
                                      "\u7EE7\u7EED\u4E0B\u6ED1\u81EA\u52A8\u52A0\u8F7D\u66F4\u591A\u2026",
                                      -1
                                      /* CACHED */
                                    )
                                  ])]))
                                ],
                                512
                                /* NEED_PATCH */
                              )) : _createCommentVNode8("v-if", true)
                            ])) : (_openBlock9(), _createElementBlock9("div", _hoisted_51, [
                              _createVNode4(_unref6(Cloud), { size: 32 }),
                              _createElementVNode8(
                                "h3",
                                null,
                                _toDisplayString6(cloudTrackFilter.value ? "\u6CA1\u6709\u5339\u914D\u7684\u4E91\u76D8\u6B4C\u66F2" : "\u4E2A\u4EBA\u97F3\u4E50\u4E91\u76D8\u6682\u65E0\u66F2\u76EE"),
                                1
                                /* TEXT */
                              ),
                              _cache[92] || (_cache[92] = _createElementVNode8(
                                "p",
                                null,
                                "\u4E0A\u4F20\u5230\u7F51\u6613\u4E91\u4E2A\u4EBA\u97F3\u4E50\u4E91\u76D8\u7684\u65E0\u635F\u97F3\u9891\u53EF\u5728\u6B64\u514D\u53D7\u7248\u6743\u4E0B\u67B6\u9650\u5236\u76F4\u63A5\u64AD\u653E\u3002",
                                -1
                                /* CACHED */
                              ))
                            ]))
                          ])
                        ],
                        2112
                        /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                      )) : filteredPlaylists.value.length ? (_openBlock9(), _createElementBlock9(
                        _Fragment6,
                        { key: 2 },
                        [
                          _createCommentVNode8(" Playlist Cover Grid "),
                          _createElementVNode8("div", _hoisted_522, [
                            (_openBlock9(true), _createElementBlock9(
                              _Fragment6,
                              null,
                              _renderList4(filteredPlaylists.value, (pl) => {
                                return _openBlock9(), _createBlock5(ArtworkCard_default, {
                                  key: pl.id,
                                  title: pl.name,
                                  subtitle: [pl.owned ? "\u81EA\u5EFA" : pl.author || "\u6536\u85CF", `${pl.trackCount} \u9996`].filter(Boolean).join(" \xB7 "),
                                  "artwork-url": pl.artworkUrl,
                                  "favorite-card": pl.isFavorite,
                                  "separate-play-action": "",
                                  "play-loading": playingPlaylistId.value === pl.id,
                                  "show-menu-button": "",
                                  onOpen: ($event) => openPlaylistDetail(pl),
                                  onPlay: ($event) => handleDirectPlayCard(pl),
                                  onPrefetch: ($event) => _unref6(prefetchPlaylistAction)({ id: pl.id }).catch(() => void 0),
                                  onContextmenu: (e) => openPlaylistMenu(e, pl)
                                }, null, 8, ["title", "subtitle", "artwork-url", "favorite-card", "play-loading", "onOpen", "onPlay", "onPrefetch", "onContextmenu"]);
                              }),
                              128
                              /* KEYED_FRAGMENT */
                            ))
                          ])
                        ],
                        2112
                        /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                      )) : (_openBlock9(), _createElementBlock9("div", _hoisted_532, [
                        _createVNode4(_unref6(Music2), { size: 32 }),
                        _cache[93] || (_cache[93] = _createElementVNode8(
                          "h3",
                          null,
                          "\u5F53\u524D\u5206\u7C7B\u4E0B\u6682\u65E0\u6B4C\u5355",
                          -1
                          /* CACHED */
                        )),
                        _cache[94] || (_cache[94] = _createElementVNode8(
                          "p",
                          null,
                          "\u4F60\u53EF\u4EE5\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u65B0\u5EFA\u6B4C\u5355\u300D\u6216\u300C\u94FE\u63A5\u5BFC\u5165\u300D\u4E30\u5BCC\u4F60\u7684\u66F2\u5E93\u3002",
                          -1
                          /* CACHED */
                        ))
                      ]))
                    ]))
                  ]),
                  _: 1
                  /* STABLE */
                }, 8, ["name"])
              ])) : currentTab.value === "report" ? (_openBlock9(), _createElementBlock9("section", _hoisted_542, [
                !_unref6(state).signedIn ? (_openBlock9(), _createElementBlock9("div", _hoisted_552, [
                  _createVNode4(_unref6(ChartColumn), { size: 36 }),
                  _cache[95] || (_cache[95] = _createElementVNode8(
                    "h3",
                    null,
                    "\u767B\u5F55\u7F51\u6613\u4E91\u97F3\u4E50\u67E5\u770B\u542C\u6B4C\u62A5\u544A\u4E0E\u7B49\u7EA7\u6863\u6848",
                    -1
                    /* CACHED */
                  )),
                  _cache[96] || (_cache[96] = _createElementVNode8(
                    "p",
                    null,
                    " \u767B\u5F55\u540E\u81EA\u52A8\u8BFB\u53D6\u9ED1\u80F6\u7B49\u7EA7\u3001\u7D2F\u8BA1\u542C\u6B4C\u91CF\u3001\u6751\u9F84\u3001\u6700\u5E38\u542C\u6B4C\u624B\u3001\u672C\u5468/\u5168\u90E8\u542C\u6B4C\u6392\u884C\uFF0C\u5E76\u5B9E\u65F6\u5C06\u6F9C\u97F3\u64AD\u653E\u8FDB\u5EA6\uFF08clientlog os=osx\uFF09\u6253\u5361\u540C\u6B65\u56DE\u7F51\u6613\u4E91\u3002 ",
                    -1
                    /* CACHED */
                  ))
                ])) : (_openBlock9(), _createElementBlock9(
                  _Fragment6,
                  { key: 1 },
                  [
                    _createCommentVNode8(" Hero Replay Metric Cards "),
                    _createElementVNode8("div", _hoisted_56, [
                      _createElementVNode8("div", _hoisted_57, [
                        _createElementVNode8("div", _hoisted_58, [
                          _cache[97] || (_cache[97] = _createElementVNode8(
                            "span",
                            { class: "am-replay-eyebrow" },
                            "NETEASE LEVEL \xB7 \u8D26\u53F7\u7B49\u7EA7",
                            -1
                            /* CACHED */
                          )),
                          _createVNode4(_unref6(Activity), { size: 15 })
                        ]),
                        _createElementVNode8(
                          "div",
                          _hoisted_59,
                          " Lv." + _toDisplayString6(_unref6(state).listeningReport?.level ?? "\u2014"),
                          1
                          /* TEXT */
                        ),
                        _createElementVNode8("div", _hoisted_60, [
                          _createTextVNode(
                            " \u5347\u7EA7\u8FDB\u5EA6 " + _toDisplayString6(Math.round((_unref6(state).listeningReport?.progress || 0) * 100)) + "% ",
                            1
                            /* TEXT */
                          ),
                          _unref6(state).listeningReport?.nextPlayCount ? (_openBlock9(), _createElementBlock9(
                            _Fragment6,
                            { key: 0 },
                            [
                              _createTextVNode(
                                " \xB7 \u8DDD\u4E0B\u4E00\u7EA7\u8FD8\u9700\u542C " + _toDisplayString6(Math.max(
                                  0,
                                  _unref6(state).listeningReport.nextPlayCount - (_unref6(state).listeningReport.nowPlayCount || 0)
                                )) + " \u9996 ",
                                1
                                /* TEXT */
                              )
                            ],
                            64
                            /* STABLE_FRAGMENT */
                          )) : _createCommentVNode8("v-if", true)
                        ]),
                        _createElementVNode8("div", _hoisted_61, [
                          _createElementVNode8(
                            "div",
                            {
                              class: "am-level-bar-fill",
                              style: _normalizeStyle5({
                                width: `${Math.min(100, Math.round((_unref6(state).listeningReport?.progress || 0) * 100))}%`
                              })
                            },
                            null,
                            4
                            /* STYLE */
                          )
                        ])
                      ]),
                      _createElementVNode8("div", _hoisted_622, [
                        _createElementVNode8("div", _hoisted_632, [
                          _cache[98] || (_cache[98] = _createElementVNode8(
                            "span",
                            { class: "am-replay-eyebrow" },
                            "TOTAL PLAYS \xB7 \u7D2F\u8BA1\u542C\u6B4C",
                            -1
                            /* CACHED */
                          )),
                          _createVNode4(_unref6(Sparkles), {
                            size: 15,
                            class: "am-accent-ico"
                          })
                        ]),
                        _createElementVNode8("div", _hoisted_642, [
                          _createTextVNode(
                            _toDisplayString6(_unref6(state).listeningReport?.listenSongs ?? 0) + " ",
                            1
                            /* TEXT */
                          ),
                          _cache[99] || (_cache[99] = _createElementVNode8(
                            "span",
                            { class: "am-replay-unit" },
                            "\u9996",
                            -1
                            /* CACHED */
                          ))
                        ]),
                        _createElementVNode8(
                          "div",
                          _hoisted_65,
                          " \u4E91\u6751\u6751\u9F84 " + _toDisplayString6(_unref6(state).listeningReport?.createDays ?? 0) + " \u5929 \xB7 \u7C89\u4E1D " + _toDisplayString6(_unref6(state).listeningReport?.followeds ?? 0),
                          1
                          /* TEXT */
                        )
                      ]),
                      _createElementVNode8("div", _hoisted_66, [
                        _createElementVNode8("div", _hoisted_67, [
                          _cache[100] || (_cache[100] = _createElementVNode8(
                            "span",
                            { class: "am-replay-eyebrow" },
                            "TOP ARTIST \xB7 \u504F\u7231\u6B4C\u624B",
                            -1
                            /* CACHED */
                          )),
                          _createVNode4(_unref6(Heart), {
                            size: 15,
                            class: "am-accent-ico"
                          })
                        ]),
                        _createElementVNode8("div", _hoisted_68, [
                          _unref6(state).listeningReport?.topArtistCover ? (_openBlock9(), _createElementBlock9("img", {
                            key: 0,
                            src: _unref6(state).listeningReport.topArtistCover,
                            class: "am-replay-artist-avatar",
                            alt: ""
                          }, null, 8, _hoisted_69)) : _createCommentVNode8("v-if", true),
                          _createElementVNode8("div", _hoisted_70, [
                            _createElementVNode8(
                              "div",
                              _hoisted_71,
                              _toDisplayString6(_unref6(state).listeningReport?.topArtistName || "\u7B49\u5F85\u751F\u6210"),
                              1
                              /* TEXT */
                            ),
                            _cache[101] || (_cache[101] = _createElementVNode8(
                              "div",
                              { class: "am-replay-sub" },
                              "\u57FA\u4E8E\u8FD1\u671F\u9AD8\u9891\u64AD\u653E\u6392\u884C\u7EDF\u8BA1",
                              -1
                              /* CACHED */
                            ))
                          ])
                        ])
                      ])
                    ]),
                    _createCommentVNode8(" Live Scrobble & Daily Yunbei Sign-In Strip "),
                    _createElementVNode8("div", _hoisted_722, [
                      _createElementVNode8("div", _hoisted_732, [
                        _createElementVNode8(
                          "span",
                          {
                            class: _normalizeClass7(["am-scrobble-dot", { on: _unref6(state).scrobbleStatus?.enabled }])
                          },
                          null,
                          2
                          /* CLASS */
                        ),
                        _unref6(state).scrobbleStatus?.enabled ? (_openBlock9(), _createElementBlock9("span", _hoisted_742, [
                          _unref6(state).scrobbleStatus.sessionReportedCount > 0 ? (_openBlock9(), _createElementBlock9(
                            _Fragment6,
                            { key: 0 },
                            [
                              _cache[102] || (_cache[102] = _createTextVNode(
                                " \u5B9E\u65F6\u6253\u5361\u5DF2\u5F00\u542F \xB7 \u672C\u6B21\u4F1A\u8BDD\u5DF2\u56DE\u4F20 ",
                                -1
                                /* CACHED */
                              )),
                              _createElementVNode8(
                                "strong",
                                null,
                                _toDisplayString6(_unref6(state).scrobbleStatus.sessionReportedCount),
                                1
                                /* TEXT */
                              ),
                              _cache[103] || (_cache[103] = _createTextVNode(
                                " \u9996 ",
                                -1
                                /* CACHED */
                              )),
                              _unref6(state).scrobbleStatus.lastTrackTitle ? (_openBlock9(), _createElementBlock9(
                                _Fragment6,
                                { key: 0 },
                                [
                                  _createTextVNode(
                                    " \uFF08\u6700\u8FD1\uFF1A\u300A" + _toDisplayString6(_unref6(state).scrobbleStatus.lastTrackTitle) + "\u300B\uFF09 ",
                                    1
                                    /* TEXT */
                                  )
                                ],
                                64
                                /* STABLE_FRAGMENT */
                              )) : _createCommentVNode8("v-if", true)
                            ],
                            64
                            /* STABLE_FRAGMENT */
                          )) : (_openBlock9(), _createElementBlock9(
                            _Fragment6,
                            { key: 1 },
                            [
                              _createTextVNode(" \u5B9E\u65F6\u542C\u6B4C\u6253\u5361\u5DF2\u5C31\u7EEA\uFF08\u64AD\u653E\u7F51\u6613\u4E91\u6B4C\u66F2\u8FBE\u6807\u6216\u5207\u6B4C\u65F6\u81EA\u52A8\u56DE\u4F20\u4E91\u7AEF\u6392\u884C\u4E0E\u7D2F\u8BA1\u542C\u6B4C\u91CF\uFF09 ")
                            ],
                            64
                            /* STABLE_FRAGMENT */
                          ))
                        ])) : (_openBlock9(), _createElementBlock9("span", _hoisted_75, "\u542C\u6B4C\u6253\u5361\u5DF2\u5728\u504F\u597D\u8BBE\u7F6E\u4E2D\u5173\u95ED"))
                      ]),
                      _createElementVNode8("div", _hoisted_76, [
                        _createVNode4(UiButton_default, {
                          variant: "secondary",
                          size: "sm",
                          pill: "",
                          loading: signingInDaily.value,
                          onClick: handleDailySignIn
                        }, {
                          default: _withCtx3(() => [
                            _createVNode4(_unref6(CalendarCheck2), { size: 13 }),
                            _cache[104] || (_cache[104] = _createElementVNode8(
                              "span",
                              null,
                              "\u6BCF\u65E5\u7B7E\u5230\u9886\u4E91\u8D1D",
                              -1
                              /* CACHED */
                            ))
                          ]),
                          _: 1
                          /* STABLE */
                        }, 8, ["loading"]),
                        _createVNode4(UiButton_default, {
                          variant: "ghost",
                          size: "sm",
                          loading: reportRefreshing.value,
                          onClick: _cache[24] || (_cache[24] = ($event) => ensureReportLoaded(true))
                        }, {
                          default: _withCtx3(() => [
                            !reportRefreshing.value ? (_openBlock9(), _createBlock5(_unref6(RefreshCw), {
                              key: 0,
                              size: 13
                            })) : _createCommentVNode8("v-if", true),
                            _cache[105] || (_cache[105] = _createElementVNode8(
                              "span",
                              null,
                              "\u540C\u6B65\u6392\u884C",
                              -1
                              /* CACHED */
                            ))
                          ]),
                          _: 1
                          /* STABLE */
                        }, 8, ["loading"])
                      ])
                    ]),
                    _createCommentVNode8(" Top Track Frequency Bar Chart "),
                    _unref6(state).listeningReport?.weekChart?.length ? (_openBlock9(), _createElementBlock9("div", _hoisted_77, [
                      _createElementVNode8("div", _hoisted_78, [
                        _createElementVNode8(
                          "span",
                          _hoisted_79,
                          _toDisplayString6((_unref6(state).listeningReport?.weekTracks?.length || 0) >= 2 ? "\u672C\u5468\u5E38\u542C\u66F2\u76EE\u70ED\u5EA6\u5206\u5E03" : "\u5168\u90E8\u5E38\u542C\u66F2\u76EE\u70ED\u5EA6\u5206\u5E03"),
                          1
                          /* TEXT */
                        ),
                        _cache[106] || (_cache[106] = _createElementVNode8(
                          "span",
                          { class: "am-replay-chart-unit" },
                          "\u70ED\u5EA6\u5206\u503C",
                          -1
                          /* CACHED */
                        ))
                      ]),
                      _createElementVNode8("div", _hoisted_80, [
                        (_openBlock9(true), _createElementBlock9(
                          _Fragment6,
                          null,
                          _renderList4(_unref6(state).listeningReport.weekChart, (bar) => {
                            return _openBlock9(), _createElementBlock9("div", {
                              key: bar.label,
                              class: "am-replay-bar-col",
                              title: `${bar.label}: \u70ED\u5EA6 ${bar.value}`
                            }, [
                              _createElementVNode8(
                                "span",
                                _hoisted_822,
                                _toDisplayString6(bar.value),
                                1
                                /* TEXT */
                              ),
                              _createElementVNode8("div", _hoisted_832, [
                                _createElementVNode8(
                                  "div",
                                  {
                                    class: "am-replay-bar-fill",
                                    style: _normalizeStyle5({
                                      height: `${Math.max(12, Math.round(bar.value / maxWeekChartValue.value * 100))}%`
                                    })
                                  },
                                  null,
                                  4
                                  /* STYLE */
                                )
                              ]),
                              _createElementVNode8(
                                "span",
                                _hoisted_84,
                                _toDisplayString6(bar.label),
                                1
                                /* TEXT */
                              )
                            ], 8, _hoisted_81);
                          }),
                          128
                          /* KEYED_FRAGMENT */
                        ))
                      ])
                    ])) : _createCommentVNode8("v-if", true),
                    _createCommentVNode8(" Segmented Footprint & Top 100 Rank List "),
                    _createElementVNode8("div", _hoisted_85, [
                      _createElementVNode8("div", _hoisted_86, [
                        _createVNode4(UiTabs_default, {
                          "model-value": reportSegment.value,
                          options: reportTabs.value,
                          size: "sm",
                          "onUpdate:modelValue": _cache[25] || (_cache[25] = (v) => reportSegment.value = v)
                        }, null, 8, ["model-value", "options"]),
                        activeReportTracks.value.length ? (_openBlock9(), _createBlock5(UiButton_default, {
                          key: 0,
                          variant: "primary",
                          size: "sm",
                          pill: "",
                          onClick: _cache[26] || (_cache[26] = ($event) => playTrackFromList(activeReportTracks.value))
                        }, {
                          default: _withCtx3(() => [
                            _createVNode4(_unref6(Play), {
                              size: 13,
                              fill: "currentColor"
                            }),
                            _cache[107] || (_cache[107] = _createElementVNode8(
                              "span",
                              null,
                              "\u64AD\u653E\u5168\u90E8",
                              -1
                              /* CACHED */
                            ))
                          ]),
                          _: 1
                          /* STABLE */
                        })) : _createCommentVNode8("v-if", true)
                      ]),
                      reportRefreshing.value && !activeReportTracks.value.length ? (_openBlock9(), _createBlock5(TrackListSkeleton_default, {
                        key: 0,
                        count: 8,
                        style: { "margin-top": "14px" }
                      })) : activeReportTracks.value.length ? (_openBlock9(), _createElementBlock9("div", _hoisted_87, [
                        (_openBlock9(true), _createElementBlock9(
                          _Fragment6,
                          null,
                          _renderList4(activeReportTracks.value, (track, idx) => {
                            return _openBlock9(), _createBlock5(TrackRow_default, {
                              key: `${reportSegment.value}:${track.id}`,
                              track,
                              index: idx,
                              onPlay: _cache[27] || (_cache[27] = (t) => playTrackFromList(activeReportTracks.value, t)),
                              onOpenArtist: _cache[28] || (_cache[28] = (id, name) => openArtist(id, { name })),
                              onOpenAlbum: _cache[29] || (_cache[29] = (id, title, cover, artist) => openAlbum(id, { title, artworkUrl: cover, artistName: artist })),
                              onContextmenu: _cache[30] || (_cache[30] = (e, t) => openTrackMenu(e, t, activeReportTracks.value))
                            }, null, 8, ["track", "index"]);
                          }),
                          128
                          /* KEYED_FRAGMENT */
                        ))
                      ])) : (_openBlock9(), _createElementBlock9("div", _hoisted_88, " \u6682\u65E0\u4E91\u7AEF\u542C\u6B4C\u6392\u884C\u8BB0\u5F55\uFF0C\u64AD\u653E\u4EFB\u610F\u7F51\u6613\u4E91\u6B4C\u66F2\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u5E76\u5728\u6B64\u5C55\u793A "))
                    ])
                  ],
                  64
                  /* STABLE_FRAGMENT */
                ))
              ])) : currentTab.value === "explore" ? (_openBlock9(), _createElementBlock9("section", _hoisted_89, [
                _createVNode4(_Transition3, {
                  name: exploreTransitionName.value,
                  mode: "out-in",
                  onBeforeLeave: onStageBeforeLeave,
                  onEnter: onStageEnter,
                  onAfterEnter: onStageAfterEnter,
                  onEnterCancelled: onStageAfterEnter
                }, {
                  default: _withCtx3(() => [
                    displayAlbumDetail.value ? (_openBlock9(), _createElementBlock9("div", {
                      key: `album:${displayAlbumDetail.value.album.id}`,
                      class: "am-detail-page"
                    }, [
                      _createElementVNode8("nav", _hoisted_90, [
                        _createElementVNode8("button", {
                          type: "button",
                          class: "am-back-pill",
                          onClick: backFromAlbum
                        }, [
                          _createVNode4(_unref6(ArrowLeft), { size: 14.5 }),
                          _createElementVNode8(
                            "span",
                            null,
                            _toDisplayString6(previousArtistId.value ? "\u8FD4\u56DE\u6B4C\u624B" : crossTabOrigin.value ? `\u8FD4\u56DE${crossTabOrigin.value.label}` : _unref6(state).searchResults ? "\u8FD4\u56DE\u641C\u7D22\u7ED3\u679C" : "\u6B4C\u624B\u4E0E\u4E13\u8F91"),
                            1
                            /* TEXT */
                          )
                        ])
                      ]),
                      _createElementVNode8("div", _hoisted_91, [
                        displayAlbumDetail.value.album.artworkUrl ? (_openBlock9(), _createElementBlock9(
                          "div",
                          {
                            key: 0,
                            class: "am-editorial-glow",
                            style: _normalizeStyle5({ backgroundImage: `url(${displayAlbumDetail.value.album.artworkUrl})` })
                          },
                          null,
                          4
                          /* STYLE */
                        )) : _createCommentVNode8("v-if", true),
                        displayAlbumDetail.value.album.artworkUrl ? (_openBlock9(), _createElementBlock9("img", {
                          key: 1,
                          src: displayAlbumDetail.value.album.artworkUrl,
                          class: "am-editorial-art album",
                          alt: ""
                        }, null, 8, _hoisted_922)) : (_openBlock9(), _createElementBlock9("div", _hoisted_932, [
                          _createVNode4(_unref6(Disc3), { size: 36 })
                        ])),
                        _createElementVNode8("div", _hoisted_94, [
                          _cache[109] || (_cache[109] = _createElementVNode8(
                            "span",
                            { class: "am-editorial-eyebrow" },
                            "ALBUM \xB7 \u4E13\u8F91",
                            -1
                            /* CACHED */
                          )),
                          _createElementVNode8(
                            "h1",
                            _hoisted_95,
                            _toDisplayString6(displayAlbumDetail.value.album.title),
                            1
                            /* TEXT */
                          ),
                          _createElementVNode8("div", _hoisted_96, [
                            displayAlbumDetail.value.album.artistId || displayAlbumDetail.value.album.artistName ? (_openBlock9(), _createElementBlock9(
                              "button",
                              {
                                key: 0,
                                type: "button",
                                class: "am-author-link",
                                onClick: _cache[31] || (_cache[31] = ($event) => openArtist(
                                  displayAlbumDetail.value.album.artistId || displayAlbumDetail.value.album.artistName,
                                  { name: displayAlbumDetail.value.album.artistName }
                                ))
                              },
                              _toDisplayString6(displayAlbumDetail.value.album.artistName),
                              1
                              /* TEXT */
                            )) : _createCommentVNode8("v-if", true),
                            displayAlbumDetail.value.album.releaseDate ? (_openBlock9(), _createElementBlock9(
                              "span",
                              _hoisted_97,
                              " \xB7 " + _toDisplayString6(displayAlbumDetail.value.album.releaseDate),
                              1
                              /* TEXT */
                            )) : _createCommentVNode8("v-if", true),
                            displayAlbumDetail.value.album.company ? (_openBlock9(), _createElementBlock9(
                              "span",
                              _hoisted_98,
                              " \xB7 " + _toDisplayString6(displayAlbumDetail.value.album.company),
                              1
                              /* TEXT */
                            )) : _createCommentVNode8("v-if", true),
                            _createElementVNode8(
                              "span",
                              null,
                              " \xB7 " + _toDisplayString6(displayAlbumDetail.value.loading && !displayAlbumDetail.value.tracks.length ? "\u6B63\u5728\u8BFB\u53D6\u66F2\u76EE\u2026" : `${displayAlbumDetail.value.tracks.length} \u9996\u6B4C\u66F2`),
                              1
                              /* TEXT */
                            )
                          ]),
                          displayAlbumDetail.value.album.description ? (_openBlock9(), _createElementBlock9(
                            "p",
                            {
                              key: 0,
                              class: _normalizeClass7(["am-editorial-bio", { expanded: bioExpanded.value }]),
                              onClick: _cache[32] || (_cache[32] = ($event) => bioExpanded.value = !bioExpanded.value)
                            },
                            _toDisplayString6(displayAlbumDetail.value.album.description),
                            3
                            /* TEXT, CLASS */
                          )) : _createCommentVNode8("v-if", true),
                          _createElementVNode8("div", _hoisted_99, [
                            _createVNode4(UiButton_default, {
                              variant: "primary",
                              size: "md",
                              pill: "",
                              disabled: !displayAlbumDetail.value.tracks.length,
                              onClick: _cache[33] || (_cache[33] = ($event) => playTrackFromList(displayAlbumDetail.value.tracks))
                            }, {
                              default: _withCtx3(() => [
                                _createVNode4(_unref6(Play), {
                                  size: 14,
                                  fill: "currentColor"
                                }),
                                _cache[108] || (_cache[108] = _createElementVNode8(
                                  "span",
                                  null,
                                  "\u64AD\u653E\u6574\u5F20\u4E13\u8F91",
                                  -1
                                  /* CACHED */
                                ))
                              ]),
                              _: 1
                              /* STABLE */
                            }, 8, ["disabled"])
                          ])
                        ])
                      ]),
                      displayAlbumDetail.value.loading && !displayAlbumDetail.value.tracks.length ? (_openBlock9(), _createBlock5(TrackListSkeleton_default, {
                        key: 0,
                        count: 8,
                        style: { "margin-top": "18px" }
                      })) : displayAlbumDetail.value.error && !displayAlbumDetail.value.tracks.length ? (_openBlock9(), _createElementBlock9("div", _hoisted_100, [
                        _createVNode4(_unref6(Disc3), { size: 32 }),
                        _cache[111] || (_cache[111] = _createElementVNode8(
                          "h3",
                          null,
                          "\u8BFB\u53D6\u4E13\u8F91\u5931\u8D25",
                          -1
                          /* CACHED */
                        )),
                        _createElementVNode8(
                          "p",
                          null,
                          _toDisplayString6(displayAlbumDetail.value.error),
                          1
                          /* TEXT */
                        ),
                        _createVNode4(UiButton_default, {
                          variant: "secondary",
                          size: "sm",
                          pill: "",
                          onClick: _cache[34] || (_cache[34] = ($event) => hydrateAlbum(displayAlbumDetail.value.album.id, true))
                        }, {
                          default: _withCtx3(() => [
                            _createVNode4(_unref6(RefreshCw), { size: 13 }),
                            _cache[110] || (_cache[110] = _createElementVNode8(
                              "span",
                              null,
                              "\u91CD\u8BD5",
                              -1
                              /* CACHED */
                            ))
                          ]),
                          _: 1
                          /* STABLE */
                        })
                      ])) : (_openBlock9(), _createElementBlock9("div", _hoisted_101, [
                        (_openBlock9(true), _createElementBlock9(
                          _Fragment6,
                          null,
                          _renderList4(displayAlbumDetail.value.tracks, (track, idx) => {
                            return _openBlock9(), _createBlock5(TrackRow_default, {
                              key: track.id,
                              track,
                              index: idx,
                              onPlay: _cache[35] || (_cache[35] = (t) => playTrackFromList(displayAlbumDetail.value.tracks, t)),
                              onOpenArtist: _cache[36] || (_cache[36] = (id, name) => openArtist(id, { name })),
                              onOpenAlbum: _cache[37] || (_cache[37] = (id, title, cover, artist) => openAlbum(id, { title, artworkUrl: cover, artistName: artist })),
                              onContextmenu: _cache[38] || (_cache[38] = (e, t) => openTrackMenu(e, t, displayAlbumDetail.value.tracks))
                            }, null, 8, ["track", "index"]);
                          }),
                          128
                          /* KEYED_FRAGMENT */
                        ))
                      ]))
                    ])) : displayArtistDetail.value ? (_openBlock9(), _createElementBlock9("div", {
                      key: `artist:${displayArtistDetail.value.artist.id}`,
                      class: "am-detail-page"
                    }, [
                      _createElementVNode8("nav", _hoisted_1022, [
                        _createElementVNode8("button", {
                          type: "button",
                          class: "am-back-pill",
                          onClick: closeArtistDetail
                        }, [
                          _createVNode4(_unref6(ArrowLeft), { size: 14.5 }),
                          _createElementVNode8(
                            "span",
                            null,
                            _toDisplayString6(crossTabOrigin.value ? `\u8FD4\u56DE${crossTabOrigin.value.label}` : _unref6(state).searchResults ? "\u8FD4\u56DE\u641C\u7D22\u7ED3\u679C" : "\u70ED\u95E8\u6B4C\u624B"),
                            1
                            /* TEXT */
                          )
                        ])
                      ]),
                      _createElementVNode8("div", _hoisted_103, [
                        displayArtistDetail.value.artist.avatarUrl ? (_openBlock9(), _createElementBlock9(
                          "div",
                          {
                            key: 0,
                            class: "am-editorial-glow",
                            style: _normalizeStyle5({ backgroundImage: `url(${displayArtistDetail.value.artist.avatarUrl})` })
                          },
                          null,
                          4
                          /* STYLE */
                        )) : _createCommentVNode8("v-if", true),
                        displayArtistDetail.value.artist.avatarUrl ? (_openBlock9(), _createElementBlock9("img", {
                          key: 1,
                          src: displayArtistDetail.value.artist.avatarUrl,
                          class: "am-editorial-art artist",
                          alt: ""
                        }, null, 8, _hoisted_104)) : (_openBlock9(), _createElementBlock9("div", _hoisted_105, [
                          _createVNode4(_unref6(UserRound), { size: 38 })
                        ])),
                        _createElementVNode8("div", _hoisted_106, [
                          _cache[113] || (_cache[113] = _createElementVNode8(
                            "span",
                            { class: "am-editorial-eyebrow" },
                            "ARTIST \xB7 \u6B4C\u624B\u4E3B\u9875",
                            -1
                            /* CACHED */
                          )),
                          _createElementVNode8(
                            "h1",
                            _hoisted_107,
                            _toDisplayString6(displayArtistDetail.value.artist.name),
                            1
                            /* TEXT */
                          ),
                          _createElementVNode8("div", _hoisted_108, [
                            displayArtistDetail.value.artist.alias ? (_openBlock9(), _createElementBlock9(
                              "span",
                              _hoisted_109,
                              _toDisplayString6(displayArtistDetail.value.artist.alias) + " \xB7 ",
                              1
                              /* TEXT */
                            )) : _createCommentVNode8("v-if", true),
                            _createElementVNode8(
                              "span",
                              null,
                              _toDisplayString6(displayArtistDetail.value.artist.songCount || displayArtistDetail.value.topTracks.length) + " \u9996\u5355\u66F2 ",
                              1
                              /* TEXT */
                            ),
                            displayArtistDetail.value.artist.albumCount ? (_openBlock9(), _createElementBlock9(
                              "span",
                              _hoisted_110,
                              " \xB7 " + _toDisplayString6(displayArtistDetail.value.artist.albumCount) + " \u5F20\u4E13\u8F91 ",
                              1
                              /* TEXT */
                            )) : _createCommentVNode8("v-if", true)
                          ]),
                          displayArtistDetail.value.artist.description ? (_openBlock9(), _createElementBlock9(
                            "p",
                            {
                              key: 0,
                              class: _normalizeClass7(["am-editorial-bio", { expanded: bioExpanded.value }]),
                              onClick: _cache[39] || (_cache[39] = ($event) => bioExpanded.value = !bioExpanded.value)
                            },
                            _toDisplayString6(displayArtistDetail.value.artist.description),
                            3
                            /* TEXT, CLASS */
                          )) : _createCommentVNode8("v-if", true),
                          _createElementVNode8("div", _hoisted_111, [
                            _createVNode4(UiButton_default, {
                              variant: "primary",
                              size: "md",
                              pill: "",
                              disabled: !displayArtistDetail.value.topTracks.length,
                              onClick: _cache[40] || (_cache[40] = ($event) => playTrackFromList(displayArtistDetail.value.topTracks))
                            }, {
                              default: _withCtx3(() => [
                                _createVNode4(_unref6(Play), {
                                  size: 14,
                                  fill: "currentColor"
                                }),
                                _cache[112] || (_cache[112] = _createElementVNode8(
                                  "span",
                                  null,
                                  "\u64AD\u653E\u4EE3\u8868\u4F5C",
                                  -1
                                  /* CACHED */
                                ))
                              ]),
                              _: 1
                              /* STABLE */
                            }, 8, ["disabled"])
                          ])
                        ])
                      ]),
                      displayArtistDetail.value.loading && !displayArtistDetail.value.topTracks.length ? (_openBlock9(), _createBlock5(TrackListSkeleton_default, {
                        key: 0,
                        count: 8,
                        style: { "margin-top": "18px" }
                      })) : displayArtistDetail.value.error && !displayArtistDetail.value.topTracks.length ? (_openBlock9(), _createElementBlock9("div", _hoisted_1122, [
                        _createVNode4(_unref6(UserRound), { size: 32 }),
                        _cache[115] || (_cache[115] = _createElementVNode8(
                          "h3",
                          null,
                          "\u8BFB\u53D6\u6B4C\u624B\u4E3B\u9875\u5931\u8D25",
                          -1
                          /* CACHED */
                        )),
                        _createElementVNode8(
                          "p",
                          null,
                          _toDisplayString6(displayArtistDetail.value.error),
                          1
                          /* TEXT */
                        ),
                        _createVNode4(UiButton_default, {
                          variant: "secondary",
                          size: "sm",
                          pill: "",
                          onClick: _cache[41] || (_cache[41] = ($event) => hydrateArtist(displayArtistDetail.value.artist.id, true))
                        }, {
                          default: _withCtx3(() => [
                            _createVNode4(_unref6(RefreshCw), { size: 13 }),
                            _cache[114] || (_cache[114] = _createElementVNode8(
                              "span",
                              null,
                              "\u91CD\u8BD5",
                              -1
                              /* CACHED */
                            ))
                          ]),
                          _: 1
                          /* STABLE */
                        })
                      ])) : (_openBlock9(), _createElementBlock9(
                        _Fragment6,
                        { key: 2 },
                        [
                          _createElementVNode8("div", _hoisted_113, [
                            _cache[116] || (_cache[116] = _createElementVNode8(
                              "div",
                              { class: "am-section-head" },
                              [
                                _createElementVNode8("h3", { class: "am-section-title" }, "\u70ED\u95E8\u4EE3\u8868\u5355\u66F2")
                              ],
                              -1
                              /* CACHED */
                            )),
                            _createElementVNode8("div", _hoisted_114, [
                              (_openBlock9(true), _createElementBlock9(
                                _Fragment6,
                                null,
                                _renderList4(displayArtistDetail.value.topTracks, (track, idx) => {
                                  return _openBlock9(), _createBlock5(TrackRow_default, {
                                    key: track.id,
                                    track,
                                    index: idx,
                                    onPlay: _cache[42] || (_cache[42] = (t) => playTrackFromList(displayArtistDetail.value.topTracks, t)),
                                    onOpenArtist: _cache[43] || (_cache[43] = (id, name) => openArtist(id, { name })),
                                    onOpenAlbum: _cache[44] || (_cache[44] = (id, title, cover, artist) => openAlbum(id, {
                                      title,
                                      artworkUrl: cover,
                                      artistName: artist,
                                      fromArtistId: displayArtistDetail.value.artist.id
                                    })),
                                    onContextmenu: _cache[45] || (_cache[45] = (e, t) => openTrackMenu(e, t, displayArtistDetail.value.topTracks))
                                  }, null, 8, ["track", "index"]);
                                }),
                                128
                                /* KEYED_FRAGMENT */
                              ))
                            ])
                          ]),
                          displayArtistDetail.value.albums.length ? (_openBlock9(), _createElementBlock9("div", _hoisted_115, [
                            _cache[117] || (_cache[117] = _createElementVNode8(
                              "div",
                              { class: "am-section-head" },
                              [
                                _createElementVNode8("h3", { class: "am-section-title" }, "\u4EE3\u8868\u4E13\u8F91")
                              ],
                              -1
                              /* CACHED */
                            )),
                            _createElementVNode8("div", _hoisted_116, [
                              (_openBlock9(true), _createElementBlock9(
                                _Fragment6,
                                null,
                                _renderList4(displayArtistDetail.value.albums, (al) => {
                                  return _openBlock9(), _createBlock5(ArtworkCard_default, {
                                    key: al.id,
                                    title: al.title,
                                    subtitle: [al.releaseDate, al.songCount ? `${al.songCount} \u9996` : ""].filter(Boolean).join(" \xB7 "),
                                    "artwork-url": al.artworkUrl,
                                    "show-menu-button": "",
                                    onOpen: ($event) => openAlbum(al.id, {
                                      title: al.title,
                                      artworkUrl: al.artworkUrl,
                                      artistName: al.artistName,
                                      artistId: displayArtistDetail.value.artist.id,
                                      releaseDate: al.releaseDate,
                                      fromArtistId: displayArtistDetail.value.artist.id
                                    }),
                                    onContextmenu: (e) => openAlbumCardMenu(e, al, displayArtistDetail.value.artist.id)
                                  }, null, 8, ["title", "subtitle", "artwork-url", "onOpen", "onContextmenu"]);
                                }),
                                128
                                /* KEYED_FRAGMENT */
                              ))
                            ])
                          ])) : _createCommentVNode8("v-if", true)
                        ],
                        64
                        /* STABLE_FRAGMENT */
                      ))
                    ])) : (_openBlock9(), _createElementBlock9("div", { key: exploreStageKey.value }, [
                      _createElementVNode8("header", _hoisted_117, [
                        _createElementVNode8(
                          "form",
                          {
                            class: "am-spotlight-capsule",
                            onSubmit: _withModifiers5(handleSearchSubmit, ["prevent"])
                          },
                          [
                            _createVNode4(_unref6(Search), {
                              size: 15,
                              class: "am-spotlight-icon"
                            }),
                            _withDirectives(_createElementVNode8(
                              "input",
                              {
                                "onUpdate:modelValue": _cache[46] || (_cache[46] = ($event) => searchQuery.value = $event),
                                type: "text",
                                class: "am-spotlight-input",
                                placeholder: "\u641C\u7D22\u7F51\u6613\u4E91\u6B4C\u624B\u6216\u4E13\u8F91\u2026"
                              },
                              null,
                              512
                              /* NEED_PATCH */
                            ), [
                              [_vModelText, searchQuery.value]
                            ]),
                            searchQuery.value ? (_openBlock9(), _createElementBlock9("button", {
                              key: 0,
                              type: "button",
                              class: "am-spotlight-clear",
                              "aria-label": "\u6E05\u7A7A",
                              onClick: _cache[47] || (_cache[47] = ($event) => searchQuery.value = "")
                            }, [
                              _createVNode4(_unref6(X), { size: 13.5 })
                            ])) : _createCommentVNode8("v-if", true),
                            _createElementVNode8("button", {
                              type: "submit",
                              class: "am-spotlight-submit",
                              disabled: !searchQuery.value.trim() || busy.value
                            }, " \u641C\u7D22 ", 8, _hoisted_118)
                          ],
                          32
                          /* NEED_HYDRATION */
                        )
                      ]),
                      _createCommentVNode8(" Search Results View "),
                      _unref6(state).searchResults ? (_openBlock9(), _createElementBlock9("div", _hoisted_119, [
                        _createElementVNode8("div", _hoisted_120, [
                          _createElementVNode8(
                            "span",
                            _hoisted_121,
                            " \u300C" + _toDisplayString6(_unref6(state).searchResults.keyword) + "\u300D\u7684\u641C\u7D22\u7ED3\u679C ",
                            1
                            /* TEXT */
                          ),
                          _createElementVNode8("button", {
                            type: "button",
                            class: "am-text-btn",
                            onClick: resetExploreToHome
                          }, " \u8FD4\u56DE\u70ED\u95E8\u6B4C\u624B ")
                        ]),
                        _unref6(state).searchResults.artists.length ? (_openBlock9(), _createElementBlock9("div", _hoisted_1222, [
                          _cache[118] || (_cache[118] = _createElementVNode8(
                            "div",
                            { class: "am-section-head" },
                            [
                              _createElementVNode8("h3", { class: "am-section-title" }, "\u6B4C\u624B")
                            ],
                            -1
                            /* CACHED */
                          )),
                          _createElementVNode8("div", _hoisted_1232, [
                            (_openBlock9(true), _createElementBlock9(
                              _Fragment6,
                              null,
                              _renderList4(_unref6(state).searchResults.artists, (ar) => {
                                return _openBlock9(), _createElementBlock9("button", {
                                  key: ar.id,
                                  type: "button",
                                  class: "am-artist-circle-card",
                                  onClick: ($event) => openArtist(ar.id, {
                                    name: ar.name,
                                    avatarUrl: ar.avatarUrl,
                                    direction: "push"
                                  })
                                }, [
                                  ar.avatarUrl ? (_openBlock9(), _createElementBlock9("img", {
                                    key: 0,
                                    src: ar.avatarUrl,
                                    alt: ar.name
                                  }, null, 8, _hoisted_125)) : (_openBlock9(), _createElementBlock9("div", _hoisted_126, [
                                    _createVNode4(_unref6(UserRound), { size: 28 })
                                  ])),
                                  _createElementVNode8(
                                    "span",
                                    _hoisted_127,
                                    _toDisplayString6(ar.name),
                                    1
                                    /* TEXT */
                                  ),
                                  ar.alias || ar.songCount ? (_openBlock9(), _createElementBlock9(
                                    "span",
                                    _hoisted_128,
                                    _toDisplayString6(ar.alias || `${ar.songCount} \u9996\u5355\u66F2`),
                                    1
                                    /* TEXT */
                                  )) : _createCommentVNode8("v-if", true)
                                ], 8, _hoisted_124);
                              }),
                              128
                              /* KEYED_FRAGMENT */
                            ))
                          ])
                        ])) : _createCommentVNode8("v-if", true),
                        _unref6(state).searchResults.albums.length ? (_openBlock9(), _createElementBlock9("div", _hoisted_129, [
                          _cache[119] || (_cache[119] = _createElementVNode8(
                            "div",
                            { class: "am-section-head" },
                            [
                              _createElementVNode8("h3", { class: "am-section-title" }, "\u4E13\u8F91")
                            ],
                            -1
                            /* CACHED */
                          )),
                          _createElementVNode8("div", _hoisted_130, [
                            (_openBlock9(true), _createElementBlock9(
                              _Fragment6,
                              null,
                              _renderList4(_unref6(state).searchResults.albums, (al) => {
                                return _openBlock9(), _createBlock5(ArtworkCard_default, {
                                  key: al.id,
                                  title: al.title,
                                  subtitle: [al.artistName, al.releaseDate].filter(Boolean).join(" \xB7 "),
                                  "artwork-url": al.artworkUrl,
                                  "show-menu-button": "",
                                  onOpen: ($event) => openAlbum(al.id, {
                                    title: al.title,
                                    artworkUrl: al.artworkUrl,
                                    artistName: al.artistName,
                                    artistId: al.artistId,
                                    releaseDate: al.releaseDate
                                  }),
                                  onContextmenu: (e) => openAlbumCardMenu(e, al)
                                }, null, 8, ["title", "subtitle", "artwork-url", "onOpen", "onContextmenu"]);
                              }),
                              128
                              /* KEYED_FRAGMENT */
                            ))
                          ])
                        ])) : _createCommentVNode8("v-if", true),
                        !_unref6(state).searchResults.artists.length && !_unref6(state).searchResults.albums.length ? (_openBlock9(), _createElementBlock9("div", _hoisted_131, [
                          _createVNode4(_unref6(Search), { size: 32 }),
                          _cache[120] || (_cache[120] = _createElementVNode8(
                            "h3",
                            null,
                            "\u672A\u627E\u5230\u5339\u914D\u7684\u6B4C\u624B\u6216\u4E13\u8F91",
                            -1
                            /* CACHED */
                          )),
                          _cache[121] || (_cache[121] = _createElementVNode8(
                            "p",
                            null,
                            "\u6362\u4E2A\u5173\u952E\u8BCD\u8BD5\u8BD5\uFF0C\u6216\u70B9\u51FB\u300C\u8FD4\u56DE\u70ED\u95E8\u6B4C\u624B\u300D\u76F4\u63A5\u6D4F\u89C8\u4EE3\u8868\u4F5C",
                            -1
                            /* CACHED */
                          ))
                        ])) : _createCommentVNode8("v-if", true)
                      ])) : (_openBlock9(), _createElementBlock9(
                        _Fragment6,
                        { key: 1 },
                        [
                          _createCommentVNode8(" Default Curated Discovery Stage: Now Playing Context + Popular Artists Gallery "),
                          _unref6(state).currentPlaying ? (_openBlock9(), _createElementBlock9("div", _hoisted_1322, [
                            _createElementVNode8("div", _hoisted_1332, [
                              _unref6(state).currentPlaying.artworkUrl ? (_openBlock9(), _createElementBlock9("img", {
                                key: 0,
                                src: _unref6(state).currentPlaying.artworkUrl,
                                class: "am-nowplaying-art",
                                alt: ""
                              }, null, 8, _hoisted_134)) : (_openBlock9(), _createElementBlock9("div", _hoisted_135, [
                                _createVNode4(_unref6(Disc3), { size: 22 })
                              ])),
                              _createElementVNode8("div", _hoisted_136, [
                                _cache[122] || (_cache[122] = _createElementVNode8(
                                  "div",
                                  { class: "am-nowplaying-eyebrow" },
                                  [
                                    _createElementVNode8("span", { class: "am-eq" }, [
                                      _createElementVNode8("span"),
                                      _createElementVNode8("span"),
                                      _createElementVNode8("span"),
                                      _createElementVNode8("span")
                                    ]),
                                    _createElementVNode8("span", null, "\u6B63\u5728\u64AD\u653E\u5173\u8054")
                                  ],
                                  -1
                                  /* CACHED */
                                )),
                                _createElementVNode8(
                                  "div",
                                  _hoisted_137,
                                  _toDisplayString6(_unref6(state).currentPlaying.title),
                                  1
                                  /* TEXT */
                                ),
                                _createElementVNode8("div", _hoisted_138, [
                                  _createTextVNode(
                                    _toDisplayString6(_unref6(state).currentPlaying.artistName || "\u672A\u77E5\u6B4C\u624B") + " ",
                                    1
                                    /* TEXT */
                                  ),
                                  _unref6(state).currentPlaying.albumTitle ? (_openBlock9(), _createElementBlock9(
                                    _Fragment6,
                                    { key: 0 },
                                    [
                                      _createTextVNode(
                                        " \xB7 \u300A" + _toDisplayString6(_unref6(state).currentPlaying.albumTitle) + "\u300B ",
                                        1
                                        /* TEXT */
                                      )
                                    ],
                                    64
                                    /* STABLE_FRAGMENT */
                                  )) : _createCommentVNode8("v-if", true)
                                ])
                              ])
                            ]),
                            _createElementVNode8("div", _hoisted_139, [
                              _unref6(state).currentPlaying.artistId || _unref6(state).currentPlaying.artistName ? (_openBlock9(), _createBlock5(UiButton_default, {
                                key: 0,
                                variant: "secondary",
                                size: "sm",
                                pill: "",
                                onClick: _cache[48] || (_cache[48] = ($event) => openArtist(
                                  _unref6(state).currentPlaying.artistId || _unref6(state).currentPlaying.artistName.split("/")[0],
                                  { name: _unref6(state).currentPlaying.artistName, direction: "push" }
                                ))
                              }, {
                                default: _withCtx3(() => [
                                  _cache[123] || (_cache[123] = _createElementVNode8(
                                    "span",
                                    null,
                                    "\u6B4C\u624B\u4E3B\u9875",
                                    -1
                                    /* CACHED */
                                  )),
                                  _createVNode4(_unref6(ChevronRight), { size: 13.5 })
                                ]),
                                _: 1
                                /* STABLE */
                              })) : _createCommentVNode8("v-if", true),
                              _unref6(state).currentPlaying.albumId ? (_openBlock9(), _createBlock5(UiButton_default, {
                                key: 1,
                                variant: "outline",
                                size: "sm",
                                pill: "",
                                onClick: _cache[49] || (_cache[49] = ($event) => openAlbum(_unref6(state).currentPlaying.albumId, {
                                  title: _unref6(state).currentPlaying.albumTitle,
                                  artistName: _unref6(state).currentPlaying.artistName,
                                  artistId: _unref6(state).currentPlaying.artistId,
                                  artworkUrl: _unref6(state).currentPlaying.artworkUrl
                                }))
                              }, {
                                default: _withCtx3(() => [
                                  _cache[124] || (_cache[124] = _createElementVNode8(
                                    "span",
                                    null,
                                    "\u6240\u5C5E\u4E13\u8F91",
                                    -1
                                    /* CACHED */
                                  )),
                                  _createVNode4(_unref6(ChevronRight), { size: 13.5 })
                                ]),
                                _: 1
                                /* STABLE */
                              })) : _createCommentVNode8("v-if", true)
                            ])
                          ])) : _createCommentVNode8("v-if", true),
                          _createElementVNode8(
                            "div",
                            {
                              class: "am-section",
                              style: _normalizeStyle5({ marginTop: _unref6(state).currentPlaying ? "26px" : "16px" })
                            },
                            [
                              _cache[125] || (_cache[125] = _createElementVNode8(
                                "div",
                                { class: "am-section-head" },
                                [
                                  _createElementVNode8("h3", { class: "am-section-title" }, "\u70ED\u95E8\u6B4C\u624B"),
                                  _createElementVNode8("span", { class: "am-section-sub" }, "\u70B9\u51FB\u4EFB\u4E00\u6B4C\u624B\u6D4F\u89C8\u4EE3\u8868\u5355\u66F2\u4E0E\u5B8C\u6574\u4E13\u8F91")
                                ],
                                -1
                                /* CACHED */
                              )),
                              _createElementVNode8("div", _hoisted_140, [
                                (_openBlock9(), _createElementBlock9(
                                  _Fragment6,
                                  null,
                                  _renderList4(CURATED_ARTISTS, (ar) => {
                                    return _createElementVNode8("button", {
                                      key: ar.id,
                                      type: "button",
                                      class: "am-artist-circle-card",
                                      onClick: ($event) => openArtist(ar.id, {
                                        name: ar.name,
                                        avatarUrl: ar.avatarUrl,
                                        direction: "push"
                                      })
                                    }, [
                                      _createElementVNode8("img", {
                                        src: ar.avatarUrl,
                                        alt: ar.name
                                      }, null, 8, _hoisted_1422),
                                      _createElementVNode8(
                                        "span",
                                        _hoisted_1432,
                                        _toDisplayString6(ar.name),
                                        1
                                        /* TEXT */
                                      ),
                                      _createElementVNode8(
                                        "span",
                                        _hoisted_144,
                                        _toDisplayString6(ar.tag),
                                        1
                                        /* TEXT */
                                      )
                                    ], 8, _hoisted_141);
                                  }),
                                  64
                                  /* STABLE_FRAGMENT */
                                ))
                              ])
                            ],
                            4
                            /* STYLE */
                          )
                        ],
                        64
                        /* STABLE_FRAGMENT */
                      ))
                    ]))
                  ]),
                  _: 1
                  /* STABLE */
                }, 8, ["name"])
              ])) : (_openBlock9(), _createElementBlock9("section", _hoisted_145, [
                _createElementVNode8("div", _hoisted_146, [
                  _createElementVNode8("div", _hoisted_147, [
                    _cache[126] || (_cache[126] = _createElementVNode8(
                      "div",
                      null,
                      [
                        _createElementVNode8("div", { class: "am-setting-title" }, "\u7EA2\u5FC3\u5B9E\u65F6\u540C\u6B65"),
                        _createElementVNode8("div", { class: "am-setting-desc" }, " \u5728\u64AD\u653E\u5668\u6216\u6B4C\u5355\u4E2D\u70B9\u4EAE\u7EA2\u5FC3\u65F6\uFF0C\u81EA\u52A8\u540C\u6B65\u5230\u5DF2\u767B\u5F55\u7684\u7F51\u6613\u4E91\u300C\u6211\u559C\u6B22\u7684\u97F3\u4E50\u300D ")
                      ],
                      -1
                      /* CACHED */
                    )),
                    _createVNode4(UiSwitch_default, {
                      "model-value": _unref6(state).settings?.syncLikeOnHeart ?? true,
                      onChange: _cache[50] || (_cache[50] = (v) => toggleSetting({ syncLikeOnHeart: v }))
                    }, null, 8, ["model-value"])
                  ]),
                  _createElementVNode8("div", _hoisted_148, [
                    _cache[127] || (_cache[127] = _createElementVNode8(
                      "div",
                      null,
                      [
                        _createElementVNode8("div", { class: "am-setting-title" }, "\u542C\u6B4C\u6253\u5361\u4E0E\u6392\u884C\u540C\u6B65\u56DE\u7F51\u6613\u4E91"),
                        _createElementVNode8("div", { class: "am-setting-desc" }, " \u64AD\u653E\u8FBE\u6807\uFF08\u226580% \u6216\u5207\u6B4C\uFF09\u65F6\u901A\u8FC7 EAPI\uFF08clientlog os=osx\uFF09\u4E0A\u62A5\u6700\u8FD1\u64AD\u653E\u3001\u7D2F\u8BA1\u542C\u6B4C\u91CF\u4E0E\u542C\u6B4C\u6392\u884C ")
                      ],
                      -1
                      /* CACHED */
                    )),
                    _createVNode4(UiSwitch_default, {
                      "model-value": _unref6(state).settings?.syncListeningHistory ?? true,
                      onChange: _cache[51] || (_cache[51] = (v) => toggleSetting({ syncListeningHistory: v }))
                    }, null, 8, ["model-value"])
                  ]),
                  _createElementVNode8("div", _hoisted_149, [
                    _cache[128] || (_cache[128] = _createElementVNode8(
                      "div",
                      null,
                      [
                        _createElementVNode8("div", { class: "am-setting-title" }, "\u4F18\u5148\u64AD\u653E\u4E2A\u4EBA\u4E91\u76D8\u97F3\u8F68"),
                        _createElementVNode8("div", { class: "am-setting-desc" }, " \u5F53\u66F2\u76EE\u5DF2\u4E0A\u4F20\u81F3\u7F51\u6613\u4E91\u4E2A\u4EBA\u97F3\u4E50\u4E91\u76D8\u65F6\uFF0C\u8DF3\u8FC7\u7248\u6743\u9650\u5236\u76F4\u63A5\u4EE5\u539F\u76D8\u97F3\u8D28\u64AD\u653E ")
                      ],
                      -1
                      /* CACHED */
                    )),
                    _createVNode4(UiSwitch_default, {
                      "model-value": _unref6(state).settings?.preferCloudDrive ?? true,
                      onChange: _cache[52] || (_cache[52] = (v) => toggleSetting({ preferCloudDrive: v }))
                    }, null, 8, ["model-value"])
                  ]),
                  _createElementVNode8("div", _hoisted_150, [
                    _cache[129] || (_cache[129] = _createElementVNode8(
                      "div",
                      null,
                      [
                        _createElementVNode8("div", { class: "am-setting-title" }, "YRC \u9010\u5B57\u5361\u62C9 OK \u6B4C\u8BCD"),
                        _createElementVNode8("div", { class: "am-setting-desc" }, " \u4F18\u5148\u89E3\u6790 /api/song/lyric/v1 \u9010\u5B57\u65F6\u95F4\u8F74\uFF0C\u9A71\u52A8\u5168\u5C4F\u6B4C\u8BCD\u9010\u5B57\u9AD8\u4EAE\u8DF3\u52A8\uFF0C\u65E0\u9010\u5B57\u65F6\u56DE\u9000 LRC ")
                      ],
                      -1
                      /* CACHED */
                    )),
                    _createVNode4(UiSwitch_default, {
                      "model-value": _unref6(state).settings?.enableYrcWordTiming ?? true,
                      onChange: _cache[53] || (_cache[53] = (v) => toggleSetting({ enableYrcWordTiming: v }))
                    }, null, 8, ["model-value"])
                  ]),
                  _createElementVNode8("div", _hoisted_151, [
                    _cache[130] || (_cache[130] = _createElementVNode8(
                      "div",
                      null,
                      [
                        _createElementVNode8("div", { class: "am-setting-title" }, "\u5916\u8BED\u6B4C\u8BCD\u7FFB\u8BD1\u4E0E\u7F57\u9A6C\u97F3"),
                        _createElementVNode8("div", { class: "am-setting-desc" }, " \u81EA\u52A8\u52A0\u8F7D\u5E76\u5BF9\u9F50\u5916\u8BED\u6B4C\u66F2\u7684\u4E2D\u6587\u7FFB\u8BD1\u53CA\u7F57\u9A6C\u97F3\u6CE8\u97F3 ")
                      ],
                      -1
                      /* CACHED */
                    )),
                    _createVNode4(UiSwitch_default, {
                      "model-value": _unref6(state).settings?.enableTranslation ?? true,
                      onChange: _cache[54] || (_cache[54] = (v) => toggleSetting({ enableTranslation: v, enableRomanization: v }))
                    }, null, 8, ["model-value"])
                  ]),
                  _createElementVNode8("div", _hoisted_1522, [
                    _cache[131] || (_cache[131] = _createElementVNode8(
                      "div",
                      null,
                      [
                        _createElementVNode8("div", { class: "am-setting-title" }, "\u65E0\u4F1A\u5458\u6743\u9650\u66F2\u76EE\u64AD\u653E\u8BD5\u542C\u7247\u6BB5"),
                        _createElementVNode8("div", { class: "am-setting-desc" }, " \u9ED8\u8BA4\u5173\u95ED\u4EE5\u4FBF\u81EA\u52A8\u89E6\u53D1\u8DE8\u6E90\u6362\u6E90\uFF1B\u5F00\u542F\u540E\u5728\u65E0\u5B8C\u6574\u7248\u6743\u65F6\u56DE\u9000\u64AD\u653E\u5B98\u65B9\u8BD5\u542C\u7247\u6BB5 ")
                      ],
                      -1
                      /* CACHED */
                    )),
                    _createVNode4(UiSwitch_default, {
                      "model-value": _unref6(state).settings?.allowTrialFallback ?? false,
                      onChange: _cache[55] || (_cache[55] = (v) => toggleSetting({ allowTrialFallback: v }))
                    }, null, 8, ["model-value"])
                  ])
                ]),
                _cache[132] || (_cache[132] = _createElementVNode8(
                  "div",
                  { class: "am-hub-disclaimer" },
                  [
                    _createElementVNode8("div", { class: "am-hub-disclaimer-title" }, "\u514D\u8D23\u58F0\u660E"),
                    _createElementVNode8("p", { class: "am-hub-disclaimer-intro" }, " \u672C\u63D2\u4EF6\u4EC5\u7528\u4E8E\u8BBF\u95EE\u3001\u5904\u7406\u4E0E\u64AD\u653E\u4F60\u672C\u4EBA\u5408\u6CD5\u83B7\u53D6\u6216\u62E5\u6709\u5408\u6CD5\u6388\u6743\u7684\u97F3\u9891\u4E0E\u4E2A\u4EBA\u66F2\u5E93\uFF08\u5982\u672C\u4EBA\u8D26\u53F7\u8D2D\u4E70\u3001\u8BA2\u9605\u3001\u4E0A\u4F20\u81F3\u4E2A\u4EBA\u4E91\u76D8\u6216\u5408\u6CD5\u4E0B\u8F7D\u7684\u97F3\u4E50\uFF09\uFF0C\u76EE\u7684\u662F\u8BA9\u8FD9\u4E9B\u5185\u5BB9\u80FD\u5728\u4F60\u81EA\u5DF1\u7684\u8BBE\u5907\u4E0A\u6B63\u5E38\u8046\u542C\u4E0E\u7BA1\u7406\u3002 "),
                    _createElementVNode8("ul", { class: "am-hub-disclaimer-list" }, [
                      _createElementVNode8("li", null, "\u8BF7\u52FF\u7528\u4E8E\u7ED5\u8FC7\u4ED8\u8D39\u3001\u6279\u91CF\u6293\u53D6\u3001\u4F20\u64AD\u4ED6\u4EBA\u4F5C\u54C1\u6216\u4EFB\u4F55\u4FB5\u72AF\u7248\u6743\u7684\u7528\u9014\u3002"),
                      _createElementVNode8("li", null, "\u83B7\u53D6\u6216\u5904\u7406\u7684\u97F3\u9891\u4E0E\u6B4C\u8BCD\u5185\u5BB9\u4ECD\u53D7\u539F\u59CB\u7248\u6743\u53CA\u5E73\u53F0\u534F\u8BAE\u7EA6\u675F\uFF0C\u4E0D\u56E0\u4F20\u8F93\u6216\u683C\u5F0F\u5904\u7406\u800C\u6539\u53D8\u3002"),
                      _createElementVNode8("li", null, "\u4F7F\u7528\u8005\u9700\u81EA\u884C\u627F\u62C5\u5408\u89C4\u4F7F\u7528\u8D23\u4EFB\uFF1B\u9879\u76EE\u4F5C\u8005\u4E0D\u5BF9\u4EFB\u4F55\u8FDD\u89C4\u6216\u6EE5\u7528\u884C\u4E3A\u8D1F\u8D23\u3002")
                    ])
                  ],
                  -1
                  /* CACHED */
                ))
              ]))
            ]),
            _: 1
            /* STABLE */
          }, 8, ["name"])
        ]),
        _createCommentVNode8(" Modal 1: Sync Favorites "),
        _createVNode4(UiModal_default, {
          open: showSyncLikesModal.value,
          title: "\u540C\u6B65\u7F51\u6613\u4E91\u300C\u6211\u559C\u6B22\u7684\u97F3\u4E50\u300D",
          description: "\u5C06\u5F53\u524D\u767B\u5F55\u7F51\u6613\u4E91\u8D26\u53F7\u7684\u7EA2\u5FC3\u6536\u85CF\u66F2\u76EE\u5168\u91CF\u540C\u6B65\u5230\u6F9C\u97F3\u672C\u5730\u300C\u6211\u7684\u559C\u6B22\u300D\u3002",
          "max-width": "430px",
          onClose: _cache[58] || (_cache[58] = ($event) => showSyncLikesModal.value = false)
        }, {
          footer: _withCtx3(() => [
            _createVNode4(UiButton_default, {
              variant: "ghost",
              size: "md",
              onClick: _cache[57] || (_cache[57] = ($event) => showSyncLikesModal.value = false)
            }, {
              default: _withCtx3(() => [..._cache[134] || (_cache[134] = [
                _createTextVNode(
                  "\u53D6\u6D88",
                  -1
                  /* CACHED */
                )
              ])]),
              _: 1
              /* STABLE */
            }),
            _createVNode4(UiButton_default, {
              variant: "primary",
              size: "md",
              loading: syncingLikes.value,
              onClick: handleConfirmSyncLikes
            }, {
              default: _withCtx3(() => [..._cache[135] || (_cache[135] = [
                _createTextVNode(
                  " \u5F00\u59CB\u540C\u6B65 ",
                  -1
                  /* CACHED */
                )
              ])]),
              _: 1
              /* STABLE */
            }, 8, ["loading"])
          ]),
          default: _withCtx3(() => [
            _createElementVNode8("label", _hoisted_153, [
              _cache[133] || (_cache[133] = _createElementVNode8(
                "div",
                null,
                [
                  _createElementVNode8("div", { class: "am-setting-title" }, "\u4E25\u683C\u955C\u50CF\u5BF9\u9F50\uFF08\u79FB\u9664\u672C\u5730\u5DF2\u53D6\u6D88\u7EA2\u5FC3\u7684 wy \u6B4C\u66F2\uFF09"),
                  _createElementVNode8("div", { class: "am-setting-desc" }, "\u9ED8\u8BA4\u5173\u95ED\uFF08\u4EC5\u589E\u91CF\u8865\u5165\u65B0\u6B4C\uFF0C\u4E0D\u5220\u9664\u672C\u5730\u5DF2\u6709\u6536\u85CF\uFF09")
                ],
                -1
                /* CACHED */
              )),
              _createVNode4(UiSwitch_default, {
                "model-value": removeStaleLikes.value,
                onChange: _cache[56] || (_cache[56] = (v) => removeStaleLikes.value = v)
              }, null, 8, ["model-value"])
            ])
          ]),
          _: 1
          /* STABLE */
        }, 8, ["open"]),
        _createCommentVNode8(" Modal 2: Push Local Playlist Studio "),
        _createVNode4(UiModal_default, {
          open: showPushModal.value,
          title: "\u63A8\u9001\u6F9C\u97F3\u6B4C\u5355\u5230\u7F51\u6613\u4E91",
          description: "\u9009\u62E9\u4E00\u4E2A\u672C\u5730\u6216\u4E91\u6B4C\u5355\uFF0C\u5C06\u5176\u4E2D\u7684\u7F51\u6613\u4E91\uFF08wy\uFF09\u66F2\u76EE\u6279\u91CF\u5199\u5165\u4F60\u7684\u7F51\u6613\u4E91\u81EA\u5EFA\u6B4C\u5355\u3002",
          "max-width": "580px",
          onClose: _cache[63] || (_cache[63] = ($event) => showPushModal.value = false)
        }, {
          footer: _withCtx3(() => [
            _createVNode4(UiButton_default, {
              variant: "ghost",
              size: "md",
              onClick: _cache[62] || (_cache[62] = ($event) => showPushModal.value = false)
            }, {
              default: _withCtx3(() => [..._cache[139] || (_cache[139] = [
                _createTextVNode(
                  "\u53D6\u6D88",
                  -1
                  /* CACHED */
                )
              ])]),
              _: 1
              /* STABLE */
            }),
            _createVNode4(UiButton_default, {
              variant: "primary",
              size: "md",
              loading: busy.value,
              disabled: !selectedLocalId.value,
              onClick: handleConfirmPush
            }, {
              default: _withCtx3(() => [..._cache[140] || (_cache[140] = [
                _createTextVNode(
                  " \u5F00\u59CB\u63A8\u9001 ",
                  -1
                  /* CACHED */
                )
              ])]),
              _: 1
              /* STABLE */
            }, 8, ["loading", "disabled"])
          ]),
          default: _withCtx3(() => [
            _createElementVNode8("div", _hoisted_154, [
              _createElementVNode8("div", _hoisted_155, [
                _cache[136] || (_cache[136] = _createElementVNode8(
                  "div",
                  { class: "am-push-col-title" },
                  "1. \u9009\u62E9\u6E90\u6F9C\u97F3\u6B4C\u5355",
                  -1
                  /* CACHED */
                )),
                (_unref6(state).localPlaylists?.length || 0) > 5 ? _withDirectives((_openBlock9(), _createElementBlock9(
                  "input",
                  {
                    key: 0,
                    "onUpdate:modelValue": _cache[59] || (_cache[59] = ($event) => localFilterText.value = $event),
                    type: "text",
                    class: "am-input",
                    placeholder: "\u7B5B\u9009\u672C\u5730\u6B4C\u5355\u2026",
                    style: { "height": "32px", "margin-bottom": "8px" }
                  },
                  null,
                  512
                  /* NEED_PATCH */
                )), [
                  [_vModelText, localFilterText.value]
                ]) : _createCommentVNode8("v-if", true),
                _createElementVNode8("div", _hoisted_156, [
                  (_openBlock9(true), _createElementBlock9(
                    _Fragment6,
                    null,
                    _renderList4(filteredLocalPlaylists.value, (lp) => {
                      return _openBlock9(), _createElementBlock9("button", {
                        key: `${lp.location}:${lp.id}`,
                        type: "button",
                        class: _normalizeClass7(["am-pick-item", { selected: selectedLocalId.value === lp.id }]),
                        onClick: ($event) => selectedLocalId.value = lp.id
                      }, [
                        _createElementVNode8("div", _hoisted_158, [
                          _createElementVNode8(
                            "span",
                            _hoisted_159,
                            _toDisplayString6(lp.name),
                            1
                            /* TEXT */
                          ),
                          _createElementVNode8(
                            "span",
                            _hoisted_160,
                            _toDisplayString6(lp.location === "cloud" ? "\u4E91\u6B4C\u5355" : "\u672C\u5730") + " \xB7 " + _toDisplayString6(lp.trackCount) + " \u9996 ",
                            1
                            /* TEXT */
                          )
                        ]),
                        selectedLocalId.value === lp.id ? (_openBlock9(), _createBlock5(_unref6(Check), {
                          key: 0,
                          size: 15,
                          class: "am-pick-check"
                        })) : _createCommentVNode8("v-if", true)
                      ], 10, _hoisted_157);
                    }),
                    128
                    /* KEYED_FRAGMENT */
                  )),
                  !filteredLocalPlaylists.value.length ? (_openBlock9(), _createElementBlock9("div", _hoisted_161, " \u6682\u65E0\u53EF\u7528\u7684\u6F9C\u97F3\u6B4C\u5355 ")) : _createCommentVNode8("v-if", true)
                ])
              ]),
              _createElementVNode8("div", _hoisted_1622, [
                _createVNode4(_unref6(ArrowRight), { size: 18 })
              ]),
              _createElementVNode8("div", _hoisted_163, [
                _cache[138] || (_cache[138] = _createElementVNode8(
                  "div",
                  { class: "am-push-col-title" },
                  "2. \u9009\u62E9\u76EE\u6807\u7F51\u6613\u4E91\u6B4C\u5355",
                  -1
                  /* CACHED */
                )),
                _createElementVNode8("div", _hoisted_164, [
                  _createElementVNode8(
                    "button",
                    {
                      type: "button",
                      class: _normalizeClass7(["am-pick-item", { selected: selectedWyTarget.value === "__new__" }]),
                      onClick: _cache[60] || (_cache[60] = ($event) => selectedWyTarget.value = "__new__")
                    },
                    [
                      _cache[137] || (_cache[137] = _createElementVNode8(
                        "div",
                        { class: "am-pick-main" },
                        [
                          _createElementVNode8("span", { class: "am-pick-name" }, "+ \u81EA\u52A8\u65B0\u5EFA\u540C\u540D/\u81EA\u5B9A\u4E49\u6B4C\u5355"),
                          _createElementVNode8("span", { class: "am-pick-sub" }, "\u5728\u7F51\u6613\u4E91\u521B\u5EFA\u65B0\u6B4C\u5355\u5E76\u5199\u5165")
                        ],
                        -1
                        /* CACHED */
                      )),
                      selectedWyTarget.value === "__new__" ? (_openBlock9(), _createBlock5(_unref6(Check), {
                        key: 0,
                        size: 15,
                        class: "am-pick-check"
                      })) : _createCommentVNode8("v-if", true)
                    ],
                    2
                    /* CLASS */
                  ),
                  (_openBlock9(true), _createElementBlock9(
                    _Fragment6,
                    null,
                    _renderList4(ownedPlaylists.value, (wp) => {
                      return _openBlock9(), _createElementBlock9("button", {
                        key: wp.id,
                        type: "button",
                        class: _normalizeClass7(["am-pick-item", { selected: selectedWyTarget.value === wp.id }]),
                        onClick: ($event) => selectedWyTarget.value = wp.id
                      }, [
                        _createElementVNode8("div", _hoisted_166, [
                          _createElementVNode8(
                            "span",
                            _hoisted_167,
                            _toDisplayString6(wp.name),
                            1
                            /* TEXT */
                          ),
                          _createElementVNode8(
                            "span",
                            _hoisted_168,
                            "\u5DF2\u6709 " + _toDisplayString6(wp.trackCount) + " \u9996",
                            1
                            /* TEXT */
                          )
                        ]),
                        selectedWyTarget.value === wp.id ? (_openBlock9(), _createBlock5(_unref6(Check), {
                          key: 0,
                          size: 15,
                          class: "am-pick-check"
                        })) : _createCommentVNode8("v-if", true)
                      ], 10, _hoisted_165);
                    }),
                    128
                    /* KEYED_FRAGMENT */
                  ))
                ]),
                selectedWyTarget.value === "__new__" ? _withDirectives((_openBlock9(), _createElementBlock9(
                  "input",
                  {
                    key: 0,
                    "onUpdate:modelValue": _cache[61] || (_cache[61] = ($event) => pushNewName.value = $event),
                    type: "text",
                    class: "am-input",
                    placeholder: "\u81EA\u5B9A\u4E49\u65B0\u6B4C\u5355\u540D\uFF08\u7559\u7A7A\u5219\u6CBF\u7528\u539F\u6B4C\u5355\u540D\uFF09",
                    style: { "height": "33px", "margin-top": "8px" }
                  },
                  null,
                  512
                  /* NEED_PATCH */
                )), [
                  [_vModelText, pushNewName.value]
                ]) : _createCommentVNode8("v-if", true)
              ])
            ])
          ]),
          _: 1
          /* STABLE */
        }, 8, ["open"]),
        _createCommentVNode8(" Modal 3: Create New NetEase Playlist "),
        _createVNode4(UiModal_default, {
          open: showCreateModal.value,
          title: "\u65B0\u5EFA\u7F51\u6613\u4E91\u6B4C\u5355",
          description: "\u5728\u5F53\u524D\u767B\u5F55\u7684\u7F51\u6613\u4E91\u97F3\u4E50\u8D26\u53F7\u4E0B\u521B\u5EFA\u4E00\u4E2A\u65B0\u7684\u81EA\u5EFA\u6B4C\u5355\u3002",
          "max-width": "400px",
          onClose: _cache[67] || (_cache[67] = ($event) => showCreateModal.value = false)
        }, {
          footer: _withCtx3(() => [
            _createVNode4(UiButton_default, {
              variant: "ghost",
              size: "md",
              onClick: _cache[66] || (_cache[66] = ($event) => showCreateModal.value = false)
            }, {
              default: _withCtx3(() => [..._cache[142] || (_cache[142] = [
                _createTextVNode(
                  "\u53D6\u6D88",
                  -1
                  /* CACHED */
                )
              ])]),
              _: 1
              /* STABLE */
            }),
            _createVNode4(UiButton_default, {
              variant: "primary",
              size: "md",
              loading: busy.value,
              disabled: !newPlaylistName.value.trim(),
              onClick: handleConfirmCreatePlaylist
            }, {
              default: _withCtx3(() => [..._cache[143] || (_cache[143] = [
                _createTextVNode(
                  " \u521B\u5EFA ",
                  -1
                  /* CACHED */
                )
              ])]),
              _: 1
              /* STABLE */
            }, 8, ["loading", "disabled"])
          ]),
          default: _withCtx3(() => [
            _createElementVNode8(
              "form",
              {
                class: "am-create-form",
                onSubmit: _withModifiers5(handleConfirmCreatePlaylist, ["prevent"])
              },
              [
                _withDirectives(_createElementVNode8(
                  "input",
                  {
                    "onUpdate:modelValue": _cache[64] || (_cache[64] = ($event) => newPlaylistName.value = $event),
                    type: "text",
                    class: "am-input",
                    placeholder: "\u8F93\u5165\u65B0\u6B4C\u5355\u540D\u79F0\u2026",
                    autofocus: ""
                  },
                  null,
                  512
                  /* NEED_PATCH */
                ), [
                  [_vModelText, newPlaylistName.value]
                ]),
                _createElementVNode8("label", _hoisted_169, [
                  _cache[141] || (_cache[141] = _createElementVNode8(
                    "div",
                    null,
                    [
                      _createElementVNode8("div", { class: "am-setting-title" }, "\u8BBE\u4E3A\u9690\u79C1\u6B4C\u5355"),
                      _createElementVNode8("div", { class: "am-setting-desc" }, "\u4EC5\u81EA\u5DF1\u53EF\u89C1")
                    ],
                    -1
                    /* CACHED */
                  )),
                  _createVNode4(UiSwitch_default, {
                    "model-value": newPlaylistPrivate.value,
                    onChange: _cache[65] || (_cache[65] = (v) => newPlaylistPrivate.value = v)
                  }, null, 8, ["model-value"])
                ])
              ],
              32
              /* NEED_HYDRATION */
            )
          ]),
          _: 1
          /* STABLE */
        }, 8, ["open"]),
        _createCommentVNode8(" Modal 4: Confirm Delete Owned Playlist "),
        _createVNode4(UiModal_default, {
          open: !!pendingDeletePlaylist.value,
          title: "\u5220\u9664\u81EA\u5EFA\u6B4C\u5355",
          description: `\u786E\u5B9A\u8981\u5728\u7F51\u6613\u4E91\u97F3\u4E50\u4E2D\u6C38\u4E45\u5220\u9664\u81EA\u5EFA\u6B4C\u5355\u300C${pendingDeletePlaylist.value?.name || ""}\u300D\u5417\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002`,
          "max-width": "400px",
          onClose: _cache[69] || (_cache[69] = ($event) => pendingDeletePlaylist.value = null)
        }, {
          footer: _withCtx3(() => [
            _createVNode4(UiButton_default, {
              variant: "ghost",
              size: "md",
              onClick: _cache[68] || (_cache[68] = ($event) => pendingDeletePlaylist.value = null)
            }, {
              default: _withCtx3(() => [..._cache[144] || (_cache[144] = [
                _createTextVNode(
                  "\u53D6\u6D88",
                  -1
                  /* CACHED */
                )
              ])]),
              _: 1
              /* STABLE */
            }),
            _createVNode4(UiButton_default, {
              variant: "destructive",
              size: "md",
              loading: busy.value,
              onClick: handleConfirmDelete
            }, {
              default: _withCtx3(() => [..._cache[145] || (_cache[145] = [
                _createTextVNode(
                  " \u786E\u8BA4\u5220\u9664 ",
                  -1
                  /* CACHED */
                )
              ])]),
              _: 1
              /* STABLE */
            }, 8, ["loading"])
          ]),
          _: 1
          /* STABLE */
        }, 8, ["open", "description"]),
        _createVNode4(UiContextMenu_default, {
          open: ctxMenu.value.open,
          x: ctxMenu.value.x,
          y: ctxMenu.value.y,
          header: ctxMenu.value.header,
          items: ctxMenu.value.items,
          onClose: closeCtxMenu,
          onSelect: handleCtxMenuSelect
        }, null, 8, ["open", "x", "y", "header", "items"])
      ], 40, _hoisted_19);
    };
  }
});
__ceru_component9.__scopeId = "data-v-7ba1c057aa84";
var MusicHubDrawer_default = __ceru_component9;
return function(bridge){const style=bridge.root.ownerDocument.createElement("style");style.textContent="/* <stdin> */\n.am-hub-sticky[data-v-7ba1c057aa84] {\n  position: sticky;\n  top: 0;\n  z-index: 20;\n  width: 100%;\n  max-width: 100%;\n  min-width: 0;\n  background: var(--am-header-glass);\n  backdrop-filter: blur(22px) saturate(180%);\n  -webkit-backdrop-filter: blur(22px) saturate(180%);\n  border-bottom: 1px solid var(--am-hairline);\n}\n.am-hub-sticky-inner[data-v-7ba1c057aa84] {\n  width: 100%;\n  max-width: 100%;\n  min-width: 0;\n  padding: 13px 2rem;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  flex-wrap: wrap;\n}\n@media (max-width: 780px) {\n  .am-hub-sticky-inner[data-v-7ba1c057aa84] {\n    padding: 12px 18px;\n  }\n}\n.am-profile-chip[data-v-7ba1c057aa84] {\n  display: flex;\n  align-items: center;\n  gap: 11px;\n  min-width: 0;\n}\n.am-profile-avatar[data-v-7ba1c057aa84] {\n  width: 40px;\n  height: 40px;\n  border-radius: 50%;\n  object-fit: cover;\n  flex-shrink: 0;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.16);\n}\n.am-profile-avatar.fallback[data-v-7ba1c057aa84] {\n  background: var(--am-accent-soft);\n  color: var(--am-accent);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.am-profile-meta[data-v-7ba1c057aa84] {\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n}\n.am-profile-name-row[data-v-7ba1c057aa84] {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n}\n.am-profile-name[data-v-7ba1c057aa84] {\n  font-size: 14.5px;\n  font-weight: 670;\n  letter-spacing: -0.01em;\n  color: var(--am-fg);\n}\n.am-profile-sub[data-v-7ba1c057aa84] {\n  font-size: 11.5px;\n  color: var(--am-fg-secondary);\n  margin-top: 1px;\n}\n.am-hub-nav-right[data-v-7ba1c057aa84] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n  min-width: 0;\n  max-width: 100%;\n}\n.am-live-radio-pill[data-v-7ba1c057aa84] {\n  height: 30px;\n  padding: 0 11px;\n  border-radius: 999px;\n  border: 1px solid var(--am-danger-soft);\n  background: var(--am-danger-soft);\n  color: var(--am-danger);\n  font: inherit;\n  font-size: 11.5px;\n  font-weight: 600;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  cursor: pointer;\n  transition: transform 140ms var(--am-spring);\n}\n.am-live-radio-pill[data-v-7ba1c057aa84]:hover {\n  transform: scale(1.02);\n}\n.am-tab-body[data-v-7ba1c057aa84] {\n  padding-top: 18px;\n  min-width: 0;\n  max-width: 100%;\n  contain: inline-size;\n  overflow-x: clip;\n}\n.am-library-toolbar[data-v-7ba1c057aa84] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 14px;\n  margin-bottom: 20px;\n  flex-wrap: wrap;\n}\n.am-filter-pills[data-v-7ba1c057aa84] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex-wrap: wrap;\n}\n.am-pill[data-v-7ba1c057aa84] {\n  height: 30px;\n  padding: 0 13px;\n  border-radius: 999px;\n  border: 1px solid transparent;\n  background: transparent;\n  color: var(--am-fg-secondary);\n  font: inherit;\n  font-size: 12.5px;\n  font-weight: 560;\n  display: inline-flex;\n  align-items: center;\n  cursor: pointer;\n  transition: background-color 160ms var(--am-spring), color 160ms ease;\n}\n.am-pill[data-v-7ba1c057aa84]:hover {\n  background: var(--am-surface-hover);\n  color: var(--am-fg);\n}\n.am-pill.active[data-v-7ba1c057aa84] {\n  background: var(--am-muted-surface);\n  color: var(--am-fg);\n  font-weight: 630;\n}\n.am-pill-count[data-v-7ba1c057aa84] {\n  margin-left: 5px;\n  font-size: 11px;\n  color: var(--am-fg-muted);\n}\n.am-autosync-dot[data-v-7ba1c057aa84] {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: #10b981;\n  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.16);\n  margin-left: 4px;\n}\n.am-library-actions[data-v-7ba1c057aa84] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.am-cloud-card[data-v-7ba1c057aa84] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 18px;\n  padding: 18px 20px;\n  border-radius: 18px;\n  border: 1px solid var(--am-border);\n  background: var(--am-surface);\n  flex-wrap: wrap;\n}\n.am-cloud-info[data-v-7ba1c057aa84] {\n  flex: 1 1 200px;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.am-cloud-title-row[data-v-7ba1c057aa84] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 15px;\n  color: var(--am-fg);\n}\n.am-accent-ico[data-v-7ba1c057aa84] {\n  color: var(--am-accent);\n}\n.am-cloud-quota-text[data-v-7ba1c057aa84] {\n  font-size: 12px;\n  color: var(--am-fg-secondary);\n}\n.am-cloud-bar[data-v-7ba1c057aa84],\n.am-level-bar[data-v-7ba1c057aa84] {\n  width: 100%;\n  max-width: 340px;\n  height: 6px;\n  border-radius: 999px;\n  background: var(--am-muted-surface);\n  overflow: hidden;\n}\n.am-cloud-bar-fill[data-v-7ba1c057aa84],\n.am-level-bar-fill[data-v-7ba1c057aa84] {\n  height: 100%;\n  border-radius: 999px;\n  background: var(--am-accent);\n  transition: width 320ms var(--am-spring);\n}\n.am-cloud-actions[data-v-7ba1c057aa84] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n.am-inline-filter-row[data-v-7ba1c057aa84] {\n  margin-top: 16px;\n  display: flex;\n  justify-content: flex-end;\n}\n.am-load-more-row[data-v-7ba1c057aa84] {\n  margin-top: 16px;\n  min-height: 36px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.am-infinite-status[data-v-7ba1c057aa84] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 6px 14px;\n  border-radius: 999px;\n  font-size: 12.5px;\n  color: var(--am-fg-secondary);\n  background: var(--am-surface);\n  border: 1px solid var(--am-border);\n}\n.am-infinite-hint[data-v-7ba1c057aa84] {\n  appearance: none;\n  border: none;\n  background: transparent;\n  padding: 6px 14px;\n  border-radius: 999px;\n  font: inherit;\n  font-size: 12px;\n  color: var(--am-fg-muted);\n  cursor: pointer;\n  transition: color 160ms var(--am-spring), background-color 160ms var(--am-spring);\n}\n.am-infinite-hint[data-v-7ba1c057aa84]:hover {\n  color: var(--am-fg-secondary);\n  background: var(--am-surface);\n}\n.am-empty-box[data-v-7ba1c057aa84] {\n  margin-top: 24px;\n  padding: 48px 24px;\n  border-radius: 18px;\n  border: 1px dashed var(--am-border-strong);\n  background: var(--am-surface);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  gap: 10px;\n  color: var(--am-fg-secondary);\n}\n.am-empty-box h3[data-v-7ba1c057aa84] {\n  margin: 4px 0 0;\n  font-size: 16.5px;\n  font-weight: 670;\n  color: var(--am-fg);\n}\n.am-empty-box p[data-v-7ba1c057aa84] {\n  margin: 0;\n  max-width: 460px;\n  font-size: 13px;\n  line-height: 1.55;\n}\n.am-empty-inline[data-v-7ba1c057aa84] {\n  padding: 28px 16px;\n  text-align: center;\n  font-size: 13px;\n  color: var(--am-fg-muted);\n}\n.am-replay-hero-grid[data-v-7ba1c057aa84] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 14px;\n  min-width: 0;\n  max-width: 100%;\n}\n@media (max-width: 720px) {\n  .am-replay-hero-grid[data-v-7ba1c057aa84] {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n.am-replay-card[data-v-7ba1c057aa84] {\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  gap: 8px;\n  min-width: 0;\n  overflow: hidden;\n  padding: 18px 20px;\n  border-radius: 18px;\n  border: 1px solid var(--am-border);\n  background: var(--am-surface);\n}\n.am-replay-card.primary[data-v-7ba1c057aa84] {\n  background:\n    radial-gradient(\n      circle at top right,\n      color-mix(in srgb, var(--am-accent) 18%, transparent),\n      transparent 65%),\n    var(--am-surface);\n}\n.am-replay-card-top[data-v-7ba1c057aa84] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  min-width: 0;\n  color: var(--am-fg-secondary);\n}\n.am-replay-eyebrow[data-v-7ba1c057aa84] {\n  font-size: 10.5px;\n  font-weight: 700;\n  letter-spacing: 0.07em;\n  color: var(--am-fg-muted);\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.am-replay-big-value[data-v-7ba1c057aa84] {\n  font-size: 28px;\n  font-weight: 800;\n  letter-spacing: -0.03em;\n  color: var(--am-fg);\n  line-height: 1.15;\n}\n.am-replay-big-value.artist-name[data-v-7ba1c057aa84] {\n  font-size: 20px;\n  max-width: 100%;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.am-replay-unit[data-v-7ba1c057aa84] {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--am-fg-secondary);\n  margin-left: 3px;\n}\n.am-replay-sub[data-v-7ba1c057aa84] {\n  font-size: 12px;\n  color: var(--am-fg-secondary);\n  overflow-wrap: anywhere;\n}\n.am-replay-artist-row[data-v-7ba1c057aa84] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-width: 0;\n}\n.am-replay-artist-avatar[data-v-7ba1c057aa84] {\n  width: 48px;\n  height: 48px;\n  border-radius: 50%;\n  object-fit: cover;\n  flex-shrink: 0;\n  box-shadow: var(--am-cover-shadow);\n}\n.am-replay-artist-text[data-v-7ba1c057aa84] {\n  min-width: 0;\n  flex: 1;\n}\n.am-scrobble-strip[data-v-7ba1c057aa84] {\n  margin-top: 14px;\n  padding: 11px 16px;\n  border-radius: 14px;\n  border: 1px solid var(--am-border);\n  background: var(--am-surface);\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  flex-wrap: wrap;\n  min-width: 0;\n  max-width: 100%;\n  font-size: 12.2px;\n  color: var(--am-fg-secondary);\n}\n.am-scrobble-left[data-v-7ba1c057aa84] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex: 1 1 240px;\n  min-width: 0;\n  overflow-wrap: anywhere;\n}\n.am-scrobble-dot[data-v-7ba1c057aa84] {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  background: var(--am-fg-muted);\n  flex-shrink: 0;\n}\n.am-scrobble-dot.on[data-v-7ba1c057aa84] {\n  background: #10b981;\n  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.16);\n}\n.am-scrobble-actions[data-v-7ba1c057aa84] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-shrink: 0;\n  flex-wrap: wrap;\n}\n.am-replay-chart-card[data-v-7ba1c057aa84] {\n  margin-top: 16px;\n  padding: 18px 20px;\n  border-radius: 18px;\n  border: 1px solid var(--am-border);\n  background: var(--am-surface);\n  min-width: 0;\n  max-width: 100%;\n  overflow: hidden;\n}\n.am-replay-chart-head[data-v-7ba1c057aa84] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 14px;\n}\n.am-replay-chart-title[data-v-7ba1c057aa84] {\n  font-size: 14px;\n  font-weight: 680;\n  color: var(--am-fg);\n}\n.am-replay-chart-unit[data-v-7ba1c057aa84] {\n  font-size: 11.5px;\n  color: var(--am-fg-muted);\n  flex-shrink: 0;\n}\n.am-replay-bars[data-v-7ba1c057aa84] {\n  display: grid;\n  grid-auto-flow: column;\n  grid-auto-columns: minmax(0, 1fr);\n  align-items: end;\n  gap: 10px;\n  height: 124px;\n  min-width: 0;\n  overflow: hidden;\n}\n.am-replay-bar-col[data-v-7ba1c057aa84] {\n  min-width: 0;\n  height: 100%;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 6px;\n}\n.am-replay-bar-num[data-v-7ba1c057aa84] {\n  font-size: 10.5px;\n  font-weight: 620;\n  color: var(--am-fg-muted);\n}\n.am-replay-bar-track[data-v-7ba1c057aa84] {\n  width: 100%;\n  max-width: 28px;\n  flex: 1;\n  border-radius: 8px;\n  background: var(--am-muted-surface);\n  display: flex;\n  align-items: flex-end;\n  overflow: hidden;\n}\n.am-replay-bar-fill[data-v-7ba1c057aa84] {\n  width: 100%;\n  border-radius: 8px;\n  background:\n    linear-gradient(\n      180deg,\n      var(--am-accent) 0%,\n      color-mix(in srgb, var(--am-accent) 68%, #000) 100%);\n  transition: height 320ms var(--am-spring);\n}\n.am-replay-bar-label[data-v-7ba1c057aa84] {\n  width: 100%;\n  max-width: 100%;\n  font-size: 10.5px;\n  color: var(--am-fg-secondary);\n  text-align: center;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.am-report-list-toolbar[data-v-7ba1c057aa84] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  flex-wrap: wrap;\n  min-width: 0;\n  max-width: 100%;\n}\n.am-spotlight-header[data-v-7ba1c057aa84] {\n  display: flex;\n  align-items: center;\n  margin-bottom: 18px;\n}\n.am-spotlight-capsule[data-v-7ba1c057aa84] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  width: 100%;\n  max-width: 520px;\n  height: 40px;\n  padding: 0 6px 0 13px;\n  border-radius: 12px;\n  border: 1px solid var(--am-border);\n  background: var(--am-input-bg);\n  transition:\n    background-color 180ms var(--am-spring),\n    border-color 180ms var(--am-spring),\n    box-shadow 180ms var(--am-spring);\n}\n.am-spotlight-capsule[data-v-7ba1c057aa84]:focus-within {\n  background: var(--am-input-focus-bg);\n  border-color: var(--am-accent);\n  box-shadow: 0 0 0 3px var(--am-accent-soft);\n}\n.am-spotlight-icon[data-v-7ba1c057aa84] {\n  color: var(--am-fg-muted);\n  flex-shrink: 0;\n}\n.am-spotlight-input[data-v-7ba1c057aa84] {\n  flex: 1;\n  min-width: 0;\n  height: 100%;\n  border: 0;\n  background: transparent;\n  color: var(--am-fg);\n  font: inherit;\n  font-size: 13.2px;\n  padding: 0 10px;\n  outline: none;\n}\n.am-spotlight-input[data-v-7ba1c057aa84]::placeholder {\n  color: var(--am-fg-muted);\n}\n.am-spotlight-clear[data-v-7ba1c057aa84] {\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  border: 0;\n  background: transparent;\n  color: var(--am-fg-muted);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  margin-right: 4px;\n}\n.am-spotlight-clear[data-v-7ba1c057aa84]:hover {\n  background: var(--am-surface-hover);\n  color: var(--am-fg);\n}\n.am-spotlight-submit[data-v-7ba1c057aa84] {\n  height: 28px;\n  padding: 0 12px;\n  border-radius: 8px;\n  border: 0;\n  background: var(--am-accent);\n  color: var(--am-accent-fg);\n  font: inherit;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  flex-shrink: 0;\n  transition: opacity 150ms ease, transform 130ms var(--am-spring);\n}\n.am-spotlight-submit[data-v-7ba1c057aa84]:disabled {\n  opacity: 0.35;\n  cursor: default;\n}\n.am-search-summary-bar[data-v-7ba1c057aa84] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}\n.am-text-btn[data-v-7ba1c057aa84] {\n  border: 0;\n  background: transparent;\n  color: var(--am-accent);\n  font: inherit;\n  font-size: 12.5px;\n  font-weight: 600;\n  cursor: pointer;\n  padding: 4px 6px;\n  border-radius: 6px;\n}\n.am-text-btn[data-v-7ba1c057aa84]:hover {\n  background: var(--am-accent-soft);\n}\n.am-nowplaying-card[data-v-7ba1c057aa84] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  padding: 14px 18px;\n  border-radius: 16px;\n  border: 1px solid var(--am-border);\n  background: var(--am-surface);\n  flex-wrap: wrap;\n}\n.am-nowplaying-left[data-v-7ba1c057aa84] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  min-width: 0;\n}\n.am-nowplaying-art[data-v-7ba1c057aa84] {\n  width: 54px;\n  height: 54px;\n  border-radius: 11px;\n  object-fit: cover;\n  flex-shrink: 0;\n  box-shadow: var(--am-cover-shadow);\n}\n.am-nowplaying-art.fallback[data-v-7ba1c057aa84] {\n  background: var(--am-accent-soft);\n  color: var(--am-accent);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.am-nowplaying-meta[data-v-7ba1c057aa84] {\n  min-width: 0;\n}\n.am-nowplaying-eyebrow[data-v-7ba1c057aa84] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 11px;\n  font-weight: 650;\n  color: var(--am-accent);\n}\n.am-nowplaying-title[data-v-7ba1c057aa84] {\n  margin-top: 2px;\n  font-size: 15px;\n  font-weight: 680;\n  color: var(--am-fg);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.am-nowplaying-sub[data-v-7ba1c057aa84] {\n  margin-top: 1px;\n  font-size: 12.2px;\n  color: var(--am-fg-secondary);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.am-nowplaying-actions[data-v-7ba1c057aa84] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.am-detail-page[data-v-7ba1c057aa84] {\n  display: flex;\n  flex-direction: column;\n}\n.am-breadcrumb-bar[data-v-7ba1c057aa84] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 14px;\n}\n.am-back-pill[data-v-7ba1c057aa84] {\n  height: 32px;\n  padding: 0 12px 0 9px;\n  border-radius: 999px;\n  border: 1px solid var(--am-border);\n  background: var(--am-surface);\n  color: var(--am-fg);\n  font: inherit;\n  font-size: 12.5px;\n  font-weight: 600;\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  cursor: pointer;\n  transition:\n    background-color 160ms ease,\n    border-color 160ms ease,\n    transform 130ms var(--am-spring);\n}\n.am-back-pill[data-v-7ba1c057aa84]:hover {\n  background: var(--am-surface-hover);\n  border-color: var(--am-border-strong);\n}\n.am-back-pill[data-v-7ba1c057aa84]:active {\n  transform: scale(0.97);\n}\n.am-editorial-hero[data-v-7ba1c057aa84] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 26px;\n  padding: 22px 24px;\n  border-radius: 20px;\n  overflow: hidden;\n  background: var(--am-surface);\n  border: 1px solid var(--am-hairline);\n}\n.am-editorial-glow[data-v-7ba1c057aa84] {\n  position: absolute;\n  inset: -30%;\n  background-size: cover;\n  background-position: center;\n  filter: blur(56px) saturate(170%);\n  opacity: 0.2;\n  pointer-events: none;\n  z-index: 0;\n}\n@media (max-width: 640px) {\n  .am-editorial-hero[data-v-7ba1c057aa84] {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 18px;\n  }\n}\n.am-editorial-art[data-v-7ba1c057aa84] {\n  position: relative;\n  z-index: 1;\n  width: 148px;\n  height: 148px;\n  object-fit: cover;\n  flex-shrink: 0;\n  box-shadow: var(--am-cover-shadow-hover);\n}\n.am-editorial-art.artist[data-v-7ba1c057aa84] {\n  border-radius: 50%;\n}\n.am-editorial-art.album[data-v-7ba1c057aa84] {\n  border-radius: 16px;\n}\n.am-editorial-art.fallback[data-v-7ba1c057aa84] {\n  background: var(--am-muted-surface);\n  color: var(--am-fg-muted);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.am-editorial-art.fallback.favorite-hero[data-v-7ba1c057aa84] {\n  background:\n    linear-gradient(\n      140deg,\n      #f43f5e 0%,\n      #e11d48 52%,\n      #9f1239 100%);\n  color: #ffffff;\n}\n.am-editorial-copy[data-v-7ba1c057aa84] {\n  position: relative;\n  z-index: 1;\n  flex: 1;\n  min-width: 0;\n}\n.am-editorial-eyebrow[data-v-7ba1c057aa84] {\n  font-size: 11px;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  color: var(--am-accent);\n}\n.am-editorial-title[data-v-7ba1c057aa84] {\n  margin: 5px 0 7px;\n  font-size: 28px;\n  font-weight: 780;\n  letter-spacing: -0.028em;\n  color: var(--am-fg);\n  line-height: 1.18;\n}\n.am-editorial-meta[data-v-7ba1c057aa84] {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 4px;\n  font-size: 13px;\n  font-weight: 520;\n  color: var(--am-fg-secondary);\n}\n.am-author-link[data-v-7ba1c057aa84] {\n  border: 0;\n  padding: 0;\n  background: transparent;\n  color: var(--am-accent);\n  font: inherit;\n  font-weight: 620;\n  cursor: pointer;\n}\n.am-author-link[data-v-7ba1c057aa84]:hover {\n  text-decoration: underline;\n}\n.am-editorial-bio[data-v-7ba1c057aa84] {\n  margin: 10px 0 0;\n  max-width: 780px;\n  font-size: 12.6px;\n  line-height: 1.58;\n  color: var(--am-fg-secondary);\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n  cursor: pointer;\n}\n.am-editorial-bio.expanded[data-v-7ba1c057aa84] {\n  display: block;\n  -webkit-line-clamp: unset;\n}\n.am-editorial-actions[data-v-7ba1c057aa84] {\n  margin-top: 16px;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n.am-album-tracklist[data-v-7ba1c057aa84] {\n  margin-top: 18px;\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  max-width: 100%;\n}\n.am-artist-grid[data-v-7ba1c057aa84] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(128px, 1fr));\n  gap: 18px 14px;\n}\n.am-artist-circle-card[data-v-7ba1c057aa84] {\n  border: 0;\n  background: transparent;\n  padding: 10px 8px;\n  border-radius: 16px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  cursor: pointer;\n  color: var(--am-fg);\n  font: inherit;\n  transition: background-color 180ms var(--am-spring), transform 200ms var(--am-spring);\n}\n.am-artist-circle-card[data-v-7ba1c057aa84]:hover {\n  background: var(--am-surface-hover);\n  transform: translateY(-2px);\n}\n.am-artist-circle-card img[data-v-7ba1c057aa84],\n.am-artist-circle-fallback[data-v-7ba1c057aa84] {\n  width: 98px;\n  height: 98px;\n  border-radius: 50%;\n  object-fit: cover;\n  box-shadow: var(--am-cover-shadow);\n  margin-bottom: 10px;\n  transition: transform 240ms var(--am-spring);\n}\n.am-artist-circle-fallback[data-v-7ba1c057aa84] {\n  background: var(--am-muted-surface);\n  color: var(--am-fg-muted);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.am-artist-circle-card:hover img[data-v-7ba1c057aa84] {\n  transform: scale(1.045);\n}\n.am-artist-cname[data-v-7ba1c057aa84] {\n  font-size: 13.5px;\n  font-weight: 620;\n}\n.am-artist-csub[data-v-7ba1c057aa84] {\n  margin-top: 2px;\n  font-size: 11.5px;\n  color: var(--am-fg-secondary);\n}\n.am-settings-panel[data-v-7ba1c057aa84] {\n  max-width: 780px;\n  border-radius: 16px;\n  border: 1px solid var(--am-border);\n  background: var(--am-surface);\n  padding: 4px 20px;\n}\n.am-setting-row[data-v-7ba1c057aa84] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 20px;\n  padding: 16px 2px;\n  border-bottom: 1px solid var(--am-hairline);\n}\n.am-setting-row.last[data-v-7ba1c057aa84] {\n  border-bottom: 0;\n}\n.am-setting-title[data-v-7ba1c057aa84] {\n  font-size: 13.5px;\n  font-weight: 590;\n  color: var(--am-fg);\n}\n.am-setting-desc[data-v-7ba1c057aa84] {\n  margin-top: 3px;\n  font-size: 12px;\n  line-height: 1.45;\n  color: var(--am-fg-secondary);\n}\n.am-hub-disclaimer[data-v-7ba1c057aa84] {\n  max-width: 780px;\n  margin-top: 14px;\n  padding: 14px 18px;\n  border-radius: 14px;\n  border: 1px solid var(--am-border);\n  background: var(--am-muted-surface);\n}\n.am-hub-disclaimer-title[data-v-7ba1c057aa84] {\n  font-size: 12.5px;\n  font-weight: 620;\n  color: var(--am-fg-secondary);\n  margin-bottom: 5px;\n}\n.am-hub-disclaimer-intro[data-v-7ba1c057aa84] {\n  margin: 0;\n  font-size: 11.8px;\n  line-height: 1.55;\n  color: var(--am-fg-muted);\n}\n.am-hub-disclaimer-list[data-v-7ba1c057aa84] {\n  margin: 6px 0 0;\n  padding-left: 16px;\n  font-size: 11.8px;\n  line-height: 1.55;\n  color: var(--am-fg-muted);\n}\n.am-hub-disclaimer-list li + li[data-v-7ba1c057aa84] {\n  margin-top: 2px;\n}\n.am-modal-option-row[data-v-7ba1c057aa84] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  padding: 12px 14px;\n  border-radius: 12px;\n  background: var(--am-muted-surface);\n  cursor: pointer;\n}\n.am-push-studio[data-v-7ba1c057aa84] {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);\n  gap: 12px;\n  align-items: stretch;\n}\n@media (max-width: 580px) {\n  .am-push-studio[data-v-7ba1c057aa84] {\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .am-push-arrow[data-v-7ba1c057aa84] {\n    display: none;\n  }\n}\n.am-push-col[data-v-7ba1c057aa84] {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n.am-push-col-title[data-v-7ba1c057aa84] {\n  font-size: 12px;\n  font-weight: 620;\n  color: var(--am-fg-secondary);\n  margin-bottom: 8px;\n}\n.am-push-arrow[data-v-7ba1c057aa84] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--am-fg-muted);\n  padding-top: 24px;\n}\n.am-pick-list[data-v-7ba1c057aa84] {\n  height: 220px;\n  overflow-y: auto;\n  border-radius: 11px;\n  border: 1px solid var(--am-border);\n  background: var(--am-muted-surface);\n  padding: 4px;\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n}\n.am-pick-item[data-v-7ba1c057aa84] {\n  width: 100%;\n  border: 0;\n  border-radius: 8px;\n  padding: 8px 10px;\n  background: transparent;\n  color: var(--am-fg);\n  font: inherit;\n  text-align: left;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  cursor: pointer;\n  transition: background-color 140ms ease;\n}\n.am-pick-item[data-v-7ba1c057aa84]:hover {\n  background: var(--am-surface-hover);\n}\n.am-pick-item.selected[data-v-7ba1c057aa84] {\n  background: var(--am-accent-soft);\n}\n.am-pick-main[data-v-7ba1c057aa84] {\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n}\n.am-pick-name[data-v-7ba1c057aa84] {\n  font-size: 12.8px;\n  font-weight: 600;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.am-pick-sub[data-v-7ba1c057aa84] {\n  font-size: 11px;\n  color: var(--am-fg-secondary);\n}\n.am-pick-check[data-v-7ba1c057aa84] {\n  color: var(--am-accent);\n  flex-shrink: 0;\n}\n.am-pick-empty[data-v-7ba1c057aa84] {\n  padding: 28px 12px;\n  text-align: center;\n  font-size: 12px;\n  color: var(--am-fg-muted);\n}\n\n/* <stdin> */\n.ui-modal-backdrop[data-v-5d844ec0461e] {\n  position: fixed;\n  inset: 0;\n  z-index: 60;\n  background: var(--am-backdrop);\n  backdrop-filter: blur(10px);\n  -webkit-backdrop-filter: blur(10px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 20px;\n}\n.ui-modal-panel[data-v-5d844ec0461e] {\n  width: 100%;\n  max-width: 520px;\n  max-height: 85vh;\n  display: flex;\n  flex-direction: column;\n  border-radius: 16px;\n  background: var(--am-surface-solid);\n  border: 1px solid var(--am-border-strong);\n  box-shadow: var(--am-modal-shadow);\n  overflow: hidden;\n}\n.ui-modal-head[data-v-5d844ec0461e] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 18px 20px 12px;\n}\n.ui-modal-title[data-v-5d844ec0461e] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 680;\n  letter-spacing: -0.015em;\n  color: var(--am-fg);\n}\n.ui-modal-desc[data-v-5d844ec0461e] {\n  margin: 4px 0 0;\n  font-size: 12.5px;\n  color: var(--am-fg-secondary);\n  line-height: 1.45;\n}\n.ui-modal-close[data-v-5d844ec0461e] {\n  width: 28px;\n  height: 28px;\n  border-radius: 8px;\n  border: 0;\n  background: transparent;\n  color: var(--am-fg-secondary);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: background-color 150ms ease, color 150ms ease;\n}\n.ui-modal-close[data-v-5d844ec0461e]:hover {\n  background: var(--am-surface-hover);\n  color: var(--am-fg);\n}\n.ui-modal-body[data-v-5d844ec0461e] {\n  padding: 4px 20px 18px;\n  overflow-y: auto;\n}\n.ui-modal-foot[data-v-5d844ec0461e] {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 8px;\n  padding: 12px 20px 16px;\n  border-top: 1px solid var(--am-hairline);\n}\n.ui-modal-anim-enter-active[data-v-5d844ec0461e],\n.ui-modal-anim-leave-active[data-v-5d844ec0461e] {\n  transition: opacity 200ms var(--am-spring);\n}\n.ui-modal-anim-enter-active .ui-modal-panel[data-v-5d844ec0461e],\n.ui-modal-anim-leave-active .ui-modal-panel[data-v-5d844ec0461e] {\n  transition: transform 220ms var(--am-spring), opacity 200ms var(--am-spring);\n}\n.ui-modal-anim-enter-from[data-v-5d844ec0461e],\n.ui-modal-anim-leave-to[data-v-5d844ec0461e] {\n  opacity: 0;\n}\n.ui-modal-anim-enter-from .ui-modal-panel[data-v-5d844ec0461e],\n.ui-modal-anim-leave-to .ui-modal-panel[data-v-5d844ec0461e] {\n  transform: scale(0.955) translateY(6px);\n  opacity: 0;\n}\n\n/* <stdin> */\n.am-skel-list[data-v-b78882ef1743] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.am-skel-row[data-v-b78882ef1743] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 7px 10px;\n  border-radius: 10px;\n  min-width: 0;\n}\n.am-skel-thumb[data-v-b78882ef1743] {\n  width: 44px;\n  height: 44px;\n  border-radius: 8px;\n  flex-shrink: 0;\n}\n.am-skel-num[data-v-b78882ef1743] {\n  width: 26px;\n  height: 14px;\n  border-radius: 4px;\n  flex-shrink: 0;\n}\n.am-skel-body[data-v-b78882ef1743] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 7px;\n}\n.am-skel-line[data-v-b78882ef1743] {\n  border-radius: 5px;\n}\n.am-skel-line.title[data-v-b78882ef1743] {\n  height: 13px;\n}\n.am-skel-line.sub[data-v-b78882ef1743] {\n  height: 10px;\n}\n.am-skel-time[data-v-b78882ef1743] {\n  width: 34px;\n  height: 11px;\n  border-radius: 4px;\n  flex-shrink: 0;\n}\n.am-shimmer[data-v-b78882ef1743] {\n  background: var(--am-muted-surface);\n  animation: amSkelPulse-b78882ef1743 1.35s ease-in-out infinite;\n}\n@keyframes amSkelPulse-b78882ef1743 {\n  0%, 100% {\n    opacity: 0.45;\n  }\n  50% {\n    opacity: 0.88;\n  }\n}\n\n/* <stdin> */\n.ui-btn[data-v-7242a05de009] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  border-radius: 9px;\n  border: 1px solid transparent;\n  font: inherit;\n  font-size: 12.5px;\n  font-weight: 560;\n  line-height: 1;\n  white-space: nowrap;\n  cursor: pointer;\n  user-select: none;\n  outline: none;\n  transition:\n    background-color 170ms var(--am-spring),\n    border-color 170ms var(--am-spring),\n    color 170ms var(--am-spring),\n    transform 130ms var(--am-spring),\n    box-shadow 170ms var(--am-spring),\n    opacity 150ms ease;\n}\n.ui-btn[data-v-7242a05de009]:active:not(:disabled) {\n  transform: scale(0.965);\n}\n.ui-btn[data-v-7242a05de009]:focus-visible {\n  box-shadow: 0 0 0 3px var(--am-accent-ring);\n}\n.ui-btn[data-v-7242a05de009]:disabled {\n  opacity: 0.46;\n  cursor: not-allowed;\n}\n.ui-btn.sm[data-v-7242a05de009] {\n  height: 30px;\n  padding: 0 11px;\n  font-size: 12px;\n  border-radius: 8px;\n}\n.ui-btn.md[data-v-7242a05de009] {\n  height: 34px;\n  padding: 0 14px;\n}\n.ui-btn.lg[data-v-7242a05de009] {\n  height: 40px;\n  padding: 0 18px;\n  font-size: 13.5px;\n  border-radius: 10px;\n}\n.ui-btn.icon[data-v-7242a05de009] {\n  width: 32px;\n  height: 32px;\n  padding: 0;\n  border-radius: 8px;\n}\n.ui-btn.pill[data-v-7242a05de009] {\n  border-radius: 999px;\n}\n.ui-btn.primary[data-v-7242a05de009] {\n  background: var(--am-accent);\n  color: var(--am-accent-fg);\n  box-shadow: 0 2px 8px color-mix(in srgb, var(--am-accent) 28%, transparent);\n}\n.ui-btn.primary[data-v-7242a05de009]:hover:not(:disabled) {\n  filter: brightness(1.06);\n}\n.ui-btn.secondary[data-v-7242a05de009] {\n  background: var(--am-muted-surface);\n  color: var(--am-fg);\n}\n.ui-btn.secondary[data-v-7242a05de009]:hover:not(:disabled) {\n  background: var(--am-surface-active);\n}\n.ui-btn.outline[data-v-7242a05de009] {\n  background: transparent;\n  border-color: var(--am-border-strong);\n  color: var(--am-fg);\n}\n.ui-btn.outline[data-v-7242a05de009]:hover:not(:disabled) {\n  background: var(--am-surface-hover);\n}\n.ui-btn.ghost[data-v-7242a05de009] {\n  background: transparent;\n  color: var(--am-fg-secondary);\n}\n.ui-btn.ghost[data-v-7242a05de009]:hover:not(:disabled) {\n  background: var(--am-surface-hover);\n  color: var(--am-fg);\n}\n.ui-btn.glass[data-v-7242a05de009] {\n  background: rgba(255, 255, 255, 0.16);\n  backdrop-filter: blur(16px) saturate(160%);\n  -webkit-backdrop-filter: blur(16px) saturate(160%);\n  border-color: rgba(255, 255, 255, 0.18);\n  color: #ffffff;\n}\n.ui-btn.glass[data-v-7242a05de009]:hover:not(:disabled) {\n  background: rgba(255, 255, 255, 0.25);\n}\n.ui-btn.destructive[data-v-7242a05de009] {\n  background: var(--am-danger-soft);\n  color: var(--am-danger);\n}\n.ui-btn.destructive[data-v-7242a05de009]:hover:not(:disabled) {\n  filter: brightness(1.08);\n}\n\n/* <stdin> */\n.ui-tabs[data-v-3eabeb6bdc65] {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  padding: 3px;\n  border-radius: 10px;\n  background: var(--am-tab-track);\n  user-select: none;\n  max-width: 100%;\n}\n.ui-tabs.block[data-v-3eabeb6bdc65] {\n  display: flex;\n  width: 100%;\n}\n.ui-tabs.sm[data-v-3eabeb6bdc65] {\n  padding: 2.5px;\n  border-radius: 8px;\n}\n.ui-tabs-thumb[data-v-3eabeb6bdc65] {\n  position: absolute;\n  top: 3px;\n  bottom: 3px;\n  left: 0;\n  border-radius: 7.5px;\n  background: var(--am-tab-thumb);\n  box-shadow: var(--am-tab-thumb-shadow);\n  pointer-events: none;\n  z-index: 0;\n}\n.ui-tabs.sm .ui-tabs-thumb[data-v-3eabeb6bdc65] {\n  top: 2.5px;\n  bottom: 2.5px;\n  border-radius: 6px;\n}\n.ui-tabs-thumb.animated[data-v-3eabeb6bdc65] {\n  transition: transform 240ms var(--am-spring), width 240ms var(--am-spring);\n}\n.ui-tabs-btn[data-v-3eabeb6bdc65] {\n  position: relative;\n  z-index: 1;\n  border: 0;\n  background: transparent;\n  color: var(--am-fg-secondary);\n  height: 28px;\n  padding: 0 13px;\n  border-radius: 7.5px;\n  font: inherit;\n  font-size: 12.5px;\n  font-weight: 550;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  white-space: nowrap;\n  transition: color 160ms ease;\n}\n.ui-tabs.block .ui-tabs-btn[data-v-3eabeb6bdc65] {\n  flex: 1 1 0;\n  height: 30px;\n}\n.ui-tabs.sm .ui-tabs-btn[data-v-3eabeb6bdc65] {\n  height: 25px;\n  padding: 0 10px;\n  font-size: 12px;\n}\n.ui-tabs-btn[data-v-3eabeb6bdc65]:hover {\n  color: var(--am-fg);\n}\n.ui-tabs-btn.active[data-v-3eabeb6bdc65] {\n  color: var(--am-tab-active-fg, var(--am-fg));\n  font-weight: 600;\n}\n.ui-tabs-badge[data-v-3eabeb6bdc65] {\n  font-size: 10.5px;\n  font-weight: 600;\n  padding: 1px 5px;\n  border-radius: 999px;\n  background: var(--am-muted-surface);\n  color: var(--am-fg-secondary);\n  font-variant-numeric: tabular-nums;\n}\n\n/* <stdin> */\n.ui-switch[data-v-6713ac5446b4] {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  width: 40px;\n  height: 23px;\n  padding: 2px;\n  border-radius: 999px;\n  border: 1px solid var(--am-border);\n  background: var(--am-muted-surface);\n  cursor: pointer;\n  flex-shrink: 0;\n  outline: none;\n  transition: background-color 200ms var(--am-spring), border-color 200ms var(--am-spring);\n}\n.ui-switch[data-v-6713ac5446b4]:focus-visible {\n  box-shadow: 0 0 0 3px var(--am-accent-ring);\n}\n.ui-switch.checked[data-v-6713ac5446b4] {\n  background: var(--am-accent);\n  border-color: var(--am-accent);\n}\n.ui-switch[data-v-6713ac5446b4]:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n.ui-switch-thumb[data-v-6713ac5446b4] {\n  width: 17px;\n  height: 17px;\n  border-radius: 50%;\n  background: #ffffff;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.28);\n  transform: translate3d(0, 0, 0);\n  transition: transform 220ms var(--am-spring);\n}\n.ui-switch.checked .ui-switch-thumb[data-v-6713ac5446b4] {\n  transform: translate3d(17px, 0, 0);\n}\n\n/* <stdin> */\n:host {\n  display: block;\n  width: 100%;\n  max-width: 100%;\n  min-width: 0;\n  height: 100%;\n  min-height: 0;\n  contain: inline-size;\n  overflow-x: clip;\n  font-family:\n    -apple-system,\n    BlinkMacSystemFont,\n    \"SF Pro Display\",\n    \"SF Pro Text\",\n    \"PingFang SC\",\n    \"Hiragino Sans GB\",\n    \"Microsoft YaHei UI\",\n    system-ui,\n    sans-serif;\n  -webkit-font-smoothing: antialiased;\n  -moz-osx-font-smoothing: grayscale;\n  text-rendering: optimizeLegibility;\n  --am-accent: #ec4141;\n  --am-accent-fg: #ffffff;\n  --am-accent-soft: color-mix(in srgb, var(--am-accent) 13%, transparent);\n  --am-accent-ring: color-mix(in srgb, var(--am-accent) 32%, transparent);\n  --am-bg: transparent;\n  --am-fg: var(--td-text-color-primary, #09090b);\n  --am-fg-secondary: var(--td-text-color-secondary, #52525b);\n  --am-fg-muted: var(--td-text-color-placeholder, #71717a);\n  --am-surface: rgba(255, 255, 255, 0.76);\n  --am-surface-solid: var(--td-bg-color-container, #ffffff);\n  --am-surface-hover: rgba(0, 0, 0, 0.042);\n  --am-surface-active: rgba(0, 0, 0, 0.068);\n  --am-muted-surface: rgba(0, 0, 0, 0.045);\n  --am-header-glass: rgba(250, 250, 250, 0.78);\n  --am-border: rgba(0, 0, 0, 0.075);\n  --am-border-strong: rgba(0, 0, 0, 0.13);\n  --am-hairline: rgba(0, 0, 0, 0.055);\n  --am-input-bg: rgba(0, 0, 0, 0.04);\n  --am-input-focus-bg: #ffffff;\n  --am-tab-track: rgba(0, 0, 0, 0.06);\n  --am-tab-thumb: #ffffff;\n  --am-tab-active-fg: #09090b;\n  --am-tab-thumb-shadow: 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06);\n  --am-scrollbar-thumb: rgba(0, 0, 0, 0.16);\n  --am-scrollbar-thumb-hover: rgba(0, 0, 0, 0.3);\n  --am-cover-shadow: 0 8px 22px -6px rgba(0, 0, 0, 0.16), 0 2px 6px rgba(0, 0, 0, 0.06);\n  --am-cover-shadow-hover: 0 16px 34px -8px rgba(0, 0, 0, 0.24), 0 4px 10px rgba(0, 0, 0, 0.08);\n  --am-modal-shadow: 0 24px 64px -12px rgba(0, 0, 0, 0.28);\n  --am-backdrop: rgba(9, 9, 11, 0.36);\n  --am-danger: #e11d48;\n  --am-danger-soft: rgba(225, 29, 72, 0.12);\n  --am-gold: #d97706;\n  --am-gold-soft: rgba(217, 119, 6, 0.13);\n  --am-spring: cubic-bezier(0.22, 1, 0.36, 1);\n  --am-ease-out: cubic-bezier(0.16, 1, 0.3, 1);\n}\n:host([theme-mode=\"dark\"]),\n[data-theme=dark] {\n  color-scheme: dark;\n  --am-accent: #fa2d48;\n  --am-fg: var(--td-text-color-primary, #f4f4f5);\n  --am-fg-secondary: var(--td-text-color-secondary, #a1a1aa);\n  --am-fg-muted: var(--td-text-color-placeholder, #71717a);\n  --am-surface: rgba(255, 255, 255, 0.042);\n  --am-surface-solid: var(--td-bg-color-container, #1c1c1f);\n  --am-surface-hover: rgba(255, 255, 255, 0.064);\n  --am-surface-active: rgba(255, 255, 255, 0.096);\n  --am-muted-surface: rgba(255, 255, 255, 0.056);\n  --am-header-glass: rgba(24, 24, 27, 0.74);\n  --am-border: rgba(255, 255, 255, 0.08);\n  --am-border-strong: rgba(255, 255, 255, 0.15);\n  --am-hairline: rgba(255, 255, 255, 0.06);\n  --am-input-bg: rgba(255, 255, 255, 0.058);\n  --am-input-focus-bg: rgba(255, 255, 255, 0.09);\n  --am-tab-track: rgba(255, 255, 255, 0.075);\n  --am-tab-thumb: rgba(255, 255, 255, 0.16);\n  --am-tab-active-fg: #ffffff;\n  --am-tab-thumb-shadow: 0 1px 3px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.09);\n  --am-scrollbar-thumb: rgba(255, 255, 255, 0.16);\n  --am-scrollbar-thumb-hover: rgba(255, 255, 255, 0.3);\n  --am-cover-shadow: 0 10px 26px -6px rgba(0, 0, 0, 0.48), 0 2px 6px rgba(0, 0, 0, 0.28);\n  --am-cover-shadow-hover: 0 18px 38px -8px rgba(0, 0, 0, 0.62), 0 4px 12px rgba(0, 0, 0, 0.35);\n  --am-modal-shadow: 0 28px 72px -12px rgba(0, 0, 0, 0.72);\n  --am-backdrop: rgba(0, 0, 0, 0.58);\n  --am-danger: #fb7185;\n  --am-danger-soft: rgba(251, 113, 133, 0.15);\n  --am-gold: #fbbf24;\n  --am-gold-soft: rgba(251, 191, 36, 0.15);\n}\n:host > div {\n  width: 100%;\n  max-width: 100%;\n  height: 100%;\n  min-width: 0;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n  box-sizing: border-box;\n}\n*,\n*::before,\n*::after {\n  box-sizing: border-box;\n}\n.am-viewport {\n  position: relative;\n  flex: 1 1 auto;\n  width: 100%;\n  height: 100%;\n  min-width: 0;\n  min-height: 0;\n  contain: inline-size;\n  overflow-y: auto;\n  overflow-x: hidden;\n  overscroll-behavior: contain;\n  scroll-behavior: auto;\n  color: var(--am-fg);\n  scrollbar-width: auto;\n  scrollbar-color: auto;\n}\n.am-viewport:not(.am-home-bleed) {\n  max-width: 100%;\n}\n.am-viewport.am-home-bleed {\n  width: auto;\n  max-width: none;\n  margin-left: -2rem;\n  margin-right: -2rem;\n}\n.am-viewport::-webkit-scrollbar {\n  width: 0.375rem;\n  height: 0.375rem;\n}\n.am-viewport::-webkit-scrollbar-button {\n  display: none;\n  width: 0;\n  height: 0;\n}\n.am-viewport::-webkit-scrollbar-track {\n  background: transparent;\n}\n.am-viewport::-webkit-scrollbar-thumb {\n  background: var(--td-scrollbar-color, var(--am-scrollbar-thumb));\n  border-radius: 999px;\n}\n.am-viewport::-webkit-scrollbar-thumb:hover {\n  background: var(--td-scrollbar-hover-color, var(--am-scrollbar-thumb-hover));\n}\n.am-page-inner {\n  width: 100%;\n  max-width: 100%;\n  min-width: 0;\n  contain: inline-size;\n  overflow-x: clip;\n  padding: 6px 2rem 72px;\n}\n.am-input-wrap {\n  position: relative;\n  display: flex;\n  align-items: center;\n  width: 100%;\n}\n.am-input-icon {\n  position: absolute;\n  left: 12px;\n  color: var(--am-fg-muted);\n  pointer-events: none;\n  display: flex;\n  align-items: center;\n}\n.am-input {\n  width: 100%;\n  height: 36px;\n  padding: 0 12px;\n  border-radius: 9px;\n  border: 1px solid var(--am-border);\n  background: var(--am-input-bg);\n  color: var(--am-fg);\n  font: inherit;\n  font-size: 13px;\n  outline: none;\n  transition:\n    background-color 180ms var(--am-spring),\n    border-color 180ms var(--am-spring),\n    box-shadow 180ms var(--am-spring);\n}\n.am-input.with-icon {\n  padding-left: 36px;\n}\n.am-input::placeholder {\n  color: var(--am-fg-muted);\n}\n.am-input:focus {\n  background: var(--am-input-focus-bg);\n  border-color: var(--am-accent);\n  box-shadow: 0 0 0 3px var(--am-accent-soft);\n}\n.am-textarea {\n  width: 100%;\n  min-height: 112px;\n  padding: 10px 12px;\n  border-radius: 10px;\n  border: 1px solid var(--am-border);\n  background: var(--am-input-bg);\n  color: var(--am-fg);\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    monospace;\n  font-size: 12px;\n  line-height: 1.55;\n  resize: vertical;\n  outline: none;\n  transition:\n    background-color 180ms var(--am-spring),\n    border-color 180ms var(--am-spring),\n    box-shadow 180ms var(--am-spring);\n}\n.am-textarea:focus {\n  background: var(--am-input-focus-bg);\n  border-color: var(--am-accent);\n  box-shadow: 0 0 0 3px var(--am-accent-soft);\n}\n.am-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  height: 20px;\n  padding: 0 7px;\n  border-radius: 6px;\n  font-size: 11px;\n  font-weight: 600;\n  letter-spacing: 0.01em;\n  line-height: 1;\n  white-space: nowrap;\n}\n.am-badge.default {\n  background: var(--am-muted-surface);\n  color: var(--am-fg-secondary);\n}\n.am-badge.accent {\n  background: var(--am-accent-soft);\n  color: var(--am-accent);\n}\n.am-badge.gold {\n  background: var(--am-gold-soft);\n  color: var(--am-gold);\n}\n.am-badge.danger {\n  background: var(--am-danger-soft);\n  color: var(--am-danger);\n}\n.am-section {\n  margin-top: 28px;\n}\n.am-section-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 14px;\n  flex-wrap: wrap;\n}\n.am-section-title {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 700;\n  letter-spacing: -0.02em;\n  color: var(--am-fg);\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n}\n.am-section-sub {\n  font-size: 12.5px;\n  font-weight: 400;\n  color: var(--am-fg-secondary);\n}\n.am-cover-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(156px, 1fr));\n  gap: 20px 18px;\n}\n.am-tracks-two-col {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  column-gap: 28px;\n  row-gap: 2px;\n}\n@media (max-width: 780px) {\n  .am-page-inner {\n    padding: 8px 18px 60px;\n  }\n  .am-tracks-two-col {\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .am-cover-grid {\n    grid-template-columns: repeat(auto-fill, minmax(136px, 1fr));\n    gap: 16px 14px;\n  }\n}\n.am-fade-slide-enter-active {\n  transition: opacity 180ms var(--am-spring), transform 180ms var(--am-spring);\n}\n.am-fade-slide-leave-active {\n  transition: opacity 105ms ease-out, transform 105ms ease-out;\n}\n.am-fade-slide-enter-from {\n  opacity: 0;\n  transform: translateY(6px);\n}\n.am-fade-slide-leave-to {\n  opacity: 0;\n  transform: translateY(-4px);\n}\n.am-nav-push-enter-active,\n.am-nav-pop-enter-active {\n  transition: opacity 195ms var(--am-spring), transform 210ms var(--am-spring);\n  will-change: opacity, transform;\n}\n.am-nav-push-leave-active,\n.am-nav-pop-leave-active {\n  transition: opacity 110ms ease-out, transform 115ms ease-out;\n  will-change: opacity, transform;\n}\n.am-nav-push-enter-from {\n  opacity: 0;\n  transform: translate3d(22px, 0, 0);\n}\n.am-nav-push-leave-to {\n  opacity: 0;\n  transform: translate3d(-14px, 0, 0);\n}\n.am-nav-pop-enter-from {\n  opacity: 0;\n  transform: translate3d(-22px, 0, 0);\n}\n.am-nav-pop-leave-to {\n  opacity: 0;\n  transform: translate3d(14px, 0, 0);\n}\n.am-eq {\n  display: inline-flex;\n  align-items: flex-end;\n  gap: 2px;\n  height: 12px;\n}\n.am-eq span {\n  width: 2.5px;\n  border-radius: 2px;\n  background: currentColor;\n  animation: am-eq-bounce 1s ease-in-out infinite;\n}\n.am-eq span:nth-child(1) {\n  height: 55%;\n  animation-delay: 0ms;\n}\n.am-eq span:nth-child(2) {\n  height: 100%;\n  animation-delay: 180ms;\n}\n.am-eq span:nth-child(3) {\n  height: 40%;\n  animation-delay: 340ms;\n}\n.am-eq span:nth-child(4) {\n  height: 80%;\n  animation-delay: 110ms;\n}\n@keyframes am-eq-bounce {\n  0%, 100% {\n    transform: scaleY(0.35);\n  }\n  50% {\n    transform: scaleY(1);\n  }\n}\n@keyframes am-spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.am-spin {\n  animation: am-spin 680ms linear infinite;\n}\n\n/* <stdin> */\n.am-track-row[data-v-6003af81080a] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 7px 10px;\n  border-radius: 10px;\n  cursor: pointer;\n  min-width: 0;\n  max-width: 100%;\n  overflow: hidden;\n  transition: background-color 160ms var(--am-spring), transform 120ms var(--am-spring);\n}\n.am-track-row[data-v-6003af81080a]::after {\n  content: \"\";\n  position: absolute;\n  left: 66px;\n  right: 10px;\n  bottom: 0;\n  height: 1px;\n  background: var(--am-hairline);\n  pointer-events: none;\n}\n.am-track-row[data-v-6003af81080a]:hover {\n  background: var(--am-surface-hover);\n}\n.am-track-row[data-v-6003af81080a]:active {\n  transform: scale(0.992);\n}\n.am-track-thumb[data-v-6003af81080a] {\n  position: relative;\n  width: 44px;\n  height: 44px;\n  border-radius: 8px;\n  overflow: hidden;\n  flex-shrink: 0;\n  background: var(--am-muted-surface);\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.14);\n}\n.am-track-thumb img[data-v-6003af81080a] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n.am-track-thumb-fallback[data-v-6003af81080a] {\n  width: 100%;\n  height: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--am-fg-muted);\n}\n.am-track-thumb-overlay[data-v-6003af81080a] {\n  position: absolute;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.44);\n  color: #ffffff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  opacity: 0;\n  transition: opacity 160ms ease;\n}\n.am-track-row:hover .am-track-thumb-overlay[data-v-6003af81080a] {\n  opacity: 1;\n}\n.am-track-num[data-v-6003af81080a] {\n  width: 26px;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 12.5px;\n  color: var(--am-fg-muted);\n  font-variant-numeric: tabular-nums;\n}\n.am-track-num .num-play[data-v-6003af81080a] {\n  display: none;\n  color: var(--am-accent);\n}\n.am-track-row:hover .am-track-num .num-txt[data-v-6003af81080a] {\n  display: none;\n}\n.am-track-row:hover .am-track-num .num-play[data-v-6003af81080a] {\n  display: block;\n}\n.am-track-body[data-v-6003af81080a] {\n  flex: 1 1 0%;\n  min-width: 0;\n  contain: inline-size;\n  overflow: hidden;\n}\n.am-track-title-line[data-v-6003af81080a] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  min-width: 0;\n}\n.am-track-name[data-v-6003af81080a] {\n  flex: 0 1 auto;\n  min-width: 0;\n  font-size: 13.5px;\n  font-weight: 540;\n  color: var(--am-fg);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.am-track-sub-line[data-v-6003af81080a] {\n  margin-top: 2px;\n  font-size: 12px;\n  color: var(--am-fg-secondary);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.am-dot[data-v-6003af81080a] {\n  margin: 0 4px;\n  opacity: 0.6;\n}\n.am-link[data-v-6003af81080a]:hover {\n  color: var(--am-fg);\n  text-decoration: underline;\n}\n.am-track-more[data-v-6003af81080a] {\n  width: 26px;\n  height: 26px;\n  border-radius: 50%;\n  border: 0;\n  background: transparent;\n  color: var(--am-fg-secondary);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  flex-shrink: 0;\n  opacity: 0;\n  transition:\n    opacity 140ms ease,\n    background-color 140ms ease,\n    color 140ms ease;\n}\n.am-track-row:hover .am-track-more[data-v-6003af81080a],\n.am-track-row:focus-within .am-track-more[data-v-6003af81080a] {\n  opacity: 1;\n}\n.am-track-more[data-v-6003af81080a]:hover {\n  background: var(--am-muted-surface);\n  color: var(--am-fg);\n}\n.am-track-time[data-v-6003af81080a] {\n  font-size: 12px;\n  color: var(--am-fg-muted);\n  font-variant-numeric: tabular-nums;\n  flex-shrink: 0;\n  padding-left: 4px;\n}\n\n/* <stdin> */\n.am-art-card[data-v-7460909f9863] {\n  display: flex;\n  flex-direction: column;\n  gap: 9px;\n  cursor: pointer;\n  min-width: 0;\n}\n.am-art-frame[data-v-7460909f9863] {\n  position: relative;\n  width: 100%;\n  aspect-ratio: 1 / 1;\n  border-radius: 13px;\n  overflow: hidden;\n  background: var(--am-muted-surface);\n  box-shadow: var(--am-cover-shadow);\n  transition: transform 260ms var(--am-spring), box-shadow 260ms var(--am-spring);\n}\n.am-art-frame[data-v-7460909f9863]::after {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n  border-radius: 13px;\n  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.09);\n  pointer-events: none;\n}\n.am-art-frame.favorite[data-v-7460909f9863] {\n  background:\n    linear-gradient(\n      140deg,\n      #f43f5e 0%,\n      #e11d48 52%,\n      #9f1239 100%);\n}\n.am-art-card:hover .am-art-frame[data-v-7460909f9863] {\n  transform: translateY(-2px);\n  box-shadow: var(--am-cover-shadow-hover);\n}\n.am-art-img[data-v-7460909f9863] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  opacity: 0;\n  transform: scale(1.01);\n  transition: opacity 260ms ease, transform 340ms var(--am-spring);\n}\n.am-art-img.loaded[data-v-7460909f9863] {\n  opacity: 1;\n  transform: scale(1);\n}\n.am-art-card:hover .am-art-img.loaded[data-v-7460909f9863] {\n  transform: scale(1.045);\n}\n.am-art-fallback[data-v-7460909f9863] {\n  width: 100%;\n  height: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--am-fg-muted);\n}\n.am-art-frame.favorite .am-art-fallback[data-v-7460909f9863] {\n  color: rgba(255, 255, 255, 0.94);\n}\n.am-art-badge[data-v-7460909f9863] {\n  position: absolute;\n  top: 8px;\n  left: 8px;\n  padding: 3px 7px;\n  border-radius: 999px;\n  background: rgba(15, 15, 18, 0.56);\n  backdrop-filter: blur(12px);\n  -webkit-backdrop-filter: blur(12px);\n  color: rgba(255, 255, 255, 0.95);\n  font-size: 10.5px;\n  font-weight: 600;\n  letter-spacing: 0.01em;\n}\n.am-art-top-actions[data-v-7460909f9863] {\n  position: absolute;\n  top: 8px;\n  right: 8px;\n  display: flex;\n  gap: 5px;\n  opacity: 0;\n  transform: translateY(-3px);\n  transition: opacity 190ms var(--am-spring), transform 190ms var(--am-spring);\n}\n.am-art-card:hover .am-art-top-actions[data-v-7460909f9863],\n.am-art-card:focus-within .am-art-top-actions[data-v-7460909f9863] {\n  opacity: 1;\n  transform: translateY(0);\n}\n.am-art-mini-btn[data-v-7460909f9863] {\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  border: 0;\n  background: rgba(18, 18, 22, 0.62);\n  backdrop-filter: blur(14px);\n  -webkit-backdrop-filter: blur(14px);\n  color: #ffffff;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: transform 150ms var(--am-spring), background-color 150ms ease;\n}\n.am-art-mini-btn[data-v-7460909f9863]:hover {\n  transform: scale(1.08);\n  background: rgba(18, 18, 22, 0.85);\n}\n.am-art-mini-btn.danger[data-v-7460909f9863]:hover {\n  background: #e11d48;\n}\n.am-art-play[data-v-7460909f9863] {\n  position: absolute;\n  left: 10px;\n  bottom: 10px;\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  border: 0;\n  background: rgba(255, 255, 255, 0.24);\n  backdrop-filter: blur(16px) saturate(180%);\n  -webkit-backdrop-filter: blur(16px) saturate(180%);\n  color: #ffffff;\n  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.28);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  opacity: 0;\n  transform: scale(0.86);\n  transition:\n    opacity 200ms var(--am-spring),\n    transform 200ms var(--am-spring),\n    background-color 160ms ease;\n}\n.am-art-card:hover .am-art-play[data-v-7460909f9863],\n.am-art-card:focus-within .am-art-play[data-v-7460909f9863] {\n  opacity: 1;\n  transform: scale(1);\n}\n.am-art-play[data-v-7460909f9863]:hover {\n  background: var(--am-accent);\n  transform: scale(1.07) !important;\n}\n.am-spin[data-v-7460909f9863] {\n  animation: amSpin-7460909f9863 0.8s linear infinite;\n}\n@keyframes amSpin-7460909f9863 {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.am-art-meta[data-v-7460909f9863] {\n  min-width: 0;\n  padding: 0 2px;\n}\n.am-art-title[data-v-7460909f9863] {\n  font-size: 13.5px;\n  font-weight: 580;\n  line-height: 1.35;\n  color: var(--am-fg);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.am-art-sub[data-v-7460909f9863] {\n  margin-top: 2px;\n  font-size: 12px;\n  color: var(--am-fg-secondary);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n/* <stdin> */\n.ui-ctx-backdrop[data-v-292fa8417e40] {\n  position: fixed;\n  inset: 0;\n  z-index: 120;\n  background: transparent;\n}\n.ui-ctx-panel[data-v-292fa8417e40] {\n  position: absolute;\n  min-width: 214px;\n  max-width: 272px;\n  padding: 6px;\n  border-radius: 13px;\n  border: 1px solid var(--am-border-strong);\n  background: var(--am-header-glass);\n  backdrop-filter: blur(26px) saturate(190%);\n  -webkit-backdrop-filter: blur(26px) saturate(190%);\n  box-shadow: var(--am-modal-shadow);\n  color: var(--am-fg);\n  transform-origin: top left;\n}\n.ui-ctx-header[data-v-292fa8417e40] {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  padding: 6px 8px 8px;\n  margin-bottom: 4px;\n  border-bottom: 1px solid var(--am-hairline);\n}\n.ui-ctx-thumb[data-v-292fa8417e40] {\n  width: 34px;\n  height: 34px;\n  border-radius: 8px;\n  overflow: hidden;\n  flex-shrink: 0;\n  background: var(--am-muted-surface);\n  color: var(--am-fg-muted);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.ui-ctx-thumb.favorite[data-v-292fa8417e40] {\n  background:\n    linear-gradient(\n      140deg,\n      #f43f5e 0%,\n      #e11d48 52%,\n      #9f1239 100%);\n  color: #ffffff;\n}\n.ui-ctx-thumb img[data-v-292fa8417e40] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n.ui-ctx-head-copy[data-v-292fa8417e40] {\n  flex: 1;\n  min-width: 0;\n}\n.ui-ctx-head-title[data-v-292fa8417e40] {\n  font-size: 12.5px;\n  font-weight: 650;\n  color: var(--am-fg);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.ui-ctx-head-sub[data-v-292fa8417e40] {\n  margin-top: 1px;\n  font-size: 11px;\n  color: var(--am-fg-secondary);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.ui-ctx-list[data-v-292fa8417e40] {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n}\n.ui-ctx-divider[data-v-292fa8417e40] {\n  height: 1px;\n  margin: 4px 6px;\n  background: var(--am-hairline);\n}\n.ui-ctx-item[data-v-292fa8417e40] {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  padding: 7.5px 9px;\n  border: 0;\n  border-radius: 8px;\n  background: transparent;\n  color: var(--am-fg);\n  font: inherit;\n  font-size: 12.5px;\n  font-weight: 510;\n  text-align: left;\n  cursor: pointer;\n  transition: background-color 120ms ease, color 120ms ease;\n}\n.ui-ctx-item[data-v-292fa8417e40]:hover:not(.disabled) {\n  background: var(--am-surface-hover);\n}\n.ui-ctx-item.danger[data-v-292fa8417e40] {\n  color: var(--am-danger);\n}\n.ui-ctx-item.danger[data-v-292fa8417e40]:hover:not(.disabled) {\n  background: var(--am-danger-soft);\n}\n.ui-ctx-item.disabled[data-v-292fa8417e40] {\n  opacity: 0.45;\n  cursor: default;\n}\n.ui-ctx-ico[data-v-292fa8417e40] {\n  flex-shrink: 0;\n  opacity: 0.88;\n}\n.ui-ctx-label[data-v-292fa8417e40] {\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.ui-ctx-pop-enter-active[data-v-292fa8417e40],\n.ui-ctx-pop-leave-active[data-v-292fa8417e40] {\n  transition: opacity 130ms var(--am-spring);\n}\n.ui-ctx-pop-enter-active .ui-ctx-panel[data-v-292fa8417e40],\n.ui-ctx-pop-leave-active .ui-ctx-panel[data-v-292fa8417e40] {\n  transition: transform 140ms var(--am-spring), opacity 130ms var(--am-spring);\n}\n.ui-ctx-pop-enter-from[data-v-292fa8417e40],\n.ui-ctx-pop-leave-to[data-v-292fa8417e40] {\n  opacity: 0;\n}\n.ui-ctx-pop-enter-from .ui-ctx-panel[data-v-292fa8417e40],\n.ui-ctx-pop-leave-to .ui-ctx-panel[data-v-292fa8417e40] {\n  opacity: 0;\n  transform: scale(0.95) translateY(-3px);\n}\n";bridge.root.append(style);bridge.onDispose(()=>style.remove());return __ceruDeps.sdk.mountComponent(MusicHubDrawer_default,bridge);};};

// Visible plugin surface: settings
const ViewSettingsSurface = /* @ceru-self-contained */ function ViewSettingsSurface(__ceruDeps){
const _defineComponent2 = __ceruDeps.vue["defineComponent"];
const _unref = __ceruDeps.vue["unref"];
const _createElementVNode2 = __ceruDeps.vue["createElementVNode"];
const _createVNode = __ceruDeps.vue["createVNode"];
const _toDisplayString = __ceruDeps.vue["toDisplayString"];
const _openBlock2 = __ceruDeps.vue["openBlock"];
const _createElementBlock2 = __ceruDeps.vue["createElementBlock"];
const _createCommentVNode = __ceruDeps.vue["createCommentVNode"];
const _createTextVNode = __ceruDeps.vue["createTextVNode"];
const onMounted = __ceruDeps.vue["onMounted"];
const ref = __ceruDeps.vue["ref"];
const useAction = __ceruDeps.sdk["useAction"];
const useView = __ceruDeps.sdk["useView"];
const useViewState = __ceruDeps.sdk["useViewState"];
const _defineComponent = __ceruDeps.vue["defineComponent"];
const _createElementVNode = __ceruDeps.vue["createElementVNode"];
const _normalizeClass = __ceruDeps.vue["normalizeClass"];
const _openBlock = __ceruDeps.vue["openBlock"];
const _createElementBlock = __ceruDeps.vue["createElementBlock"];
var _hoisted_1 = ["aria-checked", "disabled"];
var __ceru_component = /* @__PURE__ */ _defineComponent({
  __name: "UiSwitch",
  props: {
    modelValue: { type: Boolean, required: true },
    disabled: { type: Boolean, required: false }
  },
  emits: ["update:modelValue", "change"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    function toggle() {
      if (props.disabled) return;
      const next = !props.modelValue;
      emit("update:modelValue", next);
      emit("change", next);
    }
    return (_ctx, _cache) => {
      return _openBlock(), _createElementBlock("button", {
        type: "button",
        role: "switch",
        class: _normalizeClass(["ui-switch", { checked: __props.modelValue }]),
        "aria-checked": __props.modelValue,
        disabled: __props.disabled,
        onClick: toggle
      }, [..._cache[0] || (_cache[0] = [
        _createElementVNode(
          "span",
          { class: "ui-switch-thumb" },
          null,
          -1
          /* CACHED */
        )
      ])], 10, _hoisted_1);
    };
  }
});
__ceru_component.__scopeId = "data-v-6713ac5446b4";
var UiSwitch_default = __ceru_component;
var _hoisted_12 = ["data-theme"];
var _hoisted_2 = { class: "am-settings-card" };
var _hoisted_3 = { class: "am-settings-row" };
var _hoisted_4 = { class: "am-settings-row" };
var _hoisted_5 = { class: "am-settings-copy" };
var _hoisted_6 = { class: "am-settings-title" };
var _hoisted_7 = {
  key: 0,
  class: "am-badge accent",
  style: { "margin-left": "8px", "vertical-align": "middle" }
};
var _hoisted_8 = { class: "am-settings-row" };
var _hoisted_9 = { class: "am-settings-row" };
var _hoisted_10 = { class: "am-settings-row" };
var _hoisted_11 = { class: "am-settings-row last" };
var __ceru_component2 = /* @__PURE__ */ _defineComponent2({
  __name: "SettingsView",
  setup(__props) {
    const theme = useView().theme;
    const state = useViewState();
    const loadSettings = useAction("settings.state");
    const updateSettings = useAction("hub.updateSettings");
    const saving = ref(false);
    async function handleToggle(patch) {
      if (saving.value) return;
      saving.value = true;
      try {
        await updateSettings(patch);
      } finally {
        saving.value = false;
      }
    }
    onMounted(() => {
      void loadSettings().catch(() => {
      });
    });
    return (_ctx, _cache) => {
      return _openBlock2(), _createElementBlock2("div", {
        class: "am-settings-stack",
        "data-theme": _unref(theme)
      }, [
        _createElementVNode2("div", _hoisted_2, [
          _createElementVNode2("div", _hoisted_3, [
            _cache[6] || (_cache[6] = _createElementVNode2(
              "div",
              { class: "am-settings-copy" },
              [
                _createElementVNode2("div", { class: "am-settings-title" }, "\u7EA2\u5FC3\u5B9E\u65F6\u540C\u6B65"),
                _createElementVNode2("div", { class: "am-settings-desc" }, "\u5728\u64AD\u653E\u5668\u6216\u6B4C\u5355\u4E2D\u70B9\u4EAE\u7EA2\u5FC3\u65F6\uFF0C\u81EA\u52A8\u540C\u6B65\u5230\u5DF2\u767B\u5F55\u7684\u7F51\u6613\u4E91\u300C\u6211\u559C\u6B22\u7684\u97F3\u4E50\u300D")
              ],
              -1
              /* CACHED */
            )),
            _createVNode(UiSwitch_default, {
              "model-value": _unref(state).settings?.syncLikeOnHeart ?? true,
              disabled: saving.value,
              onChange: _cache[0] || (_cache[0] = (v) => handleToggle({ syncLikeOnHeart: v }))
            }, null, 8, ["model-value", "disabled"])
          ]),
          _createElementVNode2("div", _hoisted_4, [
            _createElementVNode2("div", _hoisted_5, [
              _createElementVNode2("div", _hoisted_6, [
                _cache[7] || (_cache[7] = _createTextVNode(
                  " \u542C\u6B4C\u6253\u5361\u4E0E\u6392\u884C\u540C\u6B65\u56DE\u7F51\u6613\u4E91 ",
                  -1
                  /* CACHED */
                )),
                _unref(state).scrobbleStatus?.sessionReportedCount ? (_openBlock2(), _createElementBlock2(
                  "span",
                  _hoisted_7,
                  " \u672C\u6B21\u5DF2\u6253\u5361 " + _toDisplayString(_unref(state).scrobbleStatus.sessionReportedCount) + " \u9996 ",
                  1
                  /* TEXT */
                )) : _createCommentVNode("v-if", true)
              ]),
              _cache[8] || (_cache[8] = _createElementVNode2(
                "div",
                { class: "am-settings-desc" },
                " \u64AD\u653E\u7F51\u6613\u4E91\u6B4C\u66F2\u5F00\u59CB\u4E0E\u8FBE\u6807\uFF08\u226580% \u6216\u5207\u6B4C\uFF09\u540E\uFF0C\u901A\u8FC7 EAPI\uFF08clientlog os=osx\uFF09\u4E0A\u62A5\u6700\u8FD1\u64AD\u653E\u3001\u7D2F\u8BA1\u542C\u6B4C\u91CF\u4E0E\u542C\u6B4C\u6392\u884C ",
                -1
                /* CACHED */
              ))
            ]),
            _createVNode(UiSwitch_default, {
              "model-value": _unref(state).settings?.syncListeningHistory ?? true,
              disabled: saving.value,
              onChange: _cache[1] || (_cache[1] = (v) => handleToggle({ syncListeningHistory: v }))
            }, null, 8, ["model-value", "disabled"])
          ]),
          _createElementVNode2("div", _hoisted_8, [
            _cache[9] || (_cache[9] = _createElementVNode2(
              "div",
              { class: "am-settings-copy" },
              [
                _createElementVNode2("div", { class: "am-settings-title" }, "\u4F18\u5148\u64AD\u653E\u4E2A\u4EBA\u4E91\u76D8\u97F3\u8F68"),
                _createElementVNode2("div", { class: "am-settings-desc" }, "\u5F53\u66F2\u76EE\u5DF2\u4E0A\u4F20\u81F3\u7F51\u6613\u4E91\u4E2A\u4EBA\u97F3\u4E50\u4E91\u76D8\u65F6\uFF0C\u8DF3\u8FC7\u7248\u6743\u9650\u5236\u76F4\u63A5\u4EE5\u539F\u76D8\u97F3\u8D28\u64AD\u653E")
              ],
              -1
              /* CACHED */
            )),
            _createVNode(UiSwitch_default, {
              "model-value": _unref(state).settings?.preferCloudDrive ?? true,
              disabled: saving.value,
              onChange: _cache[2] || (_cache[2] = (v) => handleToggle({ preferCloudDrive: v }))
            }, null, 8, ["model-value", "disabled"])
          ]),
          _createElementVNode2("div", _hoisted_9, [
            _cache[10] || (_cache[10] = _createElementVNode2(
              "div",
              { class: "am-settings-copy" },
              [
                _createElementVNode2("div", { class: "am-settings-title" }, "YRC \u9010\u5B57\u5361\u62C9 OK \u6B4C\u8BCD"),
                _createElementVNode2("div", { class: "am-settings-desc" }, "\u4F18\u5148\u8BF7\u6C42\u5E76\u89E3\u6790 /api/song/lyric/v1 \u9010\u5B57\u65F6\u95F4\u8F74\uFF0C\u65E0\u9010\u5B57\u6B4C\u8BCD\u65F6\u81EA\u52A8\u56DE\u9000 LRC")
              ],
              -1
              /* CACHED */
            )),
            _createVNode(UiSwitch_default, {
              "model-value": _unref(state).settings?.enableYrcWordTiming ?? true,
              disabled: saving.value,
              onChange: _cache[3] || (_cache[3] = (v) => handleToggle({ enableYrcWordTiming: v }))
            }, null, 8, ["model-value", "disabled"])
          ]),
          _createElementVNode2("div", _hoisted_10, [
            _cache[11] || (_cache[11] = _createElementVNode2(
              "div",
              { class: "am-settings-copy" },
              [
                _createElementVNode2("div", { class: "am-settings-title" }, "\u5916\u8BED\u6B4C\u8BCD\u7FFB\u8BD1\u4E0E\u7F57\u9A6C\u97F3"),
                _createElementVNode2("div", { class: "am-settings-desc" }, "\u81EA\u52A8\u52A0\u8F7D\u5E76\u5BF9\u9F50\u5916\u8BED\u6B4C\u66F2\u7684\u4E2D\u6587\u7FFB\u8BD1\uFF08ytlrc/tlyric\uFF09\u4E0E\u7F57\u9A6C\u97F3\u6CE8\u97F3\uFF08yromalrc/romalrc\uFF09")
              ],
              -1
              /* CACHED */
            )),
            _createVNode(UiSwitch_default, {
              "model-value": _unref(state).settings?.enableTranslation ?? true,
              disabled: saving.value,
              onChange: _cache[4] || (_cache[4] = (v) => handleToggle({ enableTranslation: v, enableRomanization: v }))
            }, null, 8, ["model-value", "disabled"])
          ]),
          _createElementVNode2("div", _hoisted_11, [
            _cache[12] || (_cache[12] = _createElementVNode2(
              "div",
              { class: "am-settings-copy" },
              [
                _createElementVNode2("div", { class: "am-settings-title" }, "\u65E0\u4F1A\u5458\u6743\u9650\u66F2\u76EE\u64AD\u653E\u8BD5\u542C\u7247\u6BB5"),
                _createElementVNode2("div", { class: "am-settings-desc" }, "\u9ED8\u8BA4\u5173\u95ED\u4EE5\u4FBF\u81EA\u52A8\u89E6\u53D1\u8DE8\u6E90\u6362\u6E90\uFF1B\u5F00\u542F\u540E\u5728\u65E0\u5B8C\u6574\u7248\u6743\u65F6\u56DE\u9000\u64AD\u653E\u5B98\u65B9\u8BD5\u542C\u7247\u6BB5")
              ],
              -1
              /* CACHED */
            )),
            _createVNode(UiSwitch_default, {
              "model-value": _unref(state).settings?.allowTrialFallback ?? false,
              disabled: saving.value,
              onChange: _cache[5] || (_cache[5] = (v) => handleToggle({ allowTrialFallback: v }))
            }, null, 8, ["model-value", "disabled"])
          ])
        ]),
        _cache[13] || (_cache[13] = _createElementVNode2(
          "div",
          { class: "am-disclaimer-card" },
          [
            _createElementVNode2("div", { class: "am-disclaimer-title" }, "\u514D\u8D23\u58F0\u660E"),
            _createElementVNode2("p", { class: "am-disclaimer-intro" }, " \u672C\u63D2\u4EF6\u4EC5\u7528\u4E8E\u8BBF\u95EE\u3001\u5904\u7406\u4E0E\u64AD\u653E\u4F60\u672C\u4EBA\u5408\u6CD5\u83B7\u53D6\u6216\u62E5\u6709\u5408\u6CD5\u6388\u6743\u7684\u97F3\u9891\u4E0E\u4E2A\u4EBA\u66F2\u5E93\uFF08\u5982\u672C\u4EBA\u8D26\u53F7\u8D2D\u4E70\u3001\u8BA2\u9605\u3001\u4E0A\u4F20\u81F3\u4E2A\u4EBA\u4E91\u76D8\u6216\u5408\u6CD5\u4E0B\u8F7D\u7684\u97F3\u4E50\uFF09\uFF0C\u76EE\u7684\u662F\u8BA9\u8FD9\u4E9B\u5185\u5BB9\u80FD\u5728\u4F60\u81EA\u5DF1\u7684\u8BBE\u5907\u4E0A\u6B63\u5E38\u8046\u542C\u4E0E\u7BA1\u7406\u3002 "),
            _createElementVNode2("ul", { class: "am-disclaimer-list" }, [
              _createElementVNode2("li", null, "\u8BF7\u52FF\u7528\u4E8E\u7ED5\u8FC7\u4ED8\u8D39\u3001\u6279\u91CF\u6293\u53D6\u3001\u4F20\u64AD\u4ED6\u4EBA\u4F5C\u54C1\u6216\u4EFB\u4F55\u4FB5\u72AF\u7248\u6743\u7684\u7528\u9014\u3002"),
              _createElementVNode2("li", null, "\u83B7\u53D6\u6216\u5904\u7406\u7684\u97F3\u9891\u4E0E\u6B4C\u8BCD\u5185\u5BB9\u4ECD\u53D7\u539F\u59CB\u7248\u6743\u53CA\u5E73\u53F0\u534F\u8BAE\u7EA6\u675F\uFF0C\u4E0D\u56E0\u4F20\u8F93\u6216\u683C\u5F0F\u5904\u7406\u800C\u6539\u53D8\u3002"),
              _createElementVNode2("li", null, "\u4F7F\u7528\u8005\u9700\u81EA\u884C\u627F\u62C5\u5408\u89C4\u4F7F\u7528\u8D23\u4EFB\uFF1B\u9879\u76EE\u4F5C\u8005\u4E0D\u5BF9\u4EFB\u4F55\u8FDD\u89C4\u6216\u6EE5\u7528\u884C\u4E3A\u8D1F\u8D23\u3002")
            ])
          ],
          -1
          /* CACHED */
        ))
      ], 8, _hoisted_12);
    };
  }
});
__ceru_component2.__scopeId = "data-v-ca5c0d58d115";
var SettingsView_default = __ceru_component2;
return function(bridge){const style=bridge.root.ownerDocument.createElement("style");style.textContent="/* <stdin> */\n.am-settings-stack[data-v-ca5c0d58d115] {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  color: var(--am-fg);\n}\n.am-settings-card[data-v-ca5c0d58d115] {\n  border-radius: 16px;\n  border: 1px solid var(--am-border);\n  background: var(--am-surface);\n  overflow: hidden;\n}\n.am-settings-row[data-v-ca5c0d58d115] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 18px;\n  padding: 15px 18px;\n  border-bottom: 1px solid var(--am-hairline);\n}\n.am-settings-row.last[data-v-ca5c0d58d115] {\n  border-bottom: 0;\n}\n.am-settings-copy[data-v-ca5c0d58d115] {\n  min-width: 0;\n}\n.am-settings-title[data-v-ca5c0d58d115] {\n  font-size: 13.5px;\n  font-weight: 600;\n  color: var(--am-fg);\n}\n.am-settings-desc[data-v-ca5c0d58d115] {\n  margin-top: 3px;\n  font-size: 12px;\n  line-height: 1.5;\n  color: var(--am-fg-secondary);\n}\n.am-disclaimer-card[data-v-ca5c0d58d115] {\n  border-radius: 16px;\n  border: 1px solid var(--am-border);\n  background: var(--am-muted-surface);\n  padding: 15px 18px;\n}\n.am-disclaimer-title[data-v-ca5c0d58d115] {\n  font-size: 12.5px;\n  font-weight: 700;\n  color: var(--am-fg);\n  margin-bottom: 6px;\n}\n.am-disclaimer-intro[data-v-ca5c0d58d115] {\n  margin: 0 0 8px;\n  font-size: 12px;\n  line-height: 1.6;\n  color: var(--am-fg-secondary);\n}\n.am-disclaimer-list[data-v-ca5c0d58d115] {\n  margin: 0;\n  padding-left: 18px;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  font-size: 11.5px;\n  line-height: 1.55;\n  color: var(--am-fg-muted);\n}\n\n/* <stdin> */\n.ui-switch[data-v-6713ac5446b4] {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  width: 40px;\n  height: 23px;\n  padding: 2px;\n  border-radius: 999px;\n  border: 1px solid var(--am-border);\n  background: var(--am-muted-surface);\n  cursor: pointer;\n  flex-shrink: 0;\n  outline: none;\n  transition: background-color 200ms var(--am-spring), border-color 200ms var(--am-spring);\n}\n.ui-switch[data-v-6713ac5446b4]:focus-visible {\n  box-shadow: 0 0 0 3px var(--am-accent-ring);\n}\n.ui-switch.checked[data-v-6713ac5446b4] {\n  background: var(--am-accent);\n  border-color: var(--am-accent);\n}\n.ui-switch[data-v-6713ac5446b4]:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n.ui-switch-thumb[data-v-6713ac5446b4] {\n  width: 17px;\n  height: 17px;\n  border-radius: 50%;\n  background: #ffffff;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.28);\n  transform: translate3d(0, 0, 0);\n  transition: transform 220ms var(--am-spring);\n}\n.ui-switch.checked .ui-switch-thumb[data-v-6713ac5446b4] {\n  transform: translate3d(17px, 0, 0);\n}\n\n/* <stdin> */\n:host {\n  display: block;\n  width: 100%;\n  max-width: 100%;\n  min-width: 0;\n  height: 100%;\n  min-height: 0;\n  contain: inline-size;\n  overflow-x: clip;\n  font-family:\n    -apple-system,\n    BlinkMacSystemFont,\n    \"SF Pro Display\",\n    \"SF Pro Text\",\n    \"PingFang SC\",\n    \"Hiragino Sans GB\",\n    \"Microsoft YaHei UI\",\n    system-ui,\n    sans-serif;\n  -webkit-font-smoothing: antialiased;\n  -moz-osx-font-smoothing: grayscale;\n  text-rendering: optimizeLegibility;\n  --am-accent: #ec4141;\n  --am-accent-fg: #ffffff;\n  --am-accent-soft: color-mix(in srgb, var(--am-accent) 13%, transparent);\n  --am-accent-ring: color-mix(in srgb, var(--am-accent) 32%, transparent);\n  --am-bg: transparent;\n  --am-fg: var(--td-text-color-primary, #09090b);\n  --am-fg-secondary: var(--td-text-color-secondary, #52525b);\n  --am-fg-muted: var(--td-text-color-placeholder, #71717a);\n  --am-surface: rgba(255, 255, 255, 0.76);\n  --am-surface-solid: var(--td-bg-color-container, #ffffff);\n  --am-surface-hover: rgba(0, 0, 0, 0.042);\n  --am-surface-active: rgba(0, 0, 0, 0.068);\n  --am-muted-surface: rgba(0, 0, 0, 0.045);\n  --am-header-glass: rgba(250, 250, 250, 0.78);\n  --am-border: rgba(0, 0, 0, 0.075);\n  --am-border-strong: rgba(0, 0, 0, 0.13);\n  --am-hairline: rgba(0, 0, 0, 0.055);\n  --am-input-bg: rgba(0, 0, 0, 0.04);\n  --am-input-focus-bg: #ffffff;\n  --am-tab-track: rgba(0, 0, 0, 0.06);\n  --am-tab-thumb: #ffffff;\n  --am-tab-active-fg: #09090b;\n  --am-tab-thumb-shadow: 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06);\n  --am-scrollbar-thumb: rgba(0, 0, 0, 0.16);\n  --am-scrollbar-thumb-hover: rgba(0, 0, 0, 0.3);\n  --am-cover-shadow: 0 8px 22px -6px rgba(0, 0, 0, 0.16), 0 2px 6px rgba(0, 0, 0, 0.06);\n  --am-cover-shadow-hover: 0 16px 34px -8px rgba(0, 0, 0, 0.24), 0 4px 10px rgba(0, 0, 0, 0.08);\n  --am-modal-shadow: 0 24px 64px -12px rgba(0, 0, 0, 0.28);\n  --am-backdrop: rgba(9, 9, 11, 0.36);\n  --am-danger: #e11d48;\n  --am-danger-soft: rgba(225, 29, 72, 0.12);\n  --am-gold: #d97706;\n  --am-gold-soft: rgba(217, 119, 6, 0.13);\n  --am-spring: cubic-bezier(0.22, 1, 0.36, 1);\n  --am-ease-out: cubic-bezier(0.16, 1, 0.3, 1);\n}\n:host([theme-mode=\"dark\"]),\n[data-theme=dark] {\n  color-scheme: dark;\n  --am-accent: #fa2d48;\n  --am-fg: var(--td-text-color-primary, #f4f4f5);\n  --am-fg-secondary: var(--td-text-color-secondary, #a1a1aa);\n  --am-fg-muted: var(--td-text-color-placeholder, #71717a);\n  --am-surface: rgba(255, 255, 255, 0.042);\n  --am-surface-solid: var(--td-bg-color-container, #1c1c1f);\n  --am-surface-hover: rgba(255, 255, 255, 0.064);\n  --am-surface-active: rgba(255, 255, 255, 0.096);\n  --am-muted-surface: rgba(255, 255, 255, 0.056);\n  --am-header-glass: rgba(24, 24, 27, 0.74);\n  --am-border: rgba(255, 255, 255, 0.08);\n  --am-border-strong: rgba(255, 255, 255, 0.15);\n  --am-hairline: rgba(255, 255, 255, 0.06);\n  --am-input-bg: rgba(255, 255, 255, 0.058);\n  --am-input-focus-bg: rgba(255, 255, 255, 0.09);\n  --am-tab-track: rgba(255, 255, 255, 0.075);\n  --am-tab-thumb: rgba(255, 255, 255, 0.16);\n  --am-tab-active-fg: #ffffff;\n  --am-tab-thumb-shadow: 0 1px 3px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.09);\n  --am-scrollbar-thumb: rgba(255, 255, 255, 0.16);\n  --am-scrollbar-thumb-hover: rgba(255, 255, 255, 0.3);\n  --am-cover-shadow: 0 10px 26px -6px rgba(0, 0, 0, 0.48), 0 2px 6px rgba(0, 0, 0, 0.28);\n  --am-cover-shadow-hover: 0 18px 38px -8px rgba(0, 0, 0, 0.62), 0 4px 12px rgba(0, 0, 0, 0.35);\n  --am-modal-shadow: 0 28px 72px -12px rgba(0, 0, 0, 0.72);\n  --am-backdrop: rgba(0, 0, 0, 0.58);\n  --am-danger: #fb7185;\n  --am-danger-soft: rgba(251, 113, 133, 0.15);\n  --am-gold: #fbbf24;\n  --am-gold-soft: rgba(251, 191, 36, 0.15);\n}\n:host > div {\n  width: 100%;\n  max-width: 100%;\n  height: 100%;\n  min-width: 0;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n  box-sizing: border-box;\n}\n*,\n*::before,\n*::after {\n  box-sizing: border-box;\n}\n.am-viewport {\n  position: relative;\n  flex: 1 1 auto;\n  width: 100%;\n  height: 100%;\n  min-width: 0;\n  min-height: 0;\n  contain: inline-size;\n  overflow-y: auto;\n  overflow-x: hidden;\n  overscroll-behavior: contain;\n  scroll-behavior: auto;\n  color: var(--am-fg);\n  scrollbar-width: auto;\n  scrollbar-color: auto;\n}\n.am-viewport:not(.am-home-bleed) {\n  max-width: 100%;\n}\n.am-viewport.am-home-bleed {\n  width: auto;\n  max-width: none;\n  margin-left: -2rem;\n  margin-right: -2rem;\n}\n.am-viewport::-webkit-scrollbar {\n  width: 0.375rem;\n  height: 0.375rem;\n}\n.am-viewport::-webkit-scrollbar-button {\n  display: none;\n  width: 0;\n  height: 0;\n}\n.am-viewport::-webkit-scrollbar-track {\n  background: transparent;\n}\n.am-viewport::-webkit-scrollbar-thumb {\n  background: var(--td-scrollbar-color, var(--am-scrollbar-thumb));\n  border-radius: 999px;\n}\n.am-viewport::-webkit-scrollbar-thumb:hover {\n  background: var(--td-scrollbar-hover-color, var(--am-scrollbar-thumb-hover));\n}\n.am-page-inner {\n  width: 100%;\n  max-width: 100%;\n  min-width: 0;\n  contain: inline-size;\n  overflow-x: clip;\n  padding: 6px 2rem 72px;\n}\n.am-input-wrap {\n  position: relative;\n  display: flex;\n  align-items: center;\n  width: 100%;\n}\n.am-input-icon {\n  position: absolute;\n  left: 12px;\n  color: var(--am-fg-muted);\n  pointer-events: none;\n  display: flex;\n  align-items: center;\n}\n.am-input {\n  width: 100%;\n  height: 36px;\n  padding: 0 12px;\n  border-radius: 9px;\n  border: 1px solid var(--am-border);\n  background: var(--am-input-bg);\n  color: var(--am-fg);\n  font: inherit;\n  font-size: 13px;\n  outline: none;\n  transition:\n    background-color 180ms var(--am-spring),\n    border-color 180ms var(--am-spring),\n    box-shadow 180ms var(--am-spring);\n}\n.am-input.with-icon {\n  padding-left: 36px;\n}\n.am-input::placeholder {\n  color: var(--am-fg-muted);\n}\n.am-input:focus {\n  background: var(--am-input-focus-bg);\n  border-color: var(--am-accent);\n  box-shadow: 0 0 0 3px var(--am-accent-soft);\n}\n.am-textarea {\n  width: 100%;\n  min-height: 112px;\n  padding: 10px 12px;\n  border-radius: 10px;\n  border: 1px solid var(--am-border);\n  background: var(--am-input-bg);\n  color: var(--am-fg);\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    monospace;\n  font-size: 12px;\n  line-height: 1.55;\n  resize: vertical;\n  outline: none;\n  transition:\n    background-color 180ms var(--am-spring),\n    border-color 180ms var(--am-spring),\n    box-shadow 180ms var(--am-spring);\n}\n.am-textarea:focus {\n  background: var(--am-input-focus-bg);\n  border-color: var(--am-accent);\n  box-shadow: 0 0 0 3px var(--am-accent-soft);\n}\n.am-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  height: 20px;\n  padding: 0 7px;\n  border-radius: 6px;\n  font-size: 11px;\n  font-weight: 600;\n  letter-spacing: 0.01em;\n  line-height: 1;\n  white-space: nowrap;\n}\n.am-badge.default {\n  background: var(--am-muted-surface);\n  color: var(--am-fg-secondary);\n}\n.am-badge.accent {\n  background: var(--am-accent-soft);\n  color: var(--am-accent);\n}\n.am-badge.gold {\n  background: var(--am-gold-soft);\n  color: var(--am-gold);\n}\n.am-badge.danger {\n  background: var(--am-danger-soft);\n  color: var(--am-danger);\n}\n.am-section {\n  margin-top: 28px;\n}\n.am-section-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 14px;\n  flex-wrap: wrap;\n}\n.am-section-title {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 700;\n  letter-spacing: -0.02em;\n  color: var(--am-fg);\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n}\n.am-section-sub {\n  font-size: 12.5px;\n  font-weight: 400;\n  color: var(--am-fg-secondary);\n}\n.am-cover-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(156px, 1fr));\n  gap: 20px 18px;\n}\n.am-tracks-two-col {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  column-gap: 28px;\n  row-gap: 2px;\n}\n@media (max-width: 780px) {\n  .am-page-inner {\n    padding: 8px 18px 60px;\n  }\n  .am-tracks-two-col {\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .am-cover-grid {\n    grid-template-columns: repeat(auto-fill, minmax(136px, 1fr));\n    gap: 16px 14px;\n  }\n}\n.am-fade-slide-enter-active {\n  transition: opacity 180ms var(--am-spring), transform 180ms var(--am-spring);\n}\n.am-fade-slide-leave-active {\n  transition: opacity 105ms ease-out, transform 105ms ease-out;\n}\n.am-fade-slide-enter-from {\n  opacity: 0;\n  transform: translateY(6px);\n}\n.am-fade-slide-leave-to {\n  opacity: 0;\n  transform: translateY(-4px);\n}\n.am-nav-push-enter-active,\n.am-nav-pop-enter-active {\n  transition: opacity 195ms var(--am-spring), transform 210ms var(--am-spring);\n  will-change: opacity, transform;\n}\n.am-nav-push-leave-active,\n.am-nav-pop-leave-active {\n  transition: opacity 110ms ease-out, transform 115ms ease-out;\n  will-change: opacity, transform;\n}\n.am-nav-push-enter-from {\n  opacity: 0;\n  transform: translate3d(22px, 0, 0);\n}\n.am-nav-push-leave-to {\n  opacity: 0;\n  transform: translate3d(-14px, 0, 0);\n}\n.am-nav-pop-enter-from {\n  opacity: 0;\n  transform: translate3d(-22px, 0, 0);\n}\n.am-nav-pop-leave-to {\n  opacity: 0;\n  transform: translate3d(14px, 0, 0);\n}\n.am-eq {\n  display: inline-flex;\n  align-items: flex-end;\n  gap: 2px;\n  height: 12px;\n}\n.am-eq span {\n  width: 2.5px;\n  border-radius: 2px;\n  background: currentColor;\n  animation: am-eq-bounce 1s ease-in-out infinite;\n}\n.am-eq span:nth-child(1) {\n  height: 55%;\n  animation-delay: 0ms;\n}\n.am-eq span:nth-child(2) {\n  height: 100%;\n  animation-delay: 180ms;\n}\n.am-eq span:nth-child(3) {\n  height: 40%;\n  animation-delay: 340ms;\n}\n.am-eq span:nth-child(4) {\n  height: 80%;\n  animation-delay: 110ms;\n}\n@keyframes am-eq-bounce {\n  0%, 100% {\n    transform: scaleY(0.35);\n  }\n  50% {\n    transform: scaleY(1);\n  }\n}\n@keyframes am-spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.am-spin {\n  animation: am-spin 680ms linear infinite;\n}\n";bridge.root.append(style);bridge.onDispose(()=>style.remove());return __ceruDeps.sdk.mountComponent(SettingsView_default,bridge);};};

const surfaces = {
"login": ViewLoginSurface,
"recommend": ViewRecommendSurface,
"hub": ViewHubSurface,
"settings": ViewSettingsSurface
};

// Embedded static resources
const resources = {"third-party-notices":{"type":"text","value":"# Third-Party Notices\n\nThis CeruMusic v3 plugin (`ceru.netease-account`) is licensed under the MIT License and includes protocol request formatting references and dependencies from the following open-source projects:\n\n1. **NeteaseCloudMusicApiEnhanced / NeteaseCloudMusicApi** (MIT License)\n   - Copyright (c) 2013-2022 Binaryify & contributors\n   - Repository: https://github.com/NeteaseCloudMusicApiEnhanced/api-enhanced\n   - EAPI request formatting and endpoint references adapted from the original `ceru.netease-account` plugin and API documentation. The upstream API server is not bundled.\n\n2. **Ncrust** (reference for `api-enhanced#167` scrobble `clientlog` `os=osx` endpoint behavior)\n   - Repository: https://github.com/GuitaristRin/Ncrust\n\n3. **@shiqianjiang/ceru-plugin-sdk** (MIT License)\n   - Copyright (c) 2026 Ceru Music contributors\n   - Repository: https://github.com/CeruMusic/CeruMusic-Plugin-Cli\n\n4. **Vue 3** (MIT License)\n   - Copyright (c) 2018-present Yuxi (Evan) You\n   - Repository: https://github.com/vuejs/core\n\n5. **qrcode** (MIT License) & **dijkstrajs** (MIT License)\n   - Copyright (c) 2012 Ryan Day & Wyatt Baldwin\n   - Repository: https://github.com/soldair/node-qrcode\n\n6. **lucide-vue-next** (ISC License)\n   - Copyright (c) 2020-present Lucide Contributors\n   - Repository: https://github.com/lucide-icons/lucide\n\n---\n\n## 免责声明 (Disclaimer)\n\n本插件仅用于访问、处理与播放你本人合法获取或拥有合法授权的音频与个人曲库（如本人账号购买、订阅、上传至个人云盘或合法下载的音乐），目的是让这些内容能在你自己的设备上正常聆听与管理。\n\n- 请勿用于绕过付费、批量抓取、传播他人作品或任何侵犯版权的用途。\n- 获取或处理的音频与歌词内容仍受原始版权及平台协议约束，不因传输或格式处理而改变。\n- 使用者需自行承担合规使用责任；项目作者不对任何违规或滥用行为负责。\n\n---\n\n## MIT License\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the \"Software\"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE.\n","mime":"text/plain"},"skill.wy-assistant":{"type":"text","value":"---\nname: wy-assistant\ndescription: 网易云音乐（wy）智能选曲、私人 FM / 心动模式、音乐云盘、听歌排行与收藏同步助手\n---\n\n# 网易云音乐智能选曲与同步助手\n\n当用户提出以下需求时，优先调用对应具名工具完成操作：\n\n- **个性化推荐 / 热搜** → `wy_daily_recommend`（`section`: `all` | `daily` | `playlists` | `new` | `hot`）\n- **私人 FM / 心动模式 / 相似歌曲漫游** → `wy_personal_fm`（`action`: `start` | `stop` | `status` | `trash`，`mode`: `fm` | `intelligence` | `current`）\n- **探索歌手代表作与专辑** → `wy_artist_explore`（传入歌手名或数字 ID）\n- **同步「我喜欢的音乐」到本地** → `wy_sync_favorites`（涉及写库需确认，默认增量同步不删歌）\n- **查询听歌等级、村龄、本周/全部听歌排行** → `wy_listening_report`\n- **浏览网易云个人云盘与空间用量** → `wy_cloud_drive`\n\n## 注意事项\n- 未登录状态下仍可查询热搜、公开推荐歌单、新歌首发及歌手信息；涉及日推、私人 FM、心动模式、云盘、听歌排行与同步红心需提示用户先扫码或导入 Cookie 登录。\n- 回答时简洁列出关键曲名、歌手与统计数值，不要虚构未返回的播放链接或会员状态。\n","mime":"text/markdown"}};

// Public plugin exports

exports.activate = LogicMain;

exports.surfaces = surfaces;

exports.resources = resources;
