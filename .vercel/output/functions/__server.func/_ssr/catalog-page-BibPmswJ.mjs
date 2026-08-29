import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as WhatsAppButton, t as SiteShell } from "./site-shell-D6GIjZl4.mjs";
import { t as Breadcrumb } from "./breadcrumb-DnAnev0h.mjs";
import { t as EmptyState } from "./skeleton-CawCvzZE.mjs";
import { t as ProductCard } from "./product-card-DveKTL42.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/catalog-page-BibPmswJ.js
var import_jsx_runtime = require_jsx_runtime();
function CatalogPage({ settings, categories, title, eyebrow, body, products, crumbs }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteShell, {
		settings,
		categories,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto max-w-[1280px] px-5 py-16 md:px-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breadcrumb, { items: crumbs }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-8 text-[11px] uppercase tracking-[0.28em] text-gold",
					children: eyebrow || "Collection"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 font-display text-5xl text-cream md:text-6xl",
					children: title
				}),
				body ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-2xl text-sand leading-7",
					children: body
				}) : null,
				products.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-12",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
						title: "Nothing listed just now",
						body: "Ask on WhatsApp — stock moves, and we would rather show an empty shelf than a stale one."
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
					children: products.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product: p }, p.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-16",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppButton, {
						number: settings.whatsapp_number || "",
						text: `Hello Nepbeads, I am looking at ${title}. Please advise.`
					})
				})
			]
		})
	});
}
//#endregion
export { CatalogPage as t };
