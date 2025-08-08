import type { NextConfig } from "next";

const initConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/",
        destination: "/home",
        permanent: false,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "oztrbfpzldmpjlrgbely.supabase.co",
      },
    ],
  },
};



export default initConfig;
