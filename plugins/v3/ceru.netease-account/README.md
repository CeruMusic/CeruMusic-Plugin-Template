# 网易云音乐 v3 (`ceru.netease-account`)

澜音 (CeruMusic) v3 插件，提供音源 `wy` 的完整曲库、账号登录、个性化推荐、私人云盘、红心/歌单双向同步与听歌报告体验，并由原官方发布密钥完成 Ed25519 签名（`verified-trusted`）。

## 兼容范围与安装

- **兼容要求**：Host API `^3.2.0`（`ceru-js@1`），澜音桌面端 `>= 2.8.0`。
- **安装与升级**：
  - 在澜音桌面端 **设置 → 插件管理 → 插件市场** 中安装或升级「网易云音乐」，或下载本目录下的 `plugin.js` 通过「从文件安装」覆盖导入并启用。
  - 与旧版 `ceru.netease-account`（`1.6.4` 及 v2 `1.2.3`）保持相同插件 ID，可原地升级；旧版存储的 `netease.session.v1` 自动兼容。
  - 从 `1.6.4` 升级后无需退出重登：插件内置桌面端环境指纹自动补齐与 `-460` 风控回退机制，现存会话可直接正常同步红心。
- **桌面入口**：
  - 顶部右上角通用账号胶囊：网易云 App 扫码（本地生成二维码）或粘贴个人 Cookie (`MUSIC_U`) 双通道登录，支持多账号切换与退出。
  - 首页发现（当音源选中 `wy` 时展示）：「现在就听」个性化推荐标签页、「歌单」5 大维度 70+ 官方分类与精品歌单广场、「排行榜」。
  - 左侧导航栏（当音源选中 `wy` 时展示）：「我的网易云」抽屉（我的曲库 / 个人云盘 / 听歌报告 / 歌手与专辑 / 偏好设置）。
  - 歌单页与导入菜单：「网易云歌单」分区、「导入网易云歌单」链接/分享文本解析导入。
  - 小酱 AI 助手：注册 6 个具名工具（`wy_daily_recommend`、`wy_personal_fm`、`wy_artist_explore`、`wy_sync_favorites`、`wy_listening_report`、`wy_cloud_drive`）及配套 `wy-assistant` Skill。

## 用户可见功能

- **账号与游客双模式**：未登录可直接搜索、浏览公共歌单/精品歌单/排行榜并试听公开曲目；登录后解锁每日 30 首推荐、私人 FM、心动智能模式、个人音乐云盘、会员高音质、歌单管理与听歌报告。
- **私人 FM / 心动模式 / 相似漫游**：三模式电台（支持「不喜欢」移入垃圾桶及指定歌曲为种子开启相似漫游），播至队尾无缝续歌，退出一键还原原播放队列。
- **8 档音质与个人云盘**：覆盖 `128k` / `192k` / `320k` / `flac` / `hires` / `atmos` / `atmos_plus` / `master`（默认阻止仅试听片段以触发跨源换源，设置内可开启试听）；支持个人云盘空间用量展示与优先云盘音轨播放。
- **YRC 逐字歌词、超清封面与评论**：解析 YRC 逐字时间轴、`ytlrc` 译文与 `yromalrc` 罗马音并注册 `wy-yrc` 歌词转换器；实现 `tracks.artworkHires` 超清封面协议（默认改写至 `1024y1024`，界面封面 `800y800`）及热门/最新评论。
- **红心/歌单双向同步与桌面端风控兼容**：
  - 点红心实时同步网易云「我喜欢的音乐」，过滤插件自身镜像同步回声，异常提示 8 秒防抖节流。
  - 补齐 NetEase Desktop `3.1.17.204416` 的 `Cookie` 与 EAPI 加密 `header` 指纹字段（`os=pc`、`appver`、`osver`、`deviceId`、`mobilename`、`buildver`、`__csrf`、`MUSIC_U`、`NMTID`），并支持对历史 Vault 登录会话自动回退补齐桌面端 Cookie，解决 `/eapi/radio/like` 触发 `-460`（「检测到您的网络环境存在风险」）的问题；幂等放行 `code: 502`。
  - 支持新建/删除自建歌单、取消收藏歌单、拉取到本地及将本地歌单反向推送到网易云。
- **听歌打卡与听歌报告**：基于 `clientlog.music.163.com/eapi/feedback/weblog`（`os=osx`）上报 `startplay` 与达标 `playend` 记录，修复静默丢弃问题；展示等级进度、累计听歌首数、村龄、每日签到、本周/全部听歌排行及跨重启本地最近播放合并。
- **流畅交互体验**：Apple Music 绯红毛玻璃风格（自适应浅/深色主题）、0ms 二级页切换、90s SWR 悬停预取、前台可见页静默自动轮询、滚动位置恢复、毛玻璃右键菜单及宿主原生 toast 提示。

## 权限、网络与凭据说明

- **请求权限**：
  - `network.request` (`wy.network`)：访问 `interfacepc.music.163.com`、`clientlog.music.163.com`、`music.163.com` 及 `*.music.126.net` 封面与媒体资源。
  - `credentials.use` (`wy.credential`)：仅限向 `https://interfacepc.music.163.com` 附加宿主账号保险箱中的所选账号凭据。
  - `player.control` (`wy.player.control`) / `player.read` (`wy.player.read`)：更新播放队列并发起播放，读取播放进度与结束事件以回传听歌打卡与续歌。
  - `library.read` / `library.write` / `library.delete` / `library.intercept`（可选权限）：用于红心实时同步及澜音歌单与网易云歌单双向同步。
- **账号与数据存储**：用户使用自己的网易云账号扫码（或粘贴个人 Cookie）登录；敏感凭据保存在宿主加密账号保险箱中，插件隔离存储仅保存 `wy.deviceId.v1`、界面偏好、会话同步信息（含 `clientlog` 打卡与历史 Vault 会话风控兼容所需的 `scrobbleCookie`）及本地最近播放缓存，不包含任何内置账号、API Key 或私钥。

## 免责声明

本插件仅用于访问、处理与播放你本人合法获取或拥有合法授权的音频与个人曲库（如本人账号购买、订阅、上传至个人云盘或合法下载的音乐），目的是让这些内容能在你自己的设备上正常聆听与管理。

- 请勿用于绕过付费、批量抓取、传播他人作品或任何侵犯版权的用途。
- 获取或处理的音频与歌词内容仍受原始版权及平台协议约束，不因传输或格式处理而改变。
- 使用者需自行承担合规使用责任；项目作者不对任何违规或滥用行为负责。

## 验证记录与反馈

- **2.0.2 更新**：
  - 为 `.am-viewport`、`.am-page-inner`、`.am-tab-body` 与 `TrackRow` 的 `.am-track-body` 增加 `contain: inline-size` 固有行内尺寸隔离，彻底阻断长单行曲目/歌手/专辑名的 `min-content` 宽度跨 ShadowRoot 冒泡撑开澜音宿主 `HomeLayout` 右侧 `<t-layout style="flex: 1">`（默认 `min-width: auto`）导致的整窗横向溢出与右上角标题栏被顶出视口问题。
- **2.0.1 更新**：
  - 三列统计卡片与热度柱状图改为等宽响应式 `grid`（`minmax(0, 1fr)`）并补齐 `min-width: 0` / `overflow-x: clip` 容器约束。
  - 完善全权限拒绝提示与登录防误导机制：登录打开时若 `wy.credential` 已被拒绝，立刻弹出原生 warning toast 并更新弹窗提示；扫码/Cookie 登录完成前与所有 Vault 请求前显式校验 `wy.credential`（并兜底捕获宿主 `未授权此来源使用账号凭据` 异常）；全部 8 项权限补齐中文权限名与「设置 → 插件管理 → 网易云音乐 → 权限管理」指引 toast。
- **制品摘要**：`sha256:d3832df35fcafcee941c6471e812eecd6708060eae78647292c778fb8d2d140a`（`793,024` bytes，`codeDigest: sha256:859643b581e83a4045943fd20965cef3188ffbf442b635feb96baa92873d961c`，Ed25519 签名 `verified-trusted`）。
- **已执行验证**：
  - 源码工程：`npm run check:compat`、`npm run typecheck`、`npm run build`、`ceru-plugin sign`、`ceru-plugin validate --trusted-key`（`signature: "verified-trusted"`、`personalized: false`、`migrationWarnings: []`）、`npm test`（`9/9` 全部通过）及真实 TDesign Flex 宿主布局挂载 `ViewHubSurface` 全标签页（`library` / `report` / `explore` / `settings`，`760`/`1102`/`1440px`）零宿主撑宽与零横向溢出验证。
  - 本目录仓库：`npm test -- --write-index` 与 `npm test` 静态索引校验通过。
- **未覆盖范围**：CI 仅执行静态制品与索引校验；真实个人账号红心写入、权限切换与会员音质解析需用户在目标桌面端使用本人账号验收。
- **作者与许可**：作者 `CeruMusic` · `MIT` 许可证 · 第三方开源声明见 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。
- **问题反馈**：[CeruMusic/CeruMusic-Plugin-Template Issues](https://github.com/CeruMusic/CeruMusic-Plugin-Template/issues)。
