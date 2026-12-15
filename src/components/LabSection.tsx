import type { Magazine } from '../types/magazine'
import NewsSection from './NewsSection'
import { LABS, labHighlights } from '../utils/labs'

interface Props {
  magazine: Magazine
  lab: (typeof LABS)[number]
  onJump: (id: string) => void
}

export default function LabSection({ magazine, lab, onJump }: Props) {
  const featured = labHighlights(magazine, lab.key)
  const aside = featured.length > 0 && (
    <div>
      <p className="text-[12px] font-medium text-ink-3">주요 기사에도 실림</p>
      <ul className="mt-2 space-y-2">
        {featured.map(a => (
          <li key={a.id}>
            <button
              type="button"
              onClick={() => onJump(`hl-${a.id}`)}
              className="link-ink text-left text-[13.5px] leading-[1.5] text-ink-2"
            >
              {a.title}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
  return (
    <NewsSection
      id={lab.id}
      title={lab.label}
      subtitle={lab.subtitle}
      articles={magazine.sections[lab.key]}
      aside={aside || undefined}
      showWhenEmpty
    />
  )
}
