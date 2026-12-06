# 澜音伴屏

在同一 Wi-Fi 下，用手机或电脑浏览器打开澜音的播放页，可以看同步歌词、拖动进度、点歌和管理队列。在「播放设备」中选择「此浏览器」后，浏览器从当前位置接力播放，电脑静音跟随。切回「澜音电脑」时恢复原音量。

Windows 系统媒体控件（SMTC）和手机锁屏可显示歌曲、歌手、封面和进度，并能控制播放、暂停、切歌、定位。「此浏览器」控制本机音频，「澜音电脑」把相同的操作发给电脑。纯遥控模式下，部分系统只为正在本机出声的应用显示媒体卡片。

手机横屏默认在左侧显示封面、歌名与播放控制，右侧显示歌词。进度条和播放键保持可见，队列、设备和播放模式沿用手机抽屉。屏幕较矮时优先缩小封面，旋转时按刘海和系统手势区的位置调整间距。

打开歌词时，伴屏会尝试保持当前设备亮屏。手机仍可通过原来的局域网 HTTP 地址访问。收起歌词或切到后台会释放常亮，回到歌词页时重新申请。

## 界面预览

![桌面播放页与同步歌词](https://raw.githubusercontent.com/timeshiftsauce/ceru-lan-remote/v0.1.32/docs/screenshots/remote-main.webp)

| 手机播放页 | 手机播放队列 |
| --- | --- |
| ![手机播放页](https://raw.githubusercontent.com/timeshiftsauce/ceru-lan-remote/v0.1.32/docs/screenshots/remote-phone.webp) | ![手机播放队列](https://raw.githubusercontent.com/timeshiftsauce/ceru-lan-remote/v0.1.32/docs/screenshots/remote-queue.webp) |

## 安装与使用

1. 在支持 Host API v3 的澜音桌面版中添加本社区的 v3 订阅，刷新并安装「澜音伴屏」。也可以下载本目录的 `plugin.js`，在插件管理中从本地文件安装。
2. 打开侧栏「澜音伴屏」，授予服务权限并启用局域网访问。集成 Core 3.0.2 或以上的桌面宿主会在服务启动后直接显示可复制的手机访问地址。手机连上同一个 Wi-Fi，选择同网段的地址打开。旧宿主可手动输入电脑的局域网 IP 和侧栏端口。
3. 手机点封面可以查看歌词，点队列中的曲目可以切歌。投放按钮可以选择电脑输出、此浏览器或澜音发现的 DLNA 设备。更新桌面端后，点击「扫描设备」查找音箱或电视，点击「停止投屏」恢复本机播放。旧版桌面可从「电脑设置」进入音频输出。服务会记住上次端口，占用时自动更换；侧栏「更换端口」可手动刷新。

## 权限与数据

- 本机与局域网服务负责提供页面和实时播放状态。局域网内能访问该端口的设备都能遥控播放，请在可信网络中开启。
- 读取与控制播放、读取音乐和控制其他音源曲目的权限用于同步进度、歌词、队列和切歌。网络访问用于加载封面和分段读取音源返回的 HTTP(S) 音频。源地址指向电脑本机时需要私有网络访问权限。
- 设备控制用于列出和选择音频输出，曲库写入用于设置收藏。插件接力播放期间会保存电脑原音量，以便交回或中断后恢复。
- 插件无需单独填写账号、Cookie 或 API Key。音源授权沿用用户在澜音中的配置。

- 调用音源插件服务（`services.consume`）用于领取已授权的单曲回环地址，伴屏按需读取音频分段。

## 音源插件如何适配浏览器接力

如果音源返回浏览器能播放的 HTTP(S) 音频地址，可以直接接力。如果普通解析结果是宿主专用的 `ceru-media://`，音源可以通过下面的插件间服务，把本次已授权的音频交给伴屏。手机始终只请求伴屏的 `/api/audio/<ticket>`。

1. **在音源清单声明服务。** 假设音源的 provider ID 是 `demo`，在 `manifest.provides.services` 中加入以下条目。服务名末尾使用实际的 provider ID。

   ```json
   { "id": "browser-audio.demo", "version": "1.0.0", "methods": ["open"] }
   ```

2. **保存本次解析对应的音频。** 在正常的 `tracks.resolve` 中校验账号和播放权限后，为这一次解析创建临时记录。普通解析结果照常交给澜音，并带上 `expiresAt`（Unix 毫秒时间戳）。用曲目 ID 和该时间戳识别这次解析，同一曲目并发解析时要能区分记录。音源在电脑回环地址提供浏览器能解码的音频，使用不透明的临时路径。账号退出或切换、插件停用、记录过期时，撤销对应地址。

3. **注册 `open`。** 伴屏用 `{ trackId, expiresAt }` 领取刚才的记录。成功时返回 `{ url }`，记录不存在或已失效时返回 `null`。下例的 `lookupAuthorizedAudio` 由音源实现，它查找对应记录并复核当前授权。

   ```js
   ctx.services.register('browser-audio.demo', {
     open(input, call) {
       if (call.callerPluginId !== 'local.lan-remote') throw Error('调用方未授权')
       if (typeof input?.trackId !== 'string' || !Number.isSafeInteger(input.expiresAt)) return null
       if (input.expiresAt <= Date.now()) return null
       const audio = lookupAuthorizedAudio(input.trackId, input.expiresAt)
       return audio ? { url: audio.url } : null
     }
   })
   ```

4. **接入伴屏清单。** 向伴屏仓库提交一个可选依赖条目，放在 `manifest.uses.plugins`。例如 `{ "pluginId": "example.source", "service": "browser-audio.demo", "version": "^1.0.0", "optional": true }`。其中 `pluginId` 是音源的 manifest ID。安装包含该声明的伴屏和新版音源，并在澜音中允许伴屏调用音源服务、访问本机网络和分段读取音频。

5. **验证播放与拖动。** `url` 使用 `http://127.0.0.1:<端口>/…` 或 IPv6 回环 `http://[::1]:<端口>/…`。音源处理单段 `Range` 请求，例如 `Range: bytes=1000-1999`。对长度为 8000 字节的测试音频，应返回 `206`、`Content-Range: bytes 1000-1999/8000`、正确的音频 MIME 和对应的 1000 字节；越界时返回 `416` 和 `Content-Range: bytes */8000`。在手机选「此浏览器」，从中段播放并拖动，确认网页的音频请求都发往伴屏。退出音源账号后再次请求原地址，应当无法读取音频。上游账号凭据始终由音源保管。

## 版本与验证

0.1.38 优化收藏同步，只需更新伴屏插件。切歌和多个网页共用收藏状态，点赞后按歌曲更新。网页持续连接时每 5 分钟核对一次，断线重连且距上次核对超过 30 秒时提前校准，补回遗漏的收藏变更。

0.1.37 支持扫码连接，在客户端调整伴屏显示设置后，已连接的网页会同步更新。翻译和音译默认关闭，启用音译时优先显示逐字读音。

升级后请在插件权限中允许「读取收藏」，需要从网页点红心时也请允许「修改收藏」。首次打开和切歌时会从本地「我的喜欢」或「澜音我的喜欢」读取收藏，播放器点红心后会同步到网页。自定义其他歌单名称或存在多个匹配歌单时，初始状态可能无法识别。

0.1.32 修复设备面板刷新：扫描后立即列出新发现的 DLNA 设备，并保留电脑本地输出和选中状态。桌面侧栏明确标注局域网 IP 与访问地址。本版已通过类型检查、签名校验及遥控、页面和音频输出离线回归。

0.1.28 使用 Host API `^3.0.0`，已通过类型检查、页面、遥控与音频回归测试。Chrome 触屏模拟覆盖横竖屏切换、左右两侧安全区和低至 220 CSS 像素的横屏高度。Windows Chrome 已验证歌词页申请和释放屏幕常亮。手机真机常亮效果受浏览器和省电策略影响。

作者为时迁酱，许可证为 AGPL-3.0-only。[作者主页](https://shiqianjiang.cn) · [源码、截图与构建说明](https://github.com/timeshiftsauce/ceru-lan-remote) · [反馈问题](https://github.com/timeshiftsauce/ceru-lan-remote/issues) · [第三方声明](THIRD_PARTY_NOTICES.md)
