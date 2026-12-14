# 麻匪壁纸驱动器

澜音 V3 插件。为 Wallpaper Engine「麻匪 CD光盘磁带四合一 媒体识别」及兼容 LyricBridge / `tidal-lyrics` 协议的桌面壁纸提供本机联动。无需另开潮汐歌词，直接将澜音当前播放的封面、进度与时间轴歌词同步到壁纸，减少系统媒体会话同名歌曲错配，并支持壁纸端暂停、继续、切歌、拖动进度、双语译文显示和 `±5000 ms` 歌词偏移校准。

## 界面预览

![麻匪壁纸驱动器设置页](assets/preview.png)

## 兼容环境与安装使用

- **支持版本**：需要支持 Host API `^3.0.0`（`ceru-js@1`）及 `runtime.trusted` 独立 Node 服务入口的澜音桌面版（建议 **澜音 2.8.0 及以上**）。
- **安装步骤**：
  1. 在澜音「设置 → 插件管理 → 插件社区」刷新并安装「麻匪壁纸驱动器」（也可下载本目录的 `plugin.js` 从本地导入）。
  2. 安装时会弹出「此插件需要完全信任」确认框，核对发布者「时迁酱（签名已验证）」后勾选同意。
  3. 在插件列表中点击「使用」，打开「设置 → 麻匪壁纸驱动器」（或插件卡片上的「配置」），开启 **壁纸联动** 并按提示授予本机服务与播放读取权限。
  4. 打开适配的 Wallpaper Engine 麻匪壁纸即可自动连接（本机预览页：`http://127.0.0.1:8765/`）。若提示 `8765` 端口被占用，请先退出潮汐歌词或其他占用 `8765` 端口的程序后点击重试。

## 权限与数据说明

- `runtime.trusted`（完全信任）：由于沙箱 HTTP 服务禁止协议升级（`Upgrade` / WebSocket），插件需要在独立 Node 进程中启动本机 WebSocket 服务与壁纸保持双向通信。
- `network.serve`：仅在本机回环地址 `127.0.0.1:8765` 提供预览页与 WebSocket 服务，并校验 `Host` / `Origin` 仅接受本机与 `file://` 壁纸连接，不对局域网开放。
- `player.read` / `music.read`：读取当前播放曲目、进度及时间轴歌词（含宿主实时歌词与曲目歌词补取）。
- `player.control`（可选）：开启「允许壁纸控制播放」时，允许本机壁纸暂停、继续、切歌、跳转进度与调整歌词偏移；关闭或撤权后自动降级为只读同步。
- `network.request`：拉取当前播放曲目的 `http(s)` 封面图片（限制 700 KB 以内）并转换为 Base64 供壁纸展示。
- **账号与隐私**：无需填写任何账号、Cookie 或 API Key。开关偏好、歌词偏移及当前会话的临时封面/歌词缓存仅保存在插件本地存储中，不向任何第三方服务器上传数据。

## 验证与许可

- 已在 Node.js 22 与 `@shiqianjiang/ceru-plugin-cli` 3.2.0 下通过协议与服务回归测试（`npm test`，覆盖偏移校准、双语译文、旧帧过滤、后台 1 秒节流下的本地单调时钟外推防回跳、端口冲突回退、封面增量推送、暂停快照与撤权降级）、类型检查（`npm run typecheck`）、兼容性检查（`npm run check:compat`）、签名构建与制品校验（`npm run build && npm run validate`），以及社区索引静态校验。Wallpaper Engine 真机壁纸联调需在本机安装 Wallpaper Engine 的 Windows 桌面环境验收。
- 作者：时迁酱 · 许可证：[MIT](LICENSE) · [第三方声明](THIRD_PARTY_NOTICES.md) · [问题反馈](https://github.com/CeruMusic/CeruMusic-Plugin-Template/issues)
