import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { D as Textarea, E as Label, H as adminListSectionsFn, Q as adminSaveSectionFn, T as Input, w as Button } from "./router-U-4iN2lc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/homepage-CphjDA0t.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	const [rows, setRows] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		adminListSectionsFn().then(setRows);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-4xl",
			children: "Homepage"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm text-sand",
			children: "Edit section copy. Disable a block to hide it on the public site."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-8 space-y-6",
			children: rows.map((s, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "rounded-xl border border-cream/10 bg-surface p-4",
				onSubmit: async (e) => {
					e.preventDefault();
					await adminSaveSectionFn({ data: {
						id: s.id,
						title: s.title || "",
						subtitle: s.subtitle || "",
						body: s.body || "",
						media_url: s.media_url || "",
						cta_label: s.cta_label || "",
						cta_href: s.cta_href || "",
						enabled: s.enabled
					} });
					toast.success(`${s.key} saved`);
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] uppercase tracking-widest text-gold",
						children: s.key
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 grid gap-3 md:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Title" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: s.title || "",
								onChange: (e) => setRows(patch(rows, idx, { title: e.target.value }))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Media URL" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: s.media_url || "",
								onChange: (e) => setRows(patch(rows, idx, { media_url: e.target.value }))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "md:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Subtitle" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: s.subtitle || "",
									onChange: (e) => setRows(patch(rows, idx, { subtitle: e.target.value }))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "md:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Body" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									value: s.body || "",
									onChange: (e) => setRows(patch(rows, idx, { body: e.target.value }))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "CTA label" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: s.cta_label || "",
								onChange: (e) => setRows(patch(rows, idx, { cta_label: e.target.value }))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "CTA href" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: s.cta_href || "",
								onChange: (e) => setRows(patch(rows, idx, { cta_href: e.target.value }))
							})] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-3 flex items-center gap-2 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: s.enabled,
							onChange: (e) => setRows(patch(rows, idx, { enabled: e.target.checked }))
						}), "Enabled"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						className: "mt-4",
						size: "sm",
						children: "Save section"
					})
				]
			}, s.id))
		})
	] });
}
function patch(rows, idx, part) {
	return rows.map((r, i) => i === idx ? {
		...r,
		...part
	} : r);
}
//#endregion
export { Page as component };
