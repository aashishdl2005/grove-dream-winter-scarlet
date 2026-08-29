import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as Route$25 } from "./router-U-4iN2lc.mjs";
import { t as ProsePage } from "./prose-page-FcqAH1jT.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/returns-NRdyVQeA.js
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	const { settings, categories } = Route$25.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ProsePage, {
		settings,
		categories,
		title: "Returns",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "If a bead is not as described, write within seven days of delivery with photographs. We will compare them to the listing and the images we sent you." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "We do not take back beads that have been worn, oiled, drilled further, or gifted, except where we made an error in the description." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Return shipping for a genuine error is discussed case by case. Return shipping for a change of mind is yours." })
		]
	});
}
//#endregion
export { Page as component };
