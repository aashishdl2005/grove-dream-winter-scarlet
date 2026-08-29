import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { f as Route$28 } from "./router-U-4iN2lc.mjs";
import { t as CatalogPage } from "./catalog-page-BibPmswJ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/premium-rudraksha-CVUiysX7.js
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	const d = Route$28.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CatalogPage, {
		...d,
		title: "Premium Rudraksha",
		body: "Larger, well-defined Nepali beads reserved for collectors who value presence and proportion.",
		crumbs: [{
			label: "Home",
			href: "/"
		}, { label: "Premium Rudraksha" }]
	});
}
//#endregion
export { Page as component };
