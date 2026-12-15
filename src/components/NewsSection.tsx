import type { ReactNode } from 'react'
import type { Article } from '../types/magazine'
import SectionShell from './SectionShell'
import ArticleRow from './ArticleRow'

interface Props {
  id: string
  title: string
  subtitle?: string
  articles?: Article[]
  /** 섹션 머리 아래에 붙는 보조 내용 (예: 같은 연구소의 주요 기사 바로가기) */
  aside?: ReactNode
  /** 기사가 없어도 aside가 있으면 섹션을 보여준다 */
  showWhenEmpty?: boolean
}

export default function NewsSection({ id, title, subtitle, articles = [], aside, showWhenEmpty }: Props) {
  if (articles.length === 0 && !(showWhenEmpty && aside)) return null
  return (
    <SectionShell id={id} title={title} subtitle={subtitle} count={articles.length || undefined} aside={aside}>
      {articles.length > 0 && (
        <div className="-mb-7">
          {articles.map(a => <ArticleRow key={a.id} article={a} />)}
        </div>
      )}
    </SectionShell>
  )
}
