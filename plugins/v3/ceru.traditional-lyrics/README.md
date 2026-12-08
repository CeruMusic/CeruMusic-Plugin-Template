# 繁体歌词

澜音 V3 插件。用 OpenCC 将简体歌词显示为台湾正体、香港繁体或标准繁体，保留逐字时间轴和罗马音，可单独设置是否转换译文。

## 安装和权限

在澜音「设置 → 插件管理」安装发布页的插件文件，然后启用插件并在「设置 → 繁体歌词」选择字形。支持 Host API ^3.0.0 和 ceru-js@1。播放器快捷入口取决于宿主的插槽支持。

插件请求 lyrics.intercept 权限，在本机处理加载后的歌词，转换偏好保存在插件本地存储。无需联网、账号或密钥。

## 开发

使用 Node.js 22。运行 npm ci 后，依次执行 npm test、npm run typecheck、npm run build 和 npm run validate。构建文件位于 dist/plugin.js。问题可在本仓库的 Issues 反馈。

源码使用 MIT 许可证。内置 OpenCC 词库的许可见 THIRD_PARTY_NOTICES.md 和 LICENSES。

已通过 2 项歌词转换测试、CLI 类型检查、构建和制品验证。本次未运行桌面交互验收。
