import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { S as Route$39 } from "./router-U-4iN2lc.mjs";
import { t as ProsePage } from "./prose-page-FcqAH1jT.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about-CrBwe42m.js
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	const { settings, categories } = Route$39.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ProsePage, {
		settings,
		categories,
		title: "About Nepbeads",
		eyebrow: "The house",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Nepbeads is a small Kathmandu house for authentic Nepali Rudraksha. We buy from collectors who know the fruit, the drying, and the difference between a natural cleft and a tool mark." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "We do not run a cart. A listing is an invitation to write on WhatsApp. You will receive current photographs, size, and whether the bead is still in the drawer." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Traditional stories — deities, planets, qualities — are part of Himalayan Shaiva culture. We repeat them as culture. We do not sell health, wealth, or guaranteed spiritual results." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "If you want a bead that looks like a catalogue fantasy, we are the wrong house. If you want a seed that grew on a slope in Nepal, we will try to find it." })
		]
	});
}
//#endregion
export { Page as component };
