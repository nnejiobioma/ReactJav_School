const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://jfhmqodrjnsabpyxbgnn.supabase.co';
const FIREBASE_AUTH_DOMAIN = process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || 'reactjav-6531c.firebaseapp.com';
const isDev = process.env.NODE_ENV !== 'production';

// Content Security Policy: which outside sites the browser may load code,
// data and frames from.
// - 'unsafe-inline' scripts: Next.js and the theme script use inline scripts.
// - 'unsafe-eval': the in-browser code runner runs student JavaScript with
//   new Function and runs Python (Pyodide) as WebAssembly.
// - cdn.jsdelivr.net: Pyodide and its packages.
// - apis.google.com, the Firebase auth domain, *.googleapis.com: Google and
//   GitHub sign-in.
// Images and videos may come from any https site (course thumbnails, avatars,
// lesson videos); scripts, connections and frames may not.
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.jsdelivr.net https://apis.google.com https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "media-src 'self' blob: https:",
  "font-src 'self' data:",
  [
    "connect-src 'self'",
    SUPABASE_URL,
    SUPABASE_URL.replace(/^https:/, 'wss:'),
    'https://*.googleapis.com',
    'https://apis.google.com',
    'https://cdn.jsdelivr.net',
    // Google Analytics, loaded only after cookie consent.
    'https://www.googletagmanager.com',
    'https://*.google-analytics.com',
    'https://*.analytics.google.com',
    ...(isDev ? ['ws:'] : []),
  ].join(' '),
  `frame-src 'self' https://${FIREBASE_AUTH_DOMAIN} https://apis.google.com`,
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  ...(isDev ? [] : ['upgrade-insecure-requests']),
].join('; ');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://jfhmqodrjnsabpyxbgnn.supabase.co',
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpmaG1xb2Ryam5zYWJweXhiZ25uIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODk5MDExMzQsImV4cCI6MjEwNTQ3NzEzNH0.ovZdP0xuywAWJUwg2Yx9ilRXhLwCYe8uTw4MSXaUjB0',
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: '*.supabase.co',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Content-Security-Policy',
            value: contentSecurityPolicy,
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
