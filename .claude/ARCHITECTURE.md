# 아키텍처 문서

## 디렉토리 구조

```
app/
├── (studio)/
│   ├── layout.tsx              # 공통 레이아웃과 메타데이터
│   ├── studio.css              # 모든 화면의 스타일
│   ├── page.tsx                # / (홈)
│   ├── work/[slug]/page.tsx    # /work/:slug (사례)
│   └── terminal/page.tsx       # /terminal
├── favicon.ico, icon.svg, apple-icon.png
├── opengraph-image.png         # 링크 공유 이미지
├── sitemap.ts
└── robots.ts

components/
├── work-cover.tsx              # 작업 표지 그림 (홈, 사례 공용)
├── pages-canvas.tsx            # 사내 AI 비서 표지 캔버스
├── persona-chat-section.tsx    # 터미널
├── home-world-demo.tsx         # 터미널 ↔ 3D 방 전환
└── world-room-canvas.tsx       # Three.js 방

lib/
├── terminal-commands.ts        # 명령어 해석 (결과: clear / output / unknown)
├── persona-responses.ts        # 질문 답변과 키워드
└── chat-resolver.ts            # 키워드로 답변 고르기

data/portfolio.ts               # 사례, 소개, 터미널 문구
public/_redirects               # 예전 주소 연결
```

## 데이터 흐름

```
data/portfolio.ts
├── app/(studio)/*                홈, 사례, 메타데이터, 사이트맵
├── lib/terminal-commands.ts ───→ PersonaChatSection
└── lib/persona-responses.ts ───→ chat-resolver.ts ─→ PersonaChatSection
```

사례를 추가할 때는 `studioContent.works`에 넣고, `work-cover.tsx`에 표지를, `studio.css`에 색(`c-*`)을 추가한다. 사례 페이지와 사이트맵, 터미널 목록에는 자동으로 들어간다.

## 3D 방

`play`를 실행하면 `HomeWorldDemo`가 방을 연다. Three.js 코드는 이때만 내려받는다.

1. `buildMonitorCanvas()`가 터미널 첫 화면을 1280×700 캔버스에 그린다. 색과 글꼴은 `.term`의 CSS 변수에서 읽는다.
2. `WorldRoomCanvas`가 그 캔버스를 모니터 텍스처로 쓴다.
3. 카메라가 모니터 앞에서 방 전체로 물러난다. 나갈 때는 반대로 움직인다.

상태는 `closed → entering → open → leaving` 순서로 바뀐다. 동작 줄이기를 켠 기기에서는 카메라 움직임을 건너뛴다. 세로 화면에서는 시야각을 넓혀 모니터가 잘리지 않게 한다.

확인용 주소: `/terminal/?world=1`은 방을 바로 열고, `/terminal/?debug=1`은 상태와 텍스처를 보여 준다.

## 스타일

- `studio.css` 하나만 쓴다. CSS 프레임워크는 없다.
- 공통 값은 `:root`에 있다 (`--paper`, `--ink`, `--font`, `--mono`, `--gut` 등).
- 작업마다 고유한 색(`--bg`, `--fg`, `--line`, `--hit`)을 `c-*` 클래스로 준다. 터미널은 `c-rag`를 쓴다.

## 빌드와 배포

- `output: 'export'`로 정적 파일을 `out/`에 만든다. 서버가 필요 없다.
- `trailingSlash: true`라서 대표 주소는 `/`로 끝난다.
- Cloudflare Pages가 푸시된 내용을 빌드한다. `develop`은 미리보기, `master`는 shenkim.com에 나온다.
