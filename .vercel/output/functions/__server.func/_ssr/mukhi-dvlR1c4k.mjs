import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { D as Textarea, E as Label, T as Input, Y as adminSaveMukhiFn, w as Button, z as adminListMukhiFn } from "./router-U-4iN2lc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/mukhi-dvlR1c4k.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	const [rows, setRows] = (0, import_react.useState)([]);
	const [edit, setEdit] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		adminListMukhiFn().then(setRows);
	}, []);
	async function save() {
		if (!edit) return;
		await adminSaveMukhiFn({ data: {
			id: edit.id,
			slug: edit.slug,
			name: edit.name,
			mukhi_number: edit.mukhi_number,
			tagline: edit.tagline || "",
			description: edit.description || "",
			traditional_associations: edit.traditional_associations || "",
			physical_characteristics: edit.physical_characteristics || "",
			authenticity_info: edit.authenticity_info || "",
			deity: edit.deity || "",
			planet: edit.planet || "",
			hero_image_url: edit.hero_image_url || "",
			seo_title: edit.seo_title || "",
			seo_description: edit.seo_description || "",
			display_order: edit.display_order,
			published: edit.published,
			faq_json: edit.faq_json
		} });
		toast.success("Mukhi saved — public page updated");
		setRows(await adminListMukhiFn());
		setEdit(null);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-4xl",
			children: "Mukhi pages"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-6 divide-y divide-cream/10 rounded-xl border border-cream/10",
			children: rows.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-center justify-between px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: m.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "text-gold",
					onClick: () => setEdit(m),
					children: "Edit"
				})]
			}, m.id))
		}),
		edit ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "fixed inset-0 z-50 overflow-y-auto bg-obsidian/80 p-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-2xl rounded-xl border border-cream/10 bg-charcoal p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl",
						children: edit.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Name" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: edit.name,
								onChange: (e) => setEdit({
									...edit,
									name: e.target.value
								})
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Tagline" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: edit.tagline || "",
								onChange: (e) => setEdit({
									...edit,
									tagline: e.target.value
								})
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Hero image URL" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: edit.hero_image_url || "",
								onChange: (e) => setEdit({
									...edit,
									hero_image_url: e.target.value
								})
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Description" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								value: edit.description || "",
								onChange: (e) => setEdit({
									...edit,
									description: e.target.value
								})
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Traditional associations" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								value: edit.traditional_associations || "",
								onChange: (e) => setEdit({
									...edit,
									traditional_associations: e.target.value
								})
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Physical characteristics" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								value: edit.physical_characteristics || "",
								onChange: (e) => setEdit({
									...edit,
									physical_characteristics: e.target.value
								})
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Authenticity" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								value: edit.authenticity_info || "",
								onChange: (e) => setEdit({
									...edit,
									authenticity_info: e.target.value
								})
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "SEO title" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: edit.seo_title || "",
								onChange: (e) => setEdit({
									...edit,
									seo_title: e.target.value
								})
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "SEO description" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: edit.seo_description || "",
								onChange: (e) => setEdit({
									...edit,
									seo_description: e.target.value
								})
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center gap-2 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: edit.published,
									onChange: (e) => setEdit({
										...edit,
										published: e.target.checked
									})
								}), "Published"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => void save(),
							children: "Save"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							onClick: () => setEdit(null),
							children: "Cancel"
						})]
					})
				]
			})
		}) : null
	] });
}
//#endregion
export { Page as component };
