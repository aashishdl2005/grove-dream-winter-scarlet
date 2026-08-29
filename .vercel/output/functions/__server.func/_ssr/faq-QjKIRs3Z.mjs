import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as Route$33 } from "./router-U-4iN2lc.mjs";
import { t as SiteShell } from "./site-shell-D6GIjZl4.mjs";
import { t as Breadcrumb } from "./breadcrumb-DnAnev0h.mjs";
import { t as FaqList } from "./faq-list-h16Lot3n.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/faq-QjKIRs3Z.js
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	const { settings, categories, faqs } = Route$33.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteShell, {
		settings,
		categories,
		showFooterVideo: false,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto max-w-3xl px-5 py-16 md:px-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breadcrumb, { items: [{
					label: "Home",
					href: "/"
				}, { label: "FAQ" }] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-8 font-display text-5xl text-cream",
					children: "Questions"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaqList, { items: faqs })
				})
			]
		})
	});
}
//#endregion
export { Page as component };
