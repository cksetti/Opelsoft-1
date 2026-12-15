/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  experimental: {
    // Hostinger's build sandbox blocks the loopback connections Turbopack's
    // child-process loaders use (ECONNREFUSED 127.0.0.1 on next 16.5).
    turbopackPluginRuntimeStrategy: 'workerThreads',
  },
};

export default nextConfig;
