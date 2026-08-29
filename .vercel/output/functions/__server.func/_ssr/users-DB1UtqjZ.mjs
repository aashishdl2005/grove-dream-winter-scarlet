import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { E as Label, K as adminRemoveUserFn, T as Input, W as adminListUsersFn, k as adminAddUserFn, w as Button } from "./router-U-4iN2lc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/users-DB1UtqjZ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	const [rows, setRows] = (0, import_react.useState)([]);
	const [userId, setUserId] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		adminListUsersFn().then(setRows);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-4xl",
			children: "Admin users"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm text-sand",
			children: "The first person to sign in becomes owner. Additional admins are added by user id from Better Auth."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "mt-6 max-w-lg space-y-3",
			onSubmit: async (e) => {
				e.preventDefault();
				try {
					await adminAddUserFn({ data: {
						user_id: userId,
						email,
						role: "admin"
					} });
					toast.success("Admin added");
					setRows(await adminListUsersFn());
				} catch {
					toast.error("Only the owner can add admins");
				}
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "User id" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					value: userId,
					onChange: (e) => setUserId(e.target.value),
					required: true
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Email" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					value: email,
					onChange: (e) => setEmail(e.target.value)
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					children: "Add admin"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-8 divide-y divide-cream/10",
			children: rows.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-center justify-between py-3 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					u.email || u.user_id,
					" · ",
					u.role
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "text-sand",
					onClick: async () => {
						const res = await adminRemoveUserFn({ data: { user_id: u.user_id } });
						if ("error" in res && res.error) toast.error(res.error);
						setRows(await adminListUsersFn());
					},
					children: "Remove"
				})]
			}, u.user_id))
		})
	] });
}
//#endregion
export { Page as component };
