import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { tt as getAdminDashboardFn } from "./router-U-4iN2lc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-BOqJqMrk.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Dashboard() {
	const [stats, setStats] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		getAdminDashboardFn().then(setStats);
	}, []);
	const cards = [
		{
			label: "Products",
			value: stats?.products,
			href: "/admin/products"
		},
		{
			label: "Published",
			value: stats?.published,
			href: "/admin/products"
		},
		{
			label: "Unread messages",
			value: stats?.unread,
			href: "/admin/messages"
		},
		{
			label: "Media files",
			value: stats?.media,
			href: "/admin/media"
		},
		{
			label: "Low stock",
			value: stats?.lowStock,
			href: "/admin/products"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-4xl text-cream",
			children: "Dashboard"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm text-sand",
			children: "The house at a glance. Changes here appear on the public site."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
			children: cards.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: c.href,
				className: "rounded-xl border border-cream/10 bg-surface p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] uppercase tracking-[0.16em] text-muted",
					children: c.label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 font-display text-4xl text-gold",
					children: c.value ?? "—"
				})]
			}, c.label))
		})
	] });
}
//#endregion
export { Dashboard as component };
