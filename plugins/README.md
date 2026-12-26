# 社区插件目录

订阅源按插件 API 版本拆分。订阅地址长期指向 `main` 分支，更新索引即可获取仓库中最新的插件版本。

| 版本 | 订阅索引                       | 当前收录 |
| ---- | ------------------------------ | -------: |
| v2   | [index.v2.json](index.v2.json) |        7 |
| v3   | [index.v3.json](index.v3.json) |        8 |
| 全部 | [index.json](index.json)       |       15 |

订阅时使用对应 JSON 文件的 Raw 地址：

- v2：`https://raw.githubusercontent.com/CeruMusic/CeruMusic-Plugin-Template/main/plugins/index.v2.json`
- v3：`https://raw.githubusercontent.com/CeruMusic/CeruMusic-Plugin-Template/main/plugins/index.v3.json`
- 全部：`https://raw.githubusercontent.com/CeruMusic/CeruMusic-Plugin-Template/main/plugins/index.json`

索引中的每项包含插件 API 版本、当前版本、说明、源码页、直接下载地址和 SHA-256。下载地址指向本仓库公开的单文件插件。订阅端刷新索引并比较版本或摘要，即可发现更新。

## v2 插件

| 插件                                                 |  版本 | 作者                | 说明                                           | 源码   |
| ---------------------------------------------------- | ----: | ------------------- | ---------------------------------------------- | ------ |
| [哔哩哔哩音源](v2/ceru.bilibili/README.md)           | 1.0.2 | CeruMusic           | 搜索、收藏夹、分 P、排行榜、字幕歌词与音频播放 | 未提供 |
| [洛雪歌单导入](v2/ceru.lx-playlist-import/README.md) | 1.0.0 | CeruMusic           | 导入 LX Music 导出的歌单文件                   | 未提供 |
| [Navidrome](v2/ceru.navidrome/README.md)             | 1.1.1 | CeruMusic           | 接入自建音乐库、歌单、播放与歌词               | 未提供 |
| [网易云账号](v2/ceru.netease-account/README.md)      | 1.2.3 | CeruMusic           | 扫码登录、每日推荐与个人歌单                   | 未提供 |
| [音枢歌单同步](v2/ceru.webdav-sync/README.md)        | 0.3.5 | Yecho               | 与音枢及其他客户端双向同步歌单                 | 未提供 |
| [私人漫游](v2/chaochao.roam/README.md)               | 0.2.0 | chaochao × DeepSeek | 根据当前播放歌曲推荐并自动续播                 | 未提供 |
| [波点音乐](v2/lemon.bodian-account/README.md)        | 1.7.0 | lemon               | 账号、音源、歌单同步与私人推荐                 | 未提供 |

## v3 插件

| 插件                                              |   版本 | 作者                | 说明                                                                | 源码                                                                         |
| ------------------------------------------------- | -----: | ------------------- | ------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| [酷狗音乐](v3/ceru.kugou-account/README.md)       |  1.0.0 | CeruMusic           | 扫码/Cookie 登录与概念版 VIP、现在就听与漫游、8 档母带与云盘、KRC 歌词与听歌报告 | [源码仓库](https://github.com/timeshiftsauce/ceru-kugou-account)             |
| [网易云音乐](v3/ceru.netease-account/README.md)   |  2.0.4 | CeruMusic           | 扫码/Cookie 登录、现在就听与 FM/漫游、8 档音质与云盘、YRC 歌词与听歌报告 | 未提供                                                                       |
| [QQ音乐](v3/ceru.qq-account/README.md)            |  1.0.6 | CeruMusic           | 扫码登录、现在就听与电台、8 档母带流解密、QRC 歌词、歌单与听歌报告  | [源码仓库](https://github.com/timeshiftsauce/ceru-qqaccount-music)           |
| [繁体歌词](v3/ceru.traditional-lyrics/README.md)  |  1.1.0 | 澜音                | OpenCC 简繁歌词转换，保留逐字时间轴与罗马音                         | [源码仓库](https://github.com/timeshiftsauce/ceru-plugin-traditional-lyrics) |
| [私人漫游 V3](v3/chaochao.roam.v3/README.md)      |  0.7.1 | chaochao × DeepSeek | 跨音源推荐、自动续播和曲风探索                                      | 未提供                                                                       |
| [波点音乐](v3/lemon.bodian-account/README.md)     |  2.1.0 | lemon               | 账号、音源、歌单同步与私人推荐                                      | 未提供                                                                       |
| [澜音伴屏](v3/local.lan-remote/README.md)         | 0.1.39 | 时迁酱              | 局域网遥控、同步歌词、队列与浏览器接力播放                          | [源码仓库](https://github.com/timeshiftsauce/ceru-lan-remote)                |
| [麻匪壁纸驱动器](v3/local.lyric-bridge/README.md) |  1.0.4 | 时迁酱              | Wallpaper Engine 麻匪壁纸联动，同步封面、进度、歌词与播放控制       | 未提供                                                                       |

索引条目的 `source` 指向本投稿页，`sourceCode` 是可选字段，只填写作者自己的公开源码仓库地址，不填写本投稿仓库的成品目录。如果作者未开源或暂未提供仓库，列表显示“未提供”。新投稿会根据构建产物中的 manifest 自动进入对应版本索引。相同插件 ID 的跨版本制品放在 `plugins/v2/` 或 `plugins/v3/` 下，索引保留各自 API 版本。

每个插件使用独立目录，包含 `plugin.json`、`README.md` 和公开版 JavaScript 文件，也可以提供 HTTPS 下载地址及 SHA-256。投稿规则见 [CONTRIBUTING.md](../CONTRIBUTING.md)。不得提交个人卡密、激活信息或私钥；CI 只进行静态校验，不运行插件。
