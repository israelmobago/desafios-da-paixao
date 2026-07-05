import type { NextConfig } from "next";
import { videoFrameHosts } from "./src/lib/video";

// Host do Supabase (derivado em build time) para liberar fetch/websocket no CSP.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const supabaseHost = supabaseUrl.replace(/^https?:\/\//, "");
const supabaseConnect = supabaseHost
  ? ` https://${supabaseHost} wss://${supabaseHost}`
  : "";

// Host de ingest do Sentry (derivado do DSN em build time) — só entra no
// connect-src quando o Sentry está configurado. Regra: toda feature que puxa
// terceiro (vídeo, analytics, error-tracking) ajusta a CSP no mesmo PR.
const sentryDsn = process.env.NEXT_PUBLIC_SENTRY_DSN ?? "";
let sentryConnect = "";
try {
  if (sentryDsn) sentryConnect = ` https://${new URL(sentryDsn).host}`;
} catch {
  // DSN malformado — não quebra o build; só não estende a CSP.
}

// 'unsafe-inline'/'unsafe-eval' em script-src são necessários para o runtime do
// Next (e eval no dev). Endurecer com nonces é hardening futuro; frame-ancestors
// 'none' + X-Frame-Options já protegem contra clickjacking.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  `connect-src 'self'${supabaseConnect}${sentryConnect}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  // Embeds de vídeo (Fase 2): host de cada provider vem de `videoFrameHosts()`
  // — mesma fonte usada para montar a URL de embed, sem divergência.
  `frame-src 'self' ${videoFrameHosts().join(" ")}`,
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
