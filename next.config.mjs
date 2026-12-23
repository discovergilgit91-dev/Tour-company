/** @type {import('next').NextConfig} */
const nextConfig = {
  // Visitors no longer have accounts. Old links to the retired sign-in,
  // sign-up, password and account pages land on the homepage instead of a 404.
  async redirects() {
    return ["/sign-in", "/sign-up", "/forgot-password", "/reset-password", "/account", "/account/:path*"].map(
      (source) => ({ source, destination: "/", permanent: false })
    );
  },
  webpack(config) {
    // The big data modules (tour and destination details) make webpack print a
    // "Serializing big strings ... impacts deserialization performance" notice
    // about its on-disk build cache on every cold build. It is purely advisory
    // (no effect on the site or its speed), so only errors are logged here.
    config.infrastructureLogging = { ...config.infrastructureLogging, level: "error" };
    return config;
  },
};

export default nextConfig;
