# 酷狗音乐 v3 (`ceru.kugou-account`)

澜音 (CeruMusic) v3 插件，提供音源 `kg` 的完整曲库、账号登录与自动续期、概念版畅听 VIP 签到、个性化推荐、个人音乐云盘、歌单同步与听歌等级报告体验。

## 兼容范围与安装

- **兼容要求**：Host API `^3.2.0`（`ceru-js@1`），澜音桌面端 `>= 2.8.0`。
- **安装方式**：在澜音桌面端 **设置 → 插件管理 → 插件市场** 中安装「酷狗音乐」，或下载本目录下的 `plugin.js` 通过「从文件安装」导入并启用。
- **桌面入口**：
  - 顶部右上角通用账号胶囊：酷狗 App / 微信扫码或 Cookie 登录、多账号切换与退出。
  - 首页发现（当音源选中 `kg` 时展示）：「现在就听」个性化推荐标签页、「歌单」多维度官方分类广场、「排行榜」酷狗 50+ 官方榜。
  - 左侧导航栏（当音源选中 `kg` 时展示）：「我的酷狗音乐」中心（我的曲库 / 个人云盘 / 听歌报告 / 歌手与专辑 / 偏好设置）。
  - 歌单页与导入菜单：「酷狗音乐歌单」分区（登录且选中 `kg` 时按需展示）、「导入酷狗音乐歌单」链接或 ID 解析导入。
  - 小酱 AI 助手：注册 5 个具名工具（`kg_daily_recommend`、`kg_personal_radio`、`kg_artist_explore`、`kg_sync_favorites`、`kg_listening_report`）及配套 Skill（`kg-assistant`）。

## 用户可见功能

- **账号、自动续期、概念版 VIP 与重登引导**：未登录可直接搜索、浏览公共歌单/榜单并试听公开曲目；登录后解锁每日 30+ 首专属推荐、风格雷达、会员高音质、个人云盘、收藏歌单与听歌等级报告，并支持**概念版畅听 VIP 每日一键签到领取**。内置 **6h 主动阈值 + 标准版/概念版 `t1`/`t2` 双通道续期 + `/v3/get_my_info` 用户中心在线保活兜底 + `20018` 被动无感恢复**（隔离跨 `appid=3116` 与下游子服务错误码，杜绝误杀有效登录态）及旧版宿主退出重登 `boundPlatformId` 隔离兼容；当令牌真正不可恢复过期时自动弹出独立重新登录窗口并原地恢复会话，权限被拒绝时通过宿主原生 Toast 指引前往「设置 → 插件管理 → 酷狗音乐 → 权限管理」开启。
- **8 档音质与个人音乐云盘**：支持 `128k` / `192k` / `320k` / `flac` / `hires` / `atmos`（蝰蛇全景声）/ `atmos_plus`（全景增强）/ `master`（蝰蛇超清母带 192kHz/24bit）批量动态权益富化、静默低码率 MP3 降级拦截与多通道（`/v6/priv_url` + 标准版/概念版 `/v5/url`）级联解析；支持浏览并直连播放**个人音乐云盘**私藏曲目。
- **KRC 逐字歌词、超清封面与歌曲评论**：内置 KRC XOR+Zlib 解密，还原逐字卡拉 OK 时间轴、多语言 Base64 内嵌中文翻译与逐字罗马音注音，同时向宿主注册 `.krc` 本地歌词解析与导出器；实现 `tracks.artworkHires` 超清封面零网络延迟改写（`1080×1080`）及无状态 32 位 `hash` 反查热门/最新评论与所属专辑。
- **红心/歌单双向同步与听歌历史、等级时长实时回传**：支持点红心实时同步至酷狗「我喜欢」（原生 Toast + 自回声过滤 + 限流保护）、本地与酷狗自建歌单双向同步及纯 JS RSA 自建歌单管理；点播自动引导开启播放读取权限，开播 3.5s 即实时同步云端播放历史（自动探测并记住令牌归属平台，消除跨版本业务错误刷屏，打开酷狗 App 即见「最近播放」），支持播放中每 45s 断点保活、手机端锁屏后台切歌时长自动补偿，并按令牌归属平台动态匹配标准版 `1005` / 概念版 `3116` 协议与 RSA 公钥向官方听歌等级接口（`/v2/get_grade_info`）精准回传 `d_sec` 秒级基线并按上游回执真实对账（可在插件设置中关闭），在「听歌报告」查看今日时长、听歌等级、常听排行与跨重启持久化的最近播放。
- **桌面与手机端全尺寸自适应、触底加载与原生 Toast 交互**：全量采用宿主原生 Toast 反馈与全链路结构化脱敏日志；侧边栏「我的酷狗音乐」针对手机 App 窄屏触控重构为双行紧凑吸顶栏、四栏等宽防截断分段导航、2×2 快捷操作栏、双列封面网格、三列圆头像歌手架、底部安全区抽屉式弹窗与触屏曲目操作菜单；支持前台可见时静默轮询刷新、歌单与云盘曲目触底自动无限加载、悬停预取（90s SWR 共享缓存），以及歌单/歌手/专辑二级页 0ms 元信息即时推入与父级滚动位置还原。

## 权限、网络与凭据说明

- **请求权限**：
  - `network.request`（`kg.network`）：访问 `gateway.kugou.com`、`openapicdn.kugou.com`、`openapi.kugou.com`、`mobilecdn.kugou.com`、`complexsearch.kugou.com`、`searchtip.kugou.com`、`msearch.kugou.com`、`tracker.kugou.com`、`trackercdn.kugou.com`、`lyrics.kugou.com`、`login-user.kugou.com`、`userservice.kugou.com`、`userinfo.user.kugou.com`、`everydayrec.service.kugou.com`、`listen.service.kugou.com`、`mcloudservice.kugou.com`、`imge.kugou.com` 等官方曲库与音频流节点。
  - `credentials.use`（`kg.credential`）：仅限向酷狗官方网关与账号中心附加宿主账号保险箱中的所选账号凭据。
  - `player.control` / `player.read`（`kg.player.control` / `kg.player.read`）：发起推荐与私人 FM/漫游电台播放，读取播放进度用于电台自动续歌和听歌等级时长回传。
  - `library.read` / `library.write` / `library.delete` / `library.intercept`（可选权限）：用于红心实时拦截同步及澜音歌单与酷狗自建歌单双向同步。
- **账号与数据存储**：用户使用自己的酷狗或微信账号扫码（或粘贴个人 Cookie）登录；敏感凭据仅保存在澜音宿主加密账号保险箱中，插件隔离存储仅保存界面开关偏好、真实 `dfid` 设备标识缓存与最近播放元数据，不包含任何内置账号、API Key 或私钥，且日志全程自动脱敏。

## 免责声明

本插件仅用于访问、处理与播放你本人合法获取或拥有合法授权的音频与个人曲库（如本人账号购买、订阅或合法上传至个人云盘的音乐），目的是让这些内容能在你自己的设备上正常聆听与管理。

- 请勿用于绕过付费、批量抓取、传播他人作品或任何侵犯版权的用途。
- 实时解码或处理的音频与歌词内容仍受原始版权及平台协议约束，不因传输或格式处理而改变。
- 使用者需自行承担合规使用责任；项目作者不对任何违规或滥用行为负责。

## 验证记录与反馈

- **制品摘要（SHA-256）**：`e174d4a6a3e32feadb2da9ab6d8228e9807051ee8b57e779d30e311638b50095`（`1,296,817` bytes，`codeDigest: sha256:ff43ea2722844881567c298a7801e49144808f727a5d726d9f4f414c649a03c6`）。
- **已执行验证**：在 Node.js 22 环境下通过 `npm run check:compat`、`npm run typecheck`、`npm run build`、`npm run validate` 及 `npm test`（15 项沙盒契约、回归与真实接口联调测试全部通过，覆盖 `kg` 标识与条件挂载、KRC XOR+Zlib 逐字/译文/罗马音解密与转换导出、真实曲库搜索 `viper_clear` 192kHz/24bit 母带与全景声音质富化/四分类联想/热搜、6 大维度分类广场/50+ 官方榜单/公开歌单分页与导入、纯 JS `BigInt` RSA 真实 `dfid` 注册与无状态 32 位 `hash` 播放解析/KRC 歌词/`1080×1080` 超清封面/评论与专辑反查、发现页 0ms 歌单元信息透传与私人漫游电台生命周期、纯 JS 无 DOM 二维码编码扫码/Cookie 登录与旧版宿主 `boundPlatformId` 隔离校验、概念版 VIP 签到/红心拦截 Toast/本地歌单真实曲目数探测、开播自动引导 `kg.player.read` 授权/真实 `PlayerState.status="playing"` 与无 `hash` `ListeningTrack` 双索引匹配对账/开播 3.5s 云历史同步/手机端锁屏后台切歌墙钟时长补偿/`/v2/get_grade_info` 标准版 `1005` 与概念版 `3116` 令牌协议自动匹配及跨版本基线重对齐/上游回执真实对账防内存虚增/`lyrics.kugou.com` `errcode=200` 消除误告警/`/v3/get_my_info` 跨整秒边界 `clienttime` 锁定防 `20006` 签名偏斜/冗余 `歌手 - ` 曲名头部剥离及 5 个 AI 工具、6h 主动续期/标准版+概念版 `t1`/`t2` 双通道续期/`/v3/get_my_info` 用户中心在线保活/跨 `appid=3116` 与子服务错误码防误杀隔离/实时令牌 Cookie 优先防 Vault 旧凭据覆盖/不可恢复过期重登窗口/权限拒绝 Toast 指引、纯 JS `EME-PKCS1-v1_5` 自建歌单删除/云盘单块 UTF-8 同构 AES 双向加解密/歌手与专辑 KMR `audio_name` 真实歌名与时长解析/母带静默 MP3 降级拦截及全链路结构化脱敏日志校验，以及云歌单/云盘曲目 `.mp3`/`.flac`/`.kgm` 原始文件扩展名后缀剥离、`singerinfo`/`albuminfo` 歌手专辑元数据补齐与旧版持久化最近播放缓存标题自动清洗）；并在无头 Chrome + 澜音 `component-view` ShadowRoot 宿主模拟器下完成亮/暗双主题、`320px`–`1440px` 共 19 组手机端与桌面端视口像素级零溢出零截断（`clippedCount: 0`）与全流程 UI 交互验收，且通过本仓库 `npm test` 静态索引校验。
- **未覆盖范围**：CI 仅执行静态制品与索引校验；真实会员账号扫码登录与蝰蛇超清母带授权依赖用户在目标客户端使用个人账号验收。
- **作者与许可**：作者 `CeruMusic` · `MIT` 许可证 · 第三方开源声明见 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。
- **源码与问题反馈**：[timeshiftsauce/ceru-kugou-account](https://github.com/timeshiftsauce/ceru-kugou-account)（Issues 反馈：`https://github.com/timeshiftsauce/ceru-kugou-account/issues`）。
