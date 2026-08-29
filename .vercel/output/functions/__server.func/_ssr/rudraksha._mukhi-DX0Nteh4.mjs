import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Route$1 } from "./router-U-4iN2lc.mjs";
import { r as WhatsAppButton, t as SiteShell } from "./site-shell-D6GIjZl4.mjs";
import { t as Breadcrumb } from "./breadcrumb-DnAnev0h.mjs";
import { t as EmptyState } from "./skeleton-CawCvzZE.mjs";
import { t as BeadVisual } from "./bead-visual-BsH_IcvT.mjs";
import { t as ProductCard } from "./product-card-DveKTL42.mjs";
import { t as FaqList } from "./faq-list-h16Lot3n.mjs";
import { t as JsonLd } from "./json-ld-2dnvi90N.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/rudraksha._mukhi-DX0Nteh4.js
var import_jsx_runtime = require_jsx_runtime();
function MukhiPage() {
	const { mukhi, products, settings, categories } = Route$1.useLoaderData();
	let faqs = [];
	try {
		faqs = JSON.parse(mukhi.faq_json || "[]").map((f) => ({
			question: f.question || f.q || "",
			answer: f.answer || f.a || ""
		}));
	} catch {
		faqs = [];
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteShell, {
		settings,
		categories,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(JsonLd, { data: {
				"@context": "https://schema.org",
				"@type": "CollectionPage",
				name: mukhi.name,
				description: mukhi.description
			} }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "relative min-h-[56vh] overflow-hidden",
				children: [
					mukhi.hero_image_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: mukhi.hero_image_url,
						alt: "",
						className: "absolute inset-0 h-full w-full object-cover opacity-40"
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-charcoal via-obsidian/70 to-obsidian/40" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative z-10 mx-auto flex min-h-[56vh] max-w-[1280px] flex-col justify-end px-5 py-16 md:px-10",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breadcrumb, { items: [
								{
									label: "Home",
									href: "/"
								},
								{
									label: "Rudraksha",
									href: "/rudraksha"
								},
								{ label: mukhi.name }
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-6 text-[11px] uppercase tracking-[0.28em] text-gold",
								children: [mukhi.deity, mukhi.planet ? ` · ${mukhi.planet}` : ""]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-3 font-display text-5xl text-cream md:text-7xl",
								children: mukhi.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 max-w-2xl text-lg text-sand",
								children: mukhi.tagline
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto grid max-w-[1280px] gap-12 px-5 py-16 md:grid-cols-2 md:px-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid place-items-center rounded-xl bg-surface p-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BeadVisual, {
						faces: mukhi.mukhi_number ?? 5,
						size: 280,
						label: mukhi.name
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-3xl text-cream",
							children: "The seed"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-7 text-sand",
							children: mukhi.description
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-3xl text-cream",
							children: "Traditional associations"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-7 text-sand",
							children: mukhi.traditional_associations
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-3xl text-cream",
							children: "Physical characteristics"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-7 text-sand",
							children: mukhi.physical_characteristics
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-3xl text-cream",
							children: "Authenticity"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-7 text-sand",
							children: mukhi.authenticity_info
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppButton, {
							number: settings.whatsapp_number || "",
							text: `Hello Nepbeads, I am interested in ${mukhi.name}. Please provide more details.`
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto max-w-[1280px] px-5 pb-20 md:px-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-4xl text-cream",
						children: "Available pieces"
					}),
					products.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
							title: "None on the shelf",
							body: "Write on WhatsApp — we will tell you if a bead is incoming."
						})
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
						children: products.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product: p }, p.id))
					}),
					faqs.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto mt-20 max-w-3xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mb-6 font-display text-4xl text-cream",
							children: "Questions"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaqList, { items: faqs })]
					}) : null
				]
			})
		]
	});
}
//#endregion
export { MukhiPage as component };
