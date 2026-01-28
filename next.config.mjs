// next.config.mjs

import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "utfs.io", // สำหรับ UploadThing
      },
    ],
  },
  experimental: {
    serverActions: true, // จำเป็นสำหรับ Next.js 13.5
  },
};

export default withNextIntl(nextConfig);