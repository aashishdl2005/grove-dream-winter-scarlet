import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as Route$26 } from "./router-U-4iN2lc.mjs";
import { t as CatalogPage } from "./catalog-page-BibPmswJ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/rare-rudraksha-B_9HEnW2.js
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	const d = Route$26.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CatalogPage, {
		...d,
		title: "Rare Rudraksha",
		body: "Uncommon mukhi counts and naturally joined forms. Stock is thin by nature — inquire before you travel.",
		crumbs: [{
			label: "Home",
			href: "/"
		}, { label: "Rare Rudraksha" }]
	});
}
//#endregion
export { Page as component };
