import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { b as Route$36 } from "./router-U-4iN2lc.mjs";
import { t as CatalogPage } from "./catalog-page-BibPmswJ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/bracelets-BHgqMmC0.js
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	const d = Route$36.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CatalogPage, {
		...d,
		title: "Bracelets",
		body: "Wrist malas sized for daily wear. Tell us your wrist measurement when you write.",
		crumbs: [{
			label: "Home",
			href: "/"
		}, { label: "Bracelets" }]
	});
}
//#endregion
export { Page as component };
