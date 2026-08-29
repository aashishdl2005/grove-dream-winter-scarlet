import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Route$19 } from "./router-U-4iN2lc.mjs";
import { t as ProsePage } from "./prose-page-FcqAH1jT.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/terms-BBJfQd5m.js
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	const { settings, categories } = Route$19.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ProsePage, {
		settings,
		categories,
		title: "Terms",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Listings are invitations to inquire, not binding offers until we confirm a bead in writing on WhatsApp or email." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Descriptions of traditional associations are cultural. They are not warranties of health, wealth, legal, or spiritual outcomes." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Photographs show the type of piece; rare beads are sold from the photographs we send you at the time of inquiry." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Governing conversations: Kathmandu, Nepal. If a term cannot be enforced, the rest still apply." })
		]
	});
}
//#endregion
export { Page as component };
