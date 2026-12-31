/** @type {import('next').NextConfig} */
const nextConfig = {
  // AVIF photos are smaller than WebP; browsers without AVIF still get WebP.
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    // Pages that moved or were joined with another page.
    const moved = [
      ["/destinations/shigar-valley", "/destinations/shigar"],
      ["/destinations/ghizer-valley", "/destinations/ghizer"],
      ["/blog/whats-included-on-a-discover-gilgit-trip", "/blog/whats-included-on-a-vortex-tours-trip"],
    ].map(([source, destination]) => ({ source, destination, permanent: true }));

    // Visitors no longer have accounts; old links go to the homepage.
    const accounts = ["/sign-in", "/sign-up", "/forgot-password", "/reset-password", "/account/:path*", "/auth/:path*"].map(
      (source) => ({ source, destination: "/", permanent: true })
    );

    // Temporary: the page can return once there are real guest reviews.
    const stories = { source: "/traveler-stories", destination: "/about", permanent: false };

    return [...moved, ...accounts, stories];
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
