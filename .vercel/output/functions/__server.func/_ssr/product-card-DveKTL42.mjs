import { S as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as formatPrice } from "./utils-DMhFp4mC.mjs";
import { t as BeadVisual } from "./bead-visual-BsH_IcvT.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/product-card-DveKTL42.js
var import_jsx_runtime = require_jsx_runtime();
function ProductCard({ product }) {
	const img = product.images?.[0]?.url;
	const faces = Number(product.mukhi_name?.match(/\d+/)?.[0] ?? 5);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/products/$slug",
		params: { slug: product.slug },
		className: "group block rounded-xl bg-surface p-2 shadow-[var(--shadow-border)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative aspect-[4/5] overflow-hidden rounded-lg bg-obsidian",
			children: [
				img ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: img,
					alt: product.images?.[0]?.alt || product.name,
					className: "h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid h-full place-items-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BeadVisual, {
						faces,
						size: 180
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent" }),
				product.stock <= 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute left-3 top-3 rounded-full bg-obsidian/80 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-sand",
					children: "Inquire"
				}) : product.featured ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute left-3 top-3 rounded-full bg-gold/90 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-primary-foreground",
					children: "Featured"
				}) : null
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-3 py-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[10px] uppercase tracking-[0.2em] text-gold",
					children: product.mukhi_name || product.category_name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mt-1 font-display text-xl text-cream",
					children: product.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2 flex items-baseline gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm text-sand",
						children: formatPrice(product.price)
					}), product.old_price ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted line-through",
						children: formatPrice(product.old_price)
					}) : null]
				})
			]
		})]
	});
}
//#endregion
export { ProductCard as t };
