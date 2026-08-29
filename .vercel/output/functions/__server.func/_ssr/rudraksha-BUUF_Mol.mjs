import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as Route$23 } from "./router-U-4iN2lc.mjs";
import { r as WhatsAppButton, t as SiteShell } from "./site-shell-D6GIjZl4.mjs";
import { t as Breadcrumb } from "./breadcrumb-DnAnev0h.mjs";
import { t as MukhiCard } from "./mukhi-card-BOY-49t-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/rudraksha-BUUF_Mol.js
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	const { settings, categories, mukhi } = Route$23.useLoaderData();
	const numbered = mukhi.filter((m) => m.mukhi_number !== null);
	const special = mukhi.filter((m) => m.mukhi_number === null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteShell, {
		settings,
		categories,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto max-w-[1280px] px-5 py-16 md:px-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breadcrumb, { items: [{
					label: "Home",
					href: "/"
				}, { label: "Rudraksha" }] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-8 font-display text-5xl text-cream md:text-6xl",
					children: "Divine lineage"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-2xl text-sand leading-7",
					children: "Each mukhi is a natural cleft count. Tradition later mapped faces to stories and planets. We describe both the seed and the story — and we do not sell results."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-12 grid gap-4 md:grid-cols-4",
					children: numbered.map((m, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MukhiCard, {
						mukhi: m,
						featured: i === 4
					}, m.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-20 font-display text-4xl text-cream",
					children: "Joined and formed"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 grid gap-4 md:grid-cols-3",
					children: special.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MukhiCard, { mukhi: m }, m.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-16",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppButton, {
						number: settings.whatsapp_number || "",
						text: "Hello Nepbeads, I would like guidance on choosing a mukhi."
					})
				})
			]
		})
	});
}
//#endregion
export { Page as component };
