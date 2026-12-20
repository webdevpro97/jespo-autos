// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   experimental: {
//     agentFeedback: true,
//   },
//   images: {
//     remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
//   },
//   // cacheComponents: true,
//   // partialPrefetching: true,
//   turbopack: {
//     rules: {
//       "*.css": {
//         loaders: ["@tailwindcss/turbopack"],
//         as: "*.css",
//       },
//     },
//   },
// };

// export default nextConfig;


import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
};


export default nextConfig;