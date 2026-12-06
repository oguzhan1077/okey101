import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Minimal configuration
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // next dev'in AGENTS.md (yapay zekâ araçları için talimat) dosyası üretmesini kapat
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  env: {
    // Kayıtlara yazılan uygulama sürümü (Netlify derlemede COMMIT_REF verir)
    NEXT_PUBLIC_APP_VERSION: process.env.COMMIT_REF?.slice(0, 7) || 'dev',
  },
};

export default nextConfig;
