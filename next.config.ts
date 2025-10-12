// import type { NextConfig } from 'next';

// const nextConfig: NextConfig = {
//   images: {
//     domains: ['pagedone.io'], // add your image host here
//   },
//   /* config options here */
// };

// export default nextConfig;
/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // 🚫 Don’t run ESLint during builds (for now)
    ignoreDuringBuilds: true,
  },
  typescript: {
    // 🚫 Don’t fail build on TS errors (for now)
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
