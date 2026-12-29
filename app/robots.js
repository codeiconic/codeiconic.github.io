import C from "@/lib/config";
export default function robots() { return { rules: { userAgent: "*", allow: "/" }, sitemap: `${C.siteUrl}/sitemap.xml` }; }
