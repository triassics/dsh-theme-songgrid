/**
 * 主题 UI 冒烟 —— 在真实 DSH 页面上点设置里的主题行，断言「宋律开着 / 关着」两种渲染事实。
 *
 * 为什么用界面点击而不是只写 localStorage：主题的明暗方案由官方偏好持久化，
 * 只改 localStorage 时若官方偏好仍是上次的 dark/light，插件会尊重它而不切回另一档。
 * 点「宋律·宣纸 / 夜墨」才会同时换方案；点「浅色」验证撤层后一点痕迹不留。
 *
 * 断言的都是真机踩出来的：
 *   · 夜墨/宣纸开着时：body::before 的山水背景真的注入、侧栏真的半透明（不透明=看不见背景）；
 *   · 注入的必须是**对应的**那张背景（深色槽曾险些写回历史遗留的 ink）；
 *   · 刷新后选择和方案仍然保留；
 *   · 关掉时：一点痕迹都不留（背景 none、正文字体回宿主默认）—— 半应用态就是 bug。
 *
 * 用法：
 *   node tests/ui-smoke.mjs
 *   DSH_UI_URL=http://127.0.0.1:3080/?token=… SMOKE_SHOT=/tmp/theme.png node tests/ui-smoke.mjs
 *   SMOKE_CHANNEL=chrome node tests/ui-smoke.mjs   # 用本机 Chrome 而不是 Playwright 自带 Chromium
 */
import { createRequire } from "node:module";
import { existsSync, readdirSync, readFileSync, mkdirSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";
import os from "node:os";

const here = dirname(fileURLToPath(import.meta.url));
const repo = join(here, "..");
const URL_ = process.env.DSH_UI_URL ?? "http://localhost:8080/";
const SHOT = process.env.SMOKE_SHOT ?? "/tmp/dsh-theme-smoke.png";

const CELADON = readFileSync(join(repo, "assets", "celadon.uri.txt"), "utf8").trim();
const INK_NIGHT = readFileSync(join(repo, "assets", "ink-night.uri.txt"), "utf8").trim();

/** 关掉挡路的浮层（预览说明、登录提示、旧版 Preview Notice）。
 *  新 profile 首次打开会先弹预览说明，点「继续」后又弹「开始使用」登录提示；
 *  每次 reload 后登录提示也会回来，不处理会把点击卡死。 */
async function dismissOverlays(page) {
	for (let i = 0; i < 8; i += 1) {
		const closer = page.locator('[role="dialog"] button[aria-label="关闭"], [role="dialog"] button[aria-label="Close"]').first();
		if (await closer.isVisible().catch(() => false)) {
			await closer.click({ timeout: 3000 }).catch(() => {});
			await page.waitForTimeout(250);
			continue;
		}
		const proceed = page.getByRole("button", { name: /^(继续|Continue)$/ }).first();
		if (await proceed.isVisible().catch(() => false)) {
			await proceed.click({ timeout: 3000 }).catch(() => {});
			await page.waitForTimeout(250);
			continue;
		}
		// 0.2 / 0.3 的 Preview Notice：遮罩 + 主按钮。
		const mask = page.locator('[aria-hidden="true"][class*="_mask"]');
		if (await mask.count() > 0) {
			const primary = page.locator('button[class*="_primary_"]').last();
			if (await primary.count() > 0) {
				await primary.click({ timeout: 3000 }).catch(() => {});
				await page.waitForTimeout(250);
				continue;
			}
		}
		break;
	}
}

let failures = 0;
let checks = 0;
function check(name, ok, detail = "") {
	checks += 1;
	if (ok) { console.log("  ✓ " + name); return; }
	failures += 1;
	console.log("  ✗ " + name + (detail ? "  —— " + detail : ""));
}
function section(t) { console.log("\n" + t); }

/** 任何形状的 alpha：rgb()/rgba()/color(srgb …)/oklab(… / α) 都认。 */
function alphaOf(value) {
	if (typeof value !== "string") return 1;
	const slash = /\/\s*([\d.]+%?)\s*\)\s*$/.exec(value.trim());
	if (slash !== null) return slash[1].endsWith("%") ? Number(slash[1].slice(0, -1)) / 100 : Number(slash[1]);
	const rgba = /rgba\(\s*[\d.]+[,\s]+[\d.]+[,\s]+[\d.]+[,\s]+([\d.]+)\s*\)/.exec(value);
	return rgba === null ? 1 : Number(rgba[1]);
}

async function playwrightCandidates() {
	const normalize = (mod) =>
		mod && mod.chromium ? mod : (mod && mod.default && mod.default.chromium ? mod.default : undefined);
	const out = [];
	const push = (mod, label) => { const f = normalize(mod); if (f !== undefined) out.push({ pw: f, label }); };
	try { push(await import("playwright"), "dependencies"); } catch { /* 继续 */ }
	const roots = [];
	if (process.env.PLAYWRIGHT_ROOT) roots.push(process.env.PLAYWRIGHT_ROOT);
	const npx = join(os.homedir(), ".npm", "_npx");
	if (existsSync(npx)) {
		for (const dir of readdirSync(npx)) {
			const mods = join(npx, dir, "node_modules");
			if (existsSync(join(mods, "playwright"))) roots.push(mods);
		}
	}
	for (const root of roots) {
		try {
			const require = createRequire(join(root, "noop.js"));
			push(await import(pathToFileURL(require.resolve("playwright")).href), root);
		} catch { /* 换下一个 */ }
	}
	if (out.length === 0) throw new Error("找不到 playwright —— 装 `npm i -D playwright` 或设 PLAYWRIGHT_ROOT");
	return out;
}

const channel = process.env.SMOKE_CHANNEL;
let browser;
const launchErrors = [];
for (const { pw, label } of await playwrightCandidates()) {
	try { browser = await pw.chromium.launch(channel ? { channel } : {}); break; } catch (error) {
		launchErrors.push(`${label}${channel ? ` (${channel})` : ""}: ${String(error.message).split("\n")[0]}`);
	}
}
if (browser === undefined) {
	console.error("没有可用的 playwright 浏览器：\n  " + launchErrors.join("\n  "));
	process.exit(1);
}

async function waitForApp(page) {
	await page.waitForSelector('button[aria-label="账号菜单"], button[aria-label="Account menu"]', { state: "visible", timeout: 30000 });
}

async function openSettings(page) {
	const trigger = page.locator('button[aria-label="账号菜单"], button[aria-label="Account menu"]').first();
	await trigger.waitFor({ state: "visible", timeout: 10000 });
	await trigger.click();
	const item = page.locator('[role="menuitem"]').filter({ hasText: /设置|Settings/ }).first();
	await item.waitFor({ state: "visible", timeout: 5000 });
	await item.click();
	await page.waitForSelector('[role="dialog"]', { state: "visible", timeout: 5000 });
	await page.waitForSelector('[role="radio"]', { state: "visible", timeout: 5000 });
}

async function closeSettings(page) {
	await page.keyboard.press("Escape");
	await page.waitForSelector('[role="dialog"]', { state: "hidden", timeout: 3000 }).catch(() => {});
	await page.waitForTimeout(200);
}

/** 读渲染事实（背景挂在 body::before 伪元素上，不读 _frame 的 backgroundImage）。 */
async function readFacts(page) {
	return page.evaluate(() => {
		const frame = document.querySelector('[class*="_frame"]');
		const sidebar = document.querySelector('[class*="_sidebarCol"]');
		const before = getComputedStyle(document.body, "::before");
		const after = getComputedStyle(document.body, "::after");
		const cs = sidebar === null ? null : getComputedStyle(sidebar);
		return {
			layer: document.documentElement.dataset.songgridTheme ?? null,
			dark: document.body.hasAttribute("data-ds-dark-theme"),
			beforeContent: before.content,
			beforeBg: before.backgroundImage,
			afterContent: after.content,
			afterAnim: after.animationName,
			afterDur: after.animationDuration,
			frameBg: frame === null ? null : getComputedStyle(frame).backgroundImage,
			sidebarFill: cs === null ? null : cs.getPropertyValue("--dsw-specific-sidebar-fill").trim(),
			markdownFont: getComputedStyle(document.body).getPropertyValue("--dsw-font-markdown-base-font-family").trim(),
			selection: localStorage.getItem("dsh-theme-songgrid.selection"),
		};
	});
}

/** 点设置页主题行里的一个 radio，等状态落定后收起设置并返回渲染事实。
 *  用稳定 class + 次序定位，不依赖界面语言（主题行现在有中英双语）。 */
const TARGETS = {
	yemo: [".songgrid-themeItem", 1],
	xuanzhi: [".songgrid-themeItem", 0],
	light: [".songgrid-themeCube", 0],
};
async function choose(page, key, ready) {
	await dismissOverlays(page);
	await openSettings(page);
	await page.locator(TARGETS[key][0]).nth(TARGETS[key][1]).click();
	await page.waitForFunction(ready, null, { timeout: 8000 });
	await closeSettings(page);
	await page.waitForTimeout(400);
	return readFacts(page);
}

async function reloadAndSettle(page, ready) {
	await page.reload({ waitUntil: "domcontentloaded" });
	await waitForApp(page);
	// 首次连接/刷新后的「开始使用」引导会延迟约 2 秒弹出，等它出现再关，避免竞态。
	await page.waitForTimeout(2800);
	await dismissOverlays(page);
	await page.waitForFunction(ready, null, { timeout: 15000 }).catch(() => {});
	await page.waitForTimeout(400);
	return readFacts(page);
}

const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
try {
	const res = await page.goto(URL_, { waitUntil: "domcontentloaded" });
	check(`打开 GUI（HTTP ${res === null ? "?" : res.status()}）`, res !== null && res.status() < 400, URL_);
	await waitForApp(page);
	await page.waitForTimeout(2800);
	await dismissOverlays(page);

	// ---- 1. 宋律·夜墨（真点界面，切到深色方案） --------------------------------
	section("1/2 宋律·夜墨");
	let r = await choose(page, "yemo", () =>
		document.documentElement.dataset.songgridTheme === "on" && document.body.hasAttribute("data-ds-dark-theme"));
	check("开关挂上（html[data-songgrid-theme=on]）", r.layer === "on", String(r.layer));
	check("明暗方案切到深色", r.dark === true);
	check("山水背景已注入 body::before", r.beforeContent !== "none" && typeof r.beforeBg === "string" && r.beforeBg !== "none");
	check("夜墨氛围光已启用（body::after 7.5s 呼吸）", r.afterContent !== "none" && r.afterAnim === "sg-ambient" && r.afterDur === "7.5s", `${r.afterContent} / ${r.afterAnim} / ${r.afterDur}`);
	check("深色方案 → 注入 ink-night（远山孤舟明月）",
		typeof r.beforeBg === "string" && r.beforeBg.includes(INK_NIGHT.slice(0, 120)));
	check(`深色 → 侧栏半透明 ≤0.65（fill=${r.sidebarFill}）`, alphaOf(r.sidebarFill) <= 0.65,
		"深色填充 ≥0.7 在真机上读成「不透明侧栏」");
	check("记住了夜墨", r.selection === "song-grid-yemo", String(r.selection));

	r = await reloadAndSettle(page, () =>
		document.documentElement.dataset.songgridTheme === "on" && document.body.hasAttribute("data-ds-dark-theme"));
	check("刷新后夜墨仍生效（不被镜像/官方偏好抢回）",
		r.layer === "on" && r.dark === true && r.selection === "song-grid-yemo" && r.beforeBg.includes(INK_NIGHT.slice(0, 120)),
		JSON.stringify({ layer: r.layer, dark: r.dark, selection: r.selection }));

	// ---- 2. 宋律·宣纸（切到浅色方案） -----------------------------------------
	section("2/2 宋律·宣纸");
	r = await choose(page, "xuanzhi", () =>
		document.documentElement.dataset.songgridTheme === "on" && !document.body.hasAttribute("data-ds-dark-theme"));
	check("开关仍挂着", r.layer === "on", String(r.layer));
	check("明暗方案切到浅色", r.dark === false);
	check("浅色方案 → 注入 celadon（青绿山水）",
		r.beforeContent !== "none" && typeof r.beforeBg === "string" && r.beforeBg.includes(CELADON.slice(0, 120)));
	check("宣纸氛围光已启用（body::after 7.5s 呼吸）", r.afterContent !== "none" && r.afterAnim === "sg-ambient" && r.afterDur === "7.5s", `${r.afterContent} / ${r.afterAnim} / ${r.afterDur}`);
	check(`浅色 → 侧栏半透明 ≤0.70（fill=${r.sidebarFill}）`, alphaOf(r.sidebarFill) <= 0.70);
	check("记住了宣纸", r.selection === "song-grid-xuanzhi", String(r.selection));
	check("正文字体走宋体（--dsw-font-markdown-base-font-family）", r.markdownFont.includes("Noto Serif SC"), r.markdownFont.slice(0, 80));

	// 键盘可访问性：radiogroup 内方向键切换并让焦点跟随选中项（不依赖界面语言）。
	await dismissOverlays(page);
	await openSettings(page);
	await page.locator(".songgrid-themeItem.songgrid-selected").focus();
	await page.keyboard.press("ArrowRight");
	await page.waitForFunction(() =>
		document.documentElement.dataset.songgridTheme === "on" && document.body.hasAttribute("data-ds-dark-theme"), null, { timeout: 8000 });
	const arrowOk = await page.evaluate(() => {
		const active = document.activeElement;
		const selected = document.querySelector(".songgrid-themeItem.songgrid-selected");
		return active !== null && active === selected && active.getAttribute("aria-checked") === "true";
	});
	check("键盘 → 切到夜墨且焦点跟随选中项", arrowOk, String(arrowOk));
	await page.keyboard.press("ArrowLeft");
	await page.waitForFunction(() =>
		document.documentElement.dataset.songgridTheme === "on" && !document.body.hasAttribute("data-ds-dark-theme"), null, { timeout: 8000 });
	await page.waitForTimeout(600);
	await closeSettings(page);

	r = await reloadAndSettle(page, () =>
		document.documentElement.dataset.songgridTheme === "on" && !document.body.hasAttribute("data-ds-dark-theme"));
	check("刷新后宣纸仍生效",
		r.layer === "on" && r.dark === false && r.selection === "song-grid-xuanzhi" && r.beforeBg.includes(CELADON.slice(0, 120)),
		JSON.stringify({ layer: r.layer, dark: r.dark, selection: r.selection }));

	// ---- 3. 切回内置「浅色」：撤层后不留任何痕迹 -------------------------------
	section("3 关掉宋律（点内置「浅色」）");
	r = await choose(page, "light", () => document.documentElement.dataset.songgridTheme === undefined);
	check("开关已撤（data-songgrid-theme 删除）", r.layer === null, String(r.layer));
	check("背景层消失（body::before none）", r.beforeContent === "none" || r.beforeBg === "none", `${r.beforeContent} / ${String(r.beforeBg).slice(0, 40)}`);
	check("氛围光也撤回（body::after none）", r.afterContent === "none", String(r.afterContent));
	check("正文字体回宿主默认", !r.markdownFont.includes("Noto Serif SC"), r.markdownFont.slice(0, 80));
	check("本地选择回到 system 哨兵", r.selection === "system", String(r.selection));

	section("4 截图存档");
	await choose(page, "yemo", () => document.documentElement.dataset.songgridTheme === "on");
	await page.waitForTimeout(300);
	mkdirSync(dirname(SHOT), { recursive: true });
	await page.screenshot({ path: SHOT });
	console.log("  · " + SHOT);
} finally {
	await browser.close();
}

console.log(failures === 0 ? `\ntheme ui-smoke: 全部通过（${checks} 项）` : `\ntheme ui-smoke: ${failures}/${checks} 项失败`);
process.exit(failures === 0 ? 0 : 1);
