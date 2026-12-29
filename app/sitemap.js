import C from "@/lib/config";
export default function sitemap() { return ["", "/events", "/archive", "/about", "/contact", "/join"].map(p => ({ url: C.siteUrl + p })); }
