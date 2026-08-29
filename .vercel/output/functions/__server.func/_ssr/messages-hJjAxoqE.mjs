import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { G as adminMarkMessageFn, M as adminDeleteMessageFn, R as adminListMessagesFn } from "./router-U-4iN2lc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/messages-hJjAxoqE.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	const [rows, setRows] = (0, import_react.useState)([]);
	const [q, setQ] = (0, import_react.useState)("");
	async function reload() {
		setRows(await adminListMessagesFn());
	}
	(0, import_react.useEffect)(() => {
		reload();
	}, []);
	const filtered = rows.filter((r) => r.name.toLowerCase().includes(q.toLowerCase()) || r.email.toLowerCase().includes(q.toLowerCase()) || r.message.toLowerCase().includes(q.toLowerCase()));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-4xl",
			children: "Messages"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			className: "mt-4 h-11 w-full max-w-sm rounded-md border border-outline bg-surface px-3 text-sm",
			placeholder: "Search",
			value: q,
			onChange: (e) => setQ(e.target.value)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
			className: "mt-6 space-y-3",
			children: [filtered.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "rounded-xl border border-cream/10 bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-cream",
							children: [
								m.name,
								" · ",
								m.email,
								m.phone ? ` · ${m.phone}` : ""
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-muted",
							children: m.read ? "Read" : "New"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-sand",
						children: m.message
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-xs text-muted",
						children: m.created_at
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex gap-3 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "text-gold",
							onClick: async () => {
								await adminMarkMessageFn({ data: {
									id: m.id,
									read: !m.read
								} });
								await reload();
							},
							children: m.read ? "Mark unread" : "Mark read"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "text-sand",
							onClick: async () => {
								await adminDeleteMessageFn({ data: { id: m.id } });
								await reload();
							},
							children: "Delete"
						})]
					})
				]
			}, m.id)), filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "No messages."
			}) : null]
		})
	] });
}
//#endregion
export { Page as component };
