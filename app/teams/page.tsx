import { AiVisibilityRoute, buildAiVisibilityMetadata } from '@/lib/ai-visibility-route'

export function generateMetadata() {
  return buildAiVisibilityMetadata('/teams')
}

export default function TeamsPage() {
  return <AiVisibilityRoute path="/teams" />
}
