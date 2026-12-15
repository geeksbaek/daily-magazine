import type { Article, Lab, Magazine } from '../types/magazine'

export const LABS: { key: Lab; id: string; label: string; subtitle: string }[] = [
  { key: 'openai', id: 'lab-openai', label: 'OpenAI', subtitle: 'OpenAI 소식' },
  { key: 'anthropic', id: 'lab-anthropic', label: 'Anthropic', subtitle: 'Anthropic 소식' },
  { key: 'google_deepmind', id: 'lab-google-deepmind', label: 'Google DeepMind', subtitle: 'Google DeepMind·Gemini 소식' },
]

/** 이 연구소 기사 중 주요 기사(하이라이트)에 실린 것 — 섹션에는 다시 싣지 않고 바로가기만 둔다 */
export function labHighlights(m: Magazine, lab: Lab): Article[] {
  return (m.highlights ?? []).filter(a => a.lab === lab)
}

export function labCount(m: Magazine, lab: Lab): number {
  return (m.sections[lab]?.length ?? 0) + labHighlights(m, lab).length
}
