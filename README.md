# 践行 · AI 剧本创作工具（Jianxing）

把一份「只有界面、没有功能」的 HTML 原型，做成了一套**真能用的桌面软件**（Windows + macOS）：
Electron + 原生 Node，界面沿用原型的暗色玻璃拟态风格，功能全部接通。

> 1.1.9 及以前叫 **AI Script Studio**；**1.2.0 起中文名改为「践行」**，
> 应用名 / 安装包 / 快捷方式全部换新，但**数据目录仍是 `ai-script-studio`**（老用户的设置不会丢）。

[![构建 Windows 安装包](https://github.com/shhsgff/ai-script-studio/actions/workflows/build-windows.yml/badge.svg)](https://github.com/shhsgff/ai-script-studio/actions/workflows/build-windows.yml)

> 现在版本 **1.2.1**：多文档标签、章 → 节两级目录、**可导入 / 可编辑的故事大纲**、查找替换、Word/PDF/纯文本导出、
> **本地 dsh 网关（不需要买 Key）**、**DSH 关键词一键生成剧本**、**MCP 反向写入**，
> 下次启动自动回到上次的工作现场。1.1.4 加固了**子进程与 MCP**（崩溃不拖垮启动、残留进程自动清理、
> 诊断日志在 `%APPDATA%\ai-script-studio\logs\app.log`）；1.1.5 让"机器写"和"人写"能同时进行；
> 1.1.6 加了 **AI 一键预设 / 技能库 / 本地 AI Agent 模式 / 本地模型探测**；
> 1.1.7 让**大纲先行**：导入一份大纲（Markdown、第X章/第X节、- 列表……都认），
> 浮窗里直接改标题 / 排序 / 加节点，AI 用「✍️ 按大纲写下一节」一节一节往下写。
> 1.1.8 改了存档策略：**没保存成文件的剧本，关掉软件就消失**——下次启动只回到保存过的 .aisc 文件，
> 不会再冒出上次没存的草稿和它的标签页。
> 1.1.9 修掉「安装为 DSH 插件后一调用就崩」的 bug（插件目录不能再声明 type: module，
> 服务器改名 mcp-server.cjs），并把 MCP 桥单独发成了一个仓库：
> **[dsh-ai-script-studio-mcp](https://github.com/shhsgff/dsh-ai-script-studio-mcp)**（可以脱离本软件仓库单独 dsh plugin add）。
> 1.2.0 改名为「践行」，修掉**点顶部「＋」会一次开出两个剧本标签**的 bug，
> 并同时发布 Windows（安装版 / 免安装版）与 macOS（universal dmg，Intel + Apple Silicon 通用）安装包。
>
> 📦 **下载安装包：[v1.2.1 发布页](https://github.com/shhsgff/ai-script-studio/releases/tag/v1.2.1)**（Windows 两个 exe + macOS dmg）

---

## 特性一览

| 功能 | 说明 |
| --- | --- |
| 多文档标签 | 像浏览器一样开多个剧本，每个标签独立的撤销栈 / 字数 / 脏标记；✕ 关闭（有未保存会问）、右键菜单、双击改名、中键关闭 |
| 章 → 节两级目录 | 章节可折叠，行内 `＋` 加小节、↑↓ 排序、✕ 删除、双击改名；小节带字数，点一下滚动定位到正文那一段 |
| 编辑区 | 纸张式排版、常驻细滚动条、撤销/重做（150 步/章）、查找替换（高亮 + 全部替换）、实时字数与字符统计、字数统计弹窗 |
| 文件 | 新建 / 打开 / 保存 / 另存为、最近文件、导入 txt / md / html 自动识别章节、每次保存的自动备份 |
| 导出 | Word（.docx）、PDF、纯文本 |
| AI 改写 | 选区或整章 → 提示词 + 快捷指令 → **流式**输出 → 采纳 / 重试 / 复制 / 放弃，多轮改写记录 |
| 本地网关 | 软件在本机起一个 **OpenAI 兼容网关**，自动生成 `aisc-local-…` 本地密钥，转发给已登录的 `dsh` —— **不用买 Key** |
| DSH 生成剧本 | 输入关键词 / 设定 → 调本机 `dsh headless` → 自动分章分节，作为新标签打开 |
| MCP 反向写入 | 内置 stdio MCP server，一键注册进任意版本的 DSH；DSH 的 agent 可直接建剧本、加章节、追加正文。1.1.9 起「安装为 DSH 插件」生成的是 CommonJS bundle（mcp-server.cjs），能被 node 正常拉起；同一份桥也独立发布在 [dsh-ai-script-studio-mcp](https://github.com/shhsgff/dsh-ai-script-studio-mcp) |
| 故事大纲浮窗 | 全篇章/节一览，光标所在小节实时高亮，写过亮色、空白灰色；可拖动、位置记忆、点击跳转 |
| 大纲先行（1.1.7） | 📥 把已有大纲**粘进来**（Markdown `##`、`第X章 / 第X节`、`- 列表`、`1.` 都认，带解析预览）或 ＋ 手写节点；浮窗里双击改标题 / 备注、↑↓ 排序、× 删除；勾选「同时建立章节」就把大纲落成真实目录（同名不重复建，不删正文） |
| 按大纲写下一节 | AI 面板「✍️ 按大纲写下一节」：自动挑大纲里**还没写**的那一节，把这节已有文字 + 整篇大纲作为上下文，生成结果**直接写进这一节**，而不是覆盖别处 |
| 外观 | 暗/亮主题、自定义壁纸（图片或视频，带压暗 / 模糊）、字体 / 字号 / 行距 / 段距 / 首行缩进 |
| 工作现场 | 下次启动只重新打开**已保存成 .aisc** 的剧本；没保存的草稿（连同它的标签页）关软件即丢弃，不会在下次启动冒出来（1.1.8） |

---

## 界面一览

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ 文件  编辑  设置        剧本标题 *                                  未保存  🌙 │
├──────────────────────────────────────────────────────────────────────────────┤
│ [ 长安夜行录 ✕ ] [ 废土拾荒者 ✕ ]  ＋                          🤖 DSH 生成  🗺️ │
├──────────────┬───────────────────────────────────────────┬───────────────────┤
│ 剧本目录  ＋ │  全篇 334 字 · 本章 187 字                │ AI 智能辅助       │
│ 长安夜行录   │  ┌───────────────────────────────────────┐│ 参考图 / 选中文本 │
│  1 第一章 雨 │  │ 第一章 雨落无名                       ││ 改写要求（提示词）│
│   • 刀在雨里 │  │                                       ││ 润色 扩写 缩写    │
│   • 鞘上三字 │  │ 刀在雨里                              ││ 模型 / 上下文     │
│  2 第二章 灯 │  │                                       ││ 🚀 立即调用 AI    │
│   • 卖酒的人 │  │ 雨，落在长安。已经落了三天三夜。      ││ ── 改写记录 ──    │
├──────────────┴───────────────────────────────────────────┴───────────────────┤
│ 共 2 章 · 6 节 · 334 字    字数:334 字符:415 本章:187 ● 未保存 ● dsh-local     │
└──────────────────────────────────────────────────────────────────────────────┘
```

> 截图没有放进仓库（体积原因）。本地跑起来就能看到实际效果，见 [docs/开发与打包.md](docs/开发与打包.md)。

---

## 快速开始

**环境**：Windows 10/11 或 macOS + Node.js 24 LTS（`node -v` 能出版本即可）。

```powershell
git clone https://github.com/shhsgff/ai-script-studio.git
cd ai-script-studio

# 1) 安装依赖（npm 11+ 会拦截 install 脚本，需手动补 Electron 二进制）
npm install --registry=https://registry.npmmirror.com
$env:ELECTRON_MIRROR="https://npmmirror.com/mirrors/electron/"
node node_modules/electron/install.js

# 2) 运行
npm start          # 正常启动
npm run dev        # 带 DevTools

# 3) 打包成 exe
$env:ELECTRON_MIRROR="https://npmmirror.com/mirrors/electron/"
$env:ELECTRON_BUILDER_BINARIES_MIRROR="https://npmmirror.com/mirrors/electron-builder-binaries/"
npm run build      # 产物在 dist/
```

> 普通用户直接从 [Releases](https://github.com/shhsgff/ai-script-studio/releases) 下载安装包；源码仓库不提交二进制。上面是 Windows PowerShell 开发示例。macOS 开发者在终端执行 `npm ci`、`npm start`，打包执行 `npm run build:mac`。

### 让 GitHub 帮你打包（可选）

在 **Actions** 中选择「构建 Windows 安装包」或「构建 macOS 安装包」→ Run workflow，或推送 `v*` 标签。两个工作流均先运行冒烟自测，再打包并上传对应平台的 artifact；正式 Release 附件需另行发布。

---

## 三条使用路线

### 1. 直接写（不需要任何 AI 配置）

启动 → 欢迎页点「新建剧本」→ 从空白一章开始写，`＋` 加章节、行内 `＋` 加小节 → `Ctrl+S` 存成 `.aisc`。

### 2. AI 改写（默认走本机 dsh，不用买 Key）

软件启动时在本机 `127.0.0.1:45872` 起一个 OpenAI 兼容网关，自动生成 `aisc-local-…` 本地密钥，
并写进 AI 配置。选中一段 → 填提示词 → `Ctrl+Enter`，结果流式回来，满意就「采纳」。

想看 / 复制 / 重新生成这枚密钥：**设置 → AI 配置 → 本地网关**。
想换外部服务商（DeepSeek 官方 Key、中转站、本地 Ollama）：改下面的「服务接口」即可，软件不会再覆盖你的配置。

### 3. 让 DSH 替你写

- **正向**：右上角「🤖 DSH 生成」（`Ctrl+Shift+G`）→ 输入关键词、章节数、每章字数、文风 → 调本机 `dsh headless` 流式生成 → 自动分章分节成新标签。
- **反向**：设置 → DSH / MCP → 开启 MCP 服务 → 选 profile → **一键注册到 DSH**。
  之后在 DSH 里对话，它就能调用 `create_script / add_chapter / append_text / list_scripts / get_script` 直接往本软件里写。
- **推荐方式**：设置 → DSH / MCP → 「安装为 DSH 插件（推荐）」→ 选 profile → 安装。
  这会把一份标准 DSH bundle 交给 dsh plugin add 管理，卸载用 dsh plugin remove，不碰你手写的 YAML。
- **独立使用**：不想开软件安装时，也可以从 [dsh-ai-script-studio-mcp](https://github.com/shhsgff/dsh-ai-script-studio-mcp) 克隆后
  `node bin/aisc-mcp.mjs install --profile headless`（自动找桥配置、自动反查当前 DSH 的 mcp-client 包名）。

### 4. 出问题先看日志

「设置 → 关于」里记录了两个路径，还有一枚 **打开日志目录** 按钮：

- **诊断日志**：`%APPDATA%\ai-script-studio\logs\app.log`（启动、网关、子进程清理、异常都会写进去，满 1MB 自动轮转成 app.log.1）
- **子进程登记**：`%APPDATA%\ai-script-studio\children.json`（记录本软件拉起的所有 dsh / MCP 子进程 PID）

1.1.4 起做了三件事，专治「残留 node 进程把下一次启动卡住」：

1. 软件在拉起 `dsh headless` 时把 PID 登记进 `children.json`，正常退出 / 关闭标签会全部结束；
2. 下次启动会先检查登记的 PID，确认命令行确实属于本软件的子进程才清理（**不会误杀你别的 node 程序**），日志里留下 `[cleanup]` 记录；
3. `mcp-server.js` 在 stdin 结束、收到 SIGTERM、以及任何未捕获异常时都会主动退出，宿主退出后不会留下孤儿进程。

如果你在任务管理器里看到无人认领的 node 进程，可以在软件里打开日志目录对着 PID 找，或直接结束它 —— 新版不会再出现这种情况。

---

## 文档

| 文档 | 内容 |
| --- | --- |
| [docs/使用教程.md](docs/使用教程.md) | 面向使用者：从安装到每个功能、快捷键总表、数据在哪、常见问题 |
| [docs/开发与打包.md](docs/开发与打包.md) | 面向开发者：架构、IPC、自动化冒烟自测、打包、踩坑记录 |

---

## 目录结构

```
electron/
  main.js            主进程：窗口、协议、设置、对话框、导出、AI 流式、MCP 桥、网关接线
  preload.js         contextBridge 安全桥（contextIsolation 开、nodeIntegration 关）
  dsh.js             调用本机 dsh headless（NDJSON 解析）与 MCP HTTP 桥
  dsh-mcp.js         DSH 自动注册：找 DSH_HOME/profile、探测插件名、写 cordis.patch.yml、校验、撤销
  local-gateway.js   本地 OpenAI 兼容网关（/v1/chat/completions、/v1/models）
  mcp-server.js      stdio MCP server（注册给 DSH 用），运行时复制到用户目录
  mock-ai.js         本地 OpenAI 兼容 SSE 模拟服务（测试用）
  smoke.js           --smoke 驱动器 + 主进程侧 MCP / 网关端到端断言
  smoke-renderer.js  渲染进程断言 + 主进程侧诊断断言（222 条）
src/
  index.html         界面骨架（欢迎页 / 标签栏 / 两级目录 / 编辑区 / AI 面板 / 浮窗 / 弹窗）
  styles.css         暗/亮主题、玻璃拟态、滚动条、打印样式
  js/utils.js        工具函数、toast、确认框
  js/store.js        设置读写、主题 / 字体 / 壁纸应用
  js/project.js      剧本数据模型（章 / 节 / 统计 / 导出载荷 / 历史）
  js/workspace.js    多文档工作区
  js/tabs.js         标签栏渲染与右键菜单
  js/editor.js       编辑器、撤销栈、选区、小节定位
  js/outline.js      两级目录
  js/outlinefloat.js 故事大纲浮窗
  js/ai.js           AI 改写面板
  js/find.js         查找替换
  js/dshgen.js       DSH 关键词生成弹窗
  js/app.js          主控：菜单、快捷键、设置面板、工作现场、MCP 回调
scripts/
  make-icon.js       纯 Node 生成 512×512 图标（打包前自动执行）
  fake-dsh.js        假的 dsh headless，供自测用
```

---

## 已知限制

- 官方提供 Windows x64（NSIS + portable）及 macOS Universal DMG（Intel + Apple Silicon）；Linux 暂无官方安装包。macOS 最低系统版本及真机兼容性仍需验证。
- PDF 导出没有页码 / 页眉页脚；Word 导出不含目录。
- 小节用正文里的 `<h2 data-section="…">` 锚点表示，不是独立数据结构 —— 所以任何编辑器打开 `.aisc` 都能看懂。
- 大模型生成质量取决于本机 dsh 或你填的外部服务商；软件只负责流程与排版。
- Windows 安装包未签名，macOS 安装包未签名/公证；仅在确认来源及校验值后按系统提示操作。

---

## License

[MIT](LICENSE)
