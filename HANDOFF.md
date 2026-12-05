# HANDOFF — 개인 웹사이트 및 기술 블로그 (developer-blog)

> 작성일: 2026-12-06 · 작성: Claude (Claude Code 기반 작업 환경)
> 최종 갱신: 2026-12-06 · 사용자 PC(WSL)에서 점검 후 반영 (옛 About 페이지 삭제, Node 업그레이드, 의존성 재설치, 빌드 확인)
> 목적: 이 프로젝트를 다른 AI(ChatGPT 등)나 개발자가 이어받아 **기존 구현을 유지하면서** 개발과 콘텐츠 발행을 계속할 수 있게 한다.
>
> 이 문서는 작성 시점의 **실제 소스 코드와 설정 파일**을 직접 확인해 작성했다.
> "초기 요구사항/계획"과 "실제 구현"은 구분해서 적었다. 구분이 필요한 곳에는 **[계획]**, **[실제]** 표시를 붙였다.

---

## 0. 한눈에 보기

| 항목 | 현재 상태 |
|---|---|
| 프레임워크 | Astro 7.4.14 (정적 사이트 생성, `output: static`) |
| 런타임 의존성 | `astro`, `@astrojs/rss` 두 개뿐 |
| 콘텐츠 | `src/content/` 아래 Markdown 파일 (DB 없음) |
| 스타일 | Vanilla CSS 파일 하나 (`src/styles/global.css`, 424줄) |
| 클라이언트 JS | 테마 전환 스크립트, 코드 복사 버튼 스크립트뿐 (UI 프레임워크 없음) |
| 빌드 | 성공 (10페이지 생성, 약 1초). 사용자 PC(WSL, Node 22.23.5)에서도 성공 확인 |
| 배포 | **아직 배포하지 않음.** 워크플로 파일만 준비된 상태 |
| Git | **저장소가 아직 없음** (`git init` 안 함, 원격 저장소 없음) |
| 개인 정보 | 이름, GitHub 계정, 메일, 자기소개 등이 아직 임시값(`USERNAME`, `이름`) |

---

## 1. 프로젝트 개요

### 1.1 프로젝트 목적

신입 백엔드 개발자(Java / Spring Boot 중심) 취업을 준비하는 사용자의 개인 웹사이트이자 기술 블로그다.

1. 개발자로서의 역량, 경험, 프로젝트를 외부에 보여주어 **취업에 활용**한다.
2. 다른 사람이 이해할 수 있는 **논리적인 글을 쓰는 능력**을 기른다.
3. 장기적으로는 취업 이후에도 기술 지식, 실무 경험, 경력을 기록하는 공간으로 쓴다.

정기 발행이나 지속적인 관리가 필요한 운영 시스템은 원하지 않는다. "쓰고 싶을 때 쓰고, 공개하고 싶을 때 공개하는" 부담 없는 공간이 목표다.

사용자는 별도의 개인 지식 관리 시스템(**Inner-Lab**, Obsidian + PARA + Zettelkasten)을 운영한다. 학습 기록, 지식 연결, 초안 작성은 Inner-Lab의 역할이므로 이 웹사이트에서 다시 구현하지 않는다. 이 웹사이트는 **외부 공개용 공간**이다. Obsidian 연동이나 콘텐츠 자동 동기화는 구현 범위 밖이다.

### 1.2 주요 요구사항 (초기 요구사항 문서 기준 요약)

- **콘텐츠 4종:** Posts(충분히 탐구한 기술 글), Notes(짧은 기술 노트), Projects(프로젝트 소개), About(자기소개·이력)
- **필수 표현 기능:** Markdown 렌더링, 표, 이미지, 인용문, 링크, 인라인 코드, 코드 블록 + 문법 하이라이팅(Java, SQL, YAML, JSON, Bash), 반응형 레이아웃
- **우선 고려 기능:** 목차, 코드 복사 버튼, 다크 모드, 최소한의 태그, 기본 SEO 메타데이터, RSS
- **향후 후보 (이번 범위 밖):** Mermaid, 수식, 인터랙티브 시각화, 전체 검색, 콘텐츠 연결 강화, Obsidian 변환 및 발행
- **명시적 제외:** React/Vue, Tailwind, UI 컴포넌트 라이브러리, 백엔드 서버, DB, Docker, AWS 인프라, CMS, 회원 인증, 방문자 분석, 댓글, 복잡한 검색, Obsidian 자동 연동, 자동 발행 시스템, 불필요한 MDX
- **운영 조건:** 서버와 DB를 운영하지 않고 무료 호스팅(GitHub Pages)을 쓴다. Frontmatter 필수 항목을 최소화한다.
- **콘텐츠 정직성:** 확인되지 않은 프로젝트 성과, 수치, 경험을 임의로 작성하지 않는다. 예시 콘텐츠를 사용자의 실제 경험처럼 꾸미지 않는다.

### 1.3 디자인 및 설계 방향

- **기술적 단순성:** 최소한의 기술과 라이브러리. 불필요한 추상화나 미래를 위한 확장 설계를 하지 않는다. 사용자가 직접 읽고 고칠 수 있는 코드로 만든다.
- **시각적 단순성:** 텍스트 중심의 미니멀 디자인. 흰색, 검은색, 회색 계열을 쓴다. 카드, 배너, 그림자, 그라데이션, 애니메이션, 장식 아이콘은 최소화한다.
- **운영의 단순성:** 글 하나는 Markdown 파일 하나로 완결된다. 발행하지 않는 기간에는 관리할 일이 없다.

---

## 2. 실제 구현 현황

### 2.1 기술 스택과 의존성 **[실제]**

| 구분 | 내용 | 비고 |
|---|---|---|
| Astro | 7.4.14 | `package.json`에는 `^7.4.14`. `package-lock.json`으로 버전 고정 |
| @astrojs/rss | 4.0.20 | `/rss.xml` 생성 |
| Shiki | Astro 내장 | 코드 하이라이팅. 별도 설치 없음. 테마 `github-light` / `github-dark` |
| TypeScript | Astro 내장 설정 | `tsconfig.json`은 `astro/tsconfigs/strict`를 확장 |
| Node.js | **22.23.4 이상 필수** | Astro 7의 `engines` 조건. 배포 워크플로는 Node 24 사용. 사용자 PC는 22.23.5 |
| CSS | Vanilla CSS 1파일 | Tailwind나 CSS-in-JS 없음 |
| 배포 | GitHub Actions(`withastro/action@v6`, `actions/deploy-pages@v5`) + GitHub Pages | 아직 실행된 적 없음 |

**사용하지 않는 것:** React/Vue/Svelte, MDX, Tailwind, `@astrojs/sitemap`, 이미지 최적화(`astro:assets` / sharp), 검색 라이브러리, 분석 도구.

### 2.2 디렉터리 및 파일 구조 **[실제]**

```text
developer-blog/
├── .github/workflows/deploy.yml   GitHub Pages 배포 워크플로 (main push 시 실행)
├── public/                        빌드 시 그대로 복사되는 정적 파일
│   ├── favicon.svg
│   └── images/example-diagram.svg 예시 글에서 쓰는 이미지
├── src/
│   ├── consts.ts                  사이트 제목, 작성자, 설명, GitHub/메일 링크 (전역 설정)
│   ├── content.config.ts          콘텐츠 컬렉션 정의 + Frontmatter 스키마(Zod)
│   ├── lib.ts                     getWritings(), tagSlug(), formatDate() 세 함수
│   ├── about.md                   자기소개 본문 (홈과 /about에서 공용)
│   ├── content/
│   │   ├── posts/markdown-example.md      [예시] 글
│   │   ├── notes/how-to-write-a-note.md   [예시] 노트
│   │   └── projects/click-checker.md      Click Checker 소개 (본문은 대부분 "작성 예정")
│   ├── layouts/
│   │   ├── BaseLayout.astro       <head>, SEO 메타, 왼쪽 사이드바, 푸터, 테마 스크립트
│   │   └── PostLayout.astro       Posts/Notes 상세 화면 (목차, 태그, 관련 프로젝트, 복사 버튼)
│   ├── components/
│   │   ├── PostList.astro         날짜 + 제목 텍스트 목록
│   │   └── SocialLinks.astro      GitHub/메일 아이콘 링크
│   ├── pages/                     파일 경로 = URL
│   │   ├── index.astro            홈
│   │   ├── about.astro            About (내용은 src/about.md를 import)
│   │   ├── posts/index.astro, posts/[...slug].astro
│   │   ├── notes/index.astro, notes/[...slug].astro
│   │   ├── projects/index.astro, projects/[...slug].astro
│   │   ├── tags/[tag].astro       태그별 목록
│   │   ├── rss.xml.ts             RSS
│   │   └── 404.astro
│   └── styles/global.css          모든 스타일
├── astro.config.mjs               site 주소, Shiki 테마
├── package.json / package-lock.json
├── tsconfig.json
├── .gitignore                     node_modules/, dist/, .astro/, .DS_Store
├── README.md                      사용자용 사용 안내
└── HANDOFF.md                     이 문서
```

`CLAUDE.md`는 존재하지 않는다.

#### 그림 1. 소스 구성 요소 간 의존 관계

```mermaid
flowchart LR
    subgraph CONTENT["콘텐츠 (사용자가 주로 수정)"]
        P["src/content/posts/*.md"]
        N["src/content/notes/*.md"]
        J["src/content/projects/*.md"]
        A["src/about.md"]
        C["src/consts.ts"]
    end
    subgraph LOGIC["규칙 · 공통 로직"]
        CFG["content.config.ts<br/>스키마 검증"]
        LIB["lib.ts<br/>getWritings / tagSlug / formatDate"]
    end
    subgraph VIEW["화면"]
        BL["BaseLayout.astro<br/>사이드바 · 테마 · SEO"]
        PL["PostLayout.astro<br/>상세 · 목차 · 복사"]
        COMP["PostList / SocialLinks"]
        PG["pages/**"]
        CSS["styles/global.css"]
    end
    P --> CFG
    N --> CFG
    J --> CFG
    CFG --> LIB
    LIB --> PG
    A --> PG
    C --> BL
    C --> COMP
    PG --> PL
    PG --> BL
    PL --> BL
    PG --> COMP
    CSS --> BL
    PG --> DIST["dist/ (정적 HTML)"]
```

**그림 설명**
- **콘텐츠:** 사용자가 일상적으로 수정하는 파일은 왼쪽 묶음뿐이다. 글을 쓸 때는 `src/content/` 아래에 파일을 추가하고, 개인 정보는 `consts.ts`, 자기소개는 `about.md`에서 고친다.
- **규칙·공통 로직:** `content.config.ts`가 Frontmatter를 검증한다. 필수 값이 없거나 형식이 틀리면 **빌드가 실패**하므로, 잘못된 글이 배포되지 않는다. `lib.ts`의 `getWritings()`는 글을 최신순으로 정렬하고, 배포 빌드에서는 draft 글을 제외한다.
- **화면:** 모든 페이지는 `BaseLayout`을 거친다. Posts와 Notes 상세는 그 위에 `PostLayout`을 한 겹 더 쓴다. 스타일은 `global.css` 하나에서 전부 관리한다.
- **결과물:** `astro build`의 결과는 `dist/`의 순수 정적 파일이다. 서버 없이 GitHub Pages에서 그대로 서비스할 수 있다.

### 2.3 구현된 페이지와 기능 **[실제, 빌드 결과 기준]**

빌드 시 생성되는 경로(현재 콘텐츠 기준 10페이지 + RSS):

| 경로 | 파일 | 내용 |
|---|---|---|
| `/` | `pages/index.astro` | 인사말(`SITE.author`, `SITE.description`) → `src/about.md` 본문 → 최근 글 5개 → 최근 노트 5개 → 프로젝트(`order` 순 3개) |
| `/posts/` | `pages/posts/index.astro` | 전체 글 목록 (날짜, 제목, 설명) |
| `/posts/<id>/` | `pages/posts/[...slug].astro` | 글 상세 (`PostLayout`) |
| `/notes/`, `/notes/<id>/` | `pages/notes/*` | Posts와 동일한 구조 |
| `/projects/` | `pages/projects/index.astro` | 프로젝트 목록 (제목, 설명, 기술) |
| `/projects/<id>/` | `pages/projects/[...slug].astro` | 프로젝트 상세 + 서비스/GitHub 링크 + **관련 글 자동 목록** |
| `/about/` | `pages/about.astro` | `src/about.md` 본문 |
| `/tags/<slug>/` | `pages/tags/[tag].astro` | 태그별 글 목록 (Posts + Notes 합산) |
| `/rss.xml` | `pages/rss.xml.ts` | Posts + Notes RSS (draft 제외) |
| `/404.html` | `pages/404.astro` | 404 페이지 |

#### 그림 2. 사이트 화면 구성과 이동 경로

```mermaid
flowchart TD
    SB["왼쪽 사이드바 (모든 페이지 공통)<br/>사이트 제목 · Posts · Notes · Projects · About<br/>GitHub 아이콘 · 메일 아이콘 · 테마 전환 버튼"]
    HOME["/ 홈<br/>인사말 + About 본문 + 최근 글/노트 + 프로젝트"]
    PL["/posts/ 목록"]
    PD["/posts/id/ 상세"]
    NL["/notes/ 목록"]
    ND["/notes/id/ 상세"]
    JL["/projects/ 목록"]
    JD["/projects/id/ 상세"]
    AB["/about/"]
    TG["/tags/slug/"]
    SB --> HOME
    SB --> PL
    SB --> NL
    SB --> JL
    SB --> AB
    HOME --> PD
    HOME --> ND
    HOME --> JD
    PL --> PD
    NL --> ND
    JL --> JD
    PD -- "#태그" --> TG
    ND -- "#태그" --> TG
    TG --> PD
    TG --> ND
    PD -- "project 지정 시" --> JD
    ND -- "project 지정 시" --> JD
    JD -- "관련 글" --> PD
    JD -- "관련 글" --> ND
```

**그림 설명**
- **사이드바:** 데스크톱(화면 폭 860px 초과)에서는 왼쪽에 세로로 고정(sticky)된다. 860px 이하에서는 상단 가로 메뉴로 바뀐다(제목과 아이콘이 첫 줄, 메뉴가 둘째 줄).
- **태그:** 글 상세의 `#태그`를 누르면 해당 태그 페이지로 이동한다. 태그 페이지는 Posts와 Notes를 합쳐 최신순으로 보여준다. 태그 전체 목록 페이지(`/tags/`)는 없다.
- **프로젝트 연결:** 글 Frontmatter에 `project: click-checker`를 적으면 두 방향으로 연결된다. 글 하단에 "관련 프로젝트" 링크가 생기고, 프로젝트 상세 하단 "관련 글"에 그 글이 나타난다. 별도의 관계 파일 없이 Frontmatter 한 줄로 동작한다.
- **About 본문:** 홈과 `/about/`이 같은 `src/about.md`를 import하므로, 한 파일만 고치면 두 곳이 함께 바뀐다.

#### 기능 목록

| 기능 | 구현 위치 | 동작 |
|---|---|---|
| Markdown 렌더링 | Astro 기본 | 제목, 목록, 인용, 표, 이미지, 링크, 인라인 코드, 수평선 |
| 코드 하이라이팅 | `astro.config.mjs`의 `shikiConfig` | 라이트/다크 테마를 함께 생성하고, CSS가 `data-theme`에 맞춰 다크 색을 적용 |
| 코드 복사 버튼 | `PostLayout.astro` 하단 `<script>` | `.prose pre`마다 "복사" 버튼 추가. 데스크톱은 hover 시 표시, 터치 기기는 항상 표시. **Posts/Notes 상세에서만 동작** (프로젝트 상세, About에는 없음) |
| 목차 | `PostLayout.astro` | h2/h3가 3개 이상일 때만 `<details open>` 목차 표시 |
| 다크/라이트 전환 | `BaseLayout.astro`(`<head>` 인라인 스크립트 + 버튼 스크립트), `global.css` | 저장된 선택이 없으면 시스템 설정을 따르고, 버튼으로 바꾸면 `localStorage('theme')`에 저장. `<html data-theme>` 값으로 CSS 변수를 전환 |
| 태그 | `lib.ts`의 `tagSlug()`, `tags/[tag].astro` | `"Spring Boot"` → `/tags/spring-boot/` (공백을 `-`로, 소문자로 변환) |
| draft | `lib.ts`의 `getWritings()` | `draft: true`인 글은 개발 서버에서만 보이고(목록에 `draft` 배지), 배포 빌드, RSS, 태그 페이지에서는 빠짐 |
| SEO 메타 | `BaseLayout.astro` | title, description, canonical, og:type/title/description/url, RSS alternate, generator |
| RSS | `rss.xml.ts` | Posts + Notes, 최신순, draft 제외 |
| 반응형 | `global.css` | 860px 이하 상단 메뉴, 560px 이하 목록의 날짜와 제목을 세로 배치, 표는 가로 스크롤 |
| 아이콘 링크 | `SocialLinks.astro`(사이드바), `pages/index.astro`(홈 인사말 아래) | GitHub은 **공식 GitHub 마크**(Primer Octicons `mark-github-16`, MIT), 메일은 봉투 아이콘(`mailto:`). `LINKS.email`이 빈 문자열이면 메일 아이콘·버튼 숨김 |

### 2.4 주요 설계 판단과 변경 이력

| 판단 | 이유 |
|---|---|
| Astro 기본 프로젝트에서 직접 구현 (테마 미사용) | 요구사항상 단순성 우선. 사용자가 전체 코드를 읽을 수 있는 분량(소스 약 20개 파일) 유지 |
| Header/Footer를 별도 컴포넌트로 나누지 않고 `BaseLayout`에 포함 | 분량이 작아 분리하면 파일만 늘어남 |
| 공통 컴포넌트는 `PostList`, `SocialLinks` 두 개만 | 실제로 여러 곳에서 반복되는 것만 분리 (PostList는 홈, 목록, 태그, 프로젝트 관련 글에서 사용) |
| Posts와 Notes가 같은 스키마(`writing`) 공유 | 글을 쓰는 방식은 같고 성격만 다름. 폴더만 다르게 관리 |
| 이미지는 `public/images/`에 두고 절대 경로로 참조 | Astro 이미지 최적화를 쓰려면 의존성이 추가됨. 단순성을 우선해 사용하지 않음 |
| GitHub Pages **사용자 사이트**(`<username>.github.io`) 기준, `base` 미설정 | 프로젝트 사이트로 배포하면 모든 내부 링크에 base 접두사가 필요해 코드가 복잡해짐 |
| About 본문을 `src/about.md`로 분리 | 홈 첫 화면과 `/about`에서 같은 내용을 쓰기 위함 (사용자 요청) |
| 테마를 `@media (prefers-color-scheme)`에서 `data-theme` 방식으로 변경 | 사용자가 전환 버튼을 요청. 초기값은 여전히 시스템 설정을 따름 |
| 상단 헤더 메뉴를 왼쪽 사이드바로 변경 | 사용자 요청 |
| 본문 최대 폭 720px → 840px → 1000px | 사용자가 좌우 여백이 넓고 화면이 좁다고 두 차례 지적. `--content-width` 변수 하나로 조절 |
| 예시 다이어그램 SVG를 회색 단색으로 변경 | `<img>`로 넣은 SVG는 페이지의 `data-theme`를 알 수 없어, 두 테마 모두에서 보이는 색으로 처리 |
| GitHub 아이콘: 일반 `</>` 아이콘 → 공식 GitHub 마크 | 처음에는 로고를 손으로 그리지 않으려고 일반 아이콘을 썼음. 사용자 요청으로 GitHub 공식 아이콘 세트(Primer Octicons, MIT 라이선스)의 `mark-github-16.svg` path를 그대로 넣음. 사이드바와 홈 두 곳에 있으므로 함께 관리 |

**변경 순서:**
1. 최초 구현 (상단 헤더, 시스템 다크 모드)
2. 다크 모드에서 예시 SVG의 화살표가 보이지 않던 문제 수정, 모바일 메뉴 간격 조정
3. 홈 About, 아이콘 링크, 왼쪽 사이드바, 테마 버튼 추가
4. 본문 폭 확대
5. (사용자 PC 점검) 남아 있던 옛 About 페이지 `src/pages/about.md` 삭제. About 본문을 `src/about.md`로 옮길 때 지워지지 않아 `src/pages/about.astro`와 같은 `/about/` 경로를 두고 충돌하고 있었다. 옛 파일에만 있던 "프로젝트", "연락처" 섹션은 옮기지 않았다(연락처는 `USERNAME` 임시값이었고 링크는 사이드바 아이콘에 있음)
6. 본문 최대 폭 840px → 1000px (사용자가 화면이 좁다고 지적)

### 2.5 초기 요구사항(또는 초기 구조 예시)과 달라진 부분

| 초기 계획/예시 **[계획]** | 실제 **[실제]** |
|---|---|
| `components/Header.astro`, `Footer.astro` | 없음. `BaseLayout.astro`에 포함 |
| `layouts/BaseLayout.astro`, `PostLayout.astro` | 계획대로 존재 |
| `pages/about.astro` | 존재. 다만 본문은 `src/about.md`에 있음 |
| (예시에 없음) | `src/consts.ts`, `src/lib.ts`, `components/PostList.astro`, `components/SocialLinks.astro`, `pages/tags/[tag].astro`, `pages/rss.xml.ts`, `pages/404.astro`, `pages/projects/[...slug].astro` 추가 |
| 홈: 간단한 소개 + 외부 링크 + 최근 글/노트 + 프로젝트 + 단순한 헤더/푸터 | 홈에 About 본문 전체를 포함. 외부 링크는 사이드바 아이콘으로 이동. 헤더 대신 왼쪽 사이드바 |
| 다크 모드: 시스템 설정 활용 | 시스템 설정을 초기값으로 쓰고, 수동 전환 버튼 추가 |
| 프로젝트 상세 페이지: "필요하다면" | 구현함 (관련 글 자동 연결 포함) |
| SEO 기본 메타데이터 | 구현. 단 sitemap, og:image는 없음 |
| Mermaid, 수식, 검색, Obsidian 연동 | 계획대로 **미구현** (향후 후보) |

---

## 3. 콘텐츠 관리 및 발행 방법

### 3.1 Markdown 저장 위치

| 콘텐츠 | 위치 | URL |
|---|---|---|
| 기술 글 | `src/content/posts/<id>.md` | `/posts/<id>/` |
| 기술 노트 | `src/content/notes/<id>.md` | `/notes/<id>/` |
| 프로젝트 | `src/content/projects/<id>.md` | `/projects/<id>/` |
| 자기소개 | `src/about.md` (Frontmatter 없음) | `/`(홈)와 `/about/` |
| 사이트 정보 | `src/consts.ts` | 전역 |

- `<id>`는 **파일 이름에서 자동으로 만들어진다** (Astro glob loader). URL에 그대로 쓰이므로 영문 소문자와 `-`를 권장한다. 예: `jpa-dirty-checking.md`
- 로더 패턴은 `**/*.md`이므로 하위 폴더도 인식한다. 다만 하위 폴더를 쓰면 id에 폴더 경로가 포함된다. 이 동작은 **실제로 검증하지 않았다.**
- `.mdx`는 인식하지 않는다 (MDX 미도입).

### 3.2 Frontmatter 규칙 (`src/content.config.ts` 기준)

**Posts / Notes (공통 스키마 `writing`)**

| 필드 | 필수 | 타입 | 설명 |
|---|---|---|---|
| `title` | **필수** | string | 제목 |
| `pubDate` | **필수** | date | `2026-12-06` 형식 권장 |
| `description` | 선택 | string | 목록, RSS, meta description에 사용 |
| `updatedDate` | 선택 | date | 상세에 "수정 YYYY-MM-DD" 표시 |
| `tags` | 선택 | string[] | 기본값 `[]` |
| `draft` | 선택 | boolean | 기본값 `false`. `true`면 배포에서 제외 |
| `project` | 선택 | projects 참조 | 프로젝트 **파일명**(예: `click-checker`). 존재하지 않는 id를 쓰면 빌드 오류 |

```yaml
---
title: "JPA에서 save()를 생략해도 되는 이유"
description: "JPA의 변경 감지와 영속성 컨텍스트에 관한 기술 노트"
pubDate: 2026-12-06
tags: [Java, JPA]
project: click-checker   # 선택
draft: false             # 선택
---
```

**Projects**

| 필드 | 필수 | 타입 | 설명 |
|---|---|---|---|
| `title` | **필수** | string | |
| `description` | **필수** | string | 한 줄 소개 |
| `tech` | 선택 | string[] | `·`로 이어서 표시 |
| `url` | 선택 | URL | 서비스 링크. URL 형식이 아니면 빌드 실패 |
| `github` | 선택 | URL | 저장소 링크 |
| `order` | 선택 | number | 기본값 0. 작은 값이 먼저 표시 |

### 3.3 콘텐츠 종류별 처리 방식

- **Posts / Notes:** `getWritings()`로 가져와 `pubDate` 내림차순으로 정렬한다. 상세 페이지는 `PostLayout`을 쓴다. 두 컬렉션의 차이는 폴더, URL, 목록 제목뿐이고 처리 로직은 같다.
- **Projects:** `getCollection('projects')`를 `order` 오름차순으로 정렬한다. 상세에서는 본문 Markdown을 렌더링하고, `project`로 자신을 참조하는 Posts/Notes를 "관련 글"로 모은다. 프로젝트에는 draft 개념이 없다.
- **About:** `src/about.md`를 일반 Markdown 모듈로 import해서 렌더링한다(콘텐츠 컬렉션 아님). 홈에서는 `.prose.about` 클래스로 h2 크기를 줄여 보여준다.
- **Tags:** 빌드 시 공개 글의 태그를 모아 slug별로 페이지를 만든다. 대소문자만 다른 태그(`Java`와 `java`)는 같은 페이지로 합쳐지고, 표시 이름은 마지막으로 처리된 값을 쓴다.

### 3.4 이미지 및 첨부 파일

- 파일을 `public/` 아래에 두면 빌드 시 **그대로 복사**된다. 권장 위치는 `public/images/<글 id>/파일명`이다.
- 본문에서는 `/`로 시작하는 절대 경로로 참조한다.

  ```markdown
  ![영속성 컨텍스트 구조](/images/jpa-dirty-checking/persistence-context.png)
  ```

- PDF 같은 첨부 파일도 같은 방식(`public/files/...` → `/files/...`)을 쓰면 된다. 다만 현재 첨부 파일 예시는 없고 **검증하지 않았다.**
- 이미지 최적화(리사이즈, WebP 변환)는 하지 않는다. 큰 이미지는 올리기 전에 직접 줄이는 것이 좋다.
- 주의할 점이 하나 있다. SVG를 `<img>`로 넣으면 사이트의 다크/라이트 전환을 따라가지 않는다. 두 테마에서 모두 보이는 색으로 만들어야 한다(`public/images/example-diagram.svg` 참고).

### 3.5 내부 링크 처리

- 코드와 본문 모두 **루트 기준 절대 경로**를 쓴다. 예: `/posts/`, `/notes/how-to-write-a-note/`, `/projects/click-checker/`
- 페이지 URL은 끝에 `/`가 붙는 디렉터리 형식이다. Astro 기본 설정상 빌드 결과는 `posts/<id>/index.html`이다.
- 태그 링크는 반드시 `tagSlug()`를 거쳐 만든다.
- 이 방식은 `base`가 없는 **사용자 사이트**를 전제로 한다. 프로젝트 사이트(`/<repo>/`)로 바꾸면 모든 절대 경로를 고쳐야 한다(5.2 참고).
- 빌드 결과의 내부 링크 111개를 스크립트로 검사한 결과 깨진 링크는 0개였다(최초 구현 시점 기준).

### 3.6 콘텐츠 추가 및 수정 절차

1. 해당 폴더에 `.md` 파일을 추가하거나 수정한다.
2. `npm run dev`로 확인한다. 저장하면 브라우저에 즉시 반영된다.
3. Frontmatter 오류가 있으면 개발 서버와 빌드에서 오류 메시지가 나온다.
4. Git commit 후 `main`에 push하면 자동 배포된다(저장소가 생긴 뒤부터).

`[예시]`가 붙은 두 파일(`posts/markdown-example.md`, `notes/how-to-write-a-note.md`)은 표현 확인용이다. 실제 글을 쓴 뒤 삭제하면 된다. 예시 글이 참조하는 `public/images/example-diagram.svg`도 함께 지워도 된다.

### 3.7 로컬 미리보기, 빌드, 배포

```bash
npm install        # 최초 1회 (Node 22.23.4 이상)
npm run dev        # http://localhost:4321
npm run build      # dist/ 생성
npm run preview    # dist/ 미리보기
```

#### 그림 3. 발행 흐름과 현재 진행 위치

```mermaid
flowchart LR
    A["1단계: Markdown 작성/수정<br/>src/content/..."] --> B["2단계: npm run dev<br/>로컬 확인"]
    B --> C["3단계: git commit & push<br/>main 브랜치"]
    C --> D["4단계: GitHub Actions<br/>withastro/action@v6<br/>npm ci + astro build"]
    D --> E["5단계: actions/deploy-pages@v5"]
    E --> F["6단계: https://USERNAME.github.io"]

    classDef done fill:#e8f5e9,stroke:#2e7d32,color:#1b5e20;
    classDef todo fill:#fff3e0,stroke:#e65100,color:#bf360c;
    class A,B done;
    class C,D,E,F todo;
```

**그림 설명**
- **초록색 (1~2단계):** 현재 바로 할 수 있는 단계다. 개발 서버와 빌드 모두 정상 동작을 확인했다.
- **주황색 (3~6단계):** 아직 한 번도 실행되지 않았다. Git 저장소와 GitHub 원격 저장소가 아직 없기 때문이다.
- **배포 전 준비(사용자 작업):**
  1. `astro.config.mjs`의 `site` 수정
  2. `<username>.github.io` 이름의 공개 저장소 생성
  3. `package-lock.json`을 포함해 push
  4. 저장소 **Settings → Pages → Source를 "GitHub Actions"로 설정**
- **배포 트리거:** 워크플로는 `main` 브랜치 push와 수동 실행(`workflow_dispatch`)으로 동작한다. 기본 브랜치 이름이 다르면 `deploy.yml`의 `branches`를 수정해야 한다.

---

## 4. 현재 작업 상태

### 4.1 완료된 작업

- Astro 7 프로젝트 구성, 콘텐츠 컬렉션 3종(posts, notes, projects)
- 홈, Posts/Notes 목록 및 상세, Projects 목록 및 상세, About, 태그, RSS, 404
- 코드 하이라이팅(라이트/다크), 코드 복사 버튼, 목차, draft, 관련 프로젝트 연결
- 왼쪽 사이드바(모바일에서는 상단 메뉴), 다크/라이트 전환 버튼, GitHub/메일 아이콘 링크
- 기본 SEO 메타데이터, favicon
- GitHub Pages 배포 워크플로 파일 작성
- 사용자용 `README.md`

### 4.2 미완료 작업 (대부분 사용자 정보가 필요함)

| 항목 | 위치 | 현재 값 |
|---|---|---|
| 배포 주소 | `astro.config.mjs` → `site` | `https://USERNAME.github.io` |
| 사이트 제목 / 작성자 | `src/consts.ts` → `SITE.title`, `SITE.author` | `Dev Log`, `이름` |
| GitHub 링크 | `src/consts.ts` → `LINKS.github` | `https://github.com/USERNAME` |
| 메일 | `src/consts.ts` → `LINKS.email` | `USERNAME@gmail.com` (임시값이지만 아이콘이 표시됨) |
| 자기소개, 기술, 이력 | `src/about.md` | "작성 예정", TODO 주석 |
| Click Checker GitHub 링크, 상세 내용 | `src/content/projects/click-checker.md` | `github` 주석 처리, 본문 "작성 예정" |
| 실제 글 | `src/content/posts`, `notes` | `[예시]` 글만 있음 |
| Git 저장소 생성, 첫 push, Pages 설정 | — | 미진행 |

`grep -rn "TODO\|USERNAME" --exclude-dir=node_modules .`로 남은 항목을 모두 찾을 수 있다.

**주의:** 임시값이 남아 있어도 빌드는 성공한다. 이름, 링크, 메일, 자기소개를 사용자에게 확인받지 않고 **임의로 채우지 않는다.**

### 4.3 발견된 문제점과 개선 여지 (모두 미수정)

| 구분 | 내용 | 영향 |
|---|---|---|
| 오래된 주석 | `astro.config.mjs`의 Shiki 주석이 "CSS에서 시스템 설정에 따라 전환"이라고 되어 있음. 실제로는 `data-theme`(버튼 + 시스템 초기값)으로 전환 | 동작 영향 없음. 주석만 부정확 |
| 날짜 시간대 | `formatDate()`가 `toISOString()`(UTC)을 씀. `pubDate`에 시간과 KST 오프셋을 넣으면(예: `2026-12-06T08:00+09:00`) 하루 전 날짜로 표시될 수 있음 | 날짜만 쓰면(`2026-12-06`) 문제없음 |
| 태그 특수문자 | `tagSlug()`는 공백만 `-`로 바꿈. `/`, `#`, `?`가 들어간 태그(예: `C#`, `CI/CD`)는 URL이 깨질 수 있음 | 해당 태그를 쓸 때만 발생. 검증 안 함 |
| 메일 임시값 | `LINKS.email`에 임시 주소가 있어 아이콘이 표시됨 | 배포 전에 반드시 수정 |
| 복사 버튼 범위 | 프로젝트 상세와 About의 코드 블록에는 복사 버튼 없음 | 의도된 범위이지만 일관성은 떨어짐 |
| 없음 | sitemap, og:image, 태그 전체 목록 페이지 | 기능 부재. 필요할 때 검토 |
| 테마 버튼 접근성 | 버튼의 `aria-label`은 고정 문구이고, 현재 상태를 `aria-pressed`로 알려주지 않음 | 경미 |

### 4.4 추가 검증이 필요한 사항

작업 환경에서 **확인한 것**:
- `npm run build` 성공 (10페이지)
- 개발 서버에서 모든 경로 200 응답, 없는 경로 404
- 새 `.md` 추가 시 목록, 상세, 태그, 프로젝트 관련 글에 즉시 반영
- draft가 개발 서버에서만 보이고 빌드와 RSS에서 제외됨
- 내부 링크 깨짐 0건
- Playwright로 1280/1440/1024/390px 렌더링, 가로 스크롤 없음, 콘솔 오류 없음
- 테마 버튼: 라이트 → 다크 전환, 페이지 이동 후 유지, 재클릭 시 복귀

사용자 PC(WSL)에서 **확인한 것** (2026-12-06):
- Node 22.23.5(nvm 기본값)에서 `npm ci` 성공 (207개 패키지, 취약점 0건)
- `npm run build` 성공 (10페이지, `/about/` 경로 충돌 경고 없음)

**확인하지 못한 것**:
- GitHub Actions 실제 실행과 GitHub Pages 배포
- 사용자 PC에서의 `npm run dev`와 브라우저 화면 확인
- 코드 복사 버튼을 실제로 눌러 클립보드에 복사되는지 (버튼이 생성되는 것까지만 확인)
- 실제 iOS/Android 기기, Safari, Firefox (Chromium으로만 확인)
- `astro check`(타입 검사): `@astrojs/check` 미설치로 실행하지 않음. 빌드만 확인
- 하위 폴더 콘텐츠의 id 생성 방식, 첨부 파일(PDF 등) 링크

### 4.5 Git 및 GitHub 저장소 상태

- 프로젝트 폴더는 **Git 저장소가 아니다** (`git init` 안 함).
- GitHub 원격 저장소도 **없다.**
- 프로젝트는 Claude 작업 환경에서 만들어져 사용자에게 **zip 파일로 전달**되었다. 마지막 전달본은 2026-12-06 01:51(KST)이고, 본문 폭 840px 수정까지 포함한다.
- 사용자 PC에 있는 사본이 최신 전달본과 같은지는 **확인할 수 없다.** 사용자가 이후 직접 수정했을 수 있으므로, 이어받는 쪽은 사용자의 실제 폴더를 기준으로 작업해야 한다.
- 위치: 사용자 PC의 WSL `~/projects/github/developer-blog`.
- zip에 `node_modules`가 함께 들어 있었는데, Windows에서 풀리면서 실행 권한과 심볼릭 링크가 사라져 `astro: Permission denied`로 실행되지 않았다. `node_modules`를 지우고 `npm ci`로 다시 설치해 해결했다. **프로젝트를 옮길 때는 `node_modules`를 빼고 옮긴 뒤 `npm ci`로 설치한다.**
- 같은 이유로 생긴 `HANDOFF.md:Zone.Identifier`(Windows 다운로드 표시 파일)가 남아 있다. 프로젝트와 무관하며 지워도 된다.
- `.gitignore`는 이미 준비되어 있다 (`node_modules/`, `dist/`, `.astro/`, `.DS_Store`).

### 4.6 배포 설정 및 배포 여부

- `.github/workflows/deploy.yml`: `main` push 또는 수동 실행 → `actions/checkout@v7` → `withastro/action@v6`(Node 24, lockfile로 패키지 매니저 감지) → `actions/deploy-pages@v5`. 권한은 `contents: read`, `pages: write`, `id-token: write`.
- 워크플로 내용은 작성 시점의 Astro 공식 GitHub Pages 배포 가이드를 따랐다.
- **현재 배포되지 않았다.** 공개 URL이 없다.

---

## 5. 향후 작업 시 주의 사항

### 5.1 유지해야 할 설계 원칙

1. **콘텐츠는 Markdown 파일 하나로 완결한다.** 글 하나를 발행하려고 여러 파일을 수정하게 만드는 구조(인덱스 파일, 별도 메타데이터 파일 등)를 만들지 않는다.
2. **Frontmatter 필수 항목을 늘리지 않는다.** Posts/Notes는 현재 `title`, `pubDate`만 필수다. 새 필드가 필요하면 `.optional()` 또는 `.default()`로 추가한다.
3. **텍스트 중심의 미니멀 디자인을 유지한다.** 흑백/회색, 카드·그림자·그라데이션·애니메이션 없음, 목록은 텍스트 형식.
4. **서버, DB, 외부 서비스에 의존하지 않는다.** 결과물은 항상 `dist/`의 정적 파일이어야 한다.
5. **확인되지 않은 사용자 정보와 성과를 작성하지 않는다.** 이름, 경력, 프로젝트 성과, 수치는 사용자가 제공한 것만 쓴다.
6. **Inner-Lab의 역할(학습 기록, 지식 연결)을 이 사이트에 다시 구현하지 않는다.**

### 5.2 코드 수정 시 주의할 부분

- **`site` / `base`:** 모든 내부 링크가 `/`로 시작하는 절대 경로다. 저장소 이름이 `<username>.github.io`가 아니어서 `base`를 설정해야 한다면, 코드(`href="/..."`, ``` `/${entry.collection}/...` ```, `/tags/...`, `/rss.xml`, `/favicon.svg`)와 Markdown 본문의 링크·이미지 경로를 **모두** 고쳐야 한다. 사용자 사이트 방식을 유지하는 것이 가장 단순하다.
- **콘텐츠 스키마 변경:** 필드를 필수로 바꾸거나 이름을 바꾸면 기존 글 전체의 빌드가 깨진다. `content.config.ts` 변경은 기존 `.md` 파일 수정과 함께 해야 한다.
- **draft 필터:** 공개 글은 반드시 `getWritings()`로 가져온다. `getCollection('posts')`를 직접 쓰면 배포 빌드에 draft 글이 노출된다.
- **태그 URL:** 태그 링크와 태그 페이지 생성 모두 `tagSlug()`를 써야 한다. 한쪽만 바꾸면 링크가 깨진다.
- **테마:**
  - 다크 색은 `global.css`의 `:root[data-theme='dark']`에서만 정의한다. `@media (prefers-color-scheme)`로 색을 추가하면 버튼 선택과 충돌한다.
  - `<head>`의 인라인 스크립트(`is:inline`)는 첫 화면 깜빡임을 막는 역할이라 위치를 옮기지 않는다.
  - Shiki 다크 색은 `[data-theme='dark'] .astro-code` 규칙에 의존한다.
- **레이아웃 폭:** `--content-width`(1000px), `--sidebar-width`(180px), `.layout`의 `gap`(56px), 사이드바가 상단으로 바뀌는 기준(860px)은 함께 영향을 준다. 폭을 크게 늘리면 860px 기준도 같이 검토한다.
- **복사 버튼 스크립트:** `pre`를 `.code-block` div로 감싸는 DOM 조작을 한다. 코드 블록 마크업이나 CSS를 바꿀 때 함께 확인한다.
- **About:** `src/about.md`는 홈과 `/about` 두 곳에서 쓰인다. `#`(h1)을 넣으면 홈에서 제목이 중복되므로 `##`부터 쓴다. `src/pages/` 아래에 `about.md`를 다시 만들지 않는다(`about.astro`와 경로가 충돌한다).
- **Node 버전:** Astro 7은 Node 22.23.4 이상이 필요하다. 낮은 버전에서는 `Node.js vX is not supported by Astro!`로 바로 멈춘다. 사용자 PC는 nvm으로 관리하며 기본값이 22.23.5다(이전 22.22.2도 설치되어 있음).
- **문서 동기화:** 구조를 바꾸면 `README.md`(사용자용)와 이 `HANDOFF.md`도 함께 고친다.

### 5.3 복잡한 기능·기술 도입을 피하기 위한 기준

새 기능이나 의존성을 추가하기 전에 다음을 확인한다.

1. **실제 필요가 확인되었는가?** 사용자가 요청했거나 실제 글을 쓰다가 막힌 경우에만 추가한다. "나중에 필요할 것 같아서"는 이유가 되지 않는다.
2. **Astro 기본 기능이나 수십 줄 이내의 코드로 해결되는가?** 그렇다면 라이브러리를 추가하지 않는다.
3. **런타임 의존성이 늘어나는가?** 현재 2개(`astro`, `@astrojs/rss`)다. 하나라도 늘릴 때는 이유를 문서에 남긴다.
4. **사용자가 AI 없이 코드를 읽고 고칠 수 있는가?** 추상화 계층, 설정 파일, 빌드 단계가 늘어나면 거절한다.
5. **글쓰기 부담이 늘어나는가?** Frontmatter 필드, 파일 수, 수동 단계가 늘어나는 변경은 피한다.
6. **운영 부담이 생기는가?** 외부 서비스 계정, API 키, 서버, 정기 갱신이 필요한 기능(댓글, 분석, 검색 서비스 등)은 도입하지 않는다.

**향후 후보와 가장 가벼운 추가 방법 (참고용, 미검증)**

| 후보 | 가벼운 방법 | 주의점 |
|---|---|---|
| Mermaid | 해당 글에서만 클라이언트 스크립트로 렌더링하거나, 빌드 시 SVG로 변환 | 전체 페이지에 큰 JS가 붙지 않게 할 것 |
| sitemap | `@astrojs/sitemap` | 의존성 +1 |
| 검색 | Pagefind 같은 정적 검색 | 글이 충분히 쌓인 뒤 검토 |
| Obsidian 글 발행 | 위키링크 `[[...]]`, 이미지 임베드 `![[...]]`를 표준 Markdown으로 바꾸는 수동 정리 또는 작은 변환 스크립트 | 자동 동기화는 범위 밖 |

#### 그림 4. 새 기능 요청을 받았을 때의 판단 순서

```mermaid
flowchart TD
    Q["새 기능 / 기술 도입 요청"] --> R{"사용자가 요청했거나<br/>실제로 필요가 확인되었나?"}
    R -- 아니오 --> X["도입하지 않음<br/>향후 후보로만 기록"]
    R -- 예 --> S{"Astro 기본 기능이나<br/>짧은 코드로 가능한가?"}
    S -- 예 --> T["직접 구현<br/>기존 파일 안에서 최소 변경"]
    S -- 아니오 --> U{"의존성 추가 없이<br/>다른 방법이 있는가?"}
    U -- 예 --> T
    U -- 아니오 --> V{"글쓰기 · 운영 부담이<br/>늘어나는가?"}
    V -- 예 --> W["사용자에게 장단점 설명 후 결정 요청"]
    V -- 아니오 --> Y["의존성 추가<br/>README · HANDOFF에 이유 기록"]
    T --> Z["npm run build 확인<br/>README · HANDOFF 갱신"]
    Y --> Z
```

**그림 설명**
- **첫 질문은 "필요한가"다.** 기술적으로 가능한지보다 실제 필요가 먼저다. 요구사항 문서의 "향후 확장 후보"는 계획일 뿐이며, 지금 구현할 대상이 아니다.
- **기본 기능과 짧은 코드 우선:** 이 프로젝트에서 목차, 태그, 복사 버튼, 테마 전환은 모두 라이브러리 없이 각각 수십 줄 이내로 구현했다. 같은 수준으로 해결된다면 그 방식을 따른다.
- **사용자 결정이 필요한 경우:** 의존성을 늘리면서 글쓰기나 운영 부담까지 생긴다면, AI가 혼자 결정하지 않고 사용자에게 장단점을 설명한 뒤 결정을 받는다.
- **마무리 공통 단계:** 어떤 경우든 변경 후에는 빌드를 확인하고 문서(README, HANDOFF)를 현재 상태에 맞게 고친다.

---

## 부록. 참고 정보

- **초기 참고 사이트:** https://hyune-c.github.io/ (저장소 https://github.com/Hyune-c/Hyune-c.github.io). 페이지 meta generator 기준 Astro 5.18.1 사용자 사이트임을 확인했다. 저장소는 최상위 파일 목록만 확인했고 내부 소스는 보지 못했다. 구조와 디자인을 복제하지 않았다.
- **사용자 관련 확인된 사실 (요구사항 문서 기준):** Java/Spring Boot 중심, 관심 기술(DDD, MSA, Kafka, Elasticsearch, Spring AI), 개인 프로젝트 Click Checker(https://clickchecker.dev/, 웹 이벤트 수집 및 분석 서비스, Java·Spring Boot·PostgreSQL·Next.js·AWS). 이외의 성과, 수치, 경력은 제공받지 않았다.
- **Astro 문서:** Content Collections https://docs.astro.build/en/guides/content-collections/ · GitHub Pages 배포 https://docs.astro.build/en/guides/deploy/github/
