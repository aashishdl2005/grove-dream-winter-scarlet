import { S as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./utils-DMhFp4mC.mjs";
import { h as Leaf, s as ShieldCheck, u as Mountain } from "../_libs/lucide-react.mjs";
import { C as Route$41 } from "./router-U-4iN2lc.mjs";
import { n as VideoBackground, r as WhatsAppButton, t as SiteShell } from "./site-shell-D6GIjZl4.mjs";
import { t as BeadVisual } from "./bead-visual-BsH_IcvT.mjs";
import { t as ProductCard } from "./product-card-DveKTL42.mjs";
import { t as FaqList } from "./faq-list-h16Lot3n.mjs";
import { t as JsonLd } from "./json-ld-2dnvi90N.mjs";
import { t as MukhiCard } from "./mukhi-card-BOY-49t-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DOYyDptL.js
var import_jsx_runtime = require_jsx_runtime();
function SectionHeading({ eyebrow, title, body, align = "center", className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn(align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-2xl", className),
		children: [
			eyebrow ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold",
				children: eyebrow
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-4xl text-cream md:text-5xl",
				children: title
			}),
			body ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-base leading-7 text-sand",
				children: body
			}) : null
		]
	});
}
function Home() {
	const { settings, categories, mukhi, featured, faqs, sections } = Route$41.useLoaderData();
	const hero = sections.find((s) => s.key === "hero");
	const story = sections.find((s) => s.key === "story");
	const why = sections.find((s) => s.key === "why");
	const specials = mukhi.filter((m) => [
		"gauri-shankar",
		"ganesh-rudraksha",
		"trijuti"
	].includes(m.slug));
	const lineage = mukhi.filter((m) => m.mukhi_number !== null).slice(0, 8);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteShell, {
		settings,
		categories,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(JsonLd, { data: {
				"@context": "https://schema.org",
				"@type": "Store",
				name: "NEPBEADS",
				description: "Authentic Nepali Rudraksha and sacred beads.",
				url: "/",
				telephone: settings.contact_phone,
				address: {
					"@type": "PostalAddress",
					addressLocality: settings.address || "Kathmandu",
					addressCountry: "NP"
				}
			} }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "relative min-h-[92vh] overflow-hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoBackground, {
						src: settings.hero_video_url,
						poster: settings.hero_video_poster || "/images/himalaya.jpg",
						mobileImage: settings.hero_mobile_image || "/images/himalaya.jpg",
						enabled: settings.hero_video_enabled !== "false",
						overlayClassName: "bg-obsidian/60"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grain-overlay absolute inset-0" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative z-10 mx-auto flex min-h-[92vh] max-w-4xl flex-col items-center justify-center px-6 pb-20 pt-28 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-semibold uppercase tracking-[0.32em] text-gold",
								children: hero?.title || "AUTHENTIC NEPALI RUDRAKSHA"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-6 font-display text-5xl leading-[1.05] text-cream md:text-7xl",
								children: (hero?.subtitle || "Ancient Himalayan Beads.\nChosen for Your Journey.").split("\n").map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block",
									children: line
								}, line))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-6 max-w-xl text-base leading-7 text-sand md:text-lg",
								children: hero?.body || "Authentic Rudraksha beads carefully selected from Nepal and presented with transparency, craftsmanship and care."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-10 flex flex-wrap items-center justify-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/rudraksha",
									className: "inline-flex h-12 items-center rounded-full border border-cream/15 bg-surface-3 px-7 text-xs font-semibold uppercase tracking-[0.16em] text-gold",
									children: "Explore Rudraksha"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppButton, {
									number: settings.whatsapp_number || "",
									text: "Hello Nepbeads, I would like to explore authentic Nepali Rudraksha.",
									label: "Chat on WhatsApp"
								})]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto max-w-[1280px] px-5 py-24 md:px-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					eyebrow: "Trust",
					title: "The Triad",
					body: "Three quiet measures we hold every bead against."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-14 grid gap-6 md:grid-cols-3",
					children: [
						{
							icon: Mountain,
							title: "The Origin",
							body: "Sourced from Nepal’s high country. Each seed carries the weather of its slope — dense, deeply grooved, unvarnished."
						},
						{
							icon: Leaf,
							title: "The Harvest",
							body: "Fallen fruit, dried with patience. We do not list beads that have been carved, dyed or assembled to imitate a rarer mukhi."
						},
						{
							icon: ShieldCheck,
							title: "The Record",
							body: "Size, weight, origin and face count on the listing. WhatsApp for more photographs. No theatre, no invented certificates."
						}
					].map((card) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-xl border border-cream/8 bg-surface p-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(card.icon, { className: "size-6 text-gold" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-6 font-display text-2xl text-cream",
								children: card.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm leading-7 text-sand",
								children: card.body
							})
						]
					}, card.title))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto max-w-[1280px] px-5 py-12 md:px-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
						eyebrow: "Selected",
						title: "Featured relics",
						body: "Pieces we are proud to show first. Inquire for current photographs."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4",
						children: featured.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product: p }, p.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-10 text-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/shop",
							className: "text-xs uppercase tracking-[0.2em] text-gold",
							children: "View the shop"
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto max-w-[1280px] px-5 py-24 md:px-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
						eyebrow: "Divine lineage",
						title: "Mukhi",
						body: "Each face count is a botanical fact that tradition later named. Explore the line from one to twenty-one."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-12 grid gap-4 md:grid-cols-4",
						children: lineage.map((m, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MukhiCard, {
							mukhi: m,
							featured: i === 0
						}, m.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-10 text-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/rudraksha",
							className: "text-xs uppercase tracking-[0.2em] text-gold",
							children: "All mukhi"
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto max-w-[1280px] px-5 py-12 md:px-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					eyebrow: "Collections",
					title: "How the house is arranged"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
					children: categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/collections/$slug",
						params: { slug: c.slug },
						className: "group relative min-h-56 overflow-hidden rounded-xl",
						children: [
							c.image_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: c.image_url,
								alt: "",
								className: "absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/50 to-transparent" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative z-10 flex h-full flex-col justify-end p-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-3xl text-cream",
									children: c.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 line-clamp-2 text-sm text-sand",
									children: c.description
								})]
							})
						]
					}, c.slug))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto max-w-[1280px] px-5 py-24 md:px-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					eyebrow: "Joined forms",
					title: "Gauri Shankar, Ganesh, Trijuti",
					body: "Naturally fused and formed beads — not carved imitations."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-12 grid gap-6 md:grid-cols-3",
					children: specials.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MukhiCard, { mukhi: m }, m.id))
				})]
			}),
			story?.enabled !== false ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "relative overflow-hidden py-28",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: story?.media_url || "/images/forest.jpg",
						alt: "",
						className: "absolute inset-0 h-full w-full object-cover opacity-30"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-obsidian/70" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative z-10 mx-auto max-w-3xl px-6 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] uppercase tracking-[0.28em] text-gold",
								children: "Himalayan story"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-4 font-display text-5xl text-cream",
								children: story?.title || "The Sacred Forest"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-6 text-base leading-8 text-sand",
								children: story?.body
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/our-story",
								className: "mt-8 inline-block text-xs uppercase tracking-[0.2em] text-gold",
								children: "Read our story"
							})
						]
					})
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto grid max-w-[1280px] items-center gap-12 px-5 py-24 md:grid-cols-2 md:px-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BeadVisual, {
						faces: 5,
						size: 280,
						label: "Panch Mukhi"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] uppercase tracking-[0.28em] text-gold",
						children: "Why Nepbeads"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-4 font-display text-4xl text-cream",
						children: why?.title || "A quiet house"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sand leading-7",
						children: why?.body
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-6 space-y-3 text-sm text-sand",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Nepali origin stated on every listing." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Mukhi counted as natural clefts, not tool marks." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "WhatsApp for photographs, size and availability." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "No cart, no invented reviews, no medical claims." })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/authenticity",
						className: "mt-8 inline-block text-xs uppercase tracking-[0.2em] text-gold",
						children: "Authenticity"
					})
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto max-w-3xl px-5 py-20 md:px-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
						eyebrow: "Guide",
						title: "Questions, answered plainly"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-10",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaqList, { items: faqs.slice(0, 6) })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8 text-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/faq",
							className: "text-xs uppercase tracking-[0.2em] text-gold",
							children: "All questions"
						})
					})
				]
			})
		]
	});
}
//#endregion
export { Home as component };
