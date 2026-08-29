import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { E as Label, L as adminListMediaFn, O as adminAddMediaFn, T as Input, j as adminDeleteMediaFn, w as Button } from "./router-U-4iN2lc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/media-DUqNXnFD.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	const [rows, setRows] = (0, import_react.useState)([]);
	const [url, setUrl] = (0, import_react.useState)("");
	const [kind, setKind] = (0, import_react.useState)("image");
	const [progress, setProgress] = (0, import_react.useState)(null);
	async function reload() {
		setRows(await adminListMediaFn());
	}
	(0, import_react.useEffect)(() => {
		reload();
	}, []);
	async function addUrl() {
		const res = await adminAddMediaFn({ data: {
			url,
			kind,
			filename: url.split("/").pop()
		} });
		if (!res.ok) {
			toast.error(res.error);
			return;
		}
		toast.success("Media added");
		setUrl("");
		await reload();
	}
	async function onFile(file) {
		if (![
			"image/jpeg",
			"image/png",
			"image/webp",
			"image/avif",
			"video/mp4",
			"video/webm"
		].includes(file.type)) {
			toast.error("Use JPG, PNG, WEBP, AVIF, MP4 or WEBM");
			return;
		}
		if (file.size > 15e5 && file.type.startsWith("image/")) {
			toast.error("Image too large for inline storage. Host it and paste the URL.");
			return;
		}
		if (file.type.startsWith("video/")) {
			toast.error("Videos must be added as a URL (cloud storage).");
			return;
		}
		setProgress("Reading file…");
		const dataUrl = await new Promise((resolve, reject) => {
			const r = new FileReader();
			r.onload = () => resolve(String(r.result));
			r.onerror = () => reject(/* @__PURE__ */ new Error("read failed"));
			r.readAsDataURL(file);
		});
		const res = await adminAddMediaFn({ data: {
			url: dataUrl,
			kind: "image",
			filename: file.name,
			mime_type: file.type,
			size_bytes: file.size
		} });
		setProgress(null);
		if (!res.ok) {
			toast.error(res.error);
			return;
		}
		toast.success("Uploaded");
		await reload();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-4xl",
			children: "Media library"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm text-sand",
			children: "Paste a cloud URL, or upload a small image. Videos use URL only so the public site stays fast."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 flex flex-wrap gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					className: "max-w-md",
					placeholder: "https://… or /images/…",
					value: url,
					onChange: (e) => setUrl(e.target.value)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					className: "h-11 rounded-md border border-outline bg-surface px-3 text-sm",
					value: kind,
					onChange: (e) => setKind(e.target.value),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "image",
						children: "Image"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "video",
						children: "Video"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => void addUrl(),
					children: "Add URL"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Upload image" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "file",
					accept: "image/jpeg,image/png,image/webp,image/avif",
					onChange: (e) => {
						const f = e.target.files?.[0];
						if (f) onFile(f);
					}
				}),
				progress ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-gold",
					children: progress
				}) : null
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
			children: rows.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
				className: "rounded-xl border border-cream/10 bg-surface p-2",
				children: [
					m.kind === "video" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
						src: m.url,
						className: "aspect-video w-full rounded-md object-cover",
						muted: true
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: m.url,
						alt: m.alt || m.filename || "",
						className: "aspect-square w-full rounded-md object-cover"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
						className: "mt-2 truncate text-xs text-muted",
						children: m.filename || m.url.slice(0, 40)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 flex gap-2 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "text-gold",
							onClick: () => {
								navigator.clipboard.writeText(m.url);
								toast.success("URL copied");
							},
							children: "Copy URL"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "text-sand",
							onClick: async () => {
								if (!confirm("Delete this file record?")) return;
								await adminDeleteMediaFn({ data: { id: m.id } });
								await reload();
							},
							children: "Delete"
						})]
					})
				]
			}, m.id))
		})
	] });
}
//#endregion
export { Page as component };
