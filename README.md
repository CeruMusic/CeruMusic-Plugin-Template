# Ceru Music 插件模板与社区插件

这里同时接收 **开发模板** 和 **已经写好的插件**。

- templates/：可以通过脚手架创建工程的模板源码。
- plugins/：社区成品插件、使用说明及下载信息。
- GitHub topic：**ceru-music**。自己的插件仓库也可以添加这个 topic，便于发现。

工具链、SDK、构建器与 Electron 调试工作台在 [CeruMusic-Plugin-Cli](https://github.com/CeruMusic/CeruMusic-Plugin-Cli) 维护。

## 安装和使用澜音插件开发 Skill（可复制提示词）

先用 Codex 或 Claude Code 打开自己的插件工作目录（可以是空目录）。下面两段分别粘贴到助手对话框。安装需要 Node.js 22.12 或以上、npm 和网络连接。

**① 安装提示词**　发给当前助手，让它执行安装并检查文件。

```text
请在当前工作目录为你自己安装澜音插件开发技能 cerumusic-plugin-dev，安装范围选当前项目。
如果你是 Codex，执行下面这条命令。如果你是 Claude Code，把命令里的 --agent codex 换成 --agent claude-code 再执行。
npx --yes skills add CeruMusic/CeruMusic-Plugin-Cli --skill cerumusic-plugin-dev --agent codex -y
安装后，打开已安装的 SKILL.md，告诉我实际路径，并确认同目录下有 references/ 和 examples/。
```

**② 使用提示词**　在同一目录新开一个助手会话，粘贴下面这段。已有明确需求时，把第二行换成你的需求。

```text
使用当前项目的 cerumusic-plugin-dev 技能，带我从零做一个澜音 v3 插件。
先问我想做什么插件、用户会在澜音哪里操作，以及我希望看到什么结果。等我回答后再选模板。
跟我确定一个能在桌面验证的例子，然后实现、测试、构建并校验，给我生成的 JS 路径和试用步骤。
如果我需要上线，再按我选的渠道发布，并验证用户实际下载到的文件。
```

想直接练习如何从模板开发，可以在下文跟做一个歌单导入器。[在线安装与使用教程](https://ceru.docs.shiqianjiang.cn/guide/plugins/v3/ai-development.html#skill-prompts)

## 用 AI 从模板开发插件

按用户在澜音里的操作选模板。让宿主搜索你的曲库用 `source`，在宿主导入窗口粘贴歌单用 `importer`，添加侧栏或设置页用 `page-extension`，修改播放或入队行为用 `playback-hook`。插件开发技能由 CLI 仓库统一维护。[技能源码](https://github.com/CeruMusic/CeruMusic-Plugin-Cli/tree/main/packages/cli/skills/cerumusic-plugin-dev)

**创建一个歌单导入器。** 准备 Node.js 22.12 或以上和 npm，在想存放插件的目录运行以下命令。已有工程可在其根目录直接执行最后一行。Claude Code 用户将 `codex` 换成 `claude-code`。

```sh
npx --yes create-ceru-plugin@3.0.1 my-importer --template importer --lang ts
cd my-importer
npm install
npx skills add CeruMusic/CeruMusic-Plugin-Cli --skill cerumusic-plugin-dev --agent codex
```

**让助手修改模板。** 用助手打开 `my-importer`，在新会话里发送下面的需求。

```text
使用 $cerumusic-plugin-dev 修改当前导入器。每条记录格式为「ID|歌名|歌手」，记录间用半角分号分隔。
让它出现在「选择导入方式」面板：声明 playlist.import 菜单并绑定打开本导入器的 action。
按 ID 去重，保留首次出现的顺序和歌手。两首同名但 ID 不同的歌都要保留。
只导入本地演示元数据。请运行类型检查、构建和成品校验，并告诉我怎样在桌面验证。
```

**在澜音里试一次。** 运行 `npm run dev`，等待 `CERU_BUILD_READY`。在 **设置 → 插件管理 → 管理设置 → 本地开发** 开启 **插件开发者模式**，添加输出的 `dist/plugin.js`。在歌单导入窗口选择这个导入器，将下面一整行粘贴进输入框。

```text
101|晨光|林舟;102|晨光|许遥;101|晨光|重复记录
```

导入后应有两首「晨光」，林舟在前、许遥在后，重复的 ID 保留第一次出现的歌手。分发前运行 `npm run build` 和 `npm run validate`，把本次校验通过的 JS 交给使用者。[可运行的 JS 对照示例](https://github.com/CeruMusic/CeruMusic-Plugin-Cli/blob/main/packages/cli/skills/cerumusic-plugin-dev/references/import.md#fixture) · [v3 开发教程](https://ceru.docs.shiqianjiang.cn/guide/plugins/v3/ai-development.html)

## 创建工程

使用已发布的 v3 创建器生成包含 CLI 和 SDK 依赖声明的工程。使用本地开发套件时，请按套件 README 创建工程，确保工具包和模板版本匹配。

```bash
npx --yes create-ceru-plugin@3.0.1 my-plugin --template vue --lang ts
cd my-plugin
npm install
npm run dev
```

运行 `npm run build` 后分发单个 `dist/plugin.js`。Web 视图会打入所需的框架运行代码；component 视图使用宿主注入的 Vue 和 TDesign。`npm run preview` 校验产物并打印要在真实桌面添加的文件路径。

CLI 是可选开发工具。无需 npm 的 [手写单文件示例](examples/handwritten/plugin.js) 直接使用 `exports.manifest`、`exports.activate`、`exports.surfaces` 与宿主 `require()` 模块，也能被v3 Core 安装运行。需要第三方包时，可使用 Ceru CLI 或任意 bundler 将它打入最终 JS；Core 不读取 `node_modules`。

项目配置直接写在 `ceru.plugin.json` 的 `config` 对象中，构建后位于
`exports.manifest.config`。插件通过有类型的 `ctx.config` 读取；后端个性化发行可用
Issuer 的 `personalization.config` 覆盖默认值，无需改写业务 bundle。
dev/build 还会生成不含配置值的 `@ceru/plugin-config` 类型声明，供 TypeScript/JSDoc 补全。

## 模板目录

| 模板                                             | 小 demo                                |
| ------------------------------------------------ | -------------------------------------- |
| [source](templates/source)                       | 三条本地音乐元数据的搜索               |
| [page-extension](templates/page-extension)       | 侧栏、设置及歌单按钮                   |
| [player-skin](templates/player-skin)             | 歌词、封面、背景三个播放器区域；需要实现区域挂载的 v3 宿主 |
| [playback-hook](templates/playback-hook)         | 点播与队列拦截，带可直接运行的离线场景测试 |
| [connected-library](templates/connected-library) | 连接表单与本地状态更新                 |
| [importer](templates/importer)                   | 向软件现有歌单导入窗口注册平台取数能力 |
| [guest-adapter](templates/guest-adapter)         | 父插件与 Guest bootstrap 结构          |
| [web-surface](templates/web-surface)             | 普通 DOM 页面                          |
| [vue](templates/vue)                             | Vue SFC、scoped CSS、计数器与宿主图标  |
| [vue-tsx](templates/vue-tsx)                     | Vue TSX 计数页面                       |
| [react](templates/react)                         | React Hooks、计数器与宿主图标          |
| [web-dist](templates/web-dist)                   | 已构建 HTML/CSS/JS 页面的封装          |

每种模板都有 ts/ 与 js/ 两个变体，附带格式化、VS Code 调试与配置提示。模板中的 \_gitignore 在创建项目时会还原为 .gitignore。

多根工作区或只打开父目录时，VS Code 不会递归发现子工程的 launch.json。请打开创建工程中的 ceru-plugin.code-workspace，选择 Watch Ceru plugin，再按 F5。

## 投稿插件与 CLI 模板

本仓库接受已构建的插件成品和供 Ceru CLI 创建工程使用的开发模板。成品插件订阅地址与列表见 [社区插件目录](plugins/README.md)。

投稿前可使用 GitHub Issue 模板说明插件功能或模板目标，再通过 PR 提交文件和验证结果。Issue 和 PR 模板分别用于两类投稿。

作者可以自行决定是否开源。开源时，在插件 `plugin.json` 的 `sourceCode` 字段填写开发者自己维护的源码仓库地址；该字段可省略，不能用本投稿仓库里的构建产物目录替代作者仓库。

v2 与 v3 使用独立的订阅索引。将对应的 Raw 地址添加到支持该索引格式的插件订阅器后，刷新索引即可检查版本和 SHA-256 更新。

- v2：`https://raw.githubusercontent.com/CeruMusic/CeruMusic-Plugin-Template/main/plugins/index.v2.json`
- v3：`https://raw.githubusercontent.com/CeruMusic/CeruMusic-Plugin-Template/main/plugins/index.v3.json`
- 全部：`https://raw.githubusercontent.com/CeruMusic/CeruMusic-Plugin-Template/main/plugins/index.json`

投稿约定见 [CONTRIBUTING.md](CONTRIBUTING.md)。成品文件会进行静态检查，CI 不运行上传的插件。通过评审的 CLI 模板还需由 CLI 维护者同步到发行快照。

不要上传包含个人卡密、激活码、API Key 或私钥的个性化发行文件。公开版本应让安装者配置自己的连接与凭据。

topic、收录和签名有效都不等于安全背书。用户安装时仍需要查看权限；作者应提供清楚的功能、许可、来源与使用说明。

## 版本与兼容

本工作区模板面向 v3；已安装的 v2 社区插件仍由冻结的 v2 校验器检查，不改写成品文件。`npm ci && npm test` 使用仓库内的本地校验包，不依赖未发布的 npm 版本。

0.2.0 模板使用分组 Provider、标准歌曲/歌词数据、权限组和 `exports.*` 单文件格式。首页歌单/排行榜、导入入口和 UI Slot 均由 Manifest 贡献驱动；正式 Host 仍复用软件已有页面与交互。

CLI 分发已审核模板的固定快照，不会在用户创建项目时自动执行最新远端脚本。模板变更通过后，由维护者同步并发布新的 CLI 版本。

## v3 兼容性检查

各模板提供 `npm run check:compat`，可在类型检查和构建前检查宿主 API、组件库版本范围和播放器区域版本。与指定宿主比较时使用 `npm run check:compat -- --host ../ceru-host.json`；不指定时只比较本地工具包的参考运行时。页面扩展与皮肤模板的 Vue 开发依赖已同步到该运行时的 3.5.43。检查通过仍需在目标桌面测试。
