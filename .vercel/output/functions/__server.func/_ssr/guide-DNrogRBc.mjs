import { S as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { g as Route$32 } from "./router-U-4iN2lc.mjs";
import { t as SiteShell } from "./site-shell-D6GIjZl4.mjs";
import { t as Breadcrumb } from "./breadcrumb-DnAnev0h.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/guide-DNrogRBc.js
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	const { settings, categories, mukhi } = Route$32.useLoaderData();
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
				}, { label: "Guide" }] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-8 font-display text-5xl text-cream",
					children: "A short guide"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 space-y-5 text-sm leading-7 text-sand",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Start with five-mukhi if you want a daily bead. It is the common Himalayan seed, well understood, and the backbone of most malas. Rare counts are for collectors who already know why they want them." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Size is personal. A 7 mm mala turns easily in the hand. A 20 mm pendant is a presence at the chest. We list millimetres; we do not guess your preference." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Care: keep dry after wearing, avoid soap baths, oil very lightly if the surface looks thirsty. Do not boil or varnish." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Traditional planet and deity lists are below as culture — not as a prescription." })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-10 divide-y divide-cream/10 border-y border-cream/10",
					children: mukhi.filter((m) => m.mukhi_number).map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center justify-between py-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/rudraksha/$mukhi",
							params: { mukhi: m.slug },
							className: "text-cream hover:text-gold",
							children: m.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted",
							children: m.deity
						})]
					}, m.id))
				})
			]
		})
	});
}
//#endregion
export { Page as component };
