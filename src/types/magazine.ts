export type Tier = 1 | 2 | 3

/** AI 연구소별 섹션 키 (sections.openai 등) */
export type Lab = 'openai' | 'anthropic' | 'google_deepmind'

export interface Article {
  id: string
  title: string
  excerpt: string
  body?: string // 상세 본문 — 원문을 완전히 이해할 수 있는 수준의 장문 요약
  url: string
  source: string
  publisher?: string // 원 발행처 (source가 애그리게이터일 때)
  tier?: Tier // 1 = 1차 출처(공식 발표·원문), 2 = 전문 매체, 3 = 2차 보도
  hnUrl?: string // Hacker News 토론 링크
  category: string
  lab?: Lab // 특정 AI 연구소 소식이면 그 연구소 (하이라이트에 실린 기사도 연구소 섹션에서 찾아갈 수 있게)
  publishedAt: string
  readTime?: number
  imageGradient?: number // 0-7, for deterministic placeholder gradient
}

export interface QuotedTweet {
  author: string
  handle: string
  content: string
  url?: string
}

export interface Tweet {
  id: string
  author: string
  handle: string
  content: string
  thread?: string[] // 자기 답글로 이어쓰기한 내용 (순서대로)
  context?: string // 트윗 맥락 설명 — 배경 지식 없이도 이해 가능하도록
  retweetedBy?: string // 리포스트한 팔로우 계정의 핸들 (content는 원 작성자의 것)
  quoted?: QuotedTweet
  url: string
  publishedAt: string
  metrics?: {
    likes: number
    retweets: number
    replies: number
    views?: number
  }
}

export interface RedditPost {
  id: string
  title: string
  originalTitle?: string
  summary?: string // 게시물 맥락 설명 — 왜 화제인지, 어떤 토론이 오갔는지
  url: string
  subreddit: string
  score: number
  numComments?: number
  publishedAt: string
}

export interface ThreadsPost {
  id: string
  author: string
  handle: string
  content: string
  thread?: string[] // 자기 댓글로 이어쓰기한 내용 (순서대로)
  context?: string // 게시물 맥락 설명 — 배경 지식 없이도 이해 가능하도록
  url: string
  publishedAt: string
  platform: 'threads'
}

/** @deprecated community_pulse는 더 이상 생성되지 않는다. 과거 호 호환용. */
export interface CommunityPost {
  id: string
  title: string
  url: string
  recommend: number
  views: number
  publishedAt: string
}

export interface Magazine {
  date: string
  issueNumber: number
  cover: {
    mainHeadline: string
    mainExcerpt: string
    headlines: string[]
  }
  highlights: Article[]
  sections: {
    ai_ml: Article[]
    dev_tools: Article[]
    big_tech: Article[]
    /** 연구소별 섹션 — 2026-12-17 이전 호에는 없음 */
    openai?: Article[]
    anthropic?: Article[]
    google_deepmind?: Article[]
    twitter_pulse: Tweet[]
    threads_pulse?: ThreadsPost[]
    reddit_pulse: RedditPost[]
    /** @deprecated */
    community_pulse?: CommunityPost[]
    quick_bites: Article[]
  }
  podcast?: {
    url: string      // podcast 파일 경로 (예: "./podcast.mp3")
    duration: number // 초 단위 전체 길이
    transcript: string // 대본 텍스트
  }
}

export interface ArchiveEntry {
  date: string
  issueNumber: number
  mainHeadline: string
  headlines: string[]
}

export interface ArchiveIndex {
  issues: ArchiveEntry[]
}
