import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { p as Route$29 } from "./router-U-4iN2lc.mjs";
import { t as SiteShell } from "./site-shell-D6GIjZl4.mjs";
import { t as Breadcrumb } from "./breadcrumb-DnAnev0h.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/our-story-B15sMsO1.js
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	const { settings, categories } = Route$29.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteShell, {
		settings,
		categories,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative min-h-[48vh]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/images/forest.jpg",
					alt: "Himalayan forest",
					className: "absolute inset-0 h-full w-full object-cover opacity-50"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-obsidian/60" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10 mx-auto flex min-h-[48vh] max-w-3xl flex-col justify-end px-6 py-16",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breadcrumb, { items: [{
						label: "Home",
						href: "/"
					}, { label: "Our story" }] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-6 font-display text-5xl text-cream",
						children: "The sacred forest"
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "mx-auto max-w-3xl space-y-5 px-6 py-16 text-sm leading-7 text-sand",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Rudraksha trees prefer mist, slope and time. In Nepal the fruit is gathered when it falls, not stripped from a living branch for speed. The seed is cleaned, dried, and only then does anyone count the faces." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "We work with people who have done this for years. They know a Nepali five-mukhi from an Indonesian cousin by weight and groove. They refuse a bead that has been sawn to invent a rarer count." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Nepbeads exists to put those seeds in front of you without a carnival of claims. The Himalaya does not need a slogan. The bead does not need a miracle attached to the invoice." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "If you visit Kathmandu, write ahead. The drawer is small on purpose." })
			]
		})] })
	});
}
//#endregion
export { Page as component };
