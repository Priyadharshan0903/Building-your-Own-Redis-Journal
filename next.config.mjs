import createMDX from '@next/mdx'

const withMDX = createMDX()
export default withMDX({
  devIndicators: false,
  outputFileTracingRoot: import.meta.dirname,
  poweredByHeader: false,
  trailingSlash: true,
  pageExtensions: ['js', 'jsx', 'mdx'],
})
