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
    inputPlaceholder: 'help, goto projects, open rag, ask 어떤 개발자인가요?',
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
    contact: {
      email: 'dev.sangau20@gmail.com',
      website: 'https://shenkim.com',
      note: '협업, 제품 실험, 운영 자동화, AI 포트폴리오 구축 관련 대화를 환영합니다.',
    },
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

export type Evidence =
  | { kind: 'meter'; title: string; rows: { label: string; percent: number }[] }
  | { kind: 'steps'; title: string; rows: { label: string; note: string; state?: 'hit' | 'out' }[] }

export interface Work {
  slug: string
  title: string
  theme: string
  span: 'wide' | 'half' | 'third'
  summary: string
  meta: string
  lead: string
  facts: { label: string; value: string }[]
  metrics: { value: string; label: string }[]
  background: string[]
  evidence: Evidence[]
  trials: { title: string; happened: string; changed: string }[]
  decisions: { chosen: string; reason: string; others?: { name: string; why: string }[] }[]
  results?: { columns: [string, string]; rows: { label: string; before: string; after: string }[] }
  lessons: string[]
  stack: string
}

export interface StudioContent {
  headline: string
  intro: string
  works: Work[]
  index: { year: string; title: string; field: string; org: string; slug?: string }[]
  about: string[]
  career: { org: string; role: string; period: string }[]
  contact: { title: string; github: string }
}

// 홈(/)과 사례(/work/[slug])의 콘텐츠
export const studioContent: StudioContent = {
  headline: '문제를 정의하고, 사용자 반응과 데이터로 검증해 가는 개발자 김상은입니다.',
  intro: '모바일에서 출발해 백엔드와 DB 운영, 현장 장비, 사람이 통제하는 AI 에이전트까지 만들어 왔습니다.',
  works: [
    {
      slug: 'rag',
      title: '사내 AI 비서',
      theme: 'c-rag',
      span: 'wide',
      summary: '1,112쪽 규정에서 근거를 찾아 답합니다. 정답률을 12%에서 95%로 올렸습니다.',
      meta: 'Hodi, 2026',
      lead: '외부로 데이터를 보낼 수 없는 환경에서, 회사 GPU 서버의 로컬 모델만으로 만들었습니다.',
      facts: [
        { label: '역할', value: '도입 제안, 설계, 개발, 평가' },
        { label: '기간', value: '2026.10 ~ 2026.11' },
        { label: '조건', value: '외부 AI 사용 불가, 사내 GPU 서버 1대' },
      ],
      metrics: [
        { value: '12% → 95%', label: '규정 질문 정답률, 41문항' },
        { value: '28% → 94%', label: '실제 사용자 질문 정답률, 36건' },
        { value: '97%', label: '정답 조문이 상위 5개 안에 든 비율' },
      ],
      background: [
        '사내 자료를 외부 AI로 보낼 수 없어서, 회사 서버에서 직접 돌리는 비서를 제안했습니다. 업무 시스템의 데이터를 조회하는 기능과 1,112쪽 규정에서 근거를 찾는 기능 두 가지를 만들었습니다.',
        '개발하면서 준비한 질문 144개에는 91.7%를 맞혔습니다. 그런데 실제 사용 기록과 좋아요, 싫어요 버튼을 붙여 모은 질문으로 다시 재 보니 28%였습니다. 제가 만든 질문이 실제 질문과 달랐던 것입니다. 이때부터 실제 질문을 기준으로 고쳤습니다.',
      ],
      evidence: [
        {
          kind: 'meter',
          title: '정답 조문이 상위 5개 안에 든 비율',
          rows: [
            { label: '키워드 검색', percent: 78 },
            { label: '의미 검색', percent: 95 },
            { label: '두 검색을 합침', percent: 97 },
          ],
        },
      ],
      trials: [
        {
          title: '“하지 마라”는 지시가 통하지 않았습니다',
          happened: '모델이 이 DB에서 쓸 수 없는 SQL 문법을 계속 썼습니다. 지시문에 금지한다고 적었지만 36건당 오류 8번이 그대로였습니다.',
          changed: '지시문 대신, 잘못된 문법을 실행 전에 바꿔 주는 코드를 넣었습니다. 오류가 0~2번으로 줄었습니다.',
        },
        {
          title: '오류를 없애자 정답이 줄었습니다',
          happened: 'SQL 오류가 사라진 직후 정답이 36건에서 30건으로 떨어졌습니다. 그동안 오류에 가려 있던, 조회할 수 없는 내용을 지어내는 문제가 드러난 것이었습니다.',
          changed: '답에 나온 이름, 인원, 금액, 파일명을 실제 조회 결과와 코드로 대조했습니다. 맞지 않으면 한 번 다시 실행하고, 그래도 맞지 않으면 모른다고 답하게 했습니다.',
        },
        {
          title: '지시문 한 줄이 상관없는 질문 5개를 틀리게 했습니다',
          happened: '답의 형식을 맞추려고 한 줄을 추가했더니 노린 3개는 고쳐졌지만, 관련 없는 5개가 동시에 틀렸습니다.',
          changed: '공통 지시문은 되도록 건드리지 않고 원인마다 따로 고쳤습니다. 무엇을 고치든 전체 질문을 다시 재는 것을 규칙으로 삼았습니다.',
        },
        {
          title: '문서를 잘못 나누고 있었습니다',
          happened: '정답률이 95%였지만 대부분 본문 질문으로 잰 점수였습니다. 별표 질문 10개를 따로 만들어 재니 70%만 찾았습니다. 별표마다 번호 체계가 달라 제목만 있는 조각이 775개나 있었습니다.',
          changed: '목차를 기준으로 다시 나누고 상위 제목을 붙였습니다. 조각은 4,451개에서 2,906개로 줄었고 별표 질문은 10개를 모두 찾았습니다. 대신 기존 질문은 97%에서 94%로, 한 문항이 떨어졌습니다.',
        },
      ],
      decisions: [
        {
          chosen: '모델을 학습시키지 않고 문서를 검색해 답하게 했습니다',
          reason: '규정은 계속 개정되고 숫자와 조문 번호가 정확해야 합니다. 검색 방식이면 바뀐 파일만 다시 처리하면 되고, 답의 근거도 함께 보여 줄 수 있습니다.',
          others: [
            { name: '파인튜닝', why: '개정될 때마다 다시 학습해야 하고 근거를 확인하기 어렵습니다' },
            { name: '문서 전체 입력', why: '1,112쪽을 질문마다 넣을 수 없습니다' },
            { name: '외부 검색 서비스', why: '자료를 밖으로 보내지 않는다는 조건에 맞지 않습니다' },
          ],
        },
        {
          chosen: '새 모델로 바꾸지 않고 30B 모델을 유지했습니다',
          reason: '같은 41문항으로 비교했습니다. 쓰던 모델은 95%에 3.1초, 새로 나온 27B 모델은 90%에 16초가 걸렸습니다.',
        },
      ],
      results: {
        columns: ['고치기 전', '고친 뒤'],
        rows: [
          { label: '규정을 묻는 신입 사원 질문', before: '13개 중 3개', after: '13개 중 13개' },
          { label: '이어서 되묻는 임원 질문', before: '10개 중 3개', after: '10개 중 9개' },
          { label: '일곱 가지 사용자 유형 전체', before: '83개 중 58개', after: '83개 중 82개' },
          { label: '근거 조문이 정확한 답', before: '39개 중 34개', after: '39개 중 38개' },
          { label: '규정에 없는 질문에 지어낸 답', before: '2개 중 2개', after: '2개 중 0개' },
        ],
      },
      lessons: [
        '만든 사람이 준비한 질문만으로는 실제 정확도를 알 수 없습니다. 다음에는 실제 질문부터 모으고, 고칠 때 쓸 질문과 시험할 질문을 처음부터 나누겠습니다.',
        '점수는 개선에 쓴 질문으로 다시 잰 것이라 실제보다 높을 수 있습니다. 실제 사용자 질문은 자동 채점으로 100%였지만, 답을 직접 대조해 94%로 고쳐 적었습니다.',
        '규정 검색은 검증까지 마친 뒤 운영 범위에서 뺐습니다. 처음 보는 질문으로 다시 재는 일은 하지 못했습니다.',
      ],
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
      facts: [
        { label: '역할', value: '장애 발견, 원인 조사, 개선 제안' },
        { label: '기간', value: '2026.07 ~ 2026.09' },
        { label: '조건', value: '성능 진단 기능이 없는 Oracle 에디션' },
      ],
      metrics: [
        { value: '4개', label: '기각한 가설' },
        { value: '58GB', label: '한도를 넘긴 메모리 약정' },
        { value: '6분', label: '조사한 날의 DB 정지 시간' },
      ],
      background: [
        '석 달 동안 같은 유형의 장애가 적어도 네 번 있었습니다. 앞선 분석은 “메모리 부족이 유력하지만 미확인”에서 멈춰 있었습니다. 원인을 모르는 채 닫으면 다음에도 같은 시간을 쓰게 됩니다.',
        '서버 로그에서 연결 오류가 쏟아지는 것을 직접 보고, 요청받기 전에 조사를 시작했습니다. 이번에는 추정이 아니라 DB에 남은 증거로 확정하는 것을 목표로 잡았습니다.',
      ],
      evidence: [
        {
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
        {
          kind: 'steps',
          title: '기록으로 복원한 6분',
          rows: [
            { label: '시작 50초 전', note: '사용 중인 연결 0~1개, 대기 0개로 정상' },
            { label: '0분', note: '연결이 한순간에 모두 점유되고 14건이 대기' },
            { label: '2분 34초', note: 'DB가 30초 안에 새 프로세스를 띄우지 못했다는 경고' },
            { label: '5분 56초', note: '밀려 있던 프로세스 21개가 3초 사이에 생성되며 복구', state: 'hit' },
          ],
        },
      ],
      trials: [
        {
          title: '진단 도구가 없었습니다',
          happened: '이 에디션에는 과거의 부하를 되짚어 보는 기능이 없습니다. 장애가 지나가면 볼 수 있는 것이 거의 남지 않습니다.',
          changed: 'DB가 스스로 남기는 경고 로그와 추적 파일을 SQL로 직접 조회했습니다. 9일 전 장애에서 남은 메모리가 1GB였다는 기록도 여기서 찾았습니다.',
        },
        {
          title: '엉뚱한 서버를 보고 있었습니다',
          happened: '앱 서버와 DB 서버의 터미널 표시가 똑같아서, 한동안 정상인 앱 서버에 DB 확인 명령을 실행했습니다. 계정이 없다는 오류를 보고서야 알았습니다.',
          changed: '조사를 시작할 때 서버 주소, 메모리 크기, DB 프로세스가 있는지를 먼저 확인하는 순서를 만들었습니다.',
        },
        {
          title: '끝냈다고 적은 설정이 적용되지 않았습니다',
          happened: '앞선 장애 때 연결 대기 시간을 5초로 줄였다고 기록했는데, 로그를 보니 실제로는 30초였습니다.',
          changed: '기록을 고쳤습니다. 그 뒤로는 “설정함”과 “적용된 것을 확인함”을 나눠 적습니다.',
        },
      ],
      decisions: [
        {
          chosen: '개발 환경을 운영 DB 서버에서 분리하자고 제안했습니다',
          reason: '운영 DB가 개발 서버, 빌드 서버와 한 장비를 쓰고 있었습니다. DB가 쓰는 메모리는 정상 범위였고, 함께 도는 Java 프로세스 30개 중 29개에 메모리 상한이 없었습니다. DB 설정을 고쳐서 해결될 문제가 아니었습니다.',
        },
      ],
      lessons: [
        '개발용 컨테이너는 다른 서버로 옮겨졌습니다. 옮긴 뒤 장애가 없었던 기간은 따로 재지 못했습니다.',
        '개발용 앱을 새로 띄운 시각과 장애가 겹치지만, 그것이 직접적인 계기였다는 것은 강한 정황까지만 확인했습니다.',
        '증상이 사라진 것과 원인을 아는 것은 다릅니다. “미확인”이라고 남겨 둔 기록이 있어서 다음 조사를 그 자리에서 이어 갈 수 있었습니다.',
      ],
      stack: 'Oracle 12.2, Linux, Docker, JVM',
    },
    {
      slug: 'cost',
      title: '점검 에이전트 비용',
      theme: 'c-cost',
      span: 'half',
      summary: '가설을 두 번 고쳐 진짜 원인인 호출 횟수를 찾고, 같은 질문의 비용을 79% 줄였습니다.',
      meta: 'Hodi, 2026',
      lead: '서버 점검 에이전트의 비용이 왜 늘어나는지 원인을 하나씩 추적했습니다.',
      facts: [
        { label: '역할', value: '설계와 개발, 단독' },
        { label: '기간', value: '2026.07' },
        { label: '조건', value: '실제 서버와 DB를 다루는 에이전트' },
      ],
      metrics: [
        { value: '$0.21 → $0.044', label: '같은 질문 2개의 비용' },
        { value: '−73.5%', label: '같은 질문 2개의 총 토큰' },
        { value: '11 → 2회', label: '도구 호출' },
      ],
      background: [
        '점검 결과만 보여 주던 챗봇을, 말로 요청하면 서버 상태와 로그, DB를 직접 확인하는 에이전트로 다시 만들었습니다.',
        '기능이 늘자 비용이 예상보다 빨리 늘었습니다. 대화가 이어질수록 호출마다 입력 토큰이 332, 457, 801, 1,187, 1,501로 커졌습니다. 호출 기록을 열어 왜 늘어나는지부터 찾았습니다.',
      ],
      evidence: [
        {
          kind: 'steps',
          title: '가설을 고쳐 간 순서',
          rows: [
            { label: '도구 결과가 너무 크다', note: '결과를 압축해 최대 입력을 9,733에서 1,501토큰으로 줄임' },
            { label: '대화 기록이 캐시되지 않는다', note: '캐시 지점을 추가하자 호출마다 늘던 입력이 멈춤' },
            { label: '호출이 너무 많다', note: 'DB 컬럼의 뜻을 문서로 정리해 API 호출을 13번에서 4번으로 줄임', state: 'hit' },
          ],
        },
      ],
      trials: [
        {
          title: '고쳤는데도 계속 늘었습니다',
          happened: '도구가 돌려주는 결과를 줄여 최대 입력을 84.6% 낮췄습니다. 그런데 대화가 이어지면 여전히 조금씩 늘었습니다.',
          changed: '결과의 크기만이 아니라, 지난 대화를 매번 새로 계산하는 것도 문제였습니다. 대화 끝에 캐시 지점을 두자 새로 계산하는 입력이 호출마다 1~3토큰에 머물렀습니다.',
        },
        {
          title: '질문 두 개에 API를 13번 불렀습니다',
          happened: '그래도 비용이 기대만큼 줄지 않아 호출 기록을 하나씩 봤습니다. 컬럼 이름과 실제 뜻이 다른 테이블이 있어서, 모델이 검색하고 0건을 받고 다시 찾기를 반복하고 있었습니다.',
          changed: '그 컬럼의 뜻을 문서로 적어 주자 한 번에 맞는 조회를 했습니다. 비용을 가장 많이 줄인 것은 캐시가 아니라 이 문서였습니다.',
        },
        {
          title: '대화가 길어지면 세션이 멈췄습니다',
          happened: '오래된 대화를 40개에서 자를 때 도구를 부른 기록만 지워지고 결과는 남았습니다. 짝이 맞지 않는 기록이 API에서 거절되어, 7~10번쯤 대화하면 세션이 끊겼습니다.',
          changed: '사용자가 실제로 입력한 문장에서만 자르도록 고쳤습니다. 메시지 60개짜리 대화를 만들어 짝이 맞는지 확인했습니다.',
        },
      ],
      decisions: [
        {
          chosen: '모든 테이블이 아니라 헷갈리는 테이블만 문서로 만들었습니다',
          reason: '문서도 매번 모델에 들어가는 토큰입니다. 테이블 6개를 더 확인해 보니 5개는 지금 설명으로 충분했고, 나머지 하나는 자주 쓰지 않아 미뤘습니다.',
          others: [
            { name: '전체 문서화', why: '문서를 읽히는 비용이 아끼는 비용보다 커질 수 있습니다' },
            { name: '자동 캐시 옵션', why: '적용 전후를 재 보니 차이가 없어 쓰지 않았습니다' },
          ],
        },
        {
          chosen: '바꾸는 작업은 사람이 내용을 보고 확인하게 했습니다',
          reason: 'DB를 바꾸거나 서버 명령을 실행하기 전에 실제 명령을 화면에 보여 줍니다. 확인한 명령을 저장해 두고 그것만 실행해서, 보여 준 것과 실행되는 것이 달라지지 않게 했습니다.',
        },
      ],
      results: {
        columns: ['고치기 전', '고친 뒤'],
        rows: [
          { label: '총 토큰', before: '107,264', after: '28,421' },
          { label: 'API 호출', before: '13번', after: '4번' },
          { label: '도구 호출', before: '11번', after: '2번' },
          { label: '테이블 구조 조회, 가장 클 때', before: '약 9,000토큰', after: '약 250토큰' },
        ],
      },
      lessons: [
        '첫 가설이 맞아 보여도, 숫자가 기대만큼 움직이지 않으면 원인이 더 있습니다.',
        '줄기 전 비용은 실제로 잰 값이고, 줄어든 뒤의 비용은 토큰 수로 계산한 값입니다. 오래 운영하며 잰 숫자는 아닙니다.',
        '서버 명령을 실행하는 대화는 여전히 한 번에 $0.11~0.21이 듭니다. 명령 결과를 줄이는 작업이 남아 있습니다.',
      ],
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
      facts: [
        { label: '역할', value: '설계와 개발, 개인 프로젝트' },
        { label: '기간', value: '2026.11 ~ 진행 중' },
        { label: '조건', value: '메모리 16GB Mac mini 1대' },
      ],
      metrics: [
        { value: '4단계', label: '도구 권한 등급' },
        { value: '2번', label: '실행 전 권한 검사' },
        { value: '50% → 79%', label: '노트 검색 첫 결과 적중률, 28문항' },
      ],
      background: [
        'AI는 같은 부탁에도 다르게 움직입니다. 메모를 찾는 일은 틀려도 다시 하면 되지만, 코드를 푸시하는 일은 되돌리기 어렵습니다. 회사에서 AI 비서를 만들며 “하지 마라”는 지시가 잘 통하지 않는 것을 본 뒤, 권한과 승인을 모델 바깥에 두기로 했습니다.',
        '모든 도구에 권한 등급을 붙였습니다. 읽기는 바로 실행하고, 코드 푸시는 iPhone에서 변경 내용을 보고 Face ID로 승인합니다. 관리자 권한은 실행하지 않습니다.',
      ],
      evidence: [
        {
          kind: 'steps',
          title: '작업에 따라 달라지는 권한',
          rows: [
            { label: '메모리 사용량 조회', note: '바로 실행' },
            { label: '파일 편집', note: '정해진 작업 공간 안에서 실행' },
            { label: '코드 푸시', note: 'iPhone에서 승인한 뒤 실행', state: 'hit' },
            { label: '관리자 권한 실행', note: '실행하지 않음', state: 'out' },
          ],
        },
      ],
      trials: [
        {
          title: '완성했다고 적은 승인 기능이 한 번도 실행된 적이 없었습니다',
          happened: '승인 대기 목록이 계속 0건인 것이 이상해 처음부터 따라가 봤습니다. 한 곳만 고치면 될 줄 알았는데 네 곳이 막혀 있었습니다. 인증 정보가 빠졌고, 두 번째 검사가 승인된 것까지 막았고, 제한 시간이 짧았고, 시간이 지나도 프로세스가 남아 있었습니다.',
          changed: '승인한 도구와 입력값에만 5분짜리 일회용 증거를 발급했습니다. 승인하면 실행되고 거부하면 실행되지 않는 것을 끝까지 확인했고, 언제든 다시 확인할 수 있는 점검용 도구도 만들었습니다.',
        },
        {
          title: '테스트는 통과했는데 iPhone에는 승인 화면이 뜨지 않았습니다',
          happened: '서버가 입력값을 앱이 기대한 것과 다른 형식으로 보내고 있었습니다. 서버와 앱을 따로 시험할 때는 드러나지 않았습니다.',
          changed: '형식을 맞추고, 단위 테스트, 실제 모델, 시뮬레이터, 실제 기기 순서로 확인하는 절차를 만들었습니다. 단계마다 다른 종류의 버그가 나왔습니다.',
        },
        {
          title: '중단 버튼을 눌러도 하던 일은 계속됐습니다',
          happened: '작업을 취소하면 다음 명령은 막혔지만, 이미 시작한 명령은 끝까지 돌았습니다.',
          changed: '실행하는 동안에도 0.5초마다 중단 여부를 확인하게 했습니다. 45초짜리 명령이 약 4초 만에 멈추는 것을 확인했습니다.',
        },
      ],
      decisions: [
        {
          chosen: '같은 권한 검사를 두 곳에서 합니다',
          reason: '에이전트 쪽 검사만 있으면 다른 프로그램이 도구를 직접 부를 때 막을 수 없습니다. 도구를 실행하는 쪽에서 한 번 더 확인하고, 두 검사의 규칙은 설정 파일 하나에서 만들어 서로 어긋나지 않게 했습니다.',
        },
        {
          chosen: 'Docker를 쓰지 않고 macOS에서 바로 실행합니다',
          reason: '화면 제어처럼 macOS 권한이 필요한 기능이 있고, 메모리가 16GB라 가상 머신에 나눠 주기 어려웠습니다.',
          others: [
            { name: 'Docker', why: 'macOS 기능에 접근할 수 없고 가상 머신이 메모리 2~8GB를 먼저 가져갑니다' },
          ],
        },
        {
          chosen: '긴 작업은 명령마다가 아니라 계획 단위로 승인합니다',
          reason: '명령마다 물으면 쓸 수 없고, 한 번에 다 열면 위험합니다. 작업 폴더, 허용할 명령, 설치할 패키지를 계획에 적어 한 번만 승인받습니다. 범위를 다섯 번 벗어나면 계획이 취소됩니다.',
        },
      ],
      results: {
        columns: ['고치기 전', '고친 뒤'],
        rows: [
          { label: '노트 검색, 첫 결과가 정답', before: '50%', after: '79%' },
          { label: '노트 검색, 상위 3개 안에 정답', before: '68%', after: '86%' },
          { label: '고친 노트가 반영되는 때', before: '직접 색인할 때', after: '검색할 때마다' },
        ],
      },
      lessons: [
        '“만들었다”와 “동작한다”는 다릅니다. 진행률 대신 실제로 실행해 본 것과 아직 해 보지 않은 것을 나눠 적기 시작했습니다.',
        '에이전트가 스스로 보고한 숫자도 실제와 달랐습니다. 호출 횟수는 에이전트의 말이 아니라 기록으로 확인합니다.',
        '화면 제어는 동작하지만 누를 위치를 자주 틀려 아직 맡기기 어렵습니다. 푸시 알림은 서버까지 만들었고 실제 발송은 확인하지 못했습니다.',
      ],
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
      facts: [
        { label: '역할', value: '기획과 개발, 개인 프로젝트' },
        { label: '기간', value: '2026.08' },
        { label: '조건', value: '공개된 길찾기, 시간표 API만 사용' },
      ],
      metrics: [
        { value: '11개 중 11개', label: '시간표로 계산한 지하철 경로' },
        { value: '평균 4분', label: '시간표로 계산하자 앞당겨진 출발 시각, 15개 경로' },
        { value: '0개', label: '외부 라이브러리' },
      ],
      background: [
        '길찾기 앱은 지금 출발하면 언제 도착하는지를 알려 줍니다. 약속이 있을 때 필요한 답은 그 반대입니다.',
        '도착 시각에서 시작해 경로를 거꾸로 따라갑니다. 처음에는 구간마다 정해 둔 여유 시간을 뺐고, 다음에는 실제 시간표에서 탈 수 있는 마지막 열차를 고르도록 바꿨습니다.',
      ],
      evidence: [
        {
          kind: 'steps',
          title: '09:00 도착을 거꾸로 계산하는 예시',
          rows: [
            { label: '08:55', note: '5분 일찍 도착하도록 여유를 둡니다' },
            { label: '08:48', note: '역에서 걷는 5분과 환승 여유 2분을 뺍니다' },
            { label: '08:29', note: '18분 걸리는 구간에서 탈 수 있는 마지막 열차를 고릅니다' },
            { label: '08:19', note: '환승 여유 2분과 역까지 걷는 8분을 뺀 출발 시각입니다', state: 'hit' },
          ],
        },
      ],
      trials: [
        {
          title: '열차 방향을 알 수 없다고 생각했습니다',
          happened: '어느 방면 열차인지 구분할 정보가 없다고 보고 시간표 계산을 미뤄 뒀습니다. 다시 응답 원문을 열어 보니 방향 정보가 있었습니다. 제가 짐작으로 만든 데이터 구조가 실제와 달랐던 것입니다.',
          changed: '원문을 그대로 저장하는 명령을 만들고, 실제 응답 세 가지를 테스트 자료로 남겨 구조를 다시 짰습니다.',
        },
        {
          title: '새 계산과 옛 계산을 비교할 수 없었습니다',
          happened: '정확도를 재는 도구가 계산 결과를 통째로 저장하고 있어서, 계산 방식을 바꿔도 예전 결과가 나왔습니다.',
          changed: '경로 조회 결과만 저장하고 계산은 매번 새로 하게 했습니다. API를 다시 부르지 않고 15개 경로를 0.39초 만에 다시 계산합니다.',
        },
      ],
      decisions: [
        {
          chosen: '시간표가 없는 구간만 여유 시간으로 계산합니다',
          reason: '막차가 끊기거나 조회에 실패할 수 있습니다. 한 구간이 실패해도 나머지 구간은 시간표를 그대로 쓰도록 구간별로 나눴습니다.',
          others: [
            { name: '여유 시간 조정', why: '경로마다 차이가 1분에서 13분까지 벌어져 숫자 하나로 맞출 수 없습니다' },
          ],
        },
        {
          chosen: '버스 실시간 정보는 15분 안에 탈 때만 씁니다',
          reason: '실시간 정보는 지금의 값입니다. 한 시간 뒤에 탈 버스에 쓰면 오히려 틀립니다.',
        },
      ],
      results: {
        columns: ['여유 시간 계산', '시간표 계산'],
        rows: [
          { label: '강남에서 교대', before: '08:42 출발', after: '08:40 출발' },
          { label: '강남에서 여의도, 낮', before: '13:13 출발', after: '13:05 출발' },
          { label: '강남에서 여의도, 저녁', before: '18:15 출발', after: '18:05 출발' },
        ],
      },
      lessons: [
        '문서를 읽고 짐작한 구조로 만들지 말고 실제 응답부터 받아 봐야 합니다.',
        '낮과 저녁 경로로만 쟀습니다. 심야와 외곽 노선, 실제로 타 보고 비교하는 일이 남아 있습니다.',
        '버스 실시간 계산은 구현했지만 실제 도착 시각과 맞는지는 아직 재지 않았습니다.',
      ],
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
      facts: [
        { label: '역할', value: '기획과 개발, 개인 프로젝트' },
        { label: '기간', value: '2026.01 ~ 2026.02' },
        { label: '조건', value: 'iPhone 없이 Watch만으로도 동작' },
      ],
      metrics: [
        { value: '30초', label: '점수를 다시 재는 간격' },
        { value: '3번 중 2번', label: '기준을 넘어야 울리는 조건' },
        { value: '07:00', label: '늦어도 반드시 울리는 시각(예시)' },
      ],
      background: [
        '깊이 잠든 순간에 울리는 알람은 하루를 무겁게 만듭니다. 그렇다고 편한 순간을 기다리다 늦으면 알람이 아닙니다.',
        '정한 시각 전 일정 시간 동안 움직임 65%, 심박 35%로 점수를 매깁니다. 표지 그래프는 이 규칙으로 그린 예시입니다.',
      ],
      evidence: [
        {
          kind: 'steps',
          title: '알람이 울리는 두 가지 경우',
          rows: [
            { label: '편한 순간', note: '최근 세 번의 점수 중 두 번이 0.72 이상', state: 'hit' },
            { label: '정한 시각', note: '점수와 관계없이 반드시 울림' },
          ],
        },
      ],
      trials: [
        {
          title: '밤에 맞춘 내일 알람이 바로 꺼졌습니다',
          happened: '밤 10시에 아침 7시로 맞추면 오늘 7시로 계산했습니다. Watch는 이미 지난 알람을 받고 대기 상태로 돌아갔습니다.',
          changed: '이미 지난 시각이면 다음 날로 넘겼습니다. Watch로 보내는 시각과 iPhone의 예비 알림이 같은 계산을 쓰게 했습니다.',
        },
        {
          title: '심박 권한을 거부하면 아무 반응이 없었습니다',
          happened: '권한이 없을 때를 처리하지 않아서, 사용자는 왜 동작하지 않는지 알 수 없었습니다.',
          changed: '이유와 설정 방법을 안내하고, 움직임만으로 계속 쓸 수 있게 했습니다.',
        },
      ],
      decisions: [
        {
          chosen: '한 번 높은 점수로는 울리지 않습니다',
          reason: '자다가 뒤척이면 점수가 잠깐 튑니다. 최근 세 번 중 두 번이 기준을 넘어야 울리게 했습니다.',
        },
        {
          chosen: '상대 기기가 잠들어 있어도 전달되는 통신만 씁니다',
          reason: '자는 동안 Watch 화면은 꺼져 있습니다. 두 앱이 모두 켜져 있어야 하는 실시간 전송 대신, 최신 값이 나중에라도 전달되는 방식을 골랐습니다.',
        },
      ],
      lessons: [
        '정한 시각에는 반드시 울린다는 약속을 한곳에만 맡기지 않았습니다. Watch 알람과 별도로 iPhone에도 예비 알림을 걸어 둡니다.',
        '점수의 가중치는 실제 수면 데이터로 맞추기 전의 추정값입니다. 정말 더 편하게 깨는지는 아직 확인하지 못했습니다.',
      ],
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
      facts: [
        { label: '역할', value: '기획과 개발, 개인 프로젝트' },
        { label: '크기', value: '4×4부터 14×14까지' },
        { label: '조건', value: '서버 없이 기기에서 판 생성' },
      ],
      metrics: [
        { value: '최대 24번', label: '판을 다시 만드는 횟수' },
        { value: '6개', label: '핵심 규칙 테스트' },
        { value: '0개', label: '외부 라이브러리' },
      ],
      background: [
        '판을 미리 만들어 두지 않고 매번 새로 만듭니다. 문제는 무작위로 나눈 판에 답이 없을 수 있다는 것입니다. 사용자는 판이 잘못된 것인지 자기가 못 푸는 것인지 알 수 없습니다.',
        '표지의 판도 같은 규칙으로 만들었습니다. 점이 놓인 자리가 답입니다.',
      ],
      evidence: [
        {
          kind: 'steps',
          title: '판 하나가 나오기까지',
          rows: [
            { label: '나누기', note: '판을 이어진 색 구역으로 나눕니다' },
            { label: '풀어 보기', note: '답이 하나라도 있는지 확인합니다' },
            { label: '고르기', note: '답이 있는 판만 보여 줍니다', state: 'hit' },
          ],
        },
      ],
      trials: [
        {
          title: '모든 경우를 풀어 보면 너무 느립니다',
          happened: '판이 커질수록 확인할 경우가 급격히 늘어납니다. 판 하나를 만들 때 풀이를 여러 번 돌려야 합니다.',
          changed: '놓을 자리가 가장 적은 행부터 채우고, 말을 놓을 때 옆 행이 막히는지 먼저 확인합니다. 안 되는 길을 일찍 버리기 위해서입니다.',
        },
        {
          title: '크기를 빠르게 바꾸면 결과가 뒤섞일 수 있습니다',
          happened: '판은 화면이 멈추지 않도록 뒤에서 만듭니다. 크기를 연달아 바꾸면 먼저 요청한 판이 늦게 도착할 수 있습니다.',
          changed: '요청마다 번호를 붙이고, 마지막 요청이 아니면 결과를 버립니다.',
        },
      ],
      decisions: [
        {
          chosen: '답이 있는 판을 설계하지 않고, 만든 뒤에 풀어 봅니다',
          reason: '만드는 규칙이 단순해지고 모양도 다양해집니다. 구역 크기가 맞지 않는 판은 풀기 전에 먼저 걸러 냅니다. 끝내 실패하면 정해진 방식으로 만든 예비 판을 씁니다.',
        },
      ],
      lessons: [
        '답이 있는지는 확인하지만 답이 하나뿐인지는 확인하지 않습니다. 퍼즐로서 다음에 손볼 부분입니다.',
        '테스트는 규칙과 힌트에 몰려 있습니다. 판을 만드는 과정과 예비 판은 아직 테스트가 없습니다.',
      ],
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
