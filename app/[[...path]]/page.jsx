import { notFound } from 'next/navigation'
import { pages } from '../../content/index.mjs'

export const dynamicParams = false

export function generateStaticParams() {
  return pages.map((entry) => ({ path: entry.href.split('/').filter(Boolean) }))
}

async function resolveEntry(params) {
  const { path = [] } = await params
  const entry = pages.find(
    (item) => item.href === (path.length ? '/' + path.join('/') + '/' : '/'),
  )
  if (!entry) notFound()
  return entry
}

export async function generateMetadata({ params }) {
  const { title, description } = await resolveEntry(params)
  return { title, description }
}

export default async function Page({ params }) {
  const { slug } = await resolveEntry(params)
  const { default: Content } = await import(`../../content/${slug}.mdx`)
  return <Content />
}
