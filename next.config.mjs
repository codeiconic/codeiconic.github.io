// Next needs inline scripts for hydration; a nonce would force every page to render per request.
const csp = [
  "default-src 'self'", `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'", "img-src 'self' data: https:", "font-src 'self'", "object-src 'none'",
  "base-uri 'self'", "form-action 'self'", "frame-ancestors 'none'"
].join("; ");

export default {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"], qualities: [65, 75], minimumCacheTTL: 31536000 },
  headers: async () => [{ source: "/:path*", headers: [
    { key: "Content-Security-Policy", value: csp },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" }
  ] }],
  redirects: async () => [["index", ""], ["calendar", "events"], ["past", "archive"], ["membership", "join"], ["about", "about"], ["contact", "contact"], ["event", "events"]]
    .map(([from, to]) => ({ source: `/${from}.html`, destination: `/${to}`, permanent: true }))
};
