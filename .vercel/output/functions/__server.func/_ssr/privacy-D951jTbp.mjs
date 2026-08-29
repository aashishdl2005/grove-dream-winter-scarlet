import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as Route$27 } from "./router-U-4iN2lc.mjs";
import { t as ProsePage } from "./prose-page-FcqAH1jT.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/privacy-D951jTbp.js
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	const { settings, categories } = Route$27.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ProsePage, {
		settings,
		categories,
		title: "Privacy",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "We collect the name, email, phone and message you send through the contact form, and the account details of administrators who sign in." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Contact messages are stored so we can reply. We do not sell lists. WhatsApp conversations follow WhatsApp’s own terms once you leave this site." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Session cookies are used for administrator sign-in. The public catalogue does not require an account." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"To ask about data we hold, write to ",
				settings.contact_email || "the house",
				"."
			] })
		]
	});
}
//#endregion
export { Page as component };
