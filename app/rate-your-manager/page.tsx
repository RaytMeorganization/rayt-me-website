import { AiVisibilityRoute, buildAiVisibilityMetadata } from '@/lib/ai-visibility-route'

export function generateMetadata() {
  return buildAiVisibilityMetadata('/rate-your-manager')
}

export default function RateYourManagerPage() {
  return <AiVisibilityRoute path="/rate-your-manager" />
}
