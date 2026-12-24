# 宋律 · Songgrid

> 宋代美学 × 瑞士国际主义 —— 给 **DeepSeek Harness** Web UI 的一套主题。

**中文** ｜ [English](README.en.md)

[![CI](https://github.com/triassics/dsh-theme-songgrid/actions/workflows/ci.yml/badge.svg)](https://github.com/triassics/dsh-theme-songgrid/actions/workflows/ci.yml)
[![release](https://img.shields.io/github/v/release/triassics/dsh-theme-songgrid?style=flat-square&color=3A7284)](https://github.com/triassics/dsh-theme-songgrid/releases)
[![license](https://img.shields.io/badge/license-MIT-26221C?style=flat-square)](#license)
[![dsh-plugin](https://img.shields.io/badge/dsh--plugin-community%20topic-9A6B50?style=flat-square)](https://github.com/topics/dsh-plugin)
[![DSH](https://img.shields.io/badge/DSH-%E2%89%A50.2%20%C2%B7%200.4-7FB4C4?style=flat-square)](#兼容性)

---

| 宣纸 · 浅色 | 夜墨 · 深色 |
| --- | --- |
| ![宋律 · 宣纸](docs/xuanzhi.png) | ![宋律 · 夜墨](docs/yemo.png) |

> 两个变体的实机截图（侧栏是[定员八席](https://github.com/yefengliu1/dsh-agent-grid)看板）。*卡片区域已打码。*

## 为什么是「宋律」

宣纸的暖白、汝窑的天青、朱砂的警醒 —— 加上瑞士国际主义的尺度纪律：4pt 间距阶、2/4px 圆角、字号与行高严格对应。

不是把古风贴到界面上，而是**让传统色各自落在合适的功能位上**。

### 两个强调色，两个职责

整套主题里唯一一处"看起来像同一个角色、其实必须分开"的决策：

| 角色 | 色 | 对比度（宣纸底） | 落点 |
| --- | --- | ---: | --- |
| **功能色** · 汝窑天青 | `#3A7284` ![](https://img.shields.io/badge/-%20-3A7284?style=flat-square) | **4.91 : 1** ✓ AA | 按钮 · 焦点环 · 选中态 · 链接 |
| **编辑性强调** · 窑铜 | `#9A6B50` ![](https://img.shields.io/badge/-%20-9A6B50?style=flat-square) | 4.19 : 1 | 引用块 · 标记 |

> 天青过 WCAG AA，能承担"能不能点、选没选中"；窑铜不过正文 AA，所以它只做"值不值得多看一眼"。
> 两者色相相隔 **174°**，几乎是对比色 —— 它们从来不是同一个角色的两个候选。

## 两个变体

| 变体 | id | 气质 |
| --- | --- | --- |
| **宣纸** | `song-grid-xuanzhi` | 宣纸暖白 × 汝窑天青 × 朱砂 |
| **夜墨** | `song-grid-yemo` | 冷蓝黑 × 提亮天青 |
| **跟随系统** | `system` | 随宿主深浅色自动切换 |

## 色板

### 宣纸 · 浅色

| 角色 | 值 | |
| --- | --- | --- |
| 纸底 | `#F7F5EF` | ![](https://img.shields.io/badge/-%20-F7F5EF?style=flat-square) |
| 表面 +1 | `#FBFAF6` | ![](https://img.shields.io/badge/-%20-FBFAF6?style=flat-square) |
| 表面 +2 | `#F0EDE4` | ![](https://img.shields.io/badge/-%20-F0EDE4?style=flat-square) |
| 叠层 | `#E7E3D8` | ![](https://img.shields.io/badge/-%20-E7E3D8?style=flat-square) |
| 细线 | `#DDD8CB` | ![](https://img.shields.io/badge/-%20-DDD8CB?style=flat-square) |
| 主文 · 墨 | `#26221C` | ![](https://img.shields.io/badge/-%20-26221C?style=flat-square) |
| 次级文字 | `#5C554A` | ![](https://img.shields.io/badge/-%20-5C554A?style=flat-square) |
| 三级文字 | `#8B8478` | ![](https://img.shields.io/badge/-%20-8B8478?style=flat-square) |
| 品牌 / 功能 | `#3A7284` | ![](https://img.shields.io/badge/-%20-3A7284?style=flat-square) |
| 编辑性强调 | `#9A6B50` | ![](https://img.shields.io/badge/-%20-9A6B50?style=flat-square) |
| 成功 | `#4E7A5A` | ![](https://img.shields.io/badge/-%20-4E7A5A?style=flat-square) |
| 警告 | `#B0823A` | ![](https://img.shields.io/badge/-%20-B0823A?style=flat-square) |
| 朱砂 · 错误 | `#B5453C` | ![](https://img.shields.io/badge/-%20-B5453C?style=flat-square) |

### 夜墨 · 深色

| 角色 | 值 | |
| --- | --- | --- |
| 夜墨底 | `#10151A` | ![](https://img.shields.io/badge/-%20-10151A?style=flat-square) |
| 表面 +1 | `#191F26` | ![](https://img.shields.io/badge/-%20-191F26?style=flat-square) |
| 表面 +2 | `#1D242B` | ![](https://img.shields.io/badge/-%20-1D242B?style=flat-square) |
| 主文 | `#E8E3D6` | ![](https://img.shields.io/badge/-%20-E8E3D6?style=flat-square) |
| 次级文字 | `#A8A193` | ![](https://img.shields.io/badge/-%20-A8A193?style=flat-square) |
| 三级文字 | `#7A7468` | ![](https://img.shields.io/badge/-%20-7A7468?style=flat-square) |
| 品牌 / 功能 | `#7FB4C4` | ![](https://img.shields.io/badge/-%20-7FB4C4?style=flat-square) |
| 错误 | `#D07A70` | ![](https://img.shields.io/badge/-%20-D07A70?style=flat-square) |

> 深色地是**冷蓝黑**而不是暖黑 —— 它和天青是配套调过的，换暖黑等于整套深色重调一轮。

## 排版

- **中文**走宋体（`Noto Serif SC`），**拉丁**走无衬线 —— 两边各归各位，绝不混用
- 字号与行高成对定义，正文、次级、说明各一档
- 强调不靠加粗堆叠，靠**颜色角色**（见上文的天青 / 窑铜分工）

## 结构层

主题分三层，其中两层**与颜色正交** —— 以后调色，它们一行都不用改：

| 层 | 内容 | 含颜色 |
| --- | --- | :---: |
| `STRUCTURE_CSS` | 间距阶（4pt grid + 用途别名）· 圆角 2/4px · 行高 4 档 · 动效 5 时长 3 曲线 · 焦点环 · 图标尺寸 | 否 |
| `ICON_CSS` | 46 个 Lucide mask 图标，`currentColor` 自动跟随 | 否 |
| `SEMANTIC_CSS` | 强调角色分工（`--sg-accent-functional` / `--sg-accent-editorial`） | 是 |

## 安装

从 [Releases](https://github.com/triassics/dsh-theme-songgrid/releases) 下载最新的 `dsh-theme-songgrid-<version>.tgz`，然后安装到目标 DSH profile：

```bash
dsh plugin --profile web add ./dsh-theme-songgrid-<version>.tgz
```

> 上游 npm 包 `dsh-theme-songgrid` 仍停在 0.1.9（只支持 DSH 0.2 线）。在 npm 包所有权转移前，本维护 fork 通过 GitHub Releases 发布可安装的 tgz。

装好后**刷新页面**，进入 **设置 → 通用 → 主题**，选择「宋律 · 宣纸」「宋律 · 夜墨」或「跟随系统」。选择会持久化在 `song-grid-theme` settings namespace 里（= 宿主插件条目的 id）。

> **入口决定能不能跨浏览器。** DSH 客户端只在页面 hostname 是 `localhost` / `::1` / `127.x` 时把设置写回宿主（`dsh-client-connection` 的 `isLoopbackHostname`）；用 `dsh.localhost`、内网域名或反向代理域名打开时，整份 settings 会降级成浏览器进程内的 `memory` —— 表现就是"选了主题，刷新又回去了"，而且**官方主题偏好、语言、通知设置也一样不落盘**。想让选择跨浏览器/跨机器记住，就用 `http://localhost:8080/`（或 `http://127.0.0.1:3080/?token=…`）打开；只想在本浏览器记住的话，用哪个入口都行（插件自己有一份 localStorage 镜像）。


## 桌面版渲染约束（踩过的四条坑）

背景层不是「写个 background-image」就完了。DSH Mac 桌面版（Electron，页面跑在 `dsh-app://app`）有四条硬约束，任何一条踩了都会表现成「背景不见了」或「窗口拖不动」：

1. **别用宿主 CSS Modules 的哈希类名**（`pI_x6G_frame` 这种）。哈希每个构建都不同，web 版能命中、桌面版永远命中不了。用本地名子串（`[class*="_frame"]`）。
2. **别给承载拖拽区的元素加 `background-attachment: fixed`**。它会把该元素提升成固定背景合成层，Chromium 下 `-webkit-app-region: drag` 随之失效。
3. **别往 `body` 里塞固定定位的元素当背景层**。宿主有 `body > :not(#root) { -webkit-app-region: no-drag }`，一个盖满视口的子元素会把顶部拖拽区整块减掉。
4. **画在 `<html>`（canvas）上也不行**：桌面版 `body` 是不透明底色，canvas 被它盖住；只让 `_frame` 透明还不够，窄窗口时布局列（`_centerCol`）自己也会画一层不透明底色。

现在的做法：**`body::before` 伪元素**（`position: fixed; z-index: -1; pointer-events: none; -webkit-app-region: auto`），同时把 `_frame` 及其直接子列做透明。伪元素不是元素，不产生 `no-drag` 矩形；负 z-index 画在 body 底色之上、内容之下，所以不依赖 body 透明。

另外两条与"看得见"有关的经验：

- 夜墨那张图是近黑底（`#0B0F14`）、月亮接近 253 —— 动态范围太大会让"看得见"和"文字 4.5:1"直接冲突。但**别用 `contrast()` 去压**：它把颜色一起压掉，月色和船灯（整幅画唯一的暖点）会褪成灰。改成 `filter: brightness(1.15) saturate(1.35)` + 一层墨色罩（`rgba(10,14,19,0.53~0.63)` 渐变）——罩子按比例压暗所有像素，层次与色相都保留。
- `background-size: cover` 在竖向窄窗里会把两侧（含月亮）裁掉，只剩中间一条黑。桌面版窗口常是窄的，改用 `100% 100%`。

## 兼容性

- 需要 **DSH ≥ 0.2.0-rc.2**（`@deepseek-ai/dsh`），含 **0.3 / 0.4 线**。已验证：**0.4.0-alpha.1（web，独立 profile 实测：安装、设置页选择、两档切换、刷新持久化与撤层）**、**0.3.0-rc.1（web，独立 profile 实测）**，以及 **0.2.1-rc.3（macOS 桌面版，页面在 `dsh-app://app`）** 与 **0.2.2-rc.1（web）** —— 还在 0.1.5-rc.2 请装 `dsh-theme-songgrid@0.1.0`
- `engines.dsh` 写的是 `>=0.2.0-rc.2 <0.5.0-0`：0.3/0.4 会拒装「声明的 DSH 要求不满足」的插件，而 `engines.dsh` 一旦存在就单独作为判据
- 通过宿主 design token 覆盖实现，**不改宿主源码**、不写裸值
- 与 DeepSeek 官方无隶属关系（Not affiliated with DeepSeek）

### 移植笔记（0.1.5-rc.2 → 0.2.0-rc.2）

- `settingsScope` 被移除：主题偏好的 scope 现在是 `ctx.configForms.get("songgrid")`（快照仍是 `{ status, value }`）
- 构建产物 `lib/client.js` 必须按**包名**注册在 `__ModuleLoader__.load({ id })` 里 —— 任何改名后都要重建 bundle，否则启动会以 `duplicate factory registration` 中断

### 移植笔记（0.2 → 0.3）

- **安装闸。** 0.3 读 `engines.dsh`（没有就逐个检查 `@deepseek-ai/dsh*` peer），范围盖不住当前运行时就直接拒装：`Plugin dsh-theme-songgrid@0.1.9 is incompatible with dsh 0.3.0-rc.1: requirements {...}`。peer 只写 `^0.2.0-rc.2` 正好命中这一条。现在改成 `^0.2.0-rc.2 || ^0.3.0-0` 并全部标 `optional` —— 这些包由宿主运行时提供，不加 `peerDependenciesMeta` 的话 pnpm 每次安装都报五个 peer 问题。
- **新别名层。** 0.3 给一批原本复用旧 token 的表面补了约 90 个 `--dsw-alias-*`：外观选择格、卡片、悬停卡、toast、tooltip、JSON 树、文件 diff、文档预览、「预览版」徽标、菜单材质。不覆盖就会整块掉回宿主的蓝/紫/绿静态色，在宣纸底上就是冷色补丁。两档现在都覆盖，取值全部由已有的宣纸/天青/朱砂/松绿派生；带文字的组合由 `tests/contract.mjs` 断言 ≥ 4.5:1。
- **结构没变。** `settings.general.item`、`ctx.theme.register/overrideTokens/setTheme`、`ctx.configForms.get`、`defineStore`、`__ModuleLoader__.load({ id, factory })` 在 0.2 → 0.3 之间形状一致，宿主仍用 `_frame` / `_sidebarCol` / `_centerCol` 这些类名后缀，所以背景层与排版层一行没改。
- `--dsw-specific-sidebar-nav-item-hover` 在 0.3 已被删除。这条覆盖保留（在 0.3 上是惰性值），让 0.2 的导航悬停还正常。

### 移植笔记（0.3 → 0.4）

- **安装闸放宽。** 0.4.0-alpha.1 仍只认 `engines.dsh`；旧上界 `<0.4.0-0` 会被直接拒装（`Plugin dsh-theme-songgrid@0.2.0 is incompatible with dsh 0.4.0-alpha.1 ...`）。现改为 `>=0.2.0-rc.2 <0.5.0-0`，`optional` peer 同步加上 `^0.4.0-alpha.1`。
- **客户端接口没变。** `ctx.configForms.get`、`ctx.theme.overrideTokens/getTheme/setTheme`、`settings.general.item` 槽与 `defineStore` 在 0.4.0-alpha.1 上形状一致，主题运行时无需改动；0.4 还需要补的是调色板覆盖面，见下条。
- **0.4 别名补齐。** DSH 0.4 主题 CSS 声明了 163 个 `--dsw-alias-*` / `--dsw-specific-*` token，此前仍有 9 个别名表面未显式覆盖。现在全部由既有宣纸/夜墨调色板派生（`brand-primary-new…` → 天青，settings-card → layer-2 / border-l4，turn-trigger → code-block / hover，tooltip-key → tooltip-bg 混白 18%），并由 `tests/contract.mjs` 锁住。
- **双语主题行。** 设置行注册 `dsh-theme-songgrid` locale 字典（`zh` / `en`）并走宿主注入的 `t`；英文界面显示 `Theme / Light / Dark / System / Songgrid · Xuanzhi / Songgrid · Yemo`，其他语言回退英文，中文文案保持原样。
- **轻量体验打磨。** 插件页导航与详情面板加纸面/墨面薄罩（宣纸下灰字对比度实测由约 2.8:1 提升到约 4.8:1）；主题选择行固定两列铺满，820px 窄窗不再截断；radiogroup 支持方向键/Home/End 且装饰色块对读屏隐藏；新增只动画 `opacity` 的 `body::after` 月光/晨光呼吸（7.5 秒一次往返，透明度 0.18↔1；无新增图片、脚本、依赖或 DOM），`prefers-reduced-motion` 下自动静止。
- **UI 冒烟对齐实际实现。** 断言改读 `body::before` 的 `background-image`（不再读 `_frame`），并在设置页真实点击「宋律·夜墨 / 宋律·宣纸 / 浅色」，同时覆盖氛围光、键盘方向键切换与撤层无残留。0.4.0-alpha.1 上 23 项全部通过。

## 开发

```bash
# 本仓库结构
lib/index.js      host 半边：注册 songgrid settings namespace
lib/client.js     浏览器半边：主题 token + 三层 CSS + 主题选择器
assets/           青绿山水背景（celadon 宣纸 / ink-night 夜墨）
```

- **改结构层**：token 集中在 `:root`，加档位只动那一处；新样式按角色取 `var(--sg-gap-*)` / `var(--sg-radius-*)`，别写裸值
- **用图标**：`<span class="sg-icon sg-icon-check"></span>`，46 个字形见 `ICON_CSS`；尺寸用 `.sm` / `.lg` / `.xl` 或 `--sg-icon-size`
- **扩编辑性强调**：`SEMANTIC_CSS` 里已有 `--sg-accent-editorial`，加落点即可 —— 唯一要求是**不要落到交互控件上**，那是功能色的位

## 维护说明

本仓库是社区维护 fork `triassics/dsh-theme-songgrid`，承接原作者 `yefengliu1` 的项目并适配新版 DSH。原仓库保留为 git 的 `upstream` 远端；可安装包通过 GitHub Releases 发布。

## License

MIT —— 见 [LICENSE](LICENSE)。原项目作者 `yefengliu1`，fork 由 `triassics` 及贡献者维护。
