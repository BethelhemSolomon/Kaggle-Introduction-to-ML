/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'i.pinimg.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'acewm-aau.org',
        pathname: '/**',
      },
    ],
    formats: ['image/avif', 'image/webp'], // only these two formats allowed
    unoptimized: false, // optional
  },
};

module.exports = nextConfig;
