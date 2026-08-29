import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as Route$3 } from "./router-U-4iN2lc.mjs";
import { t as CatalogPage } from "./catalog-page-BibPmswJ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/collections._slug-BsyXnDFY.js
var import_jsx_runtime = require_jsx_runtime();
function CollectionSlugPage() {
	const { category, products, settings, categories } = Route$3.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CatalogPage, {
		settings,
		categories,
		title: category.name,
		body: category.description ?? void 0,
		products,
		crumbs: [
			{
				label: "Home",
				href: "/"
			},
			{
				label: "Collections",
				href: "/collections"
			},
			{ label: category.name }
		]
	});
}
//#endregion
export { CollectionSlugPage as component };
