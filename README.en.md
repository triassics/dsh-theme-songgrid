# Songgrid · 宋律

> Song-dynasty aesthetics × Swiss International Style — a theme for the **DeepSeek Harness** Web UI.

[中文](README.md) ｜ **English**

[![CI](https://github.com/triassics/dsh-theme-songgrid/actions/workflows/ci.yml/badge.svg)](https://github.com/triassics/dsh-theme-songgrid/actions/workflows/ci.yml)
[![release](https://img.shields.io/github/v/release/triassics/dsh-theme-songgrid?style=flat-square&color=3A7284)](https://github.com/triassics/dsh-theme-songgrid/releases)
[![license](https://img.shields.io/badge/license-MIT-26221C?style=flat-square)](#license)
[![dsh-plugin](https://img.shields.io/badge/dsh--plugin-community%20topic-9A6B50?style=flat-square)](https://github.com/topics/dsh-plugin)
[![DSH](https://img.shields.io/badge/DSH-%E2%89%A50.2%20%C2%B7%200.4-7FB4C4?style=flat-square)](#compatibility)

---

| Xuanzhi · light | Yemo · dark |
| --- | --- |
| ![Songgrid · Xuanzhi](docs/xuanzhi.png) | ![Songgrid · Yemo](docs/yemo.png) |

> The two variants, captured live (the sidebar is the [Eight Standing Seats](https://github.com/yefengliu1/dsh-agent-grid) board). *Card areas are redacted.*

## Why "Songgrid"

The warm white of rice paper, the celadon of Ru ware, the warning red of cinnabar — disciplined by Swiss International Style: a 4pt spacing scale, 2/4px radii, and type sizes locked to line heights.

This is not ancient styling pasted onto a UI. Every traditional colour is **placed on the functional role it can actually hold**.

### Two accents, two jobs

The one decision in this theme that looks like a duplicate but must not be collapsed:

| Role | Colour | Contrast (on paper) | Where it lands |
| --- | --- | ---: | --- |
| **Functional** · Ru celadon | `#3A7284` ![](https://img.shields.io/badge/-%20-3A7284?style=flat-square) | **4.91 : 1** ✓ AA | buttons · focus ring · selection · links |
| **Editorial** · kiln copper | `#9A6B50` ![](https://img.shields.io/badge/-%20-9A6B50?style=flat-square) | 4.19 : 1 | blockquotes · markers |

> Celadon passes WCAG AA, so it can carry "can I click this / is this selected". Kiln copper does not pass AA for body text, so it only carries "is this worth a second look".
> Their hues sit **174°** apart — they were never two candidates for one role.

## Two variants

| Variant | id | Character |
| --- | --- | --- |
| **Xuanzhi** (rice paper) | `song-grid-xuanzhi` | warm paper white × Ru celadon × cinnabar |
| **Yemo** (night ink) | `song-grid-yemo` | cool blue-black × brightened celadon |
| **Follow system** | `system` | switches with the host |

## Palette

### Xuanzhi · light

| Role | Value | |
| --- | --- | --- |
| Paper | `#F7F5EF` | ![](https://img.shields.io/badge/-%20-F7F5EF?style=flat-square) |
| Surface +1 | `#FBFAF6` | ![](https://img.shields.io/badge/-%20-FBFAF6?style=flat-square) |
| Surface +2 | `#F0EDE4` | ![](https://img.shields.io/badge/-%20-F0EDE4?style=flat-square) |
| Overlay | `#E7E3D8` | ![](https://img.shields.io/badge/-%20-E7E3D8?style=flat-square) |
| Hairline | `#DDD8CB` | ![](https://img.shields.io/badge/-%20-DDD8CB?style=flat-square) |
| Ink (primary text) | `#26221C` | ![](https://img.shields.io/badge/-%20-26221C?style=flat-square) |
| Secondary text | `#5C554A` | ![](https://img.shields.io/badge/-%20-5C554A?style=flat-square) |
| Tertiary text | `#8B8478` | ![](https://img.shields.io/badge/-%20-8B8478?style=flat-square) |
| Brand / functional | `#3A7284` | ![](https://img.shields.io/badge/-%20-3A7284?style=flat-square) |
| Editorial accent | `#9A6B50` | ![](https://img.shields.io/badge/-%20-9A6B50?style=flat-square) |
| Success | `#4E7A5A` | ![](https://img.shields.io/badge/-%20-4E7A5A?style=flat-square) |
| Warn | `#B0823A` | ![](https://img.shields.io/badge/-%20-B0823A?style=flat-square) |
| Cinnabar (error) | `#B5453C` | ![](https://img.shields.io/badge/-%20-B5453C?style=flat-square) |

### Yemo · dark

| Role | Value | |
| --- | --- | --- |
| Night ink | `#10151A` | ![](https://img.shields.io/badge/-%20-10151A?style=flat-square) |
| Surface +1 | `#191F26` | ![](https://img.shields.io/badge/-%20-191F26?style=flat-square) |
| Surface +2 | `#1D242B` | ![](https://img.shields.io/badge/-%20-1D242B?style=flat-square) |
| Primary text | `#E8E3D6` | ![](https://img.shields.io/badge/-%20-E8E3D6?style=flat-square) |
| Secondary text | `#A8A193` | ![](https://img.shields.io/badge/-%20-A8A193?style=flat-square) |
| Tertiary text | `#7A7468` | ![](https://img.shields.io/badge/-%20-7A7468?style=flat-square) |
| Brand / functional | `#7FB4C4` | ![](https://img.shields.io/badge/-%20-7FB4C4?style=flat-square) |
| Error | `#D07A70` | ![](https://img.shields.io/badge/-%20-D07A70?style=flat-square) |

> The dark ground is a **cool** blue-black, tuned together with the celadon. Swapping it for a warm black means re-tuning the entire dark variant.

## Typography

- **Chinese** runs on a Song serif (`Noto Serif SC`); **Latin** stays sans-serif — each script gets its own face, never mixed
- Sizes are defined in pairs with their line heights (body / secondary / caption)
- Emphasis comes from **colour roles** (celadon vs. kiln copper), not from stacking bolds

## Structure layers

Three layers; two of them are **orthogonal to colour** — future palette work never touches them:

| Layer | Contents | Colour |
| --- | --- | :---: |
| `STRUCTURE_CSS` | spacing scale (4pt grid + semantic aliases) · 2/4px radii · 4 line-height steps · 5 motion durations + 3 curves · focus ring · icon sizes | no |
| `ICON_CSS` | 46 Lucide mask icons, following `currentColor` | no |
| `SEMANTIC_CSS` | accent role split (`--sg-accent-functional` / `--sg-accent-editorial`) | yes |

## Install

Download the latest `dsh-theme-songgrid-<version>.tgz` from [Releases](https://github.com/triassics/dsh-theme-songgrid/releases), then install it into the target DSH profile:

```bash
dsh plugin --profile web add ./dsh-theme-songgrid-<version>.tgz
```

> The upstream npm package `dsh-theme-songgrid` is still at 0.1.9 (DSH 0.2 line only). This maintenance fork publishes installable tarballs through GitHub Releases until npm package ownership is transferred.

Then **refresh the page** and pick 「宋律 · 宣纸」/「宋律 · 夜墨」/ follow-system under **Settings → General → Theme**. The choice persists in the `song-grid-theme` settings namespace (the host plugin **entry id**).

> **The entry URL decides whether the choice survives across browsers.** The DSH client only writes settings back to the host when the page hostname is `localhost` / `::1` / `127.x` (`isLoopbackHostname` in `dsh-client-connection`). Opened through `dsh.localhost`, a LAN name or a reverse-proxy domain, the whole settings surface degrades to in-page `memory` — which looks like "I picked the theme, refreshed, and it was gone", and it affects the official theme preference, locale and notification settings just the same. To have the choice remembered across browsers/machines, open `http://localhost:8080/` (or `http://127.0.0.1:3080/?token=…`). Per-browser remembering works on any entry (the plugin keeps its own localStorage mirror).


## Desktop rendering constraints (four traps)

The backdrop is not just a `background-image`. On the macOS desktop app (Electron, page at `dsh-app://app`) four constraints bite; miss one and it looks like "the background vanished" or "the window won't drag":

1. **Never use host CSS-module hashes** (`pI_x6G_frame`). Hashes differ per build — they resolve on the web build and never on desktop. Match the stable local name (`[class*="_frame"]`).
2. **Never put `background-attachment: fixed` on an element that holds a drag region** — it promotes it to a fixed-background layer and `-webkit-app-region: drag` stops working.
3. **Never add a fixed-position child of `body` as the backdrop.** The host ships `body > :not(#root) { -webkit-app-region: no-drag }`; a full-viewport child subtracts the whole drag region.
4. **Painting on `<html>` (canvas) also fails**: the desktop `body` is opaque and covers it, and on narrow windows the layout column (`_centerCol`) paints its own opaque background too.

Current approach: a **`body::before` pseudo-element** (`position: fixed; z-index: -1; pointer-events: none; -webkit-app-region: auto`), plus transparent `_frame` and its direct columns. A pseudo-element is not an element, so it produces no `no-drag` rect, and a negative z-index paints above the body background but below content — no dependence on a transparent body.

Two more lessons about visibility:

- The night artwork is near-black (`#0B0F14`) with a moon near 253 — that range makes "visible" and "4.5:1 text" fight. **Do not compress with `contrast()`**: it flattens hue too, turning the moonlight and the boat lamp (the only warm accents) grey. Use `filter: brightness(1.15) saturate(1.35)` plus an ink veil (`rgba(10,14,19,0.53~0.63)` gradient): the veil scales every pixel down proportionally, keeping both structure and hue.
- `background-size: cover` crops both sides (moon included) in a tall narrow window. Desktop windows are often narrow; use `100% 100%`.

## Compatibility

- Requires **DSH ≥ 0.2.0-rc.2** (`@deepseek-ai/dsh`), including the **0.3 / 0.4 lines**: verified on **0.4.0-alpha.1 (web, isolated profile: install, settings-page selection, both variants, reload persistence and disable)** and **0.3.0-rc.1 (web, isolated profile)** plus **0.2.1-rc.3 (macOS desktop app, page served at `dsh-app://app`)** and **0.2.2-rc.1 (web)** — on 0.1.5-rc.2 install `dsh-theme-songgrid@0.1.0`
- `engines.dsh` is `>=0.2.0-rc.2 <0.5.0-0`: 0.3/0.4 refuse to install any plugin whose declared DSH requirement it does not satisfy, and an `engines.dsh` range decides that check alone
- Implemented purely by overriding host design tokens — **no host source is patched**, no raw values
- Not affiliated with DeepSeek

### Porting notes (0.1.5-rc.2 → 0.2.0-rc.2)

- `settingsScope` was removed: the theme preference scope is now `ctx.configForms.get("songgrid")` (the snapshot is still `{ status, value }`)
- The built `lib/client.js` must register under the **package name** in `__ModuleLoader__.load({ id })` — rebuild the bundle after any rename, or the boot aborts with `duplicate factory registration`

### Porting notes (0.2 → 0.3)

- **Install gate.** 0.3 reads `engines.dsh` (or, without it, every `@deepseek-ai/dsh*` peer) and refuses the install when the range excludes the running runtime: `Plugin dsh-theme-songgrid@0.1.9 is incompatible with dsh 0.3.0-rc.1: requirements {...}`. Peers carrying only `^0.2.0-rc.2` are exactly that case. They now span `^0.2.0-rc.2 || ^0.3.0-0` and are marked `optional`, because the host supplies those packages at runtime — without `peerDependenciesMeta` pnpm reports five peer problems on every install.
- **New alias layer.** 0.3 added ~90 `--dsw-alias-*` tokens for surfaces that previously reused existing ones: the Appearance cards, cards, hover cards, toasts, tooltips, JSON trees, file diffs, document previews, the "preview" badge and the menu material. Uncovered, they fall back to the host's static blues, violets and greens — visible as cold patches on rice paper. Both palettes now cover them, derived from the existing 宣纸/天青/朱砂/松绿 values; the pairs that carry text are asserted at ≥ 4.5:1 by `tests/contract.mjs`.
- **Layout is unchanged.** `settings.general.item`, `ctx.theme.register/overrideTokens/setTheme`, `ctx.configForms.get`, `defineStore` and `__ModuleLoader__.load({ id, factory })` all survive 0.2 → 0.3 with the same shapes, and the host still styles the frame with `_frame` / `_sidebarCol` / `_centerCol` class suffixes — the background and typography layers needed no change.
- `--dsw-specific-sidebar-nav-item-hover` no longer exists in 0.3. The override is kept (it is inert there) so 0.2 keeps its nav hover.

### Porting notes (0.3 → 0.4)

- **Widened install gate.** 0.4.0-alpha.1 still decides from `engines.dsh` alone; the old `<0.4.0-0` cap refused installation (`Plugin dsh-theme-songgrid@0.2.0 is incompatible with dsh 0.4.0-alpha.1 ...`). It is now `>=0.2.0-rc.2 <0.5.0-0`, and the `optional` peers also accept `^0.4.0-alpha.1`.
- **Client APIs unchanged.** `ctx.configForms.get`, `ctx.theme.overrideTokens/getTheme/setTheme`, the `settings.general.item` slot and `defineStore` keep the same shapes on 0.4.0-alpha.1, so the theme runtime needed no change; what 0.4 still needed was full palette coverage, below.
- **0.4 alias coverage completed.** DSH 0.4's theme CSS declares 163 `--dsw-alias-*` / `--dsw-specific-*` tokens; 9 alias surfaces were still uncovered. They now derive from the existing palettes (`brand-primary-new…` → celadon, settings-card → layer-2 / border-l4, turn-trigger → code-block / hover, tooltip-key → tooltip-bg mixed with 18% white) and are locked by `tests/contract.mjs`.
- **Bilingual theme row.** The settings row registers a `dsh-theme-songgrid` locale dictionary (`zh` / `en`) and uses the host-injected `t` seat, so English UI shows `Theme / Light / Dark / System / Songgrid · Xuanzhi / Songgrid · Yemo`; other locales fall back to English. Chinese copy is unchanged.
- **Lightweight polish.** Paper/ink veils on the Plugins page navigation and detail panes lift muted-text contrast on Xuanzhi from about 2.8:1 to about 4.8:1; the theme variant grid is now exactly two columns and no longer truncates at an 820px window; the radiogroup supports arrow keys / Home / End with decorative swatches hidden from screen readers; a `body::after` moonlight/morning-glow breathing effect animates only `opacity` (a 7.5s round trip, 0.18↔1; no new images, scripts, dependencies or DOM) and stops under `prefers-reduced-motion`.
- **UI smoke aligned with the actual layer.** It reads the `body::before` `background-image` (no longer `_frame`), clicks 「宋律·夜墨 / 宋律·宣纸 / 浅色」 in the settings page, and also covers the ambient layer, keyboard arrow switching and clean removal. All 23 checks pass on 0.4.0-alpha.1.

## Development

```bash
lib/index.js     host half: registers the songgrid settings namespace
lib/client.js    browser half: theme tokens + three CSS layers + theme picker
assets/          landscape backgrounds (celadon for paper, ink-night for night)
```

- **Structure layer**: tokens live in `:root`; add a step there. New styles take `var(--sg-gap-*)` / `var(--sg-radius-*)` — never raw values
- **Icons**: `<span class="sg-icon sg-icon-check"></span>`, 46 glyphs in `ICON_CSS`; sizes via `.sm` / `.lg` / `.xl` or `--sg-icon-size`
- **More editorial emphasis**: `--sg-accent-editorial` already exists in `SEMANTIC_CSS`; add selectors — the only rule is **never on an interactive control**, that slot belongs to the functional accent

## Maintenance

This repository is the community-maintained fork `triassics/dsh-theme-songgrid`, continuing the original project by `yefengliu1` for new DSH releases. The original repository is kept as the `upstream` git remote; installable packages are published on GitHub Releases.

## License

MIT — see [LICENSE](LICENSE). Original project by `yefengliu1`; fork maintenance by `triassics` and contributors.
