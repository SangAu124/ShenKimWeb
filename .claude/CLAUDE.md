# ShenKim — Claude 작업 지침

## 작업 원칙

- MVP 단위로 나눠 작업. 한 번에 모든 기능 구현 금지
- 각 단계 완료 후 `npm run build` 통과 상태 유지
- 각 단계는 독립적으로 커밋 가능해야 한다
- 새 파일 생성보다 기존 파일 수정 우선
- 불필요한 추상화, 유틸리티 함수 금지 — 실제 필요한 것만

## 프로젝트 개요

**프로젝트명**: ShenKim
**컨셉**: 디자인 회사 웹사이트 같은 완성도로 실제 작업과 문제 해결 과정을 보여 주는 포트폴리오
**톤**: 밝은 바탕에 작업마다 고유한 색, 쉬운 말, 과장하지 않은 신뢰감

**기술 스택**:
- Next.js 15 (static export)
- TypeScript 5.8
- 일반 CSS (`app/(studio)/studio.css`)
- Three.js + @react-three/fiber + @react-three/drei

## 데이터 구조 원칙

- `data/portfolio.ts` — 사례, 소개, 터미널 문구 (질문 답변 일부는 `lib/persona-responses.ts`)
- `lib/` — 비즈니스 로직 (chat resolver, terminal commands)
- `components/` — UI 렌더링 전용, 상태 최소화
- `app/` — Next.js 라우팅 레이어

## 핵심 인터랙션

1. **사례 페이지** (`app/(studio)/work/[slug]/page.tsx`)
   - 배경 → 어려웠던 점 → 선택과 이유 → 결과 → 배운 점과 한계
   - 수치와 사실은 기록으로 확인된 것만 쓴다. 고객사명, 서버 주소, 계정은 넣지 않는다

2. **터미널** (`persona-chat-section.tsx`)
   - 명령어를 누르거나 입력, 한글 문장은 질문으로 처리
   - 키보드: Up/Down (히스토리), Tab (자동완성), Enter
   - 명령어: help / projects / about / skills / resume / contact / play / open / search / ask / goto / clear

3. **3D 방** (`home-world-demo.tsx` + `world-room-canvas.tsx`)
   - `play`로 들어가고 Esc로 나온다. 터미널 첫 화면을 캔버스에 그려 모니터 텍스처로 쓴다
   - 현재 상태: 둘러보기만 가능, 기획 확정 전

## 3D 기획 방향 (미확정)

자세한 내용은 `3D-GAMIFICATION.md` 참조.
핵심 컨셉: **터미널로 웹사이트를 돌아다니다가 Three.js 게이미피케이션 요소와 연결**

- 터미널 명령어 → 3D 공간 이동 트리거
- 현재 3D 룸은 프로토타입 상태
- 확정 기획 전까지 3D 관련 코드 대규모 리팩터링 금지

## 참고 문서

- `ARCHITECTURE.md` — 컴포넌트 구조 및 데이터 흐름
- `3D-GAMIFICATION.md` — 3D 게이미피케이션 아이디어 및 구현 방향
- `ROADMAP.md` — 개발 단계별 로드맵
