import createMDX from '@next/mdx'

const withMDX = createMDX()
const pagesBasePath = process.env.PAGES_BASE_PATH

export default withMDX({
  // Keep the local Next.js server at / and export only for GitHub Pages.
  ...(pagesBasePath && { output: 'export', basePath: pagesBasePath }),
  devIndicators: false,
  outputFileTracingRoot: import.meta.dirname,
  poweredByHeader: false,
  trailingSlash: true,
  pageExtensions: ['js', 'jsx', 'mdx'],
})
