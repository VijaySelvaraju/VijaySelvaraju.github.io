/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  trailingSlash: true,
  ...(process.env.PAGES_EXPORT === '1' && {
    output: 'export',
    images: { unoptimized: true },
  }),
}

export default nextConfig
