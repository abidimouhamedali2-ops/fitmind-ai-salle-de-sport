/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true, // Activation du minificateur SWC plus rapide
  compress: true, // Compression Gzip/Brotli activée
  images: {
    domains: [],
    formats: ['image/webp', 'image/avif'], // Formats modernes optimisés
    minimumCacheTTL: 60 * 60 * 24 * 7, // Cache images 7 jours
  },
  poweredByHeader: false, // Suppression header X-Powered-By
  generateEtags: false, // Désactivation ETags pour cache simplifié

  // Optimisation du bundle
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'], // Tree shaking optimisé
    largePageDataBytes: 128 * 1000, // 128KB limite pour pages lourdes
  },

  // Optimisation webpack
  webpack: (config, { dev, isServer }) => {
    config.externals.push({
      'utf-8-validate': 'commonjs utf-8-validate',
      'bufferutil': 'commonjs bufferutil',
    });

    // Optimisation production uniquement
    if (!dev && !isServer) {
      config.optimization.splitChunks = {
        chunks: 'all',
        cacheGroups: {
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            chunks: 'all',
            priority: 10,
          },
          common: {
            name: 'common',
            minChunks: 2,
            chunks: 'all',
            priority: 5,
          },
        },
      };
    }

    return config;
  },

  // Headers pour cache statique ET sécurité
  async headers() {
    const isProd = process.env.NODE_ENV === 'production';

    // Base security headers (safe for all environments)
    const securityHeaders = [
      {
        key: 'X-DNS-Prefetch-Control',
        value: 'on'
      },
      {
        key: 'X-Frame-Options',
        value: 'SAMEORIGIN'
      },
      {
        key: 'X-Content-Type-Options',
        value: 'nosniff'
      },
      {
        key: 'X-XSS-Protection',
        value: '1; mode=block'
      },
      {
        key: 'Referrer-Policy',
        value: 'strict-origin-when-cross-origin'
      },
      {
        key: 'Permissions-Policy',
        value: 'camera=(), microphone=(), geolocation=()'
      },
    ];

    // Production-only HTTPS headers
    if (isProd) {
      securityHeaders.push({
        key: 'Strict-Transport-Security',
        value: 'max-age=63072000; includeSubDomains; preload'
      });
    }

    // Content Security Policy
    const cspDirectives = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-eval' 'unsafe-inline' https://vercel.live",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "img-src 'self' data: https: blob:",
      "font-src 'self' data: https://fonts.gstatic.com",
      "connect-src 'self' https://*.supabase.co https://api.openai.com ws://localhost:* wss://* http://localhost:*",
      "frame-src 'self' https://www.youtube.com https://player.vimeo.com",
      "media-src 'self' blob: data:",
      "worker-src 'self' blob:",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'self'",
    ];

    // Only upgrade insecure requests in production
    if (isProd) {
      cspDirectives.push("upgrade-insecure-requests");
    }

    securityHeaders.push({
      key: 'Content-Security-Policy',
      value: cspDirectives.join('; ')
    });

    return [
      {
        source: '/_next/static/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/images/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ];
  },
};

module.exports = nextConfig;

