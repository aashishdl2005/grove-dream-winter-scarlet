import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as Route$21 } from "./router-U-4iN2lc.mjs";
import { t as CatalogPage } from "./catalog-page-BibPmswJ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shop-JVzWgvPP.js
var import_jsx_runtime = require_jsx_runtime();
function ShopPage() {
	const { settings, categories, products, q } = Route$21.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CatalogPage, {
		settings,
		categories,
		title: q ? `Search: ${q}` : "The shop",
		eyebrow: "All listings",
		body: "Every published bead, mala and bracelet. Prices are a starting point — confirm availability on WhatsApp.",
		products,
		crumbs: [{
			label: "Home",
			href: "/"
		}, { label: "Shop" }]
	});
}
//#endregion
export { ShopPage as component };
