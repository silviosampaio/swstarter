/** @type {import('next').NextConfig} */
const nextConfig = {
  compiler: {
    styledComponents: true,
  },
  images: {
    domains: ["swapi.tech"],
  },
  experimental: {
    instrumentationHook: true,
  },
};

module.exports = nextConfig;
