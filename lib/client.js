window.__ModuleLoader__.load({
	id: "dsh-theme-switcher",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		// Bundle contract: this file is served by the host at
		// /plugins/dsh-theme-switcher/client.js and may only require
		// the shell seed words (react, jsx-runtime, primitives).
		let react = require("react");

		const h = react.createElement;

		// ── theme token names ──────────────────────────────────────────────
		const B = "--dsw-alias-bg-base";
		const L1 = "--dsw-alias-bg-layer-1";
		const L2 = "--dsw-alias-bg-layer-2";
		const OV = "--dsw-alias-bg-overlay";
		const BD1 = "--dsw-alias-border-l1";
		const BD2 = "--dsw-alias-border-l2";
		const BR = "--dsw-alias-brand-primary";
		const TX1 = "--dsw-alias-label-primary";
		const TX2 = "--dsw-alias-label-secondary";
		const SE = "--dsw-alias-state-error-primary";
		const SS = "--dsw-alias-state-success-primary";
		const SW = "--dsw-alias-state-warn-primary";
		const SB = "--dsw-specific-sidebar-fill";

		// ── color presets (light / dark pairs) ──────────────────────────────
		const PRESETS = [
			{ id: "default", name: "默认", light: null, dark: null },
			{ id: "space-blue", name: "深海蓝", light: { [B]: "#f2f6fc", [L1]: "#ffffff", [L2]: "#e7eef8", [OV]: "#ffffff", [BD1]: "#d9e3f2", [BD2]: "#b8c8e0", [BR]: "#3b6ef6", [TX1]: "#17233d", [TX2]: "#4a5a75", [SB]: "#e7eef8" }, dark: { [B]: "#0b1222", [L1]: "#111a2e", [L2]: "#182440", [OV]: "#16223a", [BD1]: "#25324e", [BD2]: "#3a4a6b", [BR]: "#5d8bff", [TX1]: "#e8edf7", [TX2]: "#9aa8c2", [SB]: "#0e1729" } },
			{ id: "forest", name: "森林绿", light: { [B]: "#f1f7f2", [L1]: "#ffffff", [L2]: "#e3efe6", [OV]: "#ffffff", [BD1]: "#d2e3d6", [BD2]: "#aec9b4", [BR]: "#2e9e5b", [TX1]: "#16301f", [TX2]: "#4c6b55", [SB]: "#e3efe6" }, dark: { [B]: "#0c1710", [L1]: "#112118", [L2]: "#182d1f", [OV]: "#152a1d", [BD1]: "#243b2b", [BD2]: "#37563f", [BR]: "#3fc273", [TX1]: "#e2efe6", [TX2]: "#96b49f", [SB]: "#0e1b13" } },
			{ id: "midnight", name: "暗夜紫", light: { [B]: "#f6f3fb", [L1]: "#ffffff", [L2]: "#ebe4f7", [OV]: "#ffffff", [BD1]: "#ded1ef", [BD2]: "#c2aee0", [BR]: "#7c5cd6", [TX1]: "#241d3d", [TX2]: "#5a5278", [SB]: "#ebe4f7" }, dark: { [B]: "#12101f", [L1]: "#191730", [L2]: "#211e38", [OV]: "#1e1a34", [BD1]: "#2e2947", [BD2]: "#463f66", [BR]: "#9d7ff0", [TX1]: "#eae6f7", [TX2]: "#a49cc6", [SB]: "#151227" } },
			{ id: "sakura", name: "樱花粉", light: { [B]: "#fdf3f6", [L1]: "#ffffff", [L2]: "#f9e6ec", [OV]: "#ffffff", [BD1]: "#f2d3dc", [BD2]: "#e4b3c2", [BR]: "#e0567f", [TX1]: "#3d1c28", [TX2]: "#7a4c5c", [SB]: "#f9e6ec" }, dark: { [B]: "#1e1116", [L1]: "#291721", [L2]: "#33202a", [OV]: "#2d1c25", [BD1]: "#462b38", [BD2]: "#66404f", [BR]: "#f07ba1", [TX1]: "#f7e6ec", [TX2]: "#c295a4", [SB]: "#231318" } },
			{ id: "sunset", name: "暖阳橙", light: { [B]: "#fdf6ef", [L1]: "#ffffff", [L2]: "#faeedf", [OV]: "#ffffff", [BD1]: "#f2dfc6", [BD2]: "#e3c49c", [BR]: "#e8782a", [TX1]: "#3f2413", [TX2]: "#7d5b41", [SB]: "#faeedf" }, dark: { [B]: "#1d140e", [L1]: "#271c14", [L2]: "#33251a", [OV]: "#2d2117", [BD1]: "#443323", [BD2]: "#63503a", [BR]: "#f2933f", [TX1]: "#f7eadc", [TX2]: "#c2a184", [SB]: "#221811" } },
			{ id: "mint", name: "薄荷绿", light: { [B]: "#f0f8f7", [L1]: "#ffffff", [L2]: "#e2f2f0", [OV]: "#ffffff", [BD1]: "#cfe5e2", [BD2]: "#a8cbc6", [BR]: "#14998d", [TX1]: "#12302c", [TX2]: "#4c6f6a", [SB]: "#e2f2f0" }, dark: { [B]: "#0b1615", [L1]: "#101f1d", [L2]: "#162a27", [OV]: "#13241f", [BD1]: "#223833", [BD2]: "#35524c", [BR]: "#2ec4b2", [TX1]: "#e0f0ed", [TX2]: "#94b8b1", [SB]: "#0e1a18" } },
			{ id: "graphite", name: "极简灰", light: { [B]: "#f4f5f6", [L1]: "#ffffff", [L2]: "#e9eaec", [OV]: "#ffffff", [BD1]: "#dcdde0", [BD2]: "#b9bbc0", [BR]: "#55585e", [TX1]: "#1a1c1f", [TX2]: "#56585c", [SB]: "#e9eaec" }, dark: { [B]: "#0f1012", [L1]: "#16181b", [L2]: "#1e2125", [OV]: "#1a1d21", [BD1]: "#2a2d32", [BD2]: "#41454b", [BR]: "#8f939a", [TX1]: "#ececee", [TX2]: "#a2a5aa", [SB]: "#121417" } },
		];

		// ── style themes (palette + style CSS) ──────────────────────────────
		const STYLES = [
			{
				id: "glass",
				name: "玻璃拟态",
				light: { [B]: "#eef2f7", [L1]: "rgba(255, 255, 255, 0.62)", [L2]: "rgba(255, 255, 255, 0.6)", [OV]: "rgba(255, 255, 255, 0.8)", [BD1]: "rgba(255, 255, 255, 0.65)", [BD2]: "rgba(255, 255, 255, 0.85)", [BR]: "#5b7cfa", [TX1]: "#1c2333", [TX2]: "#4d5a70", [SE]: "#e03131", [SS]: "#2f9e44", [SW]: "#f08c00", [SB]: "rgba(240, 244, 250, 0.55)" },
				dark: { [B]: "#0e1420", [L1]: "rgba(28, 36, 52, 0.86)", [L2]: "rgba(22, 30, 46, 0.72)", [OV]: "rgba(24, 32, 48, 0.95)", [BD1]: "rgba(255, 255, 255, 0.14)", [BD2]: "rgba(255, 255, 255, 0.22)", [BR]: "#7c9aff", [TX1]: "#eef2f8", [TX2]: "#a4b1c7", [SE]: "#ff6b6b", [SS]: "#51cf66", [SW]: "#ffd43b", [SB]: "rgba(18, 25, 38, 0.7)" },
				css: 'body { --dsw-mask-blur: blur(20px) saturate(140%); --dsw-shadow-lv1: 0 8px 24px rgba(31, 41, 68, 0.1); --dsw-shadow-lv1-blur: 0 8px 24px rgba(31, 41, 68, 0.06); --dsw-shadow-lv2: 0 12px 32px rgba(31, 41, 68, 0.12), 0 2px 8px rgba(31, 41, 68, 0.06); --dsw-shadow-lv3: 0 24px 48px rgba(31, 41, 68, 0.16), 0 4px 16px rgba(31, 41, 68, 0.08); --dsw-font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif; --dsw-alias-border-l3: rgba(255, 255, 255, 0.4); --dsw-alias-border-l4: rgba(255, 255, 255, 0.55); --dsw-alias-bg-layer-3: rgba(255, 255, 255, 0.55); --dsw-alias-bg-mask-1: rgba(255, 255, 255, 0.35); --dsw-alias-bg-mask-2: rgba(255, 255, 255, 0.25); --dsw-alias-bg-mask-3: rgba(255, 255, 255, 0.6); --dsw-alias-bg-module-platform: rgba(255, 255, 255, 0.55); --dsw-alias-bg-multi-select: rgba(255, 255, 255, 0.55); --dsw-alias-button-primary-fill: #5b7cfa; --dsw-alias-button-primary-hover: #7c96ff; --dsw-alias-button-floating-fill: rgba(255, 255, 255, 0.72); --dsw-alias-button-floating-hover: rgba(255, 255, 255, 0.9); --dsw-alias-button-ghost-active-fill: rgba(255, 255, 255, 0.55); --dsw-alias-button-ghost-active-hover: rgba(255, 255, 255, 0.7); --dsw-alias-interactive-bg-hover: rgba(255, 255, 255, 0.35); --dsw-alias-interactive-bg-active: rgba(255, 255, 255, 0.5); --dsw-alias-interactive-bg-hover-solid: rgba(255, 255, 255, 0.6); --dsw-alias-interactive-bg-hover-accent: rgba(91, 124, 250, 0.12); } body[data-ds-dark-theme] { --dsw-alias-bg-layer-3: rgba(20, 27, 41, 0.85); --dsw-alias-bg-module-platform: rgba(30, 38, 56, 0.9); --dsw-alias-bg-multi-select: rgba(30, 38, 56, 0.9); --dsw-alias-bg-mask-1: rgba(8, 12, 24, 0.6); --dsw-alias-bg-mask-2: rgba(8, 12, 24, 0.35); --dsw-alias-bg-mask-3: rgba(8, 12, 24, 0.75); --dsw-alias-button-floating-fill: rgba(28, 36, 52, 0.9); --dsw-alias-button-floating-hover: rgba(38, 48, 70, 0.95); --dsw-alias-button-ghost-active-fill: rgba(255, 255, 255, 0.14); --dsw-alias-button-ghost-active-hover: rgba(255, 255, 255, 0.2); --dsw-alias-interactive-bg-hover: rgba(255, 255, 255, 0.12); --dsw-alias-interactive-bg-active: rgba(255, 255, 255, 0.2); --dsw-alias-interactive-bg-hover-solid: rgba(255, 255, 255, 0.18); --dsw-alias-border-l3: rgba(255, 255, 255, 0.22); --dsw-alias-border-l4: rgba(255, 255, 255, 0.36); }',
			},
			{
				id: "retro",
				name: "复古纸张",
				light: { [B]: "#f6efe3", [L1]: "#fdfaf3", [L2]: "#f0e7d5", [OV]: "#fbf6ea", [BD1]: "#dccdae", [BD2]: "#c4ae86", [BR]: "#8a5a2b", [TX1]: "#3a2e1f", [TX2]: "#6b5a41", [SE]: "#a63d2f", [SS]: "#3f6b3a", [SW]: "#9a6a1f", [SB]: "#efe5d0" },
				dark: { [B]: "#1c1610", [L1]: "#241d15", [L2]: "#2d251b", [OV]: "#282015", [BD1]: "#3f3526", [BD2]: "#5c4d38", [BR]: "#c98d4b", [TX1]: "#efe3cd", [TX2]: "#b09a78", [SE]: "#d98880", [SS]: "#8fbf88", [SW]: "#d9b36c", [SB]: "#201a12" },
				css: 'body { --dsw-font-family: Georgia, "Times New Roman", "Songti SC", SimSun, serif; --dsw-shadow-lv1: 0 2px 6px rgba(90, 70, 40, 0.14); --dsw-shadow-lv1-blur: 0 4px 12px rgba(90, 70, 40, 0.08); --dsw-shadow-lv2: 0 6px 16px rgba(90, 70, 40, 0.14), 0 2px 6px rgba(90, 70, 40, 0.08); --dsw-shadow-lv3: 0 12px 28px rgba(90, 70, 40, 0.18), 0 4px 12px rgba(90, 70, 40, 0.1); --dsw-alias-border-l3: rgba(120, 95, 60, 0.28); --dsw-alias-border-l4: rgba(120, 95, 60, 0.4); --dsw-alias-button-primary-fill: #8a5a2b; --dsw-alias-button-primary-hover: #6f4520; --dsw-alias-button-info-fill: #8a5a2b; --dsw-alias-button-info-hover: #a06c3a; --dsw-alias-button-ghost-active-fill: #ecdfc3; --dsw-alias-button-ghost-active-hover: #e2d2b0; --dsw-alias-interactive-bg-hover: rgba(138, 90, 43, 0.08); --dsw-alias-interactive-bg-active: rgba(138, 90, 43, 0.14); --dsw-alias-interactive-bg-hover-solid: rgba(138, 90, 43, 0.12); --dsw-alias-interactive-bg-hover-accent: rgba(138, 90, 43, 0.16); --dsw-alias-bg-module-platform: #f1e8d8; --dsw-alias-bg-multi-select: #f1e8d8; --dsw-alias-markdown-code-block: #efe4cf; --dsw-alias-markdown-code-block-banner: #e6d9c0; --dsw-specific-tip: #f3ead9; } body[data-ds-dark-theme] { --dsw-alias-bg-module-platform: #241d15; --dsw-alias-bg-multi-select: #241d15; --dsw-alias-markdown-code-block: #241d15; --dsw-alias-markdown-code-block-banner: #2d251b; --dsw-specific-tip: #2d251b; --dsw-alias-button-ghost-active-fill: #3a2f20; --dsw-alias-button-ghost-active-hover: #4a3c28; --dsw-alias-interactive-bg-hover: rgba(201, 141, 75, 0.1); --dsw-alias-interactive-bg-active: rgba(201, 141, 75, 0.16); --dsw-alias-interactive-bg-hover-solid: rgba(201, 141, 75, 0.14); --dsw-alias-interactive-bg-hover-accent: rgba(201, 141, 75, 0.2); }',
			},
		];

		const MODE_ITEMS = [
			{ id: "system", name: "跟随系统" },
			{ id: "light", name: "浅色" },
			{ id: "dark", name: "深色" },
		];
		const BG_ITEMS = [
			{ id: "none", name: "无" },
			{ id: "image", name: "图片" },
		];

		// ── 设置页面 CSS ────────────────────────────────────────────────────
		const CSS = `
.xt_root{display:flex;flex-direction:column;gap:22px;padding:2px 2px 28px}
.xt_sec{display:flex;flex-direction:column;gap:10px}
.xt_h{color:var(--dsw-alias-label-primary);font-size:13px;font-weight:600;line-height:20px;margin:0}
.xt_sub{color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px;margin:0}
.xt_seg{display:inline-flex;align-self:flex-start;background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l1);border-radius:10px;padding:3px;gap:2px;backdrop-filter:blur(10px) saturate(140%)}
.xt_segBtn{border:none;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:12px;line-height:20px;padding:4px 12px;border-radius:7px;cursor:pointer}
.xt_segBtn:hover{color:var(--dsw-alias-label-primary)}
.xt_segBtn.xt_on{background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);box-shadow:0 0 0 1px var(--dsw-alias-border-l2)}
.xt_swatches{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:10px}
.xt_swatch{display:flex;flex-direction:column;gap:6px;align-items:center;background:transparent;border:none;padding:6px;border-radius:12px;cursor:pointer}
.xt_swatch:hover{background:var(--dsw-alias-interactive-bg-hover)}
.xt_swatch.xt_sel{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:-1px}
.xt_swatchChip{width:44px;height:44px;border-radius:50%;border:1px solid var(--dsw-alias-border-l2);display:inline-block}
.xt_swatchDefault{background:linear-gradient(135deg, var(--dsw-alias-bg-base) 0 50%, var(--dsw-alias-bg-layer-1) 50% 100%)}
.xt_swatchName{font-size:12px;line-height:16px;color:var(--dsw-alias-label-secondary)}
.xt_swatch.xt_sel .xt_swatchName{color:var(--dsw-alias-brand-primary);font-weight:600}
.xt_urlRow{display:flex;gap:8px;flex-wrap:wrap}
.xt_urlInput{flex:1;min-width:180px;height:30px;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);padding:0 10px;font:inherit;font-size:13px;outline:none;backdrop-filter:blur(10px) saturate(140%)}
.xt_urlInput:focus{border-color:var(--dsw-alias-brand-primary)}
.xt_btn{border:none;background:var(--dsw-alias-brand-primary);color:#fff;border-radius:8px;height:30px;padding:0 14px;font:inherit;font-size:13px;cursor:pointer;display:inline-flex;align-items:center;gap:6px}
.xt_btn:hover{filter:brightness(1.08)}
.xt_btnGhost{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);border:1px solid var(--dsw-alias-border-l2)}
.xt_row{display:flex;gap:8px;align-items:center;font-size:13px;line-height:20px;color:var(--dsw-alias-label-secondary);cursor:pointer}
.xt_check{width:15px;height:15px;accent-color:var(--dsw-alias-brand-primary)}
.xt_foot{display:flex;flex-direction:column;gap:10px;align-items:flex-start}
.xt_hint{color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px;margin:0}
`;

		// ── cordis 插件体 ───────────────────────────────────────────────────
		const inject = ["slots", "theme"];

		const STORAGE_KEY = "dsh-theme-switcher-v1";
		const CSS_TAG_ID = "dsh-theme-switcher/ThemeSwitcher.module.css";
		const STYLE_TAG_ID = "dsh-theme-switcher/StyleTheme.module.css";

		function apply(ctx) {
			const theme = ctx.theme;
			const state = { styleId: null, themeId: "default", bg: { kind: "none", light: "", dark: "" }, sidebarTransparent: false };
			const lastBg = { image: "" };
			const listeners = new Set();
			let layerDispose = null;
			let baseTag = null;
			let styleTag = null;

			// 样式标签：同一 id 只建一次，重复 apply 幂等。
			function cssTag(id) {
				if (typeof document === "undefined") return null;
				let tag = document.querySelector('style[data-plugin-css="' + id + '"]');
				if (tag === null) {
					tag = document.createElement("style");
					tag.dataset.plugin = "dsh-theme-switcher";
					tag.dataset.pluginCss = id;
					document.head.appendChild(tag);
				}
				return tag;
			}

			function toOverride(light, dark) {
				const out = {};
				for (const name of Object.keys(light)) out[name] = { light: light[name], dark: dark[name] };
				return out;
			}

			function activePalette() {
				if (state.styleId !== null) {
					const st = STYLES.find((s) => s.id === state.styleId);
					if (st !== undefined) return st;
				}
				const p = PRESETS.find((p) => p.id === state.themeId);
				if (p !== undefined && p.light !== null) return p;
				return null;
			}

			function buildLayer() {
				const tokens = {};
				const pal = activePalette();
				if (pal !== null) {
					const t = toOverride(pal.light, pal.dark);
					for (const name of Object.keys(t)) tokens[name] = t[name];
				}
				if (state.bg.kind !== "none" && state.bg.light !== "") {
					tokens[B] = { light: state.bg.light, dark: state.bg.dark };
					const solid1 = pal !== null ? { light: pal.light[L1], dark: pal.dark[L1] } : { light: "#ffffff", dark: "#14161a" };
					const solid2 = pal !== null ? { light: pal.light[L2], dark: pal.dark[L2] } : { light: "#f0f1f3", dark: "#1c1e23" };
					tokens[L1] = solid1;
					tokens[L2] = solid2;
					tokens[OV] = solid1;
				}
				if (state.sidebarTransparent) tokens[SB] = { light: "transparent", dark: "transparent" };
				return tokens;
			}

			function saveState() {
				try {
					if (typeof localStorage === "undefined") return;
					localStorage.setItem(STORAGE_KEY, JSON.stringify({
						styleId: state.styleId,
						themeId: state.themeId,
						sidebarTransparent: state.sidebarTransparent,
					}));
				} catch {
					// 配额/隐私模式：忽略
				}
			}

			function applyState() {
				// 风格 CSS：写入专用标签（无风格时清空）
				if (styleTag === null) styleTag = cssTag(STYLE_TAG_ID);
				const st = state.styleId !== null ? STYLES.find((s) => s.id === state.styleId) : undefined;
				if (styleTag !== null) styleTag.textContent = st !== undefined ? st.css : "";
				// token 覆盖层
				const tokens = buildLayer();
				if (Object.keys(tokens).length === 0) {
					if (layerDispose !== null) { layerDispose(); layerDispose = null; }
				} else {
					layerDispose = theme.overrideTokens("dsh-theme-switcher", tokens);
				}
				saveState();
				listeners.forEach((fn) => fn());
			}

			function pickStyle(id) { state.styleId = id; state.themeId = "default"; applyState(); }
			function pickTheme(id) { state.themeId = id; state.styleId = null; applyState(); }

			function pickBgMode(kind) {
				if (kind === "none") { state.bg = { kind: "none", light: "", dark: "" }; }
				else { state.bg = { kind: "image", light: lastBg.image, dark: lastBg.image }; }
				applyState();
			}

			function pickBgImage(light, dark) {
				lastBg.image = light;
				state.bg = { kind: "image", light, dark };
				applyState();
			}

			function toggleSidebar() { state.sidebarTransparent = !state.sidebarTransparent; applyState(); }

			function resetAll() {
				state.styleId = null;
				state.themeId = "default";
				state.bg = { kind: "none", light: "", dark: "" };
				state.sidebarTransparent = false;
				applyState();
			}

			// 基础 UI 样式
			baseTag = cssTag(CSS_TAG_ID);
			if (baseTag !== null) baseTag.textContent = CSS;

			// 恢复上次选择（图片背景不持久化）
			try {
				if (typeof localStorage !== "undefined") {
					const raw = localStorage.getItem(STORAGE_KEY);
					if (raw !== null) {
						const saved = JSON.parse(raw);
						if (saved !== null && typeof saved === "object") {
							if (saved.styleId !== null && saved.styleId !== undefined && STYLES.some((s) => s.id === saved.styleId)) state.styleId = saved.styleId;
							if (typeof saved.themeId === "string" && PRESETS.some((p) => p.id === saved.themeId)) state.themeId = saved.themeId;
							if (saved.sidebarTransparent === true) state.sidebarTransparent = true;
						}
					}
				}
			} catch {
				// 忽略损坏的存档
			}
			applyState();

			// 卸载清理：移除样式标签、token 层
			ctx.effect(() => () => {
				if (layerDispose !== null) { layerDispose(); layerDispose = null; }
				if (styleTag !== null) { styleTag.textContent = ""; styleTag.remove(); styleTag = null; }
				if (baseTag !== null) { baseTag.remove(); baseTag = null; }
			});

			function Panel() {
				const [, setV] = react.useState(0);
				const [pref, setPref] = react.useState("system");
				const [imgUrl, setImgUrl] = react.useState("");
				react.useEffect(() => {
					setPref(theme.getTheme().preference);
					const bumpFn = () => setV((x) => x + 1);
					listeners.add(bumpFn);
					const off = ctx.on("theme/change", (snap) => setPref(snap.preference));
					return () => { off(); listeners.delete(bumpFn); };
				}, []);

				function onFile(e) {
					const f = e.target.files && e.target.files[0];
					e.target.value = "";
					if (f === undefined) return;
					if (typeof FileReader === "undefined") {
						console.error("当前环境不支持本地图片读取，请改用图片 URL");
						return;
					}
					const reader = new FileReader();
					reader.onload = () => {
						const v = 'url("' + String(reader.result) + '") center/cover no-repeat fixed';
						pickBgImage(v, v);
					};
					reader.onerror = () => console.error("图片读取失败");
					reader.readAsDataURL(f);
				}

				function applyImage() {
					const u = imgUrl.trim().replace(/["\\<>]/g, "");
					if (u === "") return;
					const v = 'url("' + u + '") center/cover no-repeat fixed';
					pickBgImage(v, v);
				}

				function seg(items, activeId, onPick, keyPrefix) {
					return h("div", { className: "xt_seg" }, items.map((it) => h("button", {
						key: keyPrefix + it.id,
						className: "xt_segBtn" + (activeId === it.id ? " xt_on" : ""),
						onClick: () => onPick(it.id),
					}, it.name)));
				}

				function section(title, sub, children) {
					return h("section", { className: "xt_sec" },
						h("h3", { className: "xt_h" }, title),
						sub !== null ? h("p", { className: "xt_sub" }, sub) : null,
						...children);
				}

				const styleChoices = [{ id: null, name: "默认" }].concat(STYLES);
				const styleCards = h("div", { className: "xt_swatches" }, styleChoices.map((st) => {
					const on = state.styleId === st.id;
					const chip = st.id === null
						? h("span", { className: "xt_swatchChip xt_swatchDefault" })
						: h("span", { className: "xt_swatchChip", style: { background: "linear-gradient(90deg, " + st.light[B] + " 0 50%, " + st.dark[B] + " 50% 100%)" } });
					return h("button", {
						key: st.id === null ? "none" : st.id,
						className: "xt_swatch" + (on ? " xt_sel" : ""),
						onClick: () => pickStyle(st.id),
					}, chip, h("span", { className: "xt_swatchName" }, st.name));
				}));

				const themeSwatches = h("div", { className: "xt_swatches" }, PRESETS.map((p) => {
					const chip = p.light === null
						? h("span", { className: "xt_swatchChip xt_swatchDefault" })
						: h("span", {
							className: "xt_swatchChip",
							style: { background: "linear-gradient(90deg, " + p.light[B] + " 0 50%, " + p.dark[B] + " 50% 100%)" },
						});
					return h("button", {
						key: p.id,
						className: "xt_swatch" + (state.themeId === p.id && state.styleId === null ? " xt_sel" : ""),
						onClick: () => pickTheme(p.id),
					}, chip, h("span", { className: "xt_swatchName" }, p.name));
				}));

				const imageControls = h("div", { className: "xt_sec" },
					h("div", { className: "xt_urlRow" },
						h("label", { className: "xt_btn" },
							"上传图片",
							h("input", { type: "file", accept: "image/*", style: { display: "none" }, onChange: onFile })),
						h("input", {
							className: "xt_urlInput",
							type: "text",
							placeholder: "或粘贴图片 URL",
							value: imgUrl,
							onChange: (e) => setImgUrl(e.target.value),
						}),
						h("button", { className: "xt_btn", onClick: applyImage }, "应用")),
					h("p", { className: "xt_hint" }, "图片以 cover 方式铺满主框架并固定于视口；面板与卡片自动保持实色底。"));

				let bgControls = null;
				if (state.bg.kind === "image") bgControls = imageControls;

				return h("div", { className: "xt_root" },
					section("外观模式", null, [seg(MODE_ITEMS, pref, (id) => theme.setTheme(id), "m")]),
					section("风格主题", "整体风格：配色 + 阴影/发光 + 字体，与配色主题二选一", [styleCards]),
					section("配色主题", "一键切换整套配色，每套均含浅色 / 深色双变体", [themeSwatches]),
					section("自定义背景", "仅支持图片背景：本地上传或粘贴 URL", [
						seg(BG_ITEMS, state.bg.kind, pickBgMode, "b"),
						bgControls,
					]),
					section("侧边栏", null, [
						h("label", { className: "xt_row" },
							h("input", { type: "checkbox", className: "xt_check", checked: state.sidebarTransparent, onChange: toggleSidebar }),
							"透明侧边栏（让背景透过侧栏显示）"),
					]),
					h("div", { className: "xt_foot" },
						h("button", { className: "xt_btn xt_btnGhost", onClick: resetAll }, "恢复默认"),
						h("p", { className: "xt_hint" }, "主题与风格选择会自动保存到浏览器本地（图片背景除外），插件随 DSH 启动自动加载。")))
			}

			ctx.slots.inject("settings.section", () => ctx.slots.register(
				{ name: "settings.section", id: "dsh-theme-switcher", order: 21, label: "主题与背景" },
				() => h(Panel),
			));
		}

		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
