import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as slugify } from "./utils-DMhFp4mC.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { B as adminListProductsFn, D as Textarea, E as Label, F as adminListCategoriesFn, N as adminDeleteProductFn, T as Input, X as adminSaveProductFn, w as Button, z as adminListMukhiFn } from "./router-U-4iN2lc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/products-CGY1O8hc.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function emptyForm() {
	return {
		name: "",
		slug: "",
		sku: "",
		category_id: null,
		mukhi_id: null,
		description: "",
		price: 0,
		old_price: null,
		stock: 0,
		featured: false,
		published: true,
		size_label: "",
		weight_label: "",
		origin: "Nepal",
		authenticity_info: "",
		video_url: "",
		display_order: 0,
		seo_title: "",
		seo_description: "",
		images: [{ url: "" }]
	};
}
function ProductsAdmin() {
	const [rows, setRows] = (0, import_react.useState)([]);
	const [cats, setCats] = (0, import_react.useState)([]);
	const [mukhi, setMukhi] = (0, import_react.useState)([]);
	const [form, setForm] = (0, import_react.useState)(null);
	const [q, setQ] = (0, import_react.useState)("");
	async function reload() {
		const [p, c, m] = await Promise.all([
			adminListProductsFn(),
			adminListCategoriesFn(),
			adminListMukhiFn()
		]);
		setRows(p);
		setCats(c);
		setMukhi(m);
	}
	(0, import_react.useEffect)(() => {
		reload();
	}, []);
	function edit(p) {
		if (!p) {
			setForm(emptyForm());
			return;
		}
		setForm({
			id: p.id,
			name: p.name,
			slug: p.slug,
			sku: p.sku || "",
			category_id: p.category_id,
			mukhi_id: p.mukhi_id,
			description: p.description || "",
			price: Number(p.price),
			old_price: p.old_price ? Number(p.old_price) : null,
			stock: p.stock,
			featured: p.featured,
			published: p.published,
			size_label: p.size_label || "",
			weight_label: p.weight_label || "",
			origin: p.origin || "",
			authenticity_info: p.authenticity_info || "",
			video_url: p.video_url || "",
			display_order: p.display_order,
			seo_title: p.seo_title || "",
			seo_description: p.seo_description || "",
			images: p.images?.length ? p.images.map((i) => ({
				url: i.url,
				alt: i.alt || ""
			})) : [{ url: "" }]
		});
	}
	async function save() {
		if (!form) return;
		try {
			await adminSaveProductFn({ data: {
				...form,
				sku: form.sku || void 0,
				images: form.images.filter((i) => i.url)
			} });
			toast.success("Product saved");
			setForm(null);
			await reload();
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Save failed");
		}
	}
	const filtered = rows.filter((r) => r.name.toLowerCase().includes(q.toLowerCase()) || r.sku?.toLowerCase().includes(q.toLowerCase()));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl",
				children: "Products"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: () => edit(),
				children: "New product"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
			className: "mt-4 max-w-sm",
			placeholder: "Search",
			value: q,
			onChange: (e) => setQ(e.target.value)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6 overflow-x-auto rounded-xl border border-cream/10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full text-left text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
					className: "bg-surface text-[11px] uppercase tracking-widest text-muted",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-3 py-3",
							children: "Name"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-3 py-3",
							children: "Price"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-3 py-3",
							children: "Stock"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-3 py-3",
							children: "Status"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "px-3 py-3" })
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: filtered.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-t border-cream/10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-3 py-3",
							children: p.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-3 py-3",
							children: p.price
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-3 py-3",
							children: p.stock
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-3 py-3",
							children: p.published ? "Live" : "Draft"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							className: "px-3 py-3 text-right",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "text-gold",
								onClick: () => edit(p),
								children: "Edit"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "ml-3 text-sand",
								onClick: async () => {
									if (!confirm("Delete this product?")) return;
									await adminDeleteProductFn({ data: { id: p.id } });
									await reload();
								},
								children: "Delete"
							})]
						})
					]
				}, p.id)) })]
			})
		}),
		form ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "fixed inset-0 z-50 overflow-y-auto bg-obsidian/80 p-4",
			role: "dialog",
			"aria-modal": true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-2xl rounded-xl border border-cream/10 bg-charcoal p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl",
						children: form.id ? "Edit product" : "New product"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 grid gap-3 md:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "md:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Name" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: form.name,
									onChange: (e) => setForm({
										...form,
										name: e.target.value,
										slug: form.id ? form.slug : slugify(e.target.value)
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Slug" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: form.slug,
								onChange: (e) => setForm({
									...form,
									slug: e.target.value
								})
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "SKU" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: form.sku,
								onChange: (e) => setForm({
									...form,
									sku: e.target.value
								})
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Category" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								className: "h-11 w-full rounded-md border border-outline bg-surface px-3 text-sm",
								value: form.category_id ?? "",
								onChange: (e) => setForm({
									...form,
									category_id: e.target.value ? Number(e.target.value) : null
								}),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "None"
								}), cats.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: c.id,
									children: c.name
								}, c.id))]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Mukhi" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								className: "h-11 w-full rounded-md border border-outline bg-surface px-3 text-sm",
								value: form.mukhi_id ?? "",
								onChange: (e) => setForm({
									...form,
									mukhi_id: e.target.value ? Number(e.target.value) : null
								}),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "None"
								}), mukhi.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: m.id,
									children: m.name
								}, m.id))]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Price" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "number",
								value: form.price,
								onChange: (e) => setForm({
									...form,
									price: Number(e.target.value)
								})
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Compare-at" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "number",
								value: form.old_price ?? "",
								onChange: (e) => setForm({
									...form,
									old_price: e.target.value ? Number(e.target.value) : null
								})
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Stock" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "number",
								value: form.stock,
								onChange: (e) => setForm({
									...form,
									stock: Number(e.target.value)
								})
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Display order" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "number",
								value: form.display_order,
								onChange: (e) => setForm({
									...form,
									display_order: Number(e.target.value)
								})
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Size" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: form.size_label,
								onChange: (e) => setForm({
									...form,
									size_label: e.target.value
								})
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Weight" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: form.weight_label,
								onChange: (e) => setForm({
									...form,
									weight_label: e.target.value
								})
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "md:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Origin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: form.origin,
									onChange: (e) => setForm({
										...form,
										origin: e.target.value
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "md:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Description" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									value: form.description,
									onChange: (e) => setForm({
										...form,
										description: e.target.value
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "md:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Authenticity" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									value: form.authenticity_info,
									onChange: (e) => setForm({
										...form,
										authenticity_info: e.target.value
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "md:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Video URL" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: form.video_url,
									onChange: (e) => setForm({
										...form,
										video_url: e.target.value
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "md:col-span-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Image URLs" }),
									form.images.map((img, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										className: "mt-2",
										value: img.url,
										placeholder: "/images/… or https://…",
										onChange: (e) => {
											const images = [...form.images];
											images[i] = {
												...img,
												url: e.target.value
											};
											setForm({
												...form,
												images
											});
										}
									}, i)),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "mt-2 text-xs text-gold",
										onClick: () => setForm({
											...form,
											images: [...form.images, { url: "" }]
										}),
										children: "Add image"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center gap-2 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: form.featured,
									onChange: (e) => setForm({
										...form,
										featured: e.target.checked
									})
								}), "Featured"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center gap-2 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: form.published,
									onChange: (e) => setForm({
										...form,
										published: e.target.checked
									})
								}), "Published"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "SEO title" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: form.seo_title,
								onChange: (e) => setForm({
									...form,
									seo_title: e.target.value
								})
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "SEO description" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: form.seo_description,
								onChange: (e) => setForm({
									...form,
									seo_description: e.target.value
								})
							})] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => void save(),
							children: "Save"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							onClick: () => setForm(null),
							children: "Cancel"
						})]
					})
				]
			})
		}) : null
	] });
}
//#endregion
export { ProductsAdmin as component };
