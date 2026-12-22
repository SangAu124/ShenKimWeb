import { portfolioContent, studioContent } from '@/data/portfolio'

export interface PersonaResponseCategory {
  id: string
  keywords: string[]
  response: string
}

const { skills } = portfolioContent.profileAssets

export const personaResponseCategories: PersonaResponseCategory[] = [
  {
    id: 'identity',
    keywords: ['어떤 개발자', '어떤 개발', '자기소개', '소개', '누구', '설명해줘', '강점', '잘하는', '차별점'],
    response: studioContent.about.join(' '),
  },
  {
    id: 'operations',
    keywords: ['운영 이슈', '장애', '먼저 보', '무엇부터', '모니터링', '로그', '디버깅', '원인'],
    response:
      '가능한 원인을 모두 적고, 기록으로 확인되는 것부터 하나씩 지웁니다. 조사할 서버가 맞는지도 먼저 확인합니다. open db 를 입력하면 실제 사례를 볼 수 있습니다.',
  },
  {
    id: 'ai',
    keywords: ['ai', '에이전트', '인공지능', 'llm', '모델'],
    response:
      '하면 안 되는 일은 지시문이 아니라 코드와 권한으로 막습니다. 고칠 때마다 전체 질문을 다시 재고, 되돌리기 어려운 일은 사람이 승인하게 합니다. open rag 와 open sesoft 에서 자세히 볼 수 있습니다.',
  },
  {
    id: 'decision-making',
    keywords: ['선택', '판단', '기준', '왜'],
    response: '고치기 전에 먼저 재고, 고친 뒤에 다시 잽니다. 고르지 않은 방법과 그 이유도 사례마다 적어 두었습니다.',
  },
  {
    id: 'collaboration',
    keywords: ['협업', '팀', '같이 일', '스타일', '커뮤니케이션'],
    response: '결론만이 아니라 지금 상태, 해 본 것, 아직 모르는 것을 함께 공유합니다. 틀린 판단은 틀렸다고 고쳐 적습니다.',
  },
  {
    id: 'skills',
    keywords: ['백엔드', '프론트엔드', '풀스택', '기술', '스택', '언어'],
    response: skills.map((skill) => `${skill.field}: ${skill.items}`).join('\n'),
  },
  {
    id: 'projects',
    keywords: ['프로젝트', '작업', '경험', '포트폴리오'],
    response: `최근에는 ${studioContent.works.map((work) => work.title).join(', ')} 작업을 했습니다. projects 를 입력하면 목록을 볼 수 있습니다.`,
  },
]

export const EXAMPLE_QUESTIONS = portfolioContent.knowledgeBase.seedQuestions

export const FALLBACK_RESPONSE =
  '아직 답을 준비하지 못한 질문입니다. 일하는 방식, 장애 대응, AI, 기술, 작업에 대해 물어봐 주세요.'
