import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { E as Label, T as Input, et as adminSaveSettingsFn, rt as getSettingsFn, w as Button } from "./router-U-4iN2lc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/settings-DsUqQZcc.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FIELDS = [
	["whatsapp_number", "WhatsApp number (digits with country code)"],
	["contact_email", "Email"],
	["contact_phone", "Phone"],
	["address", "Address"],
	["instagram", "Instagram URL"],
	["facebook", "Facebook URL"],
	["youtube", "YouTube URL"],
	["announcement_text", "Announcement bar"],
	["announcement_enabled", "Announcement enabled (true/false)"],
	["currency", "Currency code"],
	["site_name", "Site name"],
	["tagline", "Tagline"]
];
function Page() {
	const [map, setMap] = (0, import_react.useState)({});
	(0, import_react.useEffect)(() => {
		getSettingsFn().then(setMap);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-4xl",
			children: "Settings"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm text-sand",
			children: "WhatsApp number is read by every public inquiry button. Do not hard-code it in pages."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "mt-8 max-w-xl space-y-4",
			onSubmit: async (e) => {
				e.preventDefault();
				const payload = {};
				for (const [k] of FIELDS) payload[k] = map[k] ?? "";
				await adminSaveSettingsFn({ data: payload });
				toast.success("Settings saved");
			},
			children: [FIELDS.map(([key, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				htmlFor: key,
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				id: key,
				value: map[key] ?? "",
				onChange: (e) => setMap({
					...map,
					[key]: e.target.value
				})
			})] }, key)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "submit",
				children: "Save settings"
			})]
		})
	] });
}
//#endregion
export { Page as component };
