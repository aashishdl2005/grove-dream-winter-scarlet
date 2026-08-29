import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { E as Label, T as Input, et as adminSaveSettingsFn, rt as getSettingsFn, w as Button } from "./router-U-4iN2lc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/videos-DR2k7lCw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var KEYS = [
	["hero_video_url", "Hero video URL"],
	["hero_video_poster", "Hero poster"],
	["hero_mobile_image", "Hero mobile image"],
	["hero_video_enabled", "Hero enabled (true/false)"],
	["footer_video_url", "Footer video URL"],
	["footer_video_poster", "Footer poster"],
	["footer_mobile_image", "Footer mobile image"],
	["footer_video_enabled", "Footer enabled (true/false)"]
];
function Page() {
	const [map, setMap] = (0, import_react.useState)({});
	(0, import_react.useEffect)(() => {
		getSettingsFn().then(setMap);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-4xl",
			children: "Hero and footer video"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm text-sand",
			children: "Paste MP4/WEBM URLs from cloud storage. Disable to fall back to the poster. The public homepage updates immediately."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "mt-8 max-w-xl space-y-4",
			onSubmit: async (e) => {
				e.preventDefault();
				const payload = {};
				for (const [k] of KEYS) payload[k] = map[k] ?? "";
				await adminSaveSettingsFn({ data: payload });
				toast.success("Video settings saved");
			},
			children: [KEYS.map(([key, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				htmlFor: key,
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				id: key,
				value: map[key] ?? "",
				onChange: (e) => setMap({
					...map,
					[key]: e.target.value
				})
			})] }, key)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "submit",
				children: "Save videos"
			})]
		}),
		map.hero_video_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-10 max-w-xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-2 text-xs uppercase tracking-widest text-muted",
				children: "Hero preview"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
				src: map.hero_video_url,
				poster: map.hero_video_poster,
				controls: true,
				className: "w-full rounded-lg"
			})]
		}) : null,
		map.footer_video_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-8 max-w-xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-2 text-xs uppercase tracking-widest text-muted",
				children: "Footer preview"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
				src: map.footer_video_url,
				poster: map.footer_video_poster,
				controls: true,
				className: "w-full rounded-lg"
			})]
		}) : null
	] });
}
//#endregion
export { Page as component };
