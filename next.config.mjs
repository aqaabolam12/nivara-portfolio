/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // اجازه نمایش تصاویر از هر منبعی (URL آزاد + thumbnail یوتیوب)
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
};

export default nextConfig;
