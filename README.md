# KimSangeun.exe

김상은의 작업과 문제 해결 과정을 보여 주는 포트폴리오입니다. [shenkim.com](https://shenkim.com)

## 화면

| 주소 | 내용 |
|---|---|
| `/` | 작업 목록, 소개, 연락처 |
| `/work/[slug]` | 사례 7개. 배경, 어려웠던 점, 선택과 이유, 배운 점과 한계 |
| `/terminal` | 명령어와 질문으로 둘러보는 터미널, 3D 방 |

예전 주소 `/about`과 `/projects`는 `public/_redirects`에서 홈으로 연결합니다.

## 실행

```bash
npm install
npm run dev
```

```bash
npm run build   # out/에 정적 파일 생성
```

## 터미널

명령어를 누르거나 직접 입력합니다. 문장으로 물어보면 미리 적어 둔 답 가운데 키워드가 맞는 것을 보여 줍니다.

| 명령어 | 설명 |
|---|---|
| `help` | 명령어 모두 보기 |
| `projects` | 작업 목록 |
| `about` | 소개 |
| `skills` | 다루는 기술 |
| `resume` | 경력 |
| `contact` | 연락처 |
| `open <작업>` | 작업 요약 보기 (예: `open rag`) |
| `search <단어>` | 작업과 기술에서 찾기 |
| `ask <질문>` | 궁금한 것 묻기 |
| `goto <home\|about\|projects>` | 화면 이동 |
| `play` | 3D 방으로 나가기 (`Esc`로 돌아오기) |
| `clear` | 화면 지우기 |

`↑` `↓`로 이전 명령을 불러오고 `Tab`으로 자동완성합니다.

## 구조

```
app/(studio)/           # 모든 화면과 공통 레이아웃, studio.css
components/             # 터미널, 3D 방, 작업 표지
data/portfolio.ts       # 사례와 소개 내용
lib/                    # 터미널 명령어와 질문 답변
public/                 # 사례 이미지, _redirects
```

사례와 소개 내용은 `data/portfolio.ts`에서 고칩니다. 질문 답변 일부는 `lib/persona-responses.ts`에 있습니다.

## 기술

Next.js 15(정적 내보내기), React 19, TypeScript, Three.js(@react-three/fiber, drei). 3D 코드는 `play`를 실행할 때만 내려받습니다.

## 배포

Cloudflare Pages가 GitHub에 푸시된 내용을 빌드합니다.

- `develop`: [미리보기](https://develop.shenkimweb.pages.dev)
- `master`: [shenkim.com](https://shenkim.com)

## 문서

`.claude/`에 구조(`ARCHITECTURE.md`), 3D 기획(`3D-GAMIFICATION.md`), 로드맵(`ROADMAP.md`), AI 작업 지침(`CLAUDE.md`)이 있습니다. 터미널을 새 테마로 옮기기 전에 쓴 내용이 일부 남아 있습니다.
