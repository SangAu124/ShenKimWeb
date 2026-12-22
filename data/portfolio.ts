export interface HeroContent {
  status: string
  badge: string
  headline: string
  highlight: string
  description: string
  primaryCta: {
    label: string
    href: string
  }
  secondaryCta: {
    label: string
    href: string
  }
  runtime: {
    statusLabel: string
    mode: string
    lastResolved: string
    surface: string
  }
}

export interface AboutCard {
  eyebrow: string
  title: string
  description: string
}

export interface PersonaSectionContent {
  eyebrow: string
  title: string
  description: string
  emptyState: string
  inputPlaceholder: string
  exampleQuestionsLabel: string
  terminalBoot: string[]
  quickCommandsLabel: string
}

export interface ActivityItem {
  title: string
  time: string
}

export interface CaseSnapshotContent {
  eyebrow: string
  title: string
  items: string[]
}

export interface FooterCtaContent {
  eyebrow: string
  title: string
  cta: {
    label: string
    href: string
  }
}

export const portfolioContent = {
  header: {
    brand: 'KimSangeun.exe',
    tagline: 'Problem Solver / Operator / Builder',
  },
  hero: {
    status: 'ONLINE',
    badge: 'ONLINE',
    headline: '장애를 만나면,',
    highlight: '설명이 더 쉬워집니다.',
    description: '증상보다 흐름을 먼저 확인합니다 — 문제 해결 방식을 직접 플레이해보세요.',
    primaryCta: {
      label: '문제 해결 플레이 시작',
      href: '#scenario',
    },
    secondaryCta: {
      label: 'AI 김상은에게 물어보기',
      href: '#persona',
    },
    runtime: {
      statusLabel: 'ONLINE',
      mode: 'diagnose → prioritize → act',
      lastResolved: '증상 뒤 흐름 파악',
      surface: 'product / infra / ops',
    },
  } satisfies HeroContent,
  aboutCards: [
    {
      eyebrow: 'About',
      title: '설명보다 실행 흐름이 먼저 보이는 사람',
      description:
        'KimSangeun.exe는 예쁜 포트폴리오보다 실제 상황에서 어떤 판단을 내리고 어떤 순서로 움직이는지 보여주는 페이지를 지향합니다.',
    },
    {
      eyebrow: 'Summary',
      title: 'Build · Operate · Improve',
      description:
        '문제 정의, 빠른 MVP 구현, 운영 안정화, 재발 방지까지 하나의 흐름으로 연결하는 방식을 기본 태도로 삼습니다.',
    },
  ] satisfies AboutCard[],
  caseSnapshots: {
    eyebrow: 'Case Snapshot',
    title: '최근 다뤄온 문제와 방식',
    items: [
      '개인 도메인과 서비스 배포 구조 설계 및 운영',
      '실행 누락 문제를 다루는 서비스 아이데이션과 MVP 설계',
      '문제 해결 과정을 체험형 랜딩 구조로 재해석',
    ],
  } satisfies CaseSnapshotContent,
  persona: {
    eyebrow: 'AI Persona Terminal',
    title: '김상은 AI 터미널',
    description: '명령어로 섹션을 이동하고, 자연어로 질문하면서 포트폴리오를 탐색하세요.',
    emptyState: '터미널이 준비되었습니다. help 를 입력하거나 아래 명령어를 눌러 시작하세요.',
    inputPlaceholder: 'help, goto projects, open shenkim-com, ask 어떤 개발자인가요?',
    exampleQuestionsLabel: '// example prompts',
    quickCommandsLabel: '// quick commands',
    terminalBoot: [
      '[boot] KimSangeun.exe terminal initialized.',
      '[boot] portfolio knowledge base mounted.',
      '[hint] type "help" to inspect available commands.',
      '[hint] natural language questions are also supported.',
    ],
  } satisfies PersonaSectionContent,
  footerCta: {
    eyebrow: 'Footer CTA',
    title: '문제를 설명하는 대신, 해결 흐름을 보여주는 랜딩페이지',
    cta: {
      label: '시나리오 다시 보기',
      href: '#scenario',
    },
  } satisfies FooterCtaContent,
  workspace: {
    shellName: 'KimSangeun.exe Workspace',
    modelLabel: 'Persona Engine · static knowledge mode',
    runtimeLabel: 'Next.js 15 · terminal shell · portfolio context',
    statusLine: 'online · low latency · command + natural language',
    recentActivity: [
      { title: 'landing content refactored into reusable portfolio data', time: 'just now' },
      { title: 'persona terminal upgraded with command parsing', time: 'recently' },
      { title: 'AI portfolio shell layout introduced', time: 'recently' },
    ],
  },
  profileAssets: {
    resumeSummary: [
      'Problem Solver / Operator / Builder',
      '백엔드, 인프라, 운영을 하나의 흐름으로 보는 개발자',
      'MVP 구현부터 안정화와 재발 방지까지 연결하는 실행 중심 성향',
    ],
    profileNarrative: {
      intro:
        '저는 예쁜 결과물 자체보다, 어떤 문제를 어떤 순서로 진단하고 해결하는지가 더 중요하다고 봅니다. 그래서 이 포트폴리오도 결과보다 실행 흐름을 보여주는 구조로 만들고 있습니다.',
      workingStyle:
        '제품 기획, MVP 구현, 운영 안정화, 재발 방지를 하나의 시스템으로 연결해서 보는 편입니다. 특히 운영 이슈에서는 최근 변경점과 실제 로그를 먼저 확인해 원인을 좁혀갑니다.',
      currentFocus:
        '지금은 AI 인터페이스와 포트폴리오를 결합해서, 방문자가 저를 읽는 대신 직접 질문하고 탐색할 수 있는 경험을 만드는 데 집중하고 있습니다.',
    },
    contact: {
      email: 'dev.sangau20@gmail.com',
      website: 'https://shenkim.com',
      note: '협업, 제품 실험, 운영 자동화, AI 포트폴리오 구축 관련 대화를 환영합니다.',
    },
    projects: [
      {
        slug: 'shenkim-com',
        title: 'shenkim.com',
        summary: 'AI 포트폴리오 셸과 체험형 랜딩 구조를 실험하는 개인 사이트',
        problem: '정적인 포트폴리오 페이지는 사람을 충분히 설명하지 못하고, 방문자가 능동적으로 탐색할 여지가 적었습니다.',
        approach: '랜딩페이지를 AI 셸처럼 재구성하고, 터미널 인터페이스를 통해 사람과 작업 방식을 직접 탐색하는 구조를 설계했습니다.',
        outcome: '홈을 AI 터미널 허브로 만들고, about / projects 라우팅 및 명령어 기반 탐색 흐름까지 연결했습니다.',
        tags: ['nextjs', 'portfolio', 'ux', 'ai-shell'],
      },
      {
        slug: 'deployment-ops',
        title: 'Deployment & Ops',
        summary: '개인 도메인, 배포 구조, 운영 흐름을 직접 설계하고 유지보수한 작업들',
        problem: '서비스를 만들고 나서도 배포 구조, 환경 설정, 라우팅, 운영 안정화까지 한 번에 풀어야 했습니다.',
        approach: 'Cloudflare, 정적 배포, 버전 설정, 라우팅 이슈 등을 실제 운영 관점에서 확인하고 수정하는 방식으로 접근했습니다.',
        outcome: '배포 구조와 운영 흐름을 직접 다듬으면서, 서비스 변경이 실제 사용자 경험에 어떻게 반영되는지 빠르게 검증할 수 있게 했습니다.',
        tags: ['cloudflare', 'deploy', 'ops', 'infra'],
      },
      {
        slug: 'execution-mvp',
        title: 'Execution MVP',
        summary: '실행 누락 문제를 다루는 서비스 아이데이션과 MVP 설계 실험',
        problem: '사람들이 실행력 부족이 아니라 실행 흐름 설계 부족 때문에 멈추는 경우가 많다는 문제를 다루고 싶었습니다.',
        approach: '실행 누락을 줄이는 제품 가설을 세우고, 작은 흐름과 UX 단위로 MVP를 설계하는 방식으로 접근했습니다.',
        outcome: '문제 정의 → 행동 유도 → 반복 개선이라는 제품 사고 흐름을 더 분명하게 가져가는 기반 실험이 되었습니다.',
        tags: ['product', 'mvp', 'service-design'],
      },
    ],
  },
  knowledgeBase: {
    identity: {
      name: '김상은',
      handle: 'KimSangeun.exe',
      summary:
        '증상보다 흐름을 먼저 보고, 제품·인프라·운영을 하나의 연속된 시스템으로 다루는 개발자입니다.',
      detail:
        '에러 메시지 자체보다 어디서 왜 흐름이 끊겼는지를 먼저 찾고, 문제 정의부터 운영 안정화와 재발 방지까지 하나의 흐름으로 보는 개발자입니다.',
    },
    strengths: [
      '운영 이슈를 변경점과 타임라인 중심으로 좁혀가는 문제 해결 방식',
      'MVP 구현 이후 안정화와 재발 방지까지 연결하는 실행 중심 사고',
      '백엔드, 인프라, 서비스 운영 레이어를 함께 보는 시스템 관점',
    ],
    technicalFocus: [
      '백엔드 성향이 강하고 데이터 흐름, 서비스 구조, 인프라 레이어를 함께 보는 편',
      '로그와 변경 이력을 증거로 삼아 장애 원인을 추적하는 디버깅 방식',
      '프론트엔드는 필요 기능 중심으로 접근하되 데이터 구조와 인터페이스를 먼저 설계',
    ],
    collaborationStyle: [
      '결론만이 아니라 현재 상태, 시도한 것, 아직 모르는 것을 함께 공유',
      '운영 이슈일수록 맥락을 명확히 전달해서 다음 판단이 이어지게 만드는 편',
    ],
    operatingPrinciples: [
      '빠른 재시작보다 원인 파악과 재발 방지를 우선',
      '운영 이슈에서는 최근 배포·설정 변경·트래픽 변화 같은 변경점을 먼저 확인',
      '에러 로그만이 아니라 에러 직전 맥락 로그를 더 중요하게 봄',
    ],
    projectSnapshots: [
      '개인 도메인과 서비스 배포 구조를 직접 설계하고 운영',
      '실행 누락 문제를 다루는 서비스 아이데이션과 MVP 설계',
      '문제 해결 과정을 체험형 랜딩 구조로 재해석하는 포트폴리오 실험',
    ],
    seedQuestions: [
      '어떤 개발자인가요?',
      '왜 저 선택이 더 낫나요?',
      '운영 이슈를 볼 때 가장 먼저 보는 건?',
      '협업 스타일은 어떤가요?',
      '백엔드 성향이 강한가요?',
      '최근 어떤 프로젝트를 했나요?',
    ],
  },
} as const

export interface Work {
  slug: string
  title: string
  theme: string
  span: 'wide' | 'half' | 'third'
  summary: string
  meta: string
  lead: string
  metrics: { value: string; label: string }[]
  story: { title: string; body: string }[]
  evidence:
    | { kind: 'meter'; title: string; rows: { label: string; percent: number }[] }
    | { kind: 'steps'; title: string; rows: { label: string; note: string; state?: 'hit' | 'out' }[] }
  stack: string
}

export interface StudioContent {
  headline: string
  works: Work[]
  index: { year: string; title: string; field: string; org: string; slug?: string }[]
  about: string[]
  career: { org: string; role: string; period: string }[]
  contact: { title: string; github: string }
}

// 홈(/)과 사례(/work/[slug])의 콘텐츠
export const studioContent: StudioContent = {
  headline: '김상은은 운영 중인 시스템의 문제를 찾아 고치고, AI 에이전트와 앱을 만듭니다.',
  works: [
    {
      slug: 'rag',
      title: '사내 AI 비서',
      theme: 'c-rag',
      span: 'wide',
      summary: '1,112쪽 규정에서 근거를 찾아 답합니다. 정답률을 12%에서 95%로 올렸습니다.',
      meta: 'Hodi, 2026',
      lead: '외부로 데이터를 보낼 수 없는 환경에서, 회사 GPU 서버의 로컬 모델만으로 만들었습니다.',
      metrics: [
        { value: '12% → 95%', label: '규정 질문 정답률, 41문항' },
        { value: '28% → 94%', label: '실제 사용자 질문 정답률, 36건' },
        { value: '97%', label: '정답 조문이 상위 5개 안에 든 비율' },
      ],
      story: [
        { title: '문제', body: '준비한 질문에는 91.7%를 맞혔지만 실제 사용자 질문에는 28%만 맞혔습니다.' },
        { title: '접근', body: '검색과 답변을 따로 쟀습니다. 키워드 검색과 의미 검색을 합치고, 조문 단위로 문서를 다시 나눴습니다. 지시문으로 막히지 않는 SQL 오류와 지어낸 근거는 코드로 막았습니다.' },
        { title: '한계', body: '개선에 쓴 질문으로 다시 잰 점수라 실제보다 높을 수 있습니다. 자동 채점은 100%였지만 직접 대조해 94%로 고쳐 적었습니다.' },
      ],
      evidence: {
        kind: 'meter',
        title: '정답 조문이 상위 5개 안에 든 비율',
        rows: [
          { label: '키워드 검색', percent: 78 },
          { label: '의미 검색', percent: 95 },
          { label: '두 검색을 합침', percent: 97 },
        ],
      },
      stack: 'Python, Ollama, Qwen3 30B, bge-m3, Docker',
    },
    {
      slug: 'db',
      title: '운영 DB 장애 추적',
      theme: 'c-db',
      span: 'half',
      summary: '가설 다섯 개 중 네 개를 지우고, 석 달간 반복된 장애의 원인을 확정했습니다.',
      meta: 'Hodi, 2026',
      lead: '“미확인”으로 끝났던 장애를 이어받아, 가설을 하나씩 지우며 원인을 확정했습니다.',
      metrics: [
        { value: '4개', label: '기각한 가설' },
        { value: '58GB', label: '한도를 넘긴 메모리 약정' },
        { value: '6분', label: '조사한 날의 DB 정지 시간' },
      ],
      story: [
        { title: '문제', body: '석 달 동안 같은 장애가 네 번 재발했지만 원인은 추정에 머물러 있었습니다.' },
        { title: '접근', body: '커넥션 누수, 로그 공간, 세션 한도, DB 메모리 설정을 차례로 확인해 기각했습니다. 진단 기능이 없는 에디션이라 DB 안의 경고 로그를 SQL로 직접 조회했습니다.' },
        { title: '결과', body: '개발용 컨테이너를 다른 서버로 옮겨 메모리를 나눴습니다. 장애를 일으킨 직접적인 계기는 강한 정황까지만 확인했습니다.' },
      ],
      evidence: {
        kind: 'steps',
        title: '지운 가설과 남은 원인',
        rows: [
          { label: '커넥션 누수', note: '장애 직전까지 연결 수 정상', state: 'out' },
          { label: '로그 저장 공간', note: '해당 로그를 쓰지 않는 설정', state: 'out' },
          { label: '세션 한도', note: '2,560개 중 121개 사용', state: 'out' },
          { label: 'DB 메모리 설정', note: '125GB 중 39GB 사용', state: 'out' },
          { label: '서버 메모리 과약정', note: '한도 141GB에 199GB 약정', state: 'hit' },
        ],
      },
      stack: 'Oracle 12.2, Linux, Docker, JVM',
    },
    {
      slug: 'cost',
      title: '점검 에이전트 비용',
      theme: 'c-cost',
      span: 'half',
      summary: '대화할수록 불어나던 토큰을 잡아 같은 질문의 비용을 79% 줄였습니다.',
      meta: 'Hodi, 2026',
      lead: '서버 점검 에이전트의 비용이 왜 늘어나는지 원인 여덟 가지를 추적했습니다.',
      metrics: [
        { value: '$0.21 → $0.044', label: '같은 질문 2개의 비용' },
        { value: '−73.5%', label: '같은 질문 2개의 총 토큰' },
        { value: '11 → 2회', label: '도구 호출' },
      ],
      story: [
        { title: '문제', body: '대화가 이어질수록 호출마다 입력 토큰이 332에서 1,501까지 늘었습니다.' },
        { title: '접근', body: '처음에는 도구 결과가 큰 탓이라고 봤습니다. 줄여도 계속 늘어나 가설을 고쳤고, 대화 기록이 캐시되지 않아 매번 다시 과금되는 것을 찾았습니다.' },
        { title: '결과', body: '캐시 지점을 추가한 뒤 새로 과금되는 입력은 호출마다 1~3토큰에 머물렀습니다. 비용은 토큰 수로 계산한 값입니다.' },
      ],
      evidence: {
        kind: 'steps',
        title: '가설을 고쳐 간 순서',
        rows: [
          { label: '도구 결과가 너무 크다', note: '결과를 압축해 최대 입력을 9,733에서 1,501토큰으로 줄임' },
          { label: '그래도 대화마다 늘어난다', note: '첫 가설만으로는 설명되지 않음을 확인' },
          { label: '대화 기록이 캐시되지 않는다', note: '캐시 지점을 추가하자 증가가 멈춤', state: 'hit' },
        ],
      },
      stack: 'Python, Claude API, Oracle, SSH',
    },
    {
      slug: 'sesoft',
      title: '상은소프트',
      theme: 'c-ses',
      span: 'wide',
      summary: '위험한 일은 멈추고 iPhone으로 허락을 구하는 개인 AI 에이전트입니다.',
      meta: '개인 프로젝트, 2026',
      lead: 'Mac mini에서 돌아가는 개인 AI 에이전트입니다. 런타임, 서버, iOS 앱을 모두 직접 만들고 있습니다.',
      metrics: [
        { value: '4단계', label: '도구 권한 등급' },
        { value: '2번', label: '실행 전 권한 검사' },
        { value: '0.72 → 0.88', label: '노트 검색 순위 점수(MRR)' },
      ],
      story: [
        { title: '문제', body: 'AI는 같은 부탁에도 다르게 움직입니다. 되돌리기 어려운 일을 그대로 맡길 수는 없습니다.' },
        { title: '접근', body: '모든 도구에 권한 등급을 붙였습니다. 읽기는 바로 실행하고, 코드 푸시는 iPhone에서 변경 내용을 보고 Face ID로 승인하며, 관리자 권한은 실행하지 않습니다.' },
        { title: '지금', body: '채팅, 승인, 활동 화면은 iPhone에서 쓰고 있습니다. 푸시 알림과 화면 제어는 만드는 중입니다.' },
      ],
      evidence: {
        kind: 'steps',
        title: '작업에 따라 달라지는 권한',
        rows: [
          { label: '메모리 사용량 조회', note: '바로 실행' },
          { label: '파일 편집', note: '정해진 작업 공간 안에서 실행' },
          { label: '코드 푸시', note: 'iPhone에서 승인한 뒤 실행', state: 'hit' },
          { label: '관리자 권한 실행', note: '실행하지 않음', state: 'out' },
        ],
      },
      stack: 'Python, FastAPI, SQLite, SwiftUI',
    },
    {
      slug: 'late',
      title: 'Late',
      theme: 'c-late',
      span: 'third',
      summary: '도착할 시각을 넣으면 타야 할 열차까지 거꾸로 계산합니다.',
      meta: '개인 프로젝트, 2026',
      lead: '“몇 분 걸리나”가 아니라 “몇 시에 나가야 하나”에 답하는 길찾기 앱입니다.',
      metrics: [
        { value: '11개 중 11개', label: '시간표로 계산한 지하철 경로' },
        { value: '평균 4분', label: '더 늦게 나가도 되는 시간' },
        { value: '0개', label: '외부 라이브러리' },
      ],
      story: [
        { title: '문제', body: '길찾기 앱은 지금 출발하면 언제 도착하는지를 알려 줍니다. 약속이 있을 때 필요한 답은 그 반대입니다.' },
        { title: '접근', body: '도착 시각에서 출발해 경로를 거꾸로 따라갑니다. 지하철 구간은 실제 시간표에서 탈 수 있는 마지막 열차를 고르고, 시간표가 없으면 여유 시간을 더한 계산으로 바꿉니다.' },
        { title: '지금', body: '지하철 계산까지 끝냈고 버스 실시간 정보와 출시 준비가 남아 있습니다.' },
      ],
      evidence: {
        kind: 'steps',
        title: '09:00 도착을 거꾸로 계산하는 예시',
        rows: [
          { label: '08:55', note: '5분 일찍 도착하도록 여유를 둡니다' },
          { label: '08:48', note: '역에서 걷는 5분과 환승 여유 2분을 뺍니다' },
          { label: '08:29', note: '18분 걸리는 구간에서 탈 수 있는 마지막 열차를 고릅니다' },
          { label: '08:19', note: '환승 여유 2분과 역까지 걷는 8분을 뺀 출발 시각입니다', state: 'hit' },
        ],
      },
      stack: 'Swift, SwiftUI, SwiftData',
    },
    {
      slug: 'gabbun',
      title: '가뿐',
      theme: 'c-gab',
      span: 'third',
      summary: 'Apple Watch로 깨어나기 좋은 순간을 찾는 알람입니다.',
      meta: '개인 프로젝트, 2026',
      lead: '정한 시각은 반드시 지키고, 가능하면 그 전에 편하게 깨웁니다.',
      metrics: [
        { value: '30초', label: '점수를 다시 재는 간격' },
        { value: '3번 중 2번', label: '기준을 넘어야 울리는 조건' },
        { value: '07:00', label: '늦어도 반드시 울리는 시각(예시)' },
      ],
      story: [
        { title: '문제', body: '깊이 잠든 순간에 울리는 알람은 하루를 무겁게 만듭니다.' },
        { title: '접근', body: '움직임 65%, 심박 35%로 점수를 매깁니다. 한 번 튄 값에 울리지 않도록 최근 세 번 중 두 번이 기준을 넘어야 합니다. 목표 시각이 되면 점수와 관계없이 울립니다.' },
        { title: '지금', body: '핵심 흐름은 구현했고, 가중치는 실제 수면 데이터로 맞추기 전의 추정값입니다. 표지 그래프는 이 규칙으로 그린 예시입니다.' },
      ],
      evidence: {
        kind: 'steps',
        title: '알람이 울리는 두 가지 경우',
        rows: [
          { label: '편한 순간', note: '최근 세 번의 점수 중 두 번이 0.72 이상', state: 'hit' },
          { label: '정한 시각', note: '점수와 관계없이 반드시 울림' },
        ],
      },
      stack: 'Swift, SwiftUI, TCA, HealthKit, watchOS',
    },
    {
      slug: 'queens',
      title: 'Queens',
      theme: 'c-que',
      span: 'third',
      summary: '풀 수 있는 판만 골라 내는 색 구역 퍼즐입니다.',
      meta: '개인 프로젝트, 2026',
      lead: '행, 열, 색 구역마다 말을 하나씩 놓는 iOS 퍼즐입니다.',
      metrics: [
        { value: '최대 24번', label: '판을 다시 만드는 횟수' },
        { value: '6개', label: '핵심 규칙 테스트' },
        { value: '0개', label: '외부 라이브러리' },
      ],
      story: [
        { title: '문제', body: '무작위로 나눈 판에는 답이 없을 수 있습니다.' },
        { title: '접근', body: '색 구역을 만들 때마다 직접 짠 풀이 알고리즘으로 답이 있는지 확인합니다. 답이 없으면 버리고 다시 만들고, 끝내 실패하면 답이 보장된 판을 씁니다.' },
        { title: '표지', body: '표지의 판도 같은 규칙으로 만들었습니다. 점이 놓인 자리가 답입니다.' },
      ],
      evidence: {
        kind: 'steps',
        title: '판 하나가 나오기까지',
        rows: [
          { label: '나누기', note: '판을 이어진 색 구역으로 나눕니다' },
          { label: '풀어 보기', note: '답이 하나라도 있는지 확인합니다' },
          { label: '고르기', note: '답이 있는 판만 보여 줍니다', state: 'hit' },
        ],
      },
      stack: 'Swift, SwiftUI',
    },
  ],
  index: [
    { year: '2026', title: '사내 AI 비서', field: '로컬 LLM, 검색, 정확도 평가', org: 'Hodi', slug: 'rag' },
    { year: '2026', title: '운영 DB 장애 추적', field: 'Oracle, Linux, 원인 분석', org: 'Hodi', slug: 'db' },
    { year: '2026', title: '점검 에이전트', field: 'Claude API, 토큰 비용', org: 'Hodi', slug: 'cost' },
    { year: '2026', title: '결재 알림 메신저 이관', field: 'Kotlin, Spring WebFlux', org: 'Hodi' },
    { year: '2026', title: '태양광 발전 예측 화면', field: 'Spring, React, Oracle', org: 'Hodi' },
    { year: '2026', title: '전력 수급 데이터 수집', field: 'Airflow, Python', org: 'Hodi' },
    { year: '2026', title: '사내 ERP', field: 'Kotlin, Vue, GraphQL', org: 'Hodi' },
    { year: '2026', title: '상은소프트', field: 'AI 에이전트, iOS', org: '개인', slug: 'sesoft' },
    { year: '2026', title: 'Late', field: 'iOS', org: '개인', slug: 'late' },
    { year: '2026', title: '가뿐', field: 'iOS, watchOS', org: '개인', slug: 'gabbun' },
    { year: '2026', title: 'Queens', field: 'iOS', org: '개인', slug: 'queens' },
    { year: '2026', title: 'OpsAuto', field: 'Go, Kotlin, Docker 이상 탐지', org: '개인' },
    { year: '2025', title: '뉴로차지', field: '전기차 충전 앱, iOS, Android', org: 'Moderntec' },
    { year: '2025', title: '충전기 관리자 앱', field: 'Flutter', org: 'Moderntec' },
    { year: '2025', title: '충전기 장애 대시보드', field: '웹 관제', org: 'Moderntec' },
    { year: '2024', title: '모던보이', field: '전기차 충전 앱, UIKit에서 SwiftUI로 전환', org: 'Moderntec' },
    { year: '2024', title: '로봇 충전소 구축', field: '현장 설치, 비전 프로그램', org: 'Moderntec' },
  ],
  about: [
    'iOS 앱으로 개발을 시작해 전기차 충전 서비스를 만들었고, 지금은 에너지 분야의 백엔드와 사내 AI를 맡고 있습니다. 화면부터 서버, 운영 중인 장비까지 직접 다뤄 왔습니다.',
    '고치기 전에 먼저 재고, 고친 뒤에 다시 잽니다. 틀린 추정과 남은 한계도 함께 적습니다.',
  ],
  career: [
    { org: 'Hodi', role: '백엔드, 사내 AI', period: '2026.02 ~ 현재' },
    { org: 'Moderntec', role: '전기차 충전 앱', period: '2024.02 ~ 2026.01' },
    { org: 'Ceeya', role: 'iOS 인턴, 실리콘밸리', period: '2023.07 ~ 2023.09' },
    { org: 'B1ND', role: 'iOS 개발, 팀장', period: '2021 ~ 2023' },
  ],
  contact: {
    title: '함께 풀 문제가 있다면 편하게 연락 주세요.',
    github: 'https://github.com/SangAu124',
  },
}
