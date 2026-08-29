import { S as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./utils-DMhFp4mC.mjs";
import { t as BeadVisual } from "./bead-visual-BsH_IcvT.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/mukhi-card-BOY-49t-.js
var import_jsx_runtime = require_jsx_runtime();
function MukhiCard({ mukhi, featured = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/rudraksha/$mukhi",
		params: { mukhi: mukhi.slug },
		className: cn("group relative overflow-hidden rounded-xl border border-cream/8 bg-surface p-6 transition-transform duration-200 hover:-translate-y-0.5", featured && "md:col-span-2 md:row-span-2 min-h-80"),
		children: [
			mukhi.hero_image_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: mukhi.hero_image_url,
				alt: "",
				className: "absolute inset-0 h-full w-full object-cover opacity-25 transition-opacity group-hover:opacity-35"
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/70 to-transparent" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 flex h-full flex-col justify-between gap-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BeadVisual, {
						faces: mukhi.mukhi_number ?? 5,
						size: featured ? 120 : 72
					}), mukhi.planet ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[10px] uppercase tracking-[0.2em] text-gold",
						children: mukhi.planet
					}) : null]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: cn("font-display text-cream", featured ? "text-4xl" : "text-2xl"),
					children: mukhi.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 line-clamp-3 text-sm leading-6 text-sand",
					children: mukhi.tagline
				})] })]
			})
		]
	});
}
//#endregion
export { MukhiCard as t };
