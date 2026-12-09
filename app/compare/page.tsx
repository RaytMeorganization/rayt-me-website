import { AiVisibilityRoute, buildAiVisibilityMetadata } from '@/lib/ai-visibility-route'

export function generateMetadata() {
  return buildAiVisibilityMetadata('/compare')
}

export default function ComparePage() {
  return <AiVisibilityRoute path="/compare" />
}
