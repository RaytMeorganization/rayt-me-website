import { AiVisibilityRoute, buildAiVisibilityMetadata } from '@/lib/ai-visibility-route'

export function generateMetadata() {
  return buildAiVisibilityMetadata('/ar/uae')
}

export default function UaePage() {
  return <AiVisibilityRoute path="/ar/uae" />
}
