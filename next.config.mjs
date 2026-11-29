import createMDX from '@next/mdx';

const pagesExport = process.env.PAGES_EXPORT === '1';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  devIndicators: { buildActivity: false, appIsrStatus: false },
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx'],
  ...(pagesExport && {
    output: 'export',
    trailingSlash: true,
    images: { unoptimized: true },
  }),
};

const withMDX = createMDX({
  extension: /\.mdx?$/,
});

export default withMDX(nextConfig);
