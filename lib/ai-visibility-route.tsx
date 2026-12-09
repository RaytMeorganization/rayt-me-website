import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { AiVisibilityArticle } from '@/components/product/ai-visibility-page'
import { aiVisibilityPageByPath } from '@/lib/ai-visibility-pages'
import { buildPublicPageMetadata } from '@/lib/seo'

/** Metadata helper that keeps absolute titles from the brief. */
export function buildAiVisibilityMetadata(path: `/${string}`): Metadata {
  const page = aiVisibilityPageByPath(path)
  if (!page) return { title: 'RaytME' }
  const base = buildPublicPageMetadata({
    title: page.title,
    description: page.description,
    path: page.path,
    locale: page.locale,
  })
  return {
    ...base,
    title: { absolute: page.title },
  }
}

export function AiVisibilityRoute({ path }: { path: `/${string}` }) {
  const page = aiVisibilityPageByPath(path)
  if (!page) notFound()
  return <AiVisibilityArticle page={page} />
}
