import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { H as notFound, S as require_jsx_runtime, _ as createFileRoute, d as HeadContent, g as lazyRouteComponent, h as Outlet, m as createRouter, u as Scripts, v as createRootRoute, x as useRouter, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as getServerFnById, i as TSS_SERVER_FUNCTION, r as createServerFn, s as __exportAll } from "./ssr.mjs";
import { A as boolean, D as _enum, F as object, M as literal, P as number, R as string, k as array, z as union } from "../_libs/@better-auth/core+[...].mjs";
import { r as signIn, t as authClient } from "./client-B40BzJxt.mjs";
import { n as auth, t as GROK_PROVIDERS } from "./server-C3ldM4Gy.mjs";
import { t as authMiddleware } from "./middleware-36osR-2D.mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as cn } from "./utils-DMhFp4mC.mjs";
import { t as Slot } from "../_libs/radix-ui__react-slot.mjs";
import { i as TriangleAlert } from "../_libs/lucide-react.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/fns-Dsstk1b0.js
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var getSiteBundle = createServerFn({ method: "GET" }).handler(createSsrRpc("a49eebe8f9647be9082ac71d0f5acea1ba530e3aeb8be1d3cd073615332b27a7"));
var getSettingsFn = createServerFn({ method: "GET" }).handler(createSsrRpc("29af915e796386ae9afb9813731406882eff662ab8e03707e47dc3645e5a7794"));
var getProductsFn = createServerFn({ method: "GET" }).validator(object({
	featured: boolean().optional(),
	categorySlug: string().optional(),
	mukhiSlug: string().optional(),
	search: string().optional(),
	limit: number().optional()
})).handler(createSsrRpc("b437004f9be2af8445b165ac3c311eb70ae8460e29b35276a0f90963d4530d7a"));
var getProductFn = createServerFn({ method: "GET" }).validator(object({ slug: string() })).handler(createSsrRpc("1d3f384b776082dfad0427a4573a2da6d76b8e38a842975a956e62af81b092b3"));
var getMukhiPageFn = createServerFn({ method: "GET" }).validator(object({ slug: string() })).handler(createSsrRpc("7e98817b3aaad57bbff25bff87add6386b9c9b4b56053b14894ff2c147319024"));
var getMukhiIndexFn = createServerFn({ method: "GET" }).handler(createSsrRpc("eb51779f16e1c5d7dec93a6a99125a6cc13e058c28b5cb395f4aa7a26384bc60"));
var getCategoriesFn = createServerFn({ method: "GET" }).handler(createSsrRpc("21c3f9e01751b9c0c08065f939fda80ea9ff10141c5c11e1aa9a0c767c897e28"));
var getFaqsFn = createServerFn({ method: "GET" }).handler(createSsrRpc("f019ee5885eb73c50cf6a5aeaefc571238c0f131824bdd7743901e26b77ddf2d"));
var getCollectionFn = createServerFn({ method: "GET" }).validator(object({ slug: string() })).handler(createSsrRpc("6c3345efb64d61b1ca21e21f77ebcbd470ab3c11de3dfc06a71280f39d52f4bd"));
var searchProductsFn = createServerFn({ method: "GET" }).validator(object({ q: string() })).handler(createSsrRpc("f1d3291d9463fb7092727f03c57b174efcae05f8f7022487e7a2ced574c944cb"));
var submitContactFn = createServerFn({ method: "POST" }).validator(object({
	name: string().min(2).max(120),
	email: string().email().max(200),
	phone: string().max(40).optional(),
	message: string().min(10).max(4e3),
	website: string().optional()
})).handler(createSsrRpc("68b2961b089815514bf1ab85bba858e3494edc80534e0ba33a9767b80b75ea10"));
var getAdminMeFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("cb29a1ee0abb5524480c311f378a33f766a3b7420f64ea7d95778f2e71b1e9ab"));
var getAdminDashboardFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("2a36365f69932697006721f39939cfa4c49994c268a32685bbde770401b6f71d"));
var adminListProductsFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("7ad13956e2dbe0cd85a79e82d06b65b59c16e18aa22030be83c36d69d5d486f9"));
var adminSaveProductFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({
	id: number().optional(),
	name: string().min(2),
	slug: string().min(2),
	sku: string().optional(),
	category_id: number().nullable().optional(),
	mukhi_id: number().nullable().optional(),
	description: string().optional(),
	price: number(),
	old_price: number().nullable().optional(),
	stock: number().int(),
	featured: boolean(),
	published: boolean(),
	size_label: string().optional(),
	weight_label: string().optional(),
	origin: string().optional(),
	authenticity_info: string().optional(),
	video_url: string().optional(),
	display_order: number().int().optional(),
	seo_title: string().optional(),
	seo_description: string().optional(),
	images: array(object({
		url: string(),
		alt: string().optional()
	})).optional()
})).handler(createSsrRpc("ccc6a4d3f9ec64a461ce216068158a91d50f5c1897c56cfda81de056eb67e3dc"));
var adminDeleteProductFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({ id: number() })).handler(createSsrRpc("65fdb2481970764687f8eea09f8f32c51e21009424f1bee969e389db9998ae8c"));
var adminListMukhiFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("d6028e4dcaad0b8208b0cac9f0049c3a6b91747a46d1e5ed2df56f474992cfdc"));
var adminSaveMukhiFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({
	id: number().optional(),
	slug: string().min(1),
	name: string().min(1),
	mukhi_number: number().nullable().optional(),
	tagline: string().optional(),
	description: string().optional(),
	traditional_associations: string().optional(),
	physical_characteristics: string().optional(),
	authenticity_info: string().optional(),
	deity: string().optional(),
	planet: string().optional(),
	hero_image_url: string().optional(),
	seo_title: string().optional(),
	seo_description: string().optional(),
	display_order: number().optional(),
	published: boolean(),
	faq_json: string().optional()
})).handler(createSsrRpc("11843bb959cee6130ec3cf2b70c5d5d3b1230b814f7e89492cc995919a666ca7"));
var adminListCategoriesFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("1d46d092e37f6bd5b7bad11c86a8981be2f59b8233901808e317a66bbd46aa83"));
var adminSaveCategoryFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({
	id: number().optional(),
	name: string().min(1),
	slug: string().min(1),
	description: string().optional(),
	image_url: string().optional(),
	display_order: number().optional(),
	published: boolean()
})).handler(createSsrRpc("4103a73376509af1515808aa1b0ce4f509a638092b65498211c1aad7b575efda"));
var adminListMediaFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("5d57297da1b8fc157a2866e350b46f261fce8dc9f11442b0cb5d45e5fa8ed8e3"));
var adminAddMediaFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({
	url: string().min(1),
	filename: string().optional(),
	mime_type: string().optional(),
	size_bytes: number().optional(),
	kind: _enum(["image", "video"]),
	alt: string().optional()
})).handler(createSsrRpc("312dc958c7efae0b0b9b94df23fb36c301b076623877a933999b384716f50286"));
var adminDeleteMediaFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({ id: number() })).handler(createSsrRpc("83828cdef00f4ec623618f29eeabb865565ca7068b7f0f554b514fb657a8b60a"));
var adminSaveSettingsFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => data).handler(createSsrRpc("ad7dbb771a50c9ab104befcead58b1d303ab42864f23f94e6f6284d1f713039c"));
var adminListFaqsFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("30332d7eb2819966a6e1a63acf0ae696e7094c27a6e2532a7d43b65135b030bc"));
var adminSaveFaqFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({
	id: number().optional(),
	question: string().min(4),
	answer: string().min(4),
	category: string().optional(),
	display_order: number().optional(),
	published: boolean()
})).handler(createSsrRpc("9e3efb4fd040131331eb5474da741aa390b02e3936033ad68c8aa1975b638029"));
var adminDeleteFaqFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({ id: number() })).handler(createSsrRpc("851ff225aa4cea62167a5d48fd9253c3bca23da31c68facb7ebf8c8bd7f19c1b"));
var adminListSectionsFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("e30643226bb19b354248367fa66e67a5aeb28ee9d122de9c75b5a788d57ec3dd"));
var adminSaveSectionFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({
	id: number(),
	title: string().optional(),
	subtitle: string().optional(),
	body: string().optional(),
	media_url: string().optional(),
	cta_label: string().optional(),
	cta_href: string().optional(),
	enabled: boolean()
})).handler(createSsrRpc("d8978ee51a2f05bfebefb402bceaffbe1c5c243f4fb4fbe4c3984cb17d59af8e"));
var adminListMessagesFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("805e05c840253853528243b67f0f258544a054f7034735a70080a8c395a7dd83"));
var adminMarkMessageFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({
	id: number(),
	read: boolean()
})).handler(createSsrRpc("93a21ffcfa4e676aac78e3a6ff300ed6a1e4b26591dbdabc395eb979b028fe05"));
var adminDeleteMessageFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({ id: number() })).handler(createSsrRpc("79446ab373e13816e1616bddc5a78642b0e87d20a56b10aad84a4d911b76e7f5"));
var adminListReviewsFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("64ac82d6c55f18d79e4bacf648056a1ffd41098f91f5a40217c50e4b6be7b787"));
var adminSaveReviewFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({
	id: number().optional(),
	author_name: string().min(2),
	body: string().min(8),
	rating: number().min(1).max(5).optional(),
	product_id: number().nullable().optional(),
	published: boolean()
})).handler(createSsrRpc("467f7cf48e0b4217979fa0eea6c36fda13bbbc9495e9cd7e482c140982faf6fe"));
var adminListSeoFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("9128746c37dca265dd2930b0bbfdad22d7d25f5b3fcf9b1caeefa7b8cbc0b0bb"));
var adminSaveSeoFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({
	path: string().min(1),
	title: string().optional(),
	description: string().optional(),
	og_image: string().optional()
})).handler(createSsrRpc("5a976ac1b5ac804dd81e88795dc28d964a65dd691ea5ba8df50d7279b75a1cf5"));
var adminListUsersFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("256207d72b1f638d17a0f02e6ffe8fde66e1ee0d80570a7483ed2f0491cc1f08"));
var adminAddUserFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({
	user_id: string().min(1),
	email: string().optional(),
	role: string().optional()
})).handler(createSsrRpc("70e9d69fcfd85ba33f6c1352e4543ca371f416f1d920943939b588f4ef019ea3"));
var adminRemoveUserFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({ user_id: string() })).handler(createSsrRpc("ddf50224ca8b8e6c1033a07fef042aab006a1d9b5d9ddc31cebdc32621317c1f"));
var adminListActivityFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("eac1d7d40ba42607594568bd5550e574f4dfe1dafc3bf92c689afc225968b0e6"));
var getSitemapDataFn = createServerFn({ method: "GET" }).handler(createSsrRpc("8cbc7522a1138930ef6f4016b68969afccff2609d3dddb66ed538621d497dc1d"));
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/button-DPiF8vbz.js
var import_jsx_runtime = require_jsx_runtime();
function Input({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		className: cn("h-11 w-full rounded-md border border-outline bg-surface px-3 text-sm text-cream placeholder:text-muted outline-none focus-visible:border-gold", className),
		...props
	});
}
function Textarea({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("min-h-32 w-full rounded-md border border-outline bg-surface px-3 py-2 text-sm text-cream placeholder:text-muted outline-none focus-visible:border-gold", className),
		...props
	});
}
function Label({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
		className: cn("mb-2 block text-[11px] font-semibold uppercase tracking-[0.16em] text-sand", className),
		...props
	});
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.16em] transition-[transform,background-color,box-shadow,color] duration-150 ease-out active:not-disabled:scale-[0.96] disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-gold", {
	variants: {
		variant: {
			gold: "rounded-full bg-gold text-primary-foreground shadow-[0_10px_30px_rgba(0,0,0,0.35)] hover:bg-gold-bright",
			outline: "rounded-full border border-cream/15 bg-surface-3 text-gold hover:bg-surface-4",
			ghost: "rounded-full text-sand hover:text-cream hover:bg-cream/5",
			dark: "rounded-full bg-obsidian text-cream border border-cream/10 hover:border-gold/40"
		},
		size: {
			sm: "h-10 px-4",
			md: "h-12 px-6",
			lg: "h-14 px-8",
			icon: "size-11 rounded-full"
		}
	},
	defaultVariants: {
		variant: "gold",
		size: "md"
	}
});
function Button({ className, variant, size, asChild, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size
		}), className),
		...props
	});
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/router-U-4iN2lc.js
var import_react = /* @__PURE__ */ __toESM(require_react());
function AppErrorComponent({ error }) {
	const message = error.message || "An unexpected error occurred. Try reloading the page.";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 bg-charcoal px-6 text-center text-cream",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-gold",
				"aria-hidden": true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 1.5
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-3xl",
				children: message === "Forbidden" ? "403 — Not permitted" : "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-sand",
				children: message
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: "mt-4 inline-flex h-11 items-center rounded-full border border-cream/15 px-5 text-xs uppercase tracking-[0.16em] text-gold",
				children: "Home"
			})
		]
	});
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "grid min-h-screen place-items-center bg-charcoal px-6 text-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] uppercase tracking-[0.28em] text-gold",
				children: "404"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-4 font-display text-5xl text-cream",
				children: "This path is empty"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sand",
				children: "The page you asked for is not in the house."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: "mt-8 inline-flex h-12 items-center rounded-full bg-gold px-6 text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground",
				children: "Return home"
			})
		] })
	});
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	if (typeof window === "undefined") return () => {};
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	const parentOrigin = resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		if (envelope.data.type === "hello") {
			if (!HelloSchema.safeParse(event.data).success) return;
			announce();
			return;
		}
		if (envelope.data.type === "navigate") {
			const parsed = NavigateSchema.safeParse(event.data);
			if (!parsed.success) return;
			navigate(parsed.data.path);
			queueMicrotask(reportLocation);
			return;
		}
		if (envelope.data.type === "history") {
			const parsed = HistorySchema.safeParse(event.data);
			if (!parsed.success) return;
			if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
			window.history.go(parsed.data.delta);
		}
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var styles_default = "/assets/styles-CdPH8IZt.css";
var APP_NAME = "NEPBEADS";
var fetchSessionUser = createServerFn({ method: "GET" }).handler(createSsrRpc("2c4985e96c199268f7f639534cb5e8e31d6b19d43286bf77416413db60ffde26"));
var Route$42 = createRootRoute({
	beforeLoad: async () => ({ sessionUser: await fetchSessionUser() }),
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: APP_NAME },
			{
				name: "theme-color",
				content: "#131407"
			},
			{
				name: "description",
				content: "Authentic Nepali Rudraksha. Ancient Himalayan beads, chosen for your journey. Inquire on WhatsApp."
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..900;1,6..96,400..900&family=Manrope:wght@200..800&display=swap"
			},
			{
				rel: "canonical",
				href: "/"
			}
		]
	}),
	component: RootDocument
});
function RootDocument() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		className: "antialiased",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", {
			className: "bg-charcoal text-cream",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
					theme: "dark",
					position: "top-center"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
			]
		})]
	});
}
var $$splitComponentImporter$38 = () => import("./routes-DOYyDptL.mjs");
var Route$41 = createFileRoute("/")({
	loader: () => getSiteBundle(),
	head: () => ({ meta: [{ title: "NEPBEADS — Authentic Nepali Rudraksha" }, {
		name: "description",
		content: "Ancient Himalayan beads, chosen for your journey. Authentic Rudraksha selected from Nepal with transparency and care."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$38, "component")
});
var $$splitComponentImporter$37 = () => import("./403-Cc_ong6Q.mjs");
var Route$40 = createFileRoute("/403")({ component: lazyRouteComponent($$splitComponentImporter$37, "component") });
var $$splitComponentImporter$36 = () => import("./about-CrBwe42m.mjs");
var Route$39 = createFileRoute("/about")({
	loader: async () => {
		const [settings, categories] = await Promise.all([getSettingsFn(), getCategoriesFn()]);
		return {
			settings,
			categories
		};
	},
	head: () => ({ meta: [{ title: "About — NEPBEADS" }] }),
	component: lazyRouteComponent($$splitComponentImporter$36, "component")
});
var $$splitComponentImporter$35 = () => import("./route-CJH1AQO5.mjs");
var Route$38 = createFileRoute("/admin")({ component: lazyRouteComponent($$splitComponentImporter$35, "component") });
var $$splitComponentImporter$34 = () => import("./authenticity-D4lqxppR.mjs");
var Route$37 = createFileRoute("/authenticity")({
	loader: async () => {
		const [settings, categories] = await Promise.all([getSettingsFn(), getCategoriesFn()]);
		return {
			settings,
			categories
		};
	},
	head: () => ({ meta: [{ title: "Authenticity — NEPBEADS" }] }),
	component: lazyRouteComponent($$splitComponentImporter$34, "component")
});
var $$splitComponentImporter$33 = () => import("./bracelets-BHgqMmC0.mjs");
var Route$36 = createFileRoute("/bracelets")({
	loader: async () => {
		const [settings, categories, products] = await Promise.all([
			getSettingsFn(),
			getCategoriesFn(),
			getProductsFn({ data: { categorySlug: "bracelets" } })
		]);
		return {
			settings,
			categories,
			products
		};
	},
	head: () => ({ meta: [{ title: "Rudraksha Bracelets — NEPBEADS" }] }),
	component: lazyRouteComponent($$splitComponentImporter$33, "component")
});
var $$splitComponentImporter$32 = () => import("./collections-RxwLDIjB.mjs");
var Route$35 = createFileRoute("/collections")({
	loader: async () => {
		const [settings, categories] = await Promise.all([getSettingsFn(), getCategoriesFn()]);
		return {
			settings,
			categories
		};
	},
	head: () => ({ meta: [{ title: "Collections — NEPBEADS" }] }),
	component: lazyRouteComponent($$splitComponentImporter$32, "component")
});
var $$splitComponentImporter$31 = () => import("./contact--QfsqyDx.mjs");
var Route$34 = createFileRoute("/contact")({
	loader: async () => {
		const [settings, categories] = await Promise.all([getSettingsFn(), getCategoriesFn()]);
		return {
			settings,
			categories
		};
	},
	head: () => ({ meta: [{ title: "Contact — NEPBEADS" }] }),
	component: lazyRouteComponent($$splitComponentImporter$31, "component")
});
var $$splitComponentImporter$30 = () => import("./faq-QjKIRs3Z.mjs");
var Route$33 = createFileRoute("/faq")({
	loader: async () => {
		const [settings, categories, faqs] = await Promise.all([
			getSettingsFn(),
			getCategoriesFn(),
			getFaqsFn()
		]);
		return {
			settings,
			categories,
			faqs
		};
	},
	head: () => ({ meta: [{ title: "FAQ — NEPBEADS" }] }),
	component: lazyRouteComponent($$splitComponentImporter$30, "component")
});
var $$splitComponentImporter$29 = () => import("./guide-DNrogRBc.mjs");
var Route$32 = createFileRoute("/guide")({
	loader: async () => {
		const [settings, categories, mukhi] = await Promise.all([
			getSettingsFn(),
			getCategoriesFn(),
			getMukhiIndexFn()
		]);
		return {
			settings,
			categories,
			mukhi
		};
	},
	head: () => ({ meta: [{ title: "Rudraksha guide — NEPBEADS" }] }),
	component: lazyRouteComponent($$splitComponentImporter$29, "component")
});
var $$splitComponentImporter$28 = () => import("./login-C2ju-Xxz.mjs");
var Route$31 = createFileRoute("/login")({ component: lazyRouteComponent($$splitComponentImporter$28, "component") });
function AuthScreen({ callbackURL, title }) {
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [mode, setMode] = (0, import_react.useState)("in");
	const [error, setError] = (0, import_react.useState)(null);
	const [pending, setPending] = (0, import_react.useState)(false);
	async function onEmail(e) {
		e.preventDefault();
		setError(null);
		setPending(true);
		try {
			if (mode === "up") {
				const res = await authClient.signUp.email({
					email,
					password,
					name: email.split("@")[0] ?? "Admin",
					callbackURL
				});
				if (res.error) throw new Error(res.error.message);
			} else {
				const res = await authClient.signIn.email({
					email,
					password,
					callbackURL
				});
				if (res.error) throw new Error(res.error.message);
			}
			window.location.href = callbackURL;
		} catch (err) {
			setError(err instanceof Error ? err.message : "Sign-in failed");
		} finally {
			setPending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "grid min-h-screen place-items-center bg-obsidian px-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-sm rounded-xl border border-cream/10 bg-surface p-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center font-display text-2xl tracking-[0.2em] text-gold",
					children: "NEPBEADS"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-4 text-center font-display text-3xl text-cream",
					children: title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-center text-sm text-sand",
					children: "Administrators only. First signed-in account becomes owner."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 space-y-3",
					children: [
						GROK_PROVIDERS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => signIn(p.providerId, {
								callbackURL,
								errorCallbackURL: callbackURL
							}),
							className: "w-full rounded-full border border-cream/15 px-4 py-3 text-sm text-cream hover:bg-cream/5",
							children: ["Continue with ", p.label]
						}, p.providerId)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "relative py-2 text-center text-[11px] uppercase tracking-[0.2em] text-muted",
							children: "Email"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: onEmail,
							className: "space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "email",
									children: "Email"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "email",
									type: "email",
									required: true,
									value: email,
									onChange: (e) => setEmail(e.target.value),
									autoComplete: "email"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "password",
									children: "Password"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "password",
									type: "password",
									required: true,
									minLength: 8,
									value: password,
									onChange: (e) => setPassword(e.target.value),
									autoComplete: mode === "up" ? "new-password" : "current-password"
								})] }),
								error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-destructive-foreground",
									children: error
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "submit",
									className: "w-full",
									disabled: pending,
									children: pending ? "Please wait" : mode === "up" ? "Create account" : "Sign in"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "w-full text-xs text-sand underline",
							onClick: () => setMode(mode === "up" ? "in" : "up"),
							children: mode === "up" ? "Have an account? Sign in" : "First admin? Create an account"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-8 text-center text-xs text-muted",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "hover:text-cream",
						children: "Back to the house"
					})
				})
			]
		})
	});
}
var $$splitComponentImporter$27 = () => import("./malas-CH3aJ1Fw.mjs");
var Route$30 = createFileRoute("/malas")({
	loader: async () => {
		const [settings, categories, products] = await Promise.all([
			getSettingsFn(),
			getCategoriesFn(),
			getProductsFn({ data: { categorySlug: "malas" } })
		]);
		return {
			settings,
			categories,
			products
		};
	},
	head: () => ({ meta: [{ title: "Rudraksha Malas — NEPBEADS" }] }),
	component: lazyRouteComponent($$splitComponentImporter$27, "component")
});
var $$splitComponentImporter$26 = () => import("./our-story-B15sMsO1.mjs");
var Route$29 = createFileRoute("/our-story")({
	loader: async () => {
		const [settings, categories] = await Promise.all([getSettingsFn(), getCategoriesFn()]);
		return {
			settings,
			categories
		};
	},
	head: () => ({ meta: [{ title: "Our story — NEPBEADS" }] }),
	component: lazyRouteComponent($$splitComponentImporter$26, "component")
});
var $$splitComponentImporter$25 = () => import("./premium-rudraksha-CVUiysX7.mjs");
var Route$28 = createFileRoute("/premium-rudraksha")({
	loader: async () => {
		const [settings, categories, products] = await Promise.all([
			getSettingsFn(),
			getCategoriesFn(),
			getProductsFn({ data: { categorySlug: "premium-rudraksha" } })
		]);
		return {
			settings,
			categories,
			products
		};
	},
	head: () => ({ meta: [{ title: "Premium Rudraksha — NEPBEADS" }] }),
	component: lazyRouteComponent($$splitComponentImporter$25, "component")
});
var $$splitComponentImporter$24 = () => import("./privacy-D951jTbp.mjs");
var Route$27 = createFileRoute("/privacy")({
	loader: async () => {
		const [settings, categories] = await Promise.all([getSettingsFn(), getCategoriesFn()]);
		return {
			settings,
			categories
		};
	},
	head: () => ({ meta: [{ title: "Privacy — NEPBEADS" }] }),
	component: lazyRouteComponent($$splitComponentImporter$24, "component")
});
var $$splitComponentImporter$23 = () => import("./rare-rudraksha-B_9HEnW2.mjs");
var Route$26 = createFileRoute("/rare-rudraksha")({
	loader: async () => {
		const [settings, categories, products] = await Promise.all([
			getSettingsFn(),
			getCategoriesFn(),
			getProductsFn({ data: { categorySlug: "rare-rudraksha" } })
		]);
		return {
			settings,
			categories,
			products
		};
	},
	head: () => ({ meta: [{ title: "Rare Rudraksha — NEPBEADS" }] }),
	component: lazyRouteComponent($$splitComponentImporter$23, "component")
});
var $$splitComponentImporter$22 = () => import("./returns-NRdyVQeA.mjs");
var Route$25 = createFileRoute("/returns")({
	loader: async () => {
		const [settings, categories] = await Promise.all([getSettingsFn(), getCategoriesFn()]);
		return {
			settings,
			categories
		};
	},
	head: () => ({ meta: [{ title: "Returns — NEPBEADS" }] }),
	component: lazyRouteComponent($$splitComponentImporter$22, "component")
});
var Route$24 = createFileRoute("/robots.txt")({ server: { handlers: { GET: () => new Response(`User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /login\nSitemap: /sitemap.xml\n`, { headers: { "content-type": "text/plain; charset=utf-8" } }) } } });
var $$splitComponentImporter$21 = () => import("./rudraksha-BUUF_Mol.mjs");
var Route$23 = createFileRoute("/rudraksha")({
	loader: async () => {
		const [settings, categories, mukhi] = await Promise.all([
			getSettingsFn(),
			getCategoriesFn(),
			getMukhiIndexFn()
		]);
		return {
			settings,
			categories,
			mukhi
		};
	},
	head: () => ({ meta: [{ title: "Rudraksha Mukhi — NEPBEADS" }, {
		name: "description",
		content: "1 Mukhi to 21 Mukhi, Gauri Shankar, Ganesh, Garbha Gauri and Trijuti."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$21, "component")
});
var $$splitComponentImporter$20 = () => import("./shipping-Cg5LKxe8.mjs");
var Route$22 = createFileRoute("/shipping")({
	loader: async () => {
		const [settings, categories] = await Promise.all([getSettingsFn(), getCategoriesFn()]);
		return {
			settings,
			categories
		};
	},
	head: () => ({ meta: [{ title: "Shipping — NEPBEADS" }] }),
	component: lazyRouteComponent($$splitComponentImporter$20, "component")
});
var $$splitComponentImporter$19 = () => import("./shop-JVzWgvPP.mjs");
var Route$21 = createFileRoute("/shop")({
	validateSearch: (s) => ({ q: typeof s.q === "string" ? s.q : void 0 }),
	loaderDeps: ({ search }) => ({ q: search.q }),
	loader: async ({ deps }) => {
		const [settings, categories, products] = await Promise.all([
			getSettingsFn(),
			getCategoriesFn(),
			getProductsFn({ data: { search: deps.q } })
		]);
		return {
			settings,
			categories,
			products,
			q: deps.q
		};
	},
	head: () => ({ meta: [{ title: "Shop Rudraksha — NEPBEADS" }] }),
	component: lazyRouteComponent($$splitComponentImporter$19, "component")
});
var STATIC = [
	"/",
	"/shop",
	"/rudraksha",
	"/collections",
	"/malas",
	"/bracelets",
	"/premium-rudraksha",
	"/rare-rudraksha",
	"/about",
	"/our-story",
	"/authenticity",
	"/guide",
	"/faq",
	"/contact",
	"/privacy",
	"/terms",
	"/shipping",
	"/returns"
];
var Route$20 = createFileRoute("/sitemap.xml")({ server: { handlers: { GET: async () => {
	const data = await getSitemapDataFn();
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[
		...STATIC,
		...data.mukhi.map((s) => `/rudraksha/${s}`),
		...data.categories.map((s) => `/collections/${s}`),
		...data.products.map((s) => `/products/${s}`)
	].map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}
</urlset>`;
	return new Response(body, { headers: { "content-type": "application/xml; charset=utf-8" } });
} } } });
var $$splitComponentImporter$18 = () => import("./terms-BBJfQd5m.mjs");
var Route$19 = createFileRoute("/terms")({
	loader: async () => {
		const [settings, categories] = await Promise.all([getSettingsFn(), getCategoriesFn()]);
		return {
			settings,
			categories
		};
	},
	head: () => ({ meta: [{ title: "Terms — NEPBEADS" }] }),
	component: lazyRouteComponent($$splitComponentImporter$18, "component")
});
var $$splitComponentImporter$17 = () => import("./admin-BOqJqMrk.mjs");
var Route$18 = createFileRoute("/admin/")({ component: lazyRouteComponent($$splitComponentImporter$17, "component") });
var $$splitComponentImporter$16 = () => import("./activity-Ccnwwtfl.mjs");
var Route$17 = createFileRoute("/admin/activity")({ component: lazyRouteComponent($$splitComponentImporter$16, "component") });
var $$splitComponentImporter$15 = () => import("./categories-CXEsiv3X.mjs");
var Route$16 = createFileRoute("/admin/categories")({ component: lazyRouteComponent($$splitComponentImporter$15, "component") });
var $$splitComponentImporter$14 = () => import("./faq-NG1cGOsL.mjs");
var Route$15 = createFileRoute("/admin/faq")({ component: lazyRouteComponent($$splitComponentImporter$14, "component") });
var $$splitComponentImporter$13 = () => import("./homepage-CphjDA0t.mjs");
var Route$14 = createFileRoute("/admin/homepage")({ component: lazyRouteComponent($$splitComponentImporter$13, "component") });
var $$splitComponentImporter$12 = () => import("./login-BoTGpdsL.mjs");
var Route$13 = createFileRoute("/admin/login")({ component: lazyRouteComponent($$splitComponentImporter$12, "component") });
var $$splitComponentImporter$11 = () => import("./media-DUqNXnFD.mjs");
var Route$12 = createFileRoute("/admin/media")({ component: lazyRouteComponent($$splitComponentImporter$11, "component") });
var $$splitComponentImporter$10 = () => import("./messages-hJjAxoqE.mjs");
var Route$11 = createFileRoute("/admin/messages")({ component: lazyRouteComponent($$splitComponentImporter$10, "component") });
var $$splitComponentImporter$9 = () => import("./mukhi-dvlR1c4k.mjs");
var Route$10 = createFileRoute("/admin/mukhi")({ component: lazyRouteComponent($$splitComponentImporter$9, "component") });
var $$splitComponentImporter$8 = () => import("./products-CGY1O8hc.mjs");
var Route$9 = createFileRoute("/admin/products")({ component: lazyRouteComponent($$splitComponentImporter$8, "component") });
var $$splitComponentImporter$7 = () => import("./reviews-BDutcPNK.mjs");
var Route$8 = createFileRoute("/admin/reviews")({ component: lazyRouteComponent($$splitComponentImporter$7, "component") });
var $$splitComponentImporter$6 = () => import("./seo-AXOkBL87.mjs");
var Route$7 = createFileRoute("/admin/seo")({ component: lazyRouteComponent($$splitComponentImporter$6, "component") });
var $$splitComponentImporter$5 = () => import("./settings-DsUqQZcc.mjs");
var Route$6 = createFileRoute("/admin/settings")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
var $$splitComponentImporter$4 = () => import("./users-DB1UtqjZ.mjs");
var Route$5 = createFileRoute("/admin/users")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var $$splitComponentImporter$3 = () => import("./videos-DR2k7lCw.mjs");
var Route$4 = createFileRoute("/admin/videos")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("./collections._slug-BsyXnDFY.mjs");
var Route$3 = createFileRoute("/collections/$slug")({
	loader: async ({ params }) => {
		const [{ category, products }, settings, categories] = await Promise.all([
			getCollectionFn({ data: { slug: params.slug } }),
			getSettingsFn(),
			getCategoriesFn()
		]);
		if (!category) throw notFound();
		return {
			category,
			products,
			settings,
			categories
		};
	},
	head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.category.name ?? "Collection"} — NEPBEADS` }, {
		name: "description",
		content: loaderData?.category.description ?? ""
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./products._slug-Bz9hHoK7.mjs");
var Route$2 = createFileRoute("/products/$slug")({
	loader: async ({ params }) => {
		const [{ product, related }, settings, categories] = await Promise.all([
			getProductFn({ data: { slug: params.slug } }),
			getSettingsFn(),
			getCategoriesFn()
		]);
		if (!product) throw notFound();
		return {
			product,
			related,
			settings,
			categories
		};
	},
	head: ({ loaderData }) => ({ meta: [{ title: loaderData?.product.seo_title || `${loaderData?.product.name} — NEPBEADS` }, {
		name: "description",
		content: loaderData?.product.seo_description || loaderData?.product.description?.slice(0, 160) || ""
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./rudraksha._mukhi-DX0Nteh4.mjs");
var Route$1 = createFileRoute("/rudraksha/$mukhi")({
	loader: async ({ params }) => {
		const [{ mukhi, products }, settings, categories] = await Promise.all([
			getMukhiPageFn({ data: { slug: params.mukhi } }),
			getSettingsFn(),
			getCategoriesFn()
		]);
		if (!mukhi) throw notFound();
		return {
			mukhi,
			products,
			settings,
			categories
		};
	},
	head: ({ loaderData }) => ({ meta: [{ title: loaderData?.mukhi.seo_title || `${loaderData?.mukhi.name} — NEPBEADS` }, {
		name: "description",
		content: loaderData?.mukhi.seo_description || loaderData?.mukhi.tagline || ""
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var Route = createFileRoute("/api/auth/$")({ server: { handlers: {
	GET: ({ request }) => auth.handler(request),
	POST: ({ request }) => auth.handler(request)
} } });
var IndexRoute = Route$41.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$42
});
var R403Route = Route$40.update({
	id: "/403",
	path: "/403",
	getParentRoute: () => Route$42
});
var AboutRoute = Route$39.update({
	id: "/about",
	path: "/about",
	getParentRoute: () => Route$42
});
var AdminRouteRoute = Route$38.update({
	id: "/admin",
	path: "/admin",
	getParentRoute: () => Route$42
});
var AuthenticityRoute = Route$37.update({
	id: "/authenticity",
	path: "/authenticity",
	getParentRoute: () => Route$42
});
var BraceletsRoute = Route$36.update({
	id: "/bracelets",
	path: "/bracelets",
	getParentRoute: () => Route$42
});
var CollectionsRoute = Route$35.update({
	id: "/collections",
	path: "/collections",
	getParentRoute: () => Route$42
});
var ContactRoute = Route$34.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => Route$42
});
var FaqRoute = Route$33.update({
	id: "/faq",
	path: "/faq",
	getParentRoute: () => Route$42
});
var GuideRoute = Route$32.update({
	id: "/guide",
	path: "/guide",
	getParentRoute: () => Route$42
});
var LoginRoute = Route$31.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => Route$42
});
var MalasRoute = Route$30.update({
	id: "/malas",
	path: "/malas",
	getParentRoute: () => Route$42
});
var OurStoryRoute = Route$29.update({
	id: "/our-story",
	path: "/our-story",
	getParentRoute: () => Route$42
});
var PremiumRudrakshaRoute = Route$28.update({
	id: "/premium-rudraksha",
	path: "/premium-rudraksha",
	getParentRoute: () => Route$42
});
var PrivacyRoute = Route$27.update({
	id: "/privacy",
	path: "/privacy",
	getParentRoute: () => Route$42
});
var RareRudrakshaRoute = Route$26.update({
	id: "/rare-rudraksha",
	path: "/rare-rudraksha",
	getParentRoute: () => Route$42
});
var ReturnsRoute = Route$25.update({
	id: "/returns",
	path: "/returns",
	getParentRoute: () => Route$42
});
var RobotsDottxtRoute = Route$24.update({
	id: "/robots.txt",
	path: "/robots.txt",
	getParentRoute: () => Route$42
});
var RudrakshaRoute = Route$23.update({
	id: "/rudraksha",
	path: "/rudraksha",
	getParentRoute: () => Route$42
});
var ShippingRoute = Route$22.update({
	id: "/shipping",
	path: "/shipping",
	getParentRoute: () => Route$42
});
var ShopRoute = Route$21.update({
	id: "/shop",
	path: "/shop",
	getParentRoute: () => Route$42
});
var SitemapDotxmlRoute = Route$20.update({
	id: "/sitemap.xml",
	path: "/sitemap.xml",
	getParentRoute: () => Route$42
});
var TermsRoute = Route$19.update({
	id: "/terms",
	path: "/terms",
	getParentRoute: () => Route$42
});
var AdminIndexRoute = Route$18.update({
	id: "/",
	path: "/",
	getParentRoute: () => AdminRouteRoute
});
var AdminActivityRoute = Route$17.update({
	id: "/activity",
	path: "/activity",
	getParentRoute: () => AdminRouteRoute
});
var AdminCategoriesRoute = Route$16.update({
	id: "/categories",
	path: "/categories",
	getParentRoute: () => AdminRouteRoute
});
var AdminFaqRoute = Route$15.update({
	id: "/faq",
	path: "/faq",
	getParentRoute: () => AdminRouteRoute
});
var AdminHomepageRoute = Route$14.update({
	id: "/homepage",
	path: "/homepage",
	getParentRoute: () => AdminRouteRoute
});
var AdminLoginRoute = Route$13.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => AdminRouteRoute
});
var AdminMediaRoute = Route$12.update({
	id: "/media",
	path: "/media",
	getParentRoute: () => AdminRouteRoute
});
var AdminMessagesRoute = Route$11.update({
	id: "/messages",
	path: "/messages",
	getParentRoute: () => AdminRouteRoute
});
var AdminMukhiRoute = Route$10.update({
	id: "/mukhi",
	path: "/mukhi",
	getParentRoute: () => AdminRouteRoute
});
var AdminProductsRoute = Route$9.update({
	id: "/products",
	path: "/products",
	getParentRoute: () => AdminRouteRoute
});
var AdminReviewsRoute = Route$8.update({
	id: "/reviews",
	path: "/reviews",
	getParentRoute: () => AdminRouteRoute
});
var AdminSeoRoute = Route$7.update({
	id: "/seo",
	path: "/seo",
	getParentRoute: () => AdminRouteRoute
});
var AdminSettingsRoute = Route$6.update({
	id: "/settings",
	path: "/settings",
	getParentRoute: () => AdminRouteRoute
});
var AdminUsersRoute = Route$5.update({
	id: "/users",
	path: "/users",
	getParentRoute: () => AdminRouteRoute
});
var AdminVideosRoute = Route$4.update({
	id: "/videos",
	path: "/videos",
	getParentRoute: () => AdminRouteRoute
});
var CollectionsSlugRoute = Route$3.update({
	id: "/$slug",
	path: "/$slug",
	getParentRoute: () => CollectionsRoute
});
var ProductsSlugRoute = Route$2.update({
	id: "/products/$slug",
	path: "/products/$slug",
	getParentRoute: () => Route$42
});
var RudrakshaMukhiRoute = Route$1.update({
	id: "/$mukhi",
	path: "/$mukhi",
	getParentRoute: () => RudrakshaRoute
});
var ApiAuthSplatRoute = Route.update({
	id: "/api/auth/$",
	path: "/api/auth/$",
	getParentRoute: () => Route$42
});
var AdminRouteRouteChildren = {
	AdminActivityRoute,
	AdminCategoriesRoute,
	AdminFaqRoute,
	AdminHomepageRoute,
	AdminLoginRoute,
	AdminMediaRoute,
	AdminMessagesRoute,
	AdminMukhiRoute,
	AdminProductsRoute,
	AdminReviewsRoute,
	AdminSeoRoute,
	AdminSettingsRoute,
	AdminUsersRoute,
	AdminVideosRoute,
	AdminIndexRoute
};
var AdminRouteRouteWithChildren = AdminRouteRoute._addFileChildren(AdminRouteRouteChildren);
var CollectionsRouteChildren = { CollectionsSlugRoute };
var CollectionsRouteWithChildren = CollectionsRoute._addFileChildren(CollectionsRouteChildren);
var RudrakshaRouteChildren = { RudrakshaMukhiRoute };
var rootRouteChildren = {
	IndexRoute,
	AdminRouteRoute: AdminRouteRouteWithChildren,
	R403Route,
	AboutRoute,
	AuthenticityRoute,
	BraceletsRoute,
	CollectionsRoute: CollectionsRouteWithChildren,
	ContactRoute,
	FaqRoute,
	GuideRoute,
	LoginRoute,
	MalasRoute,
	OurStoryRoute,
	PremiumRudrakshaRoute,
	PrivacyRoute,
	RareRudrakshaRoute,
	ReturnsRoute,
	RobotsDottxtRoute,
	RudrakshaRoute: RudrakshaRoute._addFileChildren(RudrakshaRouteChildren),
	ShippingRoute,
	ShopRoute,
	SitemapDotxmlRoute,
	TermsRoute,
	ProductsSlugRoute,
	ApiAuthSplatRoute
};
var routeTree = Route$42._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		defaultErrorComponent: AppErrorComponent,
		defaultNotFoundComponent: NotFoundComponent
	});
}
//#endregion
export { adminSaveSeoFn as $, adminDeleteFaqFn as A, adminListProductsFn as B, Route$41 as C, Textarea as D, Label as E, adminListCategoriesFn as F, adminMarkMessageFn as G, adminListSectionsFn as H, adminListFaqsFn as I, adminSaveFaqFn as J, adminRemoveUserFn as K, adminListMediaFn as L, adminDeleteMessageFn as M, adminDeleteProductFn as N, adminAddMediaFn as O, adminListActivityFn as P, adminSaveSectionFn as Q, adminListMessagesFn as R, Route$39 as S, Input as T, adminListSeoFn as U, adminListReviewsFn as V, adminListUsersFn as W, adminSaveProductFn as X, adminSaveMukhiFn as Y, adminSaveReviewFn as Z, Route$33 as _, Route$19 as a, submitContactFn as at, Route$36 as b, Route$23 as c, Route$27 as d, adminSaveSettingsFn as et, Route$28 as f, Route$32 as g, AuthScreen as h, Route$3 as i, searchProductsFn as it, adminDeleteMediaFn as j, adminAddUserFn as k, Route$25 as l, Route$30 as m, Route$1 as n, getAdminMeFn as nt, Route$21 as o, Route$29 as p, adminSaveCategoryFn as q, Route$2 as r, getSettingsFn as rt, Route$22 as s, router_exports as t, getAdminDashboardFn as tt, Route$26 as u, Route$34 as v, Button as w, Route$37 as x, Route$35 as y, adminListMukhiFn as z };
