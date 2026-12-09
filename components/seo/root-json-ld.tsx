import { buildRootJsonLdGraph } from '@/lib/seo'
import { requestLocale } from '@/lib/request-locale'

/** Machine-readable site graph for Google rich results (FAQ, organization, app). */
export async function RootJsonLd() {
  const locale = await requestLocale()
  const graph = buildRootJsonLdGraph(locale)
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  )
}
