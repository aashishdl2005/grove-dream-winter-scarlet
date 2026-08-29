import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as formatPrice, r as productInquiryText, t as cn } from "./utils-DMhFp4mC.mjs";
import { r as Route$2 } from "./router-U-4iN2lc.mjs";
import { r as WhatsAppButton, t as SiteShell } from "./site-shell-D6GIjZl4.mjs";
import { t as Breadcrumb } from "./breadcrumb-DnAnev0h.mjs";
import { t as ProductCard } from "./product-card-DveKTL42.mjs";
import { t as JsonLd } from "./json-ld-2dnvi90N.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/products._slug-Bz9hHoK7.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Gallery({ images, videos, name }) {
	const items = [...images.map((i) => ({
		type: "image",
		url: i.url,
		alt: i.alt || name
	})), ...videos.map((v) => ({
		type: "video",
		url: v.url,
		poster: v.poster_url,
		alt: name
	}))];
	const [active, setActive] = (0, import_react.useState)(0);
	const [zoom, setZoom] = (0, import_react.useState)(false);
	const current = items[active] ?? items[0];
	if (!current) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "aspect-square rounded-xl bg-surface" });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "relative aspect-square w-full overflow-hidden rounded-xl bg-obsidian",
			onClick: () => current.type === "image" && setZoom(true),
			"aria-label": current.type === "image" ? "Zoom image" : "Play video",
			children: current.type === "image" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: current.url,
				alt: current.alt,
				className: "h-full w-full object-cover"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
				src: current.url,
				poster: current.poster || void 0,
				controls: true,
				playsInline: true,
				className: "h-full w-full object-cover"
			})
		}),
		items.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3 flex gap-2 overflow-x-auto pb-1",
			children: items.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setActive(i),
				className: cn("size-16 shrink-0 overflow-hidden rounded-md border", i === active ? "border-gold" : "border-cream/10"),
				"aria-label": `View ${i + 1}`,
				children: item.type === "image" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: item.url,
					alt: "",
					className: "h-full w-full object-cover"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "grid h-full place-items-center bg-surface text-[10px] uppercase tracking-widest text-gold",
					children: "Video"
				})
			}, `${item.url}-${i}`))
		}) : null,
		zoom && current.type === "image" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "fixed inset-0 z-[80] grid place-items-center bg-obsidian/90 p-6",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "Zoomed product image",
			onClick: () => setZoom(false),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: current.url,
				alt: current.alt,
				className: "max-h-full max-w-full object-contain"
			})
		}) : null
	] });
}
function ProductPage() {
	const { product, related, settings, categories } = Route$2.useLoaderData();
	const url = `/products/${product.slug}`;
	const available = product.stock > 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteShell, {
		settings,
		categories,
		showFooterVideo: false,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(JsonLd, { data: {
			"@context": "https://schema.org",
			"@type": "Product",
			name: product.name,
			description: product.description,
			image: product.images?.map((i) => i.url) ?? [],
			sku: product.sku,
			brand: {
				"@type": "Brand",
				name: "NEPBEADS"
			},
			offers: {
				"@type": "Offer",
				priceCurrency: settings.currency || "USD",
				price: product.price,
				availability: available ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
				url
			}
		} }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto max-w-[1280px] px-5 py-12 md:px-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breadcrumb, { items: [
					{
						label: "Home",
						href: "/"
					},
					{
						label: "Shop",
						href: "/shop"
					},
					{ label: product.name }
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-10 grid gap-12 lg:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gallery, {
						images: product.images ?? [],
						videos: product.videos ?? [],
						name: product.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] uppercase tracking-[0.22em] text-gold",
							children: [
								product.mukhi_name || product.category_name,
								" · ",
								product.origin || "Nepal"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-3 font-display text-4xl text-cream md:text-5xl",
							children: product.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex items-baseline gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xl text-cream",
								children: formatPrice(product.price, settings.currency || "USD")
							}), product.old_price ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-muted line-through",
								children: formatPrice(product.old_price, settings.currency || "USD")
							}) : null]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-sand",
							children: available ? `${product.stock} in house` : "Currently inquire — we will confirm if a similar bead is incoming."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 text-sm leading-7 text-sand",
							children: product.description
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "mt-8 grid grid-cols-2 gap-4 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-[11px] uppercase tracking-[0.16em] text-muted",
									children: "Size"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "mt-1 text-cream",
									children: product.size_label || "On request"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-[11px] uppercase tracking-[0.16em] text-muted",
									children: "Weight"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "mt-1 text-cream",
									children: product.weight_label || "On request"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-[11px] uppercase tracking-[0.16em] text-muted",
									children: "Origin"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "mt-1 text-cream",
									children: product.origin || "Nepal"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-[11px] uppercase tracking-[0.16em] text-muted",
									children: "SKU"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "mt-1 text-cream",
									children: product.sku
								})] })
							]
						}),
						product.authenticity_info ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 rounded-lg border border-cream/10 bg-surface p-4 text-sm leading-6 text-sand",
							children: product.authenticity_info
						}) : null,
						product.video_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
							src: product.video_url,
							controls: true,
							playsInline: true,
							className: "mt-6 w-full rounded-lg"
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-8",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppButton, {
								number: settings.whatsapp_number || "",
								text: productInquiryText(product.name, url),
								label: "Inquire on WhatsApp"
							})
						}),
						product.mukhi_slug ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 text-sm",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/rudraksha/$mukhi",
								params: { mukhi: product.mukhi_slug },
								className: "text-gold",
								children: [
									"Read the ",
									product.mukhi_name,
									" guide"
								]
							})
						}) : null
					] })]
				}),
				related.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-20",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-3xl text-cream",
						children: "Related"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4",
						children: related.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product: p }, p.id))
					})]
				}) : null
			]
		})]
	});
}
//#endregion
export { ProductPage as component };
