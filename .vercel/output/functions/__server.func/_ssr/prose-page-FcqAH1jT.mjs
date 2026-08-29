import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as SiteShell } from "./site-shell-D6GIjZl4.mjs";
import { t as Breadcrumb } from "./breadcrumb-DnAnev0h.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/prose-page-FcqAH1jT.js
var import_jsx_runtime = require_jsx_runtime();
function ProsePage({ settings, categories, title, eyebrow, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteShell, {
		settings,
		categories,
		showFooterVideo: false,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto max-w-3xl px-5 py-16 md:px-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breadcrumb, { items: [{
					label: "Home",
					href: "/"
				}, { label: title }] }),
				eyebrow ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-8 text-[11px] uppercase tracking-[0.28em] text-gold",
					children: eyebrow
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 font-display text-5xl text-cream",
					children: title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 space-y-5 text-sm leading-7 text-sand",
					children
				})
			]
		})
	});
}
//#endregion
export { ProsePage as t };
