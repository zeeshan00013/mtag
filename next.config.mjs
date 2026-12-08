/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // 301s for M-Tag pages that moved to keyword-friendly slugs.
    return [
      { source: "/what-is-mtag", destination: "/what-is-m-tag", statusCode: 301 },
      { source: "/how-to-apply", destination: "/m-tag-registration", statusCode: 301 },
      { source: "/centers", destination: "/m-tag-centers", statusCode: 301 },
      // The old footer linked to /faq, which never existed.
      { source: "/faq", destination: "/e-challan-check#faq", statusCode: 301 },
    ];
  },
};

export default nextConfig;
