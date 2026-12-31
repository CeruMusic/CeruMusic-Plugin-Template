# 波点音乐 · 澜音 v3 插件

<img src="docs/bodian-logo.webp" width="72" height="72" alt="波点音乐" align="right" />

一个自包含的澜音（Ceru Music）3.0 音源与账号插件：波点音乐账号、搜索播放、歌词、歌单、歌曲收藏 / 取消收藏、私人推荐电台、发现页歌单 / 排行榜 / 个性化推荐。

- 插件 id：`lemon.bodian-account`
- 音源 id：`bd`
- 版本：2.4.4（v3）
- 作者：lemon
- 需要澜音 2.5.0 及以上；2.0–2.4 请使用 [`legacy-v2/plugin.js`](legacy-v2/plugin.js)

## 功能

| 功能 | 说明 |
| --- | --- |
| 扫码 / 手机号登录 | 宿主账号弹窗内扫码；自定义视图同时提供手机号验证码登录 |
| 音源 | 搜索、播放地址解析、歌词，支持 128k / 192k / 320k / flac 可解码档位 |
| 收藏 / 取消收藏 | Hook 显式调用 `next()` 委托宿主更新本地红心与歌单，同时通过 `track.like` 把波点歌曲加入 / 移出波点「我喜欢」 |
| 收藏状态同步 | 把波点「我喜欢」镜像到本地「我的喜欢」，宿放心形与波点状态一致；与红心写入串行协调，同步期间有新红心操作时按最新状态补同步；远端列表不完整时只补歌、不删歌 |
| 歌曲评论 | 对接澜音评论浮层：热门 / 最新评论与回复（只读） |
| 私人推荐 | 侧边栏「私人推荐」：一键开启电台（替换队列、顺序播放，播到最后一首自动追加下一批）；抽屉实时显示「进行中 / 共 N 首 · 第 M 批」，并可随时点「退出私人推荐」还原原来的播放列表与播放模式（原队列超过 1000 首时分片还原）；切去播别的歌单时会自动停台，只还原开启前的播放模式、保留你新选的队列；「发现」页在电台进行中也会把顶部按钮换成「退出私人推荐」 |
| 发现页 · 歌单 | 宿主原生歌单页：分类目录、分类歌单、歌单搜索（需当前音源选中「波点音乐」） |
| 发现页 · 排行榜 | 宿主原生排行榜页：榜单目录 + 榜单歌曲分页 |
| 发现页 · 发现 | 独立「发现」标签页展示每日推荐分区（个性化歌单 / 偶遇心动单曲 / 心动收藏相似推荐），支持「私人推荐」「换一批」 |
| 下载 / 分享 | 支持宿主原生的下载与分享：声明 `downloads.create` 权限；分享由 `sharing` 描述符（`provider.sharing.describe`，带 `resolver` 身份）与独立服务端分享解析模块（`manifest.entry.share`）支撑，网页播放分享可用；插件另提供 `track.download` / `track.share` 两个动作（首次调用按需申请授权，拒绝后给出提示且不调用宿主服务）。「发现」页保持原有歌曲列表样式，不额外挂按钮 |
| 个人歌单 | 「我喜欢 / 自建 / 收藏」以宿主原生 `grid` 注入歌单页，卡片样式与自带歌单一致 |
| 歌单导入 | 支持歌单 ID / 链接导入；波点歌单在发现页「歌单」标签浏览 |
| 听歌时长回传 | 用澜音播放波点歌曲时，累计到 60 秒就用「听歌赚金币」当前档位调 `app/listen/report` 回传一次听歌时长（不影响播放，失败静默重试） |
| 最近播放回传 | 波点歌曲播到 10 秒后按曲目去重调 `playlist/history/add`（body：`{sourceType:1, items:[{sourceId}]}`），已用手机端抓包验证，可写入波点云「最近播放」 |
| 最近播放区块 | 歌单页展示云端「最近播放」前 20 首，可直接点播（`playlist/history/page?sourceType=1`） |
| 听歌数据 | 歌单页描述显示累计听歌时长 / 播放次数；动作 `user.stats` 返回听歌数据与听歌排行（`ucenter/playdata/*`） |
| 原生播放进度上报 | 播放中每 30 秒调 `service/music/record` 上报当前进度，贴近原生 App，会写入最近播放与播放数据 |

> 「发现」标签只在当前音源选中「波点音乐」时出现（manifest 里用 `when: { selectedSource: "bd" }` 声明）；切到别的音源，这个标签会自动隐藏。

## 深色模式

插件界面跟随澜音本身的深浅色设置（设置 → 外观与主题），切换后立即生效，无需重开页面或重启。

主题优先级从高到低：

1. **宿主推送**：用户在澜音里手选深浅色后，宿主把 `{ type: 'state', data: { theme } }` 推给视图。这是唯一反映「用户手选」的通道，视图无条件采纳。
2. **宿主初始写入**：surface 首次加载时，宿主沙箱把 `data-theme` / `color-scheme` 写进 iframe 的 `documentElement`，用来避免首帧闪烁。
3. **`ui.theme` 动作**：它读的是系统 `nativeTheme`，未必等于用户手选，只在前两者都缺席时兜底；仍拿不到就跟随系统 `prefers-color-scheme`。

视图绝不反向覆盖宿主的 `documentElement.dataset.theme` —— 这是早期深色不生效的原因。配色全部走 `src/views/styles.js` 里的 `--bd-*` 令牌，深色分支定义在 `:root[data-theme="dark"]`。

扫码登录的二维码卡片（`.bd-qr-box`）在深色下**保持白底**，这是扫码对比度的刚需；深色下只把描边换成亮色、骨架屏换成浅灰，让白卡片在暗面板上仍有边界而不刺眼。

## 安装

1. 打开澜音（2.5.0+）→ 插件管理 → 从文件安装；
2. 选择本目录的 `plugin.js`；
3. 启用插件并按提示授权 `network.request`、`player.control`、`player.read`；下载 / 分享权限在首次使用下载或分享时按需申请。

`plugin.js` 是 v3 构建产物；源码和构建配置在同目录。

### 目录里的三个插件文件

| 路径 | 内容 | 何时用 |
| --- | --- | --- |
| `plugin.js` | 签名版 | **平时装这个**（根目录，与 `dist/plugin.signed.js` 逐字节相同） |
| `release/plugin.js` | 签名版 | 与上面的根 `plugin.js` 内容相同，`release/` 是整包分发目录 |
| `dist/plugin.js` | 未签名 | 仅用于本地调试、`npm run validate` |

> **升级后务必重启澜音。** 宿主不会监听插件文件的变化，覆盖文件后正在运行的实例仍跑旧代码；必须退出澜音再打开，新版本才生效。

若「从文件安装」后行为与本文不符（例如旧的功能还在、新功能没有），先确认装的是不是上面表格里的文件，再看文件修改时间：装错旧包时，界面表现会和上一版完全一致。


## 开发

```bash
npm install
npm run typecheck
npm run build          # 生成 dist/plugin.js
npm run validate       # 校验 dist/plugin.js
npm test               # 离线 mock 测试（源码）
CERU_TEST_DIST=1 npm test   # 对构建产物再跑一遍
```

发布时不要直接用未签名的 `dist/plugin.js` 覆盖根目录 `plugin.js`；根目录与 `release/` 中的文件必须是下面签名步骤生成的签名版。

### 签名发布

发布用的 `plugin.js` 由 `ceru-plugin sign` 生成（Ed25519），签名块是构建后追加的
`exports.package = {…}`，因此它与 `dist/plugin.js` 只差这一段，`npm test` 会去掉签名块再比对。

```bash
ceru-plugin keygen --out ../ceru-keys/publisher          # 首次，私钥放仓库外并备份
ceru-plugin sign dist/plugin.js --key ../ceru-keys/publisher.private.pem --out dist/plugin.signed.js
ceru-plugin validate dist/plugin.signed.js --trusted-key ../ceru-keys/publisher.public.pem --json
cp dist/plugin.signed.js plugin.js
cp dist/plugin.signed.js release/plugin.js
```

> **签名版只能由 `dist/plugin.signed.js` 派生**，不要拿 `dist/plugin.js` 覆盖 `plugin.js` 或
> `release/plugin.js`，否则线上会变成未签名包。`npm test` 里的产物一致性校验会逐一比对
> `dist/plugin.cjs`、`plugin.js`、`release/plugin.js` 与 `dist/plugin.js` 的正文（去掉签名块后），
> 任何一份滞后都会直接失败并提示该同步哪一份。

发行公钥（通过可信渠道获取后再用于校验）：

```text
-----BEGIN PUBLIC KEY-----
MCowBQYDK2VwAyEAF67IN4aljtqoj2jn6QHy4R4S3jxrkTKK+JLw6vmp92I=
-----END PUBLIC KEY-----
```

换插件图标时改 `assets/bodian.webp`，再跑一次 `node scripts/gen-logo.mjs` 重新生成
`src/views/logo.js`（视图里内嵌的 data URL 与 manifest 的 `bodian.icon` 用同一张图）。

### 源码结构

```text
src/index.js          # Logic：provider、actions、accounts、importer、native view、电台
src/qr.js             # 二维码矩阵生成 + SVG data URL
src/md5.js            # 波点写接口签名所需 MD5
src/views/login.js    # 账号登录弹窗内容（扫码 + 手机号）
src/views/recommend.js# 私人推荐抽屉
src/views/styles.js   # 两个视图共享的 CSS
src/views/logo.js     # 内嵌的插件图标 data URL（由 scripts/gen-logo.mjs 生成）
ceru.plugin.json      # v3 manifest + 构建入口
```

## 使用

1. **登录**：右上角账号菜单 → 波点音乐 → 扫码，或切到「手机号登录」；凭据只保存在本机插件存储。
2. **播放**：在澜音搜索里选择音源「波点音乐」即可搜索、播放、看歌词。
3. **收藏**：在播放器 / 歌曲列表点红心，澜音本地「我的喜欢」正常更新，插件再把歌曲同步到波点「我喜欢」。本地「我的喜欢」不再注入插件歌单/账号喜欢区块。
4. **私人推荐**：点击侧边栏「私人推荐」，在抽屉里点「开启私人推荐」开播；最后一首播完会自动接上新推荐。抽屉任何时候打开都会先显示当前状态（进行中 / 未开启 / 刚才为什么停），点「退出私人推荐」即停止续播，并把开启前的播放列表、播放模式和那首歌还原回来；也可以从「发现」页顶部的「退出私人推荐」退出。若直接切去播放别的歌单 / 歌曲，电台会自动停止、保留你新选的队列，并把播放模式还原回开启电台之前。
5. **歌单 / 排行榜**：先在音源选择器选中「波点音乐」，再到澜音「发现」页的「歌单」「排行榜」标签浏览；卡片与详情都走澜音原生组件。
6. **发现**：在澜音「发现」页的「发现」标签查看每日推荐；可点「私人推荐」直接开电台，或「换一批」刷新。
7. **下载 / 分享**：使用宿主自带的「下载」「分享」入口（歌曲操作 / 分享面板）；首次使用会弹宿主授权框，拒绝后可在「设置 → 插件 → 权限」重新开启。分享面板里的「网页播放」依赖插件内置的服务端分享解析模块。
8. **歌单导入**：澜音歌单导入菜单 →「波点音乐」，粘贴歌单 ID 或链接。
9. **播放上报**：登录后自动生效（听歌时长 / 最近播放）；可用插件动作 `report.status` 查看状态、`report.configure` 关闭某项、`report.flush` 立即回传一次用于验证。

## v2 → v3 说明

- 插件 ID、`bodian.session` / `bodian.device` / `bodian.prefs` 存储键保持不变，同 ID 覆盖升级可继续读取旧登录态；v2 成品与旧测试保留在 [`legacy-v2/`](legacy-v2/)。
- 宿主账号菜单需要重新登录一次才会出现 v3 账号连接记录；重新登录前搜索、播放、歌单仍可用本地 session。
- 歌曲评论通过宿主 legacy `music.requestSdk("getHotComment"/"getComment")` 映射到 `comments.hot` / `comments.get`，只支持读取。
- 波点接口把 `uid`/`token` 放在 query，v3 宿主凭据只支持 Authorization/Cookie 注入，因此请求继续读取本机存储的 session。
- v3 宿主只接受 PNG data URL 作为扫码登录图片；插件内置纯 JS PNG 编码器（`src/png.js`），不依赖 canvas。

更完整的字段映射、接口和手工验收见 [`docs/v3-migration.md`](docs/v3-migration.md)。

## 权限与隐私

- `network.request`：访问 `bd-api.kuwo.cn` / `mlyric.kuwo.cn`。
- `player.control`：私人推荐替换播放队列、切换顺序播放、追加下一批；退出时还原原队列与播放模式。
- `player.read`：读取当前播放歌曲，判断是否播到列表末尾以续播；开启前先用它快照原队列与原曲目，退出时据此还原。
- `library.intercept`：在宿主本地红心之外，把波点歌曲额外写入波点「我喜欢」。
- `library.read` / `library.write` / `library.delete`：把波点「我喜欢」镜像到本地「我的喜欢」，让宿放心形与波点状态一致；只处理 `providerId: "bd"` 的歌曲，不动其他音源。
- `downloads.create`：把用户选择下载的波点歌曲加入澜音下载队列（不会读取或改动其它下载任务）。
- `sharing.publish`：为用户分享的波点歌曲生成宿主分享链接（含网页播放解析）。
- 账号 uid / token / 设备号只保存在本机插件存储，不发送到除波点官方接口以外的服务。
- 仓库与发行文件中不包含真实账号凭据。

## 已知限制

- v3 需要澜音 2.5.0+；2.0–2.4 请安装 `legacy-v2/plugin.js`。
- 澜音插件 API 没有「拉起全屏播放页」能力，播放页需按 F 或点底部播放条。
- 私人推荐的“播到末尾自动追加”依赖 v3 播放事件；若宿主严格校验后台 operation，可能只播首批，需在 2.5.0 实测。
- 退出还原需要 `player.read`：读不到原队列时只会停掉续播，不改动当前播放列表；开启电台前列表本来就是空的话，退出后宿主没有「清空队列」能力，会保留电台留下的歌曲。
- 宿放心形读取的是本地「我的喜欢」；插件会把波点喜欢镜像进去（打开波点歌单后自动同步，也可在歌单区块点「同步收藏状态」）。需要 `library.read/write/delete` 授权；未授权时只保留本地状态。
- 镜像会实际修改本地「我的喜欢」中 `providerId: "bd"` 的曲目；本地歌单若被改名，自动同步会提示找不到「我的喜欢」而没有副作用。
- 删除是单向不可逆操作，所以只在确认远端列表完整时才执行：取不到「我喜欢」歌单 ID、分页没走完、某页请求失败，或拉到的条数少于远端总数时，本次同步只补歌、跳过删除，并提示「远端列表不完整」。
- 收藏只支持波点「我喜欢」歌单；自建歌单增删曲目暂未接入。
- 澜音评论浮层是只读的，插件只接入评论读取；发布 / 点赞请用波点 App。
- 宿主 Web Surface 的 CSP 只允许 `data:` / `blob:` 图片，插件视图使用品牌色文字图块，不加载第三方头像。
- 私人推荐依赖波点公开推荐接口；接口调整时可能需要更新插件。
- 听歌时长 / 最近播放回传依赖波点「赚钱」与「听歌记录」接口，属于非官方协议，均已用真实账号验证：`app/listen/report` 上报后 `listenTime` 与档位状态会更新；`playlist/history/add` 需 `sourceType`（1=单曲/2=歌单/3=专辑）且 body 为 `{sourceType, items:[{sourceId}]}`（早期误用 `musicId` 会导致 500/参数错误）。两项上报失败都只记日志、不影响播放，并带失败熔断。
- 网页播放的分享解析模块运行在澜音服务器沙箱里，拿不到用户账号凭据，只能解析免登录可播的波点歌曲；VIP / 需要账号的歌曲在网页里会播放失败。

## 致谢

- 二维码编码：[qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator)（MIT）。
- 歌单写接口与签名参考：[bodian-music-api](https://www.npmjs.com/package/bodian-music-api)。
- 评论与扫码登录流程参考开源客户端 [bowen_music](https://github.com/ldm0715/bowen_music)。
