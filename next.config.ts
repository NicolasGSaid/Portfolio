import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Permitir proxy do Windsurf para Server Actions
  allowedDevOrigins: [
    "127.0.0.1",
    "127.0.0.1:59984", 
    "localhost",
    "localhost:3000",
    "http://127.0.0.1:59984",
    "http://localhost:3000",
  ],
  
  // Otimizações de imagem
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.scdn.co", // Spotify album art
      },
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com", // GitHub avatars
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com", // Stock images
      },
    ],
  },
  // Headers de segurança (OWASP Best Practices)
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          // Previne clickjacking
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          // Previne MIME sniffing
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          // Controla informações de referrer
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          // Força HTTPS (HSTS)
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains; preload",
          },
          // Previne XSS
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          // Content Security Policy
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com",
              "img-src 'self' data: https: blob:",
              "connect-src 'self' https://api.resend.com https://vitals.vercel-insights.com",
              "frame-ancestors 'none'",
              "base-uri 'self'",
              "form-action 'self'",
            ].join("; "),
          },
          // Previne informações do servidor
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
          // Permissions Policy (antigo Feature-Policy)
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
