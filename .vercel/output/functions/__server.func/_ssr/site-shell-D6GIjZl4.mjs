import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as whatsappHref, t as cn } from "./utils-DMhFp4mC.mjs";
import { f as MessageCircle, l as Search, p as Menu, t as X } from "../_libs/lucide-react.mjs";
import { it as searchProductsFn } from "./router-U-4iN2lc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/site-shell-D6GIjZl4.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var LINKS = [
	{
		to: "/shop",
		label: "Shop"
	},
	{
		to: "/rudraksha",
		label: "Lineage"
	},
	{
		to: "/collections",
		label: "Collections"
	},
	{
		to: "/guide",
		label: "Guide"
	},
	{
		to: "/about",
		label: "About"
	}
];
function AnnouncementBar({ settings }) {
	if (settings.announcement_enabled === "false") return null;
	const text = settings.announcement_text || "Hand-selected Nepali Rudraksha";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "relative z-[60] bg-obsidian text-center text-[11px] uppercase tracking-[0.22em] text-sand",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-4 py-2",
			children: text
		})
	});
}
function Navbar({ settings, categories }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [searchOpen, setSearchOpen] = (0, import_react.useState)(false);
	const [q, setQ] = (0, import_react.useState)("");
	const [results, setResults] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		if (!searchOpen) return;
		const t = setTimeout(() => {
			if (q.trim().length < 2) {
				setResults([]);
				return;
			}
			searchProductsFn({ data: { q } }).then(setResults);
		}, 200);
		return () => clearTimeout(t);
	}, [q, searchOpen]);
	(0, import_react.useEffect)(() => {
		document.body.style.overflow = open ? "hidden" : "";
		return () => {
			document.body.style.overflow = "";
		};
	}, [open]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "sticky top-0 z-50 px-3 pt-3 md:px-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "mx-auto flex h-16 max-w-[1280px] items-center justify-between rounded-xl border border-cream/10 bg-charcoal/80 px-4 shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-xl md:h-20 md:px-8",
				"aria-label": "Primary",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/",
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-10 place-items-center rounded-full border border-gold/30 bg-obsidian",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
								viewBox: "0 0 32 32",
								className: "size-7",
								"aria-hidden": true,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "16",
									cy: "16",
									r: "10",
									fill: "#4a240c",
									stroke: "#c9a227",
									strokeWidth: "1.2"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
									d: "M16 7.5v17M12 9.5v13M20 9.5v13M9.5 12.5v7M22.5 12.5v7",
									stroke: "#c9a227",
									strokeWidth: "1",
									fill: "none"
								})]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-xl tracking-[0.22em] text-gold md:text-2xl",
							children: "NEPBEADS"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "hidden items-center gap-8 lg:flex",
						children: LINKS.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: l.to,
							className: "text-[11px] font-semibold uppercase tracking-[0.18em] text-sand hover:text-cream",
							children: l.label
						}, l.to))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "grid size-11 place-items-center rounded-full text-sand hover:text-gold",
								"aria-label": "Search",
								onClick: () => setSearchOpen(true),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/contact",
								className: "hidden h-11 items-center rounded-full bg-gold px-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary-foreground md:inline-flex",
								children: "Consultation"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "grid size-11 place-items-center rounded-full text-cream lg:hidden",
								"aria-label": open ? "Close menu" : "Open menu",
								"aria-expanded": open,
								onClick: () => setOpen((v) => !v),
								children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
							})
						]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: cn("fixed inset-0 z-[70] bg-obsidian/95 backdrop-blur-md transition-opacity duration-200 lg:hidden", open ? "opacity-100" : "pointer-events-none opacity-0"),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex h-full flex-col px-6 pt-24",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "flex flex-col gap-2",
					"aria-label": "Mobile",
					children: [
						LINKS.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: l.to,
							onClick: () => setOpen(false),
							className: "border-b border-cream/10 py-4 font-display text-3xl text-cream",
							children: l.label
						}, l.to)),
						categories.slice(0, 6).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/collections/$slug",
							params: { slug: c.slug },
							onClick: () => setOpen(false),
							className: "py-2 text-sm uppercase tracking-[0.16em] text-sand",
							children: c.name
						}, c.slug)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/contact",
							onClick: () => setOpen(false),
							className: "mt-6 text-gold",
							children: "WhatsApp consultation"
						})
					]
				})
			})
		}),
		searchOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "fixed inset-0 z-[80] bg-obsidian/90 p-4 pt-24",
			role: "dialog",
			"aria-label": "Search",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-xl rounded-xl border border-cream/10 bg-surface p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-4 text-gold" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							autoFocus: true,
							value: q,
							onChange: (e) => setQ(e.target.value),
							placeholder: "Search beads, malas, mukhi…",
							className: "h-12 flex-1 bg-transparent text-cream outline-none placeholder:text-muted",
							onKeyDown: (e) => {
								if (e.key === "Escape") setSearchOpen(false);
								if (e.key === "Enter" && q.trim()) {
									setSearchOpen(false);
									window.location.href = `/shop?q=${encodeURIComponent(q.trim())}`;
								}
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "size-11 text-sand",
							onClick: () => setSearchOpen(false),
							"aria-label": "Close search",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 max-h-80 overflow-auto",
					children: results.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/products/$slug",
						params: { slug: p.slug },
						className: "block rounded-md px-2 py-3 text-sm text-cream hover:bg-cream/5",
						onClick: () => setSearchOpen(false),
						children: p.name
					}) }, p.id))
				})]
			})
		}) : null
	] });
}
function VideoBackground({ src, poster, mobileImage, enabled = true, className, overlayClassName }) {
	const [isMobile, setIsMobile] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const mq = window.matchMedia("(max-width: 767px)");
		const apply = () => setIsMobile(mq.matches);
		apply();
		mq.addEventListener("change", apply);
		return () => mq.removeEventListener("change", apply);
	}, []);
	const fallback = mobileImage || poster || "/images/himalaya.jpg";
	const showVideo = Boolean(enabled && src && !isMobile);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("absolute inset-0 overflow-hidden bg-obsidian", className),
		children: [showVideo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
			className: "h-full w-full object-cover",
			autoPlay: true,
			muted: true,
			loop: true,
			playsInline: true,
			poster: poster || fallback,
			preload: "metadata",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("source", { src })
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: isMobile ? fallback : poster || fallback,
			alt: "",
			className: "h-full w-full object-cover"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: cn("absolute inset-0 bg-obsidian/55", overlayClassName) })]
	});
}
function WhatsAppButton({ number, text, label = "Chat on WhatsApp", className, variant = "gold" }) {
	const href = whatsappHref(number, text);
	if (variant === "float") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href,
		target: "_blank",
		rel: "noopener noreferrer",
		"aria-label": "Chat on WhatsApp",
		className: cn("fixed bottom-5 right-5 z-50 grid size-14 place-items-center rounded-full bg-gold text-primary-foreground shadow-[0_12px_40px_rgba(0,0,0,0.45)] hover:bg-gold-bright transition-transform duration-150 active:scale-[0.96]", className),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-6" })
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
		href,
		target: "_blank",
		rel: "noopener noreferrer",
		className: cn("inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-xs font-semibold uppercase tracking-[0.16em] transition-transform duration-150 active:scale-[0.96]", variant === "gold" ? "bg-gold text-primary-foreground hover:bg-gold-bright" : "border border-cream/15 bg-surface-3 text-gold hover:bg-surface-4", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-4" }), label]
	});
}
function FooterVideo({ settings }) {
	if (settings.footer_video_enabled === "false") return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative min-h-[52vh] overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoBackground, {
			src: settings.footer_video_url,
			poster: settings.footer_video_poster || "/images/forest.jpg",
			mobileImage: settings.footer_mobile_image || "/images/forest.jpg",
			enabled: settings.footer_video_enabled !== "false",
			overlayClassName: "bg-obsidian/70"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative z-10 mx-auto flex min-h-[52vh] max-w-3xl flex-col items-center justify-center px-6 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] uppercase tracking-[0.28em] text-gold",
					children: "The Himalaya, held still"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 font-display text-4xl text-cream md:text-6xl",
					children: "A seed from high country"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sand",
					children: "Selected in Nepal. Described without theatre. Inquire when you are ready."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppButton, {
						number: settings.whatsapp_number || "",
						text: "Hello Nepbeads, I would like to know more about your Rudraksha.",
						label: "Chat on WhatsApp"
					})
				})
			]
		})]
	});
}
function Footer({ settings }) {
	const year = (/* @__PURE__ */ new Date()).getFullYear();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "border-t border-cream/10 bg-obsidian px-6 py-16",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-[1280px] gap-12 md:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-3xl tracking-[0.2em] text-gold",
						children: "NEPBEADS"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-md text-sm leading-7 text-sand",
						children: "Authentic Nepali Rudraksha, chosen for form, origin and honesty. We are a small house in Kathmandu. There is no cart — conversation happens on WhatsApp."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] uppercase tracking-[0.2em] text-gold",
					children: "House"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-4 space-y-2 text-sm text-sand",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/shop",
							className: "hover:text-cream",
							children: "Shop"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/rudraksha",
							className: "hover:text-cream",
							children: "Rudraksha"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/collections",
							className: "hover:text-cream",
							children: "Collections"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/malas",
							className: "hover:text-cream",
							children: "Malas"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/bracelets",
							className: "hover:text-cream",
							children: "Bracelets"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/premium-rudraksha",
							className: "hover:text-cream",
							children: "Premium"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/rare-rudraksha",
							className: "hover:text-cream",
							children: "Rare"
						}) })
					]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] uppercase tracking-[0.2em] text-gold",
					children: "Pages"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-4 space-y-2 text-sm text-sand",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/about",
							className: "hover:text-cream",
							children: "About"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/our-story",
							className: "hover:text-cream",
							children: "Our story"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/authenticity",
							className: "hover:text-cream",
							children: "Authenticity"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/guide",
							className: "hover:text-cream",
							children: "Guide"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/faq",
							className: "hover:text-cream",
							children: "FAQ"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/contact",
							className: "hover:text-cream",
							children: "Contact"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/shipping",
							className: "hover:text-cream",
							children: "Shipping"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/returns",
							className: "hover:text-cream",
							children: "Returns"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/privacy",
							className: "hover:text-cream",
							children: "Privacy"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/terms",
							className: "hover:text-cream",
							children: "Terms"
						}) })
					]
				})] })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto mt-12 flex max-w-[1280px] flex-col gap-3 border-t border-cream/10 pt-8 text-xs text-muted md:flex-row md:items-center md:justify-between",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					"© ",
					year,
					" NEPBEADS. All rights reserved."
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					settings.address || "Kathmandu, Nepal",
					settings.contact_email ? ` · ${settings.contact_email}` : "",
					settings.contact_phone ? ` · ${settings.contact_phone}` : ""
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-4",
					children: [settings.instagram ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: settings.instagram,
						className: "hover:text-cream",
						target: "_blank",
						rel: "noreferrer",
						children: "Instagram"
					}) : null, settings.facebook ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: settings.facebook,
						className: "hover:text-cream",
						target: "_blank",
						rel: "noreferrer",
						children: "Facebook"
					}) : null]
				})
			]
		})]
	});
}
function SiteShell({ settings, categories, children, showFooterVideo = true }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-charcoal text-cream",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnnouncementBar, { settings }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navbar, {
				settings,
				categories
			}),
			children,
			showFooterVideo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FooterVideo, { settings }) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, { settings }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppButton, {
				variant: "float",
				number: settings.whatsapp_number || "",
				text: "Hello Nepbeads, I would like to know more about your Rudraksha."
			})
		]
	});
}
//#endregion
export { VideoBackground as n, WhatsAppButton as r, SiteShell as t };
