import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { m as Route$30 } from "./router-U-4iN2lc.mjs";
import { t as CatalogPage } from "./catalog-page-BibPmswJ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/malas-CH3aJ1Fw.js
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	const d = Route$30.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CatalogPage, {
		...d,
		title: "Malas",
		eyebrow: "Japa",
		body: "Knotted strands of Nepali Rudraksha for counting and wearing. Confirm meru and bead size on WhatsApp.",
		crumbs: [{
			label: "Home",
			href: "/"
		}, { label: "Malas" }]
	});
}
//#endregion
export { Page as component };
