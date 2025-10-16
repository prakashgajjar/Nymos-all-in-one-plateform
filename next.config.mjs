/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "50mb", // or whatever max size you want
    },
  },
};

export default nextConfig;
