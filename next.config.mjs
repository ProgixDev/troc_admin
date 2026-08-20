/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  /**
   * A production build normally writes to the same `.next` a running `next dev`
   * is serving from, which swaps the build ID under the open browser tab and
   * turns every route white until the dev server is restarted. Setting
   * NEXT_DIST_DIR sends the build somewhere else so both can coexist.
   */
  distDir: process.env.NEXT_DIST_DIR || ".next",
};

export default nextConfig;
