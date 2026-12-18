# QQ音乐 v3 (`ceru.qq-account`)

澜音 (CeruMusic) v3 插件，提供音源 `tx` 的完整曲库、账号登录、个性化推荐、歌单同步与听歌报告体验。

## 兼容范围与安装

- **兼容要求**：Host API `^3.2.0`（`ceru-js@1`），澜音桌面端 `>= 2.8.0`。
- **安装方式**：在澜音桌面端 **设置 → 插件管理 → 插件市场** 中安装「QQ音乐」，或下载本目录下的 `plugin.js` 通过「从文件安装」导入并启用。
- **桌面入口**：
  - 顶部右上角通用账号胶囊：QQ / 微信扫码或 Cookie 登录、多账号切换与退出。
  - 首页发现（当音源选中 `tx` 时展示）：「现在就听」个性化推荐标签页、「歌单」64+ 官方分类广场、「排行榜」巅峰榜。
  - 左侧导航栏（当音源选中 `tx` 时展示）：「我的 QQ音乐」抽屉（我的曲库 / 听歌报告 / 歌手与专辑 / 偏好设置）。
  - 歌单页与导入菜单：「QQ音乐歌单」分区、「导入 QQ音乐歌单」链接解析导入。
  - 小酱 AI 助手：注册 5 个具名工具（`tx_daily_recommend`、`tx_personal_radio`、`tx_artist_explore`、`tx_sync_favorites`、`tx_listening_report`）及配套 Skill。

## 用户可见功能

- **账号与游客双模式**：未登录可直接搜索、浏览公共歌单/榜单并试听公开曲目；登录后解锁每日 30 首今日私享、听歌雷达、会员高音质、收藏歌单与听歌报告，并支持 `refresh_key` 无感续期。
- **8 档音质与 QMCv2 流解密**：支持 `128k` 至 `master`（SVIP 臻品母带）解析；加密 `.mflac` / `.mgg` 流通过沙盒流转换器按偏移实时解密，支持任意拖动进度。
- **QRC 逐字歌词与超清封面**：解析 QRC 逐字时间轴、中文译文与罗马音，注册 `.qrc` 歌词转换器；实现 `tracks.artworkHires` 超清母带原图封面协议及热门/最新评论。
- **红心/歌单双向同步与听歌时长回传**：支持点红心实时同步至 QQ「我喜欢」、本地与 QQ 自建歌单双向同步；播放时可将听歌记录与时长实时回传至官方统计接口（可在插件设置中关闭），并在「听歌报告」查看今日时长、音力值等级、音乐画像与最近播放。
- **前台活跃页自动刷新与 0ms 二级页体验**：支持页面在前台可见时按需静默轮询刷新曲库与听歌报告、红心/同步变更即时联动刷新；歌单卡片支持悬停预取（90s SWR 共享缓存）、一键直放与毛玻璃右键快捷菜单，歌单/歌手/专辑/听歌档案二级页 0ms 即时推入，并在转场首帧绘制前无跳变精准恢复父级滚动位置与已缓存封面显示。

## 权限、网络与凭据说明

- **请求权限**：
  - `network.request`：访问 `u.y.qq.com`、`c.y.qq.com`、`y.qq.com`、`ptlogin2.qq.com`、`open.weixin.qq.com`、`stat6.y.qq.com`、`y.gtimg.cn` 及 `*.qqmusic.qq.com` 音频流节点。
  - `credentials.use`：仅限向 `https://u.y.qq.com` 附加宿主账号保险箱中的所选账号凭据。
  - `streams.transform`：在插件沙盒内实时解密加密无损与母带音频流。
  - `player.control` / `player.read`：发起推荐与电台播放，读取播放进度用于电台自动续歌和听歌时长回传。
  - `library.read` / `library.write` / `library.delete` / `library.intercept`（可选权限）：用于红心实时拦截同步及澜音歌单与 QQ 歌单双向同步。
- **账号与数据存储**：用户使用自己的 QQ 或微信账号扫码（或粘贴个人 Cookie）登录；敏感凭据仅保存在澜音宿主加密账号保险箱中，插件本地隔离存储仅保存界面开关偏好、非敏感会话元数据与最近播放曲目缓存，不包含任何内置账号、API Key 或私钥。

## 验证记录与反馈

- **已执行验证**：在 Node.js 22 环境下通过 `npm run check:compat`、`npm run typecheck`、`npm run build`、`npm run validate` 及 `npm test`（9 项沙盒契约、回归与真实接口联调测试全部通过，覆盖条件挂载、歌单/榜单/搜索/QRC 歌词、超清原图封面、QMCv2 随机偏移流解密、在听状态同步与听歌时长上报、秒级单位换算、重启后最近播放持久化、收藏游标与本地歌单探测，以及前台轮询、90s SWR 跨入口预取缓存、红心失效重验证与 0ms 子页拉取）；并通过本仓库 `npm test` 静态索引校验。
- **未覆盖范围**：CI 仅执行静态制品与索引校验；真实会员账号扫码登录与 SVIP 母带授权依赖用户在目标桌面端使用个人账号验收。
- **作者与许可**：作者 `CeruMusic` · `MIT` 许可证 · 第三方开源声明见 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。
- **源码与问题反馈**：[timeshiftsauce/ceru-qqaccount-music](https://github.com/timeshiftsauce/ceru-qqaccount-music)（Issues 反馈：`https://github.com/timeshiftsauce/ceru-qqaccount-music/issues`）。
