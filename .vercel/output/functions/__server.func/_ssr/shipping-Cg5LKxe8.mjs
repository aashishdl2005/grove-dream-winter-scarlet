import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { s as Route$22 } from "./router-U-4iN2lc.mjs";
import { t as ProsePage } from "./prose-page-FcqAH1jT.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shipping-Cg5LKxe8.js
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	const { settings, categories } = Route$22.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ProsePage, {
		settings,
		categories,
		title: "Shipping",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "We pack from Kathmandu. Courier and timing depend on destination and the season. We will quote a route when you confirm a bead." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Beads are wrapped to protect the surface. Malas are coiled so knots are not crushed." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Customs, duties and local taxes are the receiver’s responsibility unless we agree otherwise in writing." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Tracking is shared when the courier provides it. Weather and strikes can delay mountain and air routes — we will say so if we know." })
		]
	});
}
//#endregion
export { Page as component };
