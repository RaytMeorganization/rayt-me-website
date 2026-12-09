import { AiVisibilityRoute, buildAiVisibilityMetadata } from '@/lib/ai-visibility-route'

export function generateMetadata() {
  return buildAiVisibilityMetadata('/ar/saudi-arabia')
}

export default function SaudiArabiaPage() {
  return <AiVisibilityRoute path="/ar/saudi-arabia" />
}
