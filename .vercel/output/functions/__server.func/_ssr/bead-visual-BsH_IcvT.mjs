import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./utils-DMhFp4mC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/bead-visual-BsH_IcvT.js
var import_jsx_runtime = require_jsx_runtime();
function BeadVisual({ faces = 5, className, size = 220, label }) {
	const n = Math.max(1, Math.min(faces, 21));
	const lines = Array.from({ length: n }, (_, i) => {
		const t = n === 1 ? 0 : (i / (n - 1) - .5) * 1.35;
		return {
			x1: 50 + t * 28,
			x2: 50 + t * 18,
			i
		};
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("relative grid place-items-center", className),
		style: {
			width: size,
			height: size
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-[8%] rounded-full opacity-70 blur-2xl",
				style: { background: "radial-gradient(circle, rgba(201,162,39,0.35), transparent 70%)" }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				viewBox: "0 0 100 100",
				width: size,
				height: size,
				"aria-hidden": true,
				className: "relative drop-shadow-2xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("radialGradient", {
						id: "beadFill",
						cx: "38%",
						cy: "32%",
						r: "70%",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#6b3a16"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "45%",
								stopColor: "#4a240c"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#1a0c04"
							})
						]
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
						cx: "50",
						cy: "52",
						rx: "38",
						ry: "40",
						fill: "url(#beadFill)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
						cx: "42",
						cy: "38",
						rx: "14",
						ry: "10",
						fill: "rgba(228,228,204,0.12)"
					}),
					lines.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: `M ${l.x1} 16 Q ${l.x2} 50 ${l.x1} 86`,
						fill: "none",
						stroke: "#c9a227",
						strokeOpacity: "0.55",
						strokeWidth: "1.4"
					}, l.i)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
						cx: "50",
						cy: "52",
						rx: "38",
						ry: "40",
						fill: "none",
						stroke: "#d4af37",
						strokeOpacity: "0.35",
						strokeWidth: "0.6"
					})
				]
			}),
			label ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "absolute bottom-2 text-[10px] uppercase tracking-[0.2em] text-gold",
				children: label
			}) : null
		]
	});
}
//#endregion
export { BeadVisual as t };
