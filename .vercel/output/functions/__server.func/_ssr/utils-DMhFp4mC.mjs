import { n as clsx } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/utils-DMhFp4mC.js
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function formatPrice(value, currency = "USD") {
	const n = typeof value === "string" ? Number(value) : value;
	if (!Number.isFinite(n)) return "";
	return new Intl.NumberFormat("en-US", {
		style: "currency",
		currency,
		maximumFractionDigits: n % 1 === 0 ? 0 : 2
	}).format(n);
}
function whatsappHref(rawNumber, text) {
	return `https://wa.me/${rawNumber.replace(/[^\d]/g, "")}?text=${encodeURIComponent(text)}`;
}
function productInquiryText(name, url) {
	return `Hello Nepbeads,\nI am interested in ${name}.\nPlease provide more details.\nProduct URL:\n${url}\nThank you.`;
}
function slugify(input) {
	return input.toLowerCase().trim().replace(/['"]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
//#endregion
export { whatsappHref as a, slugify as i, formatPrice as n, productInquiryText as r, cn as t };
