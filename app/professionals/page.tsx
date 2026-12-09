import { AiVisibilityRoute, buildAiVisibilityMetadata } from '@/lib/ai-visibility-route'

export function generateMetadata() {
  return buildAiVisibilityMetadata('/professionals')
}

export default function ProfessionalsPage() {
  return <AiVisibilityRoute path="/professionals" />
}
