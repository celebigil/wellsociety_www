/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // ESLint is not installed as a devDependency in this repo, which causes
    // `next build` to hard-fail on Vercel (CI=true). Skipping lint during
    // build keeps Vercel in sync with the local build behavior. If ESLint
    // is wired up properly later, this can be removed.
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;