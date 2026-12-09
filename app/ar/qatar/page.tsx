import { AiVisibilityRoute, buildAiVisibilityMetadata } from '@/lib/ai-visibility-route'

export function generateMetadata() {
  return buildAiVisibilityMetadata('/ar/qatar')
}

export default function QatarPage() {
  return <AiVisibilityRoute path="/ar/qatar" />
}
