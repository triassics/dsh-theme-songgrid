/**
 * 主题契约测试 —— 把「今天修过的三类失败」变成可执行断言。
 *
 * 为什么需要（2026-10-16，同一个插件一天里被三类问题咬了三次）：
 *   1. 持久化链断：`Config` 少了 `.volatile()` → settings 根本不服务这个命名空间，
 *      选择只能落 localStorage；命名空间名还一度写成自造的 "songgrid"，而宿主按
 *      **条目 id** 服务（`song-grid-theme`）。两个错都静默 —— 界面照常能点。
 *   2. 文字太暗：宿主把正文/工具/时间戳/占位符都画在 `label-tertiary` 上，
 *      而夜墨把它压到 4.0:1、宣纸压到 3.35:1。
 *   3. 侧栏不透明 / 半应用态：侧栏填充接近全不透明，且山水背景**无条件注入** ——
 *      主题没选中时只剩背景没有配色。
 *
 * 这些都不是"逻辑错"，是**数值与契约**错，所以能被断言住。改动视觉/配色前先跑它。
 *
 * 跑法：node tests/contract.mjs
 */
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const repo = process.env.THEME_ROOT ?? join(here, "..");   // 可指向副本，供 mutation 验证
const CLIENT = readFileSync(join(repo, "lib", "client.js"), "utf8");
const INDEX = readFileSync(join(repo, "lib", "index.js"), "utf8");
const PATCH = readFileSync(join(repo, "cordis.patch.yml"), "utf8");

let failures = 0;
let checks = 0;
function check(name, ok, detail = "") {
	checks += 1;
	if (ok) { console.log("  ✓ " + name); return; }
	failures += 1;
	console.log("  ✗ " + name + (detail ? "  —— " + detail : ""));
}
function section(t) { console.log("\n" + t); }

// ---- WCAG ----------------------------------------------------------------
const channel = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
const luminance = (rgb) => 0.2126 * channel(rgb[0]) + 0.7152 * channel(rgb[1]) + 0.0722 * channel(rgb[2]);
function parseColor(value) {
	const hex = /^#([0-9a-f]{6})$/i.exec(value.trim());
	if (hex !== null) {
		const n = parseInt(hex[1], 16);
		return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
	}
	const rgba = /rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i.exec(value);
	if (rgba !== null) return [Number(rgba[1]), Number(rgba[2]), Number(rgba[3])];
	return undefined;
}
function contrast(a, b) {
	const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m);
	return (x + 0.05) / (y + 0.05);
}
/** 取调色板里的一个 token（区域已切成浅/深两段，同名 token 不会串）。 */
function token(region, name) {
	const m = new RegExp('"' + name + '":\\s*"([^"]+)"').exec(region);
	return m === null ? undefined : m[1];
}

const darkAt = CLIENT.indexOf("const dark = Object.freeze(");
const LIGHT_REGION = CLIENT.slice(0, darkAt);
const DARK_REGION = CLIENT.slice(darkAt);
check("切出浅色 / 深色两段调色板（切点存在）", darkAt > 0);

// ---- 1. 持久化链 ---------------------------------------------------------
section("1 持久化链（选择能不能落服务端 / 跨浏览器）");
{
	// 1a 命名空间名必须等于 cordis.patch.yml 里的条目 id（宿主按条目 id 服务）
	const entryId = /id:\s*([A-Za-z0-9_-]+)/.exec(PATCH)?.[1];
	const nsConst = /const THEMES_NAMESPACE = "([^"]+)"/.exec(CLIENT)?.[1];
	check("cordis.patch.yml 里有条目 id", entryId !== undefined, PATCH.trim().split("\n").pop());
	check("客户端命名空间 = 条目 id（宿主按条目 id 服务）",
		entryId !== undefined && nsConst === entryId, `namespace=${nsConst} entryId=${entryId}`);

	// 1b 宿主面必须声明 Config，且至少一个字段标 .volatile()
	check("宿主面 export const Config", /export const Config = z\.object\(/.test(INDEX));
	check("Config 的 theme 字段标了 .volatile()（否则 settings 不服务该命名空间）",
		/z\.string\(\)\.default\("system"\)\.volatile\(\)/.test(INDEX), "见 dsh-settings 的 volatileForm()");

	// 1c 不得再用 0.1.x 的运行时注册（rc.2 上登记不进去）
	check("宿主面不再调用运行时 settings.register(...)",
		!/settingsCtx\.settings\.register\(|settings\.register\(THEMES_NAMESPACE/.test(INDEX));
	check("宿主面声明了「不要自动生成设置页」", /configure\(\{\s*auto:\s*false\s*\}/.test(INDEX));
}

// ---- 2. 文字对比度 -------------------------------------------------------
section("2 文字对比度（宿主把正文画在 tertiary 上）");
for (const [label, region] of [["宣纸(浅)", LIGHT_REGION], ["夜墨(深)", DARK_REGION]]) {
	const bg = parseColor(token(region, "--dsw-alias-bg-base") ?? "");
	check(`${label}: 取到 bg-base`, bg !== undefined, token(region, "--dsw-alias-bg-base"));
	for (const [tier, min] of [["primary", 7], ["secondary", 6], ["tertiary", 4.5], ["caption", 4.5]]) {
		const value = token(region, "--dsw-alias-label-" + tier);
		const fg = parseColor(value ?? "");
		const ratio = fg === undefined || bg === undefined ? 0 : contrast(fg, bg);
		check(`${label}: ${tier} ≥ ${min}:1`, ratio >= min, `${value} → ${ratio.toFixed(2)}:1`);
	}
}

// ---- 3. 表面透明度 / 半应用态 -------------------------------------------
section("3 侧栏与对话区必须透（不然看不到山水）");
// 深浅阈值不同是有意的：深色场景本身很暗，填充再靠近 0.7 在真机上就读成"不透明侧栏"
// （用户原话）。0.65 是"还看得见山水"的上限，别为了省事把两边都放到 0.7。
for (const [label, region, maxAlpha] of [["宣纸(浅)", LIGHT_REGION, 0.70], ["夜墨(深)", DARK_REGION, 0.65]]) {
	const fill = token(region, "--dsw-specific-sidebar-fill");
	const alpha = fill === undefined ? 1 : Number(/rgba\([^)]*,\s*([\d.]+)\s*\)/.exec(fill)?.[1] ?? 1);
	check(`${label}: sidebar-fill 透明度 ≤ ${maxAlpha}`, alpha <= maxAlpha, fill);
}
{
	const conv = [...CLIENT.matchAll(/background:\s*rgba\([^)]*?([\d.]+)\)\s*!important/g)].map((m) => Number(m[1]));
	check("对话区根容器仍是半透明（< 0.9）", conv.length >= 2 && conv.every((a) => a < 0.9), JSON.stringify(conv));

	// 背景层与排版/强调层都必须挂在「宋律开着」这个开关下 —— 否则就是半应用态
	const bgBlock = CLIENT.slice(CLIENT.indexOf("const BACKGROUND_CSS"), CLIENT.indexOf("function injectStyles"));
	const gated = (bgBlock.match(/html\[data-songgrid-theme="on"\]/g) ?? []).length;
	check("背景层 4 条选择器全部挂在 html[data-songgrid-theme=on] 下", gated >= 4, `找到 ${gated} 处`);
	check("客户端会切换该开关", /dataset\.songgridTheme\s*=\s*"on"/.test(CLIENT) && /delete document\.documentElement\.dataset\.songgridTheme/.test(CLIENT));
	check("排版层（正文宋体）也在开关下", /html\[data-songgrid-theme="on"\] body \{/.test(CLIENT));
	check("引用块强调也在开关下", /html\[data-songgrid-theme="on"\] \[class\*="_markdown_"\] blockquote/.test(CLIENT));
}

// ---- 4. 选择来源优先级 ---------------------------------------------------
section("4 选择来源（本地优先，服务端兜底，失败不静默）");
{
	check("写选择时同时写 localStorage", /const writeLocal = \(value\) =>/.test(CLIENT) && /writeLocal\(localValue\)/.test(CLIENT));
	check("恢复时本地值优先于服务端值", /const local = readLocal\(\);\s*\n\s*if \(local !== void 0\)/.test(CLIENT));
	check("写入失败不静默（有 console.warn 分支）", (CLIENT.match(/console\.warn\("\[songgrid\]/g) ?? []).length >= 2);
	// 回归守卫：theme/change 不得把「当前方案」回写成变体记忆 —— 否则启动时会抢占
	// 用户记住的变体（实测：写入 xuanzhi 刷新后被写成 yemo，界面停在深色）。
	check("theme/change 不回写变体记忆（防启动抢占）", !/writeLocal\(variant\)/.test(CLIENT));
	check("恢复时只在「跟随系统」下才替官方偏好决定方案", /current\.preference === "system"/.test(CLIENT));
	check("README(zh) 写清了入口要求", /localhost/.test(readFileSync(join(repo, "README.md"), "utf8")));
	check("README(en) 写清了入口要求", /localhost/.test(readFileSync(join(repo, "README.en.md"), "utf8")));
	check("根 README.md 默认中文并链向英文版",
		readFileSync(join(repo, "README.md"), "utf8").includes("[English](README.en.md)"));
	check("英文版仍保留并链回中文默认版",
		readFileSync(join(repo, "README.en.md"), "utf8").includes("[中文](README.md)"));
}

// ---- 5. 资产齐全 ---------------------------------------------------------
section("5 构建资产齐全（背景 data URI 与生成器一致）");
{
	for (const f of ["assets/celadon.uri.txt", "assets/ink-night.uri.txt"]) {
		check(`${f} 存在`, existsSync(join(repo, f)));
	}
	const ink = readFileSync(join(repo, "assets", "ink-night.uri.txt"), "utf8").trim();
	check("client.js 内嵌的是 ink-night（远山孤舟明月），不是历史遗留的 ink",
		CLIENT.includes(ink), "跑 node replace-uris.mjs 重新注入");
	// 宣纸这一半以前没人守：改图后只同步了夜墨、漏了 celadon，测试仍是绿的。
	const celadon = readFileSync(join(repo, "assets", "celadon.uri.txt"), "utf8").trim();
	check("client.js 也内嵌了 celadon（青绿山水）",
		CLIENT.includes(celadon), "跑 node replace-uris.mjs 重新注入");
	check("assets 里不再有历史遗留的 ink（已被 ink-night 取代）",
		!existsSync(join(repo, "assets/ink.uri.txt")) && !existsSync(join(repo, "assets/ink.svg")));
}

// ---- 6. DSH 0.3 / 0.4 ---------------------------------------------------
section("6 DSH 0.3 / 0.4（安装闸 + 别名层）");
{
	const PKG = JSON.parse(readFileSync(join(repo, "package.json"), "utf8"));

	// 0.3 的安装闸：条目里有 engines.dsh 就只看它，否则逐个检查 `@deepseek-ai/dsh*` peer。
	// 0.2 时代只写 `^0.2.0-rc.2` 的写法会被整条拒掉（实测 0.3.0-rc.1 CLI）：
	//   "Plugin dsh-theme-songgrid@0.1.9 is incompatible with dsh 0.3.0-rc.1: requirements {...}"
	const covers = (range, version) => {
		// 只认本仓库实际在用的 `>=lo <hi`。形态一变就抛错，不能让检查静默变成"永远为真"。
		const m = /^>=\s*([0-9][0-9A-Za-z.-]*)\s+<\s*([0-9][0-9A-Za-z.-]*)$/.exec(range ?? "");
		if (m === null) throw new Error(`engines.dsh 不再是 ">=lo <hi"：${JSON.stringify(range)}；先扩展本检查再改声明`);
		const core = (v) => v.split("-")[0].split(".").map(Number);
		const atLeast = (a, b) => { const [x, y] = [core(a), core(b)]; for (let i = 0; i < 3; i += 1) if (x[i] !== y[i]) return x[i] > y[i]; return true; };
		const below = (a, b) => { const [x, y] = [core(a), core(b)]; for (let i = 0; i < 3; i += 1) if (x[i] !== y[i]) return x[i] < y[i]; return false; };
		// 上下界落在不同的 core 上，所以这里不必区分 prerelease
		return atLeast(version, m[1]) && below(version, m[2]);
	};

	const dshRange = PKG.engines?.dsh;
	check("package.json 有 engines.dsh（0.3 安装闸的第一判据）", typeof dshRange === "string", String(dshRange));
	check("engines.dsh 放进 0.3.0-rc.1 与 0.3.0", covers(dshRange, "0.3.0-rc.1") && covers(dshRange, "0.3.0"), String(dshRange));
	// 0.4.0-alpha.1 仍由 engines.dsh 单独判定。旧上界 `<0.4.0-0` 会直接拒装：
	//   Plugin dsh-theme-songgrid@0.2.0 is incompatible with dsh 0.4.0-alpha.1: requirements {...}
	check("engines.dsh 放进 0.4.0-alpha.1 与 0.4.0", covers(dshRange, "0.4.0-alpha.1") && covers(dshRange, "0.4.0"), String(dshRange));
	check("engines.dsh 上界停在 0.5.0-0（不把未验证的 0.5 算进来）", !covers(dshRange, "0.5.0"), String(dshRange));
	check("engines.dsh 仍然覆盖 0.2.0-rc.2", covers(dshRange, "0.2.0-rc.2"), String(dshRange));

	const dshPeers = Object.entries(PKG.peerDependencies ?? {})
		.filter(([name]) => name === "@deepseek-ai/dsh" || name.startsWith("@deepseek-ai/dsh-"));
	check("有 dsh peer 声明（engines.dsh 之外的判据）", dshPeers.length > 0);
	check("每个 dsh peer 都放宽到 0.3 与 0.4", dshPeers.every(([, range]) => range.includes("0.3") && range.includes("0.4")), JSON.stringify(dshPeers));
	check("dsh peer 全标 optional（宿主运行时提供；否则 pnpm 每次装都报 peer 问题）",
		dshPeers.every(([name]) => PKG.peerDependenciesMeta?.[name]?.optional === true));

	// 0.3 把外观选择、卡片、悬停卡、toast、JSON 树、diff、链接都接到了新的 alias 上。
	// 不覆盖 → 这些表面整块掉回宿主的蓝/紫静态色，在宣纸底上就是一块块冷色补丁。
	const ALIAS_03 = [
		"--dsw-alias-appearance-selected-fill", "--dsw-alias-appearance-selected-border",
		"--dsw-alias-label-primary-bluish", "--dsw-alias-border-selected",
		"--dsw-alias-card-fill", "--dsw-alias-card-fill-hover",
		"--dsw-alias-hovercard-bg", "--dsw-alias-hovercard-label-primary",
		"--dsw-alias-json-tree-string", "--dsw-alias-json-tree-keyword",
		"--dsw-alias-code-diff-added", "--dsw-alias-file-diff-added-bg",
		"--dsw-alias-link", "--dsw-alias-toast-action", "--dsw-alias-toast-label",
		"--dsw-alias-tooltip-label", "--dsw-alias-state-warn-label", "--dsw-alias-switch-thumb"
	];
	for (const name of ALIAS_03) {
		check(`两档都覆盖 ${name}`, LIGHT_REGION.includes(`"${name}"`) && DARK_REGION.includes(`"${name}"`));
	}
	// 0.4 仍在使用、但 0.3 时被漏掉的 9 个别名表面：通知/停靠栏/拖放区/更新提示/轨迹页会掉回宿主蓝。
	const ALIAS_04 = [
		"--dsw-alias-bg-mask-photo",
		"--dsw-alias-brand-primary-new-colorprimary-new-color",
		"--dsw-alias-illustration-inset",
		"--dsw-alias-illustration-shadow",
		"--dsw-alias-settings-card-fill",
		"--dsw-alias-settings-card-stroke",
		"--dsw-alias-tooltip-key-bg",
		"--dsw-alias-turn-trigger-bg",
		"--dsw-alias-turn-trigger-bg-hover"
	];
	for (const name of ALIAS_04) {
		check(`两档都补齐 ${name}`, LIGHT_REGION.includes(`"${name}"`) && DARK_REGION.includes(`"${name}"`));
	}
	for (const [label, region, illustration] of [["宣纸(浅)", LIGHT_REGION, "surface"], ["夜墨(深)", DARK_REGION, "backing"]]) {
		check(`${label}: brand-primary-new 跟随品牌天青`,
			token(region, "--dsw-alias-brand-primary-new-colorprimary-new-color") === token(region, "--dsw-alias-brand-primary"));
		check(`${label}: settings-card-fill 跟随 bg-layer-2`,
			token(region, "--dsw-alias-settings-card-fill") === token(region, "--dsw-alias-bg-layer-2"));
		check(`${label}: settings-card-stroke 跟随 border-l4`,
			token(region, "--dsw-alias-settings-card-stroke") === token(region, "--dsw-alias-border-l4"));
		check(`${label}: illustration inset/shadow 跟随 illustration-${illustration}`,
			token(region, "--dsw-alias-illustration-inset") === token(region, `--dsw-alias-illustration-${illustration}`)
			&& token(region, "--dsw-alias-illustration-shadow") === token(region, `--dsw-alias-illustration-${illustration}`));
	}

	// 覆盖了还不够：新表面的字要在**它自己的底**上读得清。
	const PAIRS = [
		["label-on-color", "brand-primary"],
		["hovercard-label-primary", "hovercard-bg"],
		["hovercard-label-secondary", "hovercard-bg"],
		["hovercard-label-tertiary", "hovercard-bg"],
		["json-tree-string", "markdown-code-block"],
		["json-tree-keyword", "markdown-code-block"],
		["json-tree-property", "markdown-code-block"],
		["toast-label", "toast-bg"],
		["toast-action", "toast-bg"],
		["tooltip-label", "tooltip-bg"],
		["label-primary-bluish", "--dsw-specific-tip"],
		["label-document-preview", "bg-document-preview"],
		["link", "bg-base"],
		["state-warn-label", "bg-base"]
	];
	for (const [label, region] of [["宣纸(浅)", LIGHT_REGION], ["夜墨(深)", DARK_REGION]]) {
		for (const [fg, bg] of PAIRS) {
			const fgValue = token(region, "--dsw-alias-" + fg);
			const bgValue = token(region, bg.startsWith("--dsw-") ? bg : "--dsw-alias-" + bg);
			const ratio = fgValue === undefined || bgValue === undefined
				? -1
				: contrast(parseColor(fgValue) ?? [0, 0, 0], parseColor(bgValue) ?? [0, 0, 0]);
			check(`${label}: ${fg} 压 ${bg} ≥ 4.5:1`, ratio >= 4.5,
				`${fgValue} / ${bgValue} → ${ratio < 0 ? "缺值" : ratio.toFixed(2) + ":1"}`);
		}
	}
}

// ---- 7. 双语主题行 -------------------------------------------------------
section("7 双语主题行（宿主 locale 服务）");
{
	const dictStart = CLIENT.indexOf("const LOCALE_DICTS = {");
	const dictEnd = CLIENT.indexOf("const BUILTINS = [", dictStart);
	const dict = CLIENT.slice(dictStart, dictEnd);
	const zh = dict.slice(dict.indexOf("zh: {"), dict.indexOf("en: {"));
	const en = dict.slice(dict.indexOf("en: {"));
	const keys = ["theme.title", "theme.light", "theme.dark", "theme.system", "theme.xuanzhi", "theme.yemo"];
	check("注入宿主 locale 服务并注册字典",
		/inject = \[[^\]]*"locale"[^\]]*\]/.test(CLIENT) && /ctx\.effect\(\(\) => ctx\.locale\.register\(LOCALE_NS, LOCALE_DICTS\)/.test(CLIENT));
	for (const key of keys) {
		const re = new RegExp('"' + key + '"\\s*:\\s*"[^"]+"');
		check(`字典 zh/en 都有 ${key}`, re.test(zh) && re.test(en));
	}
	check("slot 注册声明 locale，组件通过 t() 取文案",
		/locale:\s*LOCALE_NS/.test(CLIENT) && /function ThemePickerRow\(\{[^}]*\bt\b[^}]*\}\)/.test(CLIENT)
		&& /t\("theme\.title"\)/.test(CLIENT) && /t\(THEME_LABEL_KEYS\[id\]\)/.test(CLIENT));
	check("中文文案保持原样、英文已提供",
		/"theme\.xuanzhi": "宋律·宣纸"/.test(CLIENT) && /"theme\.yemo": "宋律·夜墨"/.test(CLIENT)
		&& /"theme\.xuanzhi": "Songgrid · Xuanzhi"/.test(CLIENT) && /"theme\.yemo": "Songgrid · Yemo"/.test(CLIENT));
check("选择器不再写死中文标签", !/label: "浅色"|label: "深色"|label: "跟随系统"|children: "主题"/.test(CLIENT));
}

// ---- 8. 轻量体验打磨 -----------------------------------------------------
section("8 轻量体验打磨");
{
	check("主题变体网格固定两列铺满（不再 auto-fill 留空列挤省略号）",
		/\.songgrid-themeList\{grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/.test(CLIENT));
	check("主题行支持方向键/Home/End 并移动焦点",
		/handleKeyDown/.test(CLIENT)
		&& /ArrowRight/.test(CLIENT) && /ArrowLeft/.test(CLIENT)
		&& /"Home"/.test(CLIENT) && /"End"/.test(CLIENT) && /radios\[next\]\.focus\(\)/.test(CLIENT));
	check("radiogroup 有可读名称、装饰色块对读屏隐藏",
		/role:\s*"radiogroup",\s*"aria-label":\s*t\("theme\.title"\)/.test(CLIENT)
		&& /"aria-hidden": true/.test(CLIENT));
	check("插件导航在宣纸/夜墨下都有可读薄罩",
		/\[class\*="_navigationShell"\]\s*\{\s*background-color:\s*rgba\(247,\s*245,\s*239,\s*0\.86\)\s*!important/.test(CLIENT)
		&& /body\[data-ds-dark-theme\] \[class\*="_navigationShell"\]\s*\{\s*background-color:\s*rgba\(16,\s*21,\s*26,\s*0\.62\)\s*!important/.test(CLIENT));
	check("插件详情在宣纸/夜墨下都有可读薄罩",
		/\[class\*="_detailPane"\]\s*\{\s*background-color:\s*rgba\(247,\s*245,\s*239,\s*0\.84\)\s*!important/.test(CLIENT)
		&& /body\[data-ds-dark-theme\] \[class\*="_detailPane"\]\s*\{\s*background-color:\s*rgba\(14,\s*19,\s*24,\s*0\.46\)\s*!important/.test(CLIENT));
	const ambient = /html\[data-songgrid-theme="on"\] body::after \{[\s\S]*?\n\}/.exec(CLIENT)?.[0] ?? "";
	check("轻量氛围光用固定定位的 body::after 渐变（无内部 url、无新 DOM）",
		ambient !== "" && /position:\s*fixed/.test(ambient) && /pointer-events:\s*none/.test(ambient)
		&& !ambient.includes("url(")
		&& /body:not\(\[data-ds-dark-theme\]\)::after/.test(CLIENT)
		&& /body\[data-ds-dark-theme\]::after/.test(CLIENT));
	const ambientKf = /@keyframes sg-ambient \{([\s\S]*?)\n\}/.exec(CLIENT)?.[1] ?? "";
	const ambientOpacities = [...ambientKf.matchAll(/opacity:\s*([\d.]+)/g)].map((m) => Number(m[1]));
	const ambientSeconds = Number(/animation: sg-ambient\s+([\d.]+)s\b/.exec(ambient)?.[1]);
	check("氛围光只动画 opacity，7–8 秒一次呼吸、透明度 0.18↔1（可感知且不抢注意力）",
		ambientKf !== "" && !/transform|background|filter|width|height/.test(ambientKf)
		&& ambientSeconds >= 7 && ambientSeconds <= 8
		&& ambientOpacities.length >= 2
		&& Math.min(...ambientOpacities) >= 0.1 && Math.min(...ambientOpacities) <= 0.25
		&& Math.max(...ambientOpacities) >= 0.95
		&& /infinite;/.test(ambient) && !/alternate/.test(ambient),
		`duration=${ambientSeconds}s opacities=${JSON.stringify(ambientOpacities)}`);
	check("prefers-reduced-motion 同时关掉氛围光和主题行过渡",
		(CLIENT.match(/@media \(prefers-reduced-motion: reduce\)/g) ?? []).length >= 2
		&& /body::after \{ animation: none; opacity: 0\.85; \}/.test(CLIENT)
		&& /\.songgrid-themeCube,\.songgrid-themeItem,\.songgrid-tick\{transition:none\}/.test(CLIENT));
}

console.log(failures === 0 ? `\ntheme contract: 全部通过（${checks} 项）` : `\ntheme contract: ${failures}/${checks} 项失败`);
process.exit(failures === 0 ? 0 : 1);
