# developer-blog

Astro로 만든 개인 웹사이트이자 기술 블로그입니다. 왼쪽 사이드바 메뉴와 Posts(기술 글), Notes(기술 노트), Projects, About 페이지로 구성되어 있고, 홈 첫 화면에 자기소개가 표시됩니다.
서버나 DB 없이 Markdown 파일만으로 운영하며, GitHub Pages에 정적 사이트로 배포합니다.

## 사용 기술

| 기술 | 용도 |
|---|---|
| Astro 7 | 정적 사이트 생성, Markdown 렌더링, 코드 하이라이팅(Shiki 내장) |
| TypeScript | 콘텐츠 스키마와 간단한 로직 |
| Vanilla CSS | 스타일 (`src/styles/global.css` 파일 하나) |
| @astrojs/rss | RSS 피드 (`/rss.xml`) |
| GitHub Actions + Pages | 자동 빌드와 배포 |

런타임 의존성은 `astro`와 `@astrojs/rss` 두 개뿐입니다. Node.js 22.23.4 이상이 필요합니다.

## 디렉터리 구조

```text
src/
├── consts.ts             사이트 이름, 작성자, GitHub/Email 링크
├── about.md              자기소개 본문 (홈과 /about에 함께 표시)
├── content.config.ts     콘텐츠 종류별 Frontmatter 규칙
├── lib.ts                글 정렬, 날짜 형식, 태그 URL 변환 함수
├── content/
│   ├── posts/            기술 글 (.md)
│   ├── notes/            기술 노트 (.md)
│   └── projects/         프로젝트 소개 (.md)
├── layouts/
│   ├── BaseLayout.astro  공통 HTML, 왼쪽 사이드바, 푸터, 테마 전환, SEO 메타 태그
│   └── PostLayout.astro  글 상세 화면 (목차, 태그, 코드 복사 버튼)
├── components/
│   ├── PostList.astro    날짜와 제목으로 된 글 목록
│   └── SocialLinks.astro GitHub · 메일 아이콘 링크
├── pages/                파일 경로가 곧 URL
│   ├── index.astro       홈
│   ├── about.astro       About 페이지 (내용은 src/about.md)
│   ├── posts/ notes/ projects/   목록과 상세 페이지
│   ├── tags/[tag].astro  태그별 글 목록
│   ├── rss.xml.ts        RSS
│   └── 404.astro
└── styles/global.css     모든 스타일
public/                   이미지, 파비콘 등 그대로 복사되는 파일
.github/workflows/deploy.yml   배포 워크플로
```

## 로컬 실행과 빌드

```bash
npm install        # 처음 한 번
npm run dev        # http://localhost:4321 개발 서버 (파일을 저장하면 바로 반영)
npm run build      # dist/ 에 정적 파일 생성
npm run preview    # 빌드 결과 미리보기
```

## 글 작성

`src/content/posts/`(기술 글)나 `src/content/notes/`(노트)에 `.md` 파일을 추가하면 끝입니다. 파일 이름이 URL이 됩니다.
`src/content/posts/jpa-dirty-checking.md` → `/posts/jpa-dirty-checking/`

```yaml
---
title: "JPA에서 save()를 생략해도 되는 이유"   # 필수
pubDate: 2026-12-06                              # 필수
description: "목록과 검색엔진에 보일 한 줄 설명"   # 선택
updatedDate: 2026-12-10                          # 선택, 수정일 표시
tags: [Java, JPA]                                # 선택
draft: true                                      # 선택, true면 배포에서 제외 (개발 서버에서는 보임)
project: click-checker                           # 선택, 관련 프로젝트 파일명
---
```

- 목차: 본문에 `##`/`###` 제목이 3개 이상이면 자동으로 표시됩니다.
- 코드 블록: ```` ```java ```` 처럼 언어를 적으면 하이라이팅되고 복사 버튼이 붙습니다.
- `project`를 적으면 해당 프로젝트 상세 페이지 하단의 "관련 글"에 자동으로 표시됩니다.
- `[예시]`가 붙은 글 2개는 확인용입니다. 실제 글을 쓴 뒤 삭제하세요.

## 이미지

`public/images/`에 파일을 넣고 본문에서 `/images/` 경로로 참조합니다.

```markdown
![설명](/images/jpa/persistence-context.png)
```

글이 많아지면 `public/images/<글 파일명>/`처럼 폴더를 나누면 관리하기 쉽습니다.

## 프로젝트와 이력 수정

- 프로젝트: `src/content/projects/<이름>.md`. Frontmatter의 `title`, `description`, `tech`, `url`, `github`, `order`(작은 숫자부터 표시)를 수정하고, 본문에 상세 설명을 씁니다. 파일을 추가하면 목록과 상세 페이지가 생깁니다.
- 자기소개: `src/about.md`를 일반 Markdown처럼 수정합니다. 홈 첫 화면과 /about 페이지에 같이 반영됩니다.
- 이름, 사이트 제목, GitHub, 메일 주소(사이드바 아이콘 링크): `src/consts.ts`. `email`을 `''`로 비우면 메일 아이콘이 숨겨집니다.
- 아이콘 모양: `src/components/SocialLinks.astro`의 `<svg>`를 바꾸면 됩니다.

## 디자인 수정

모든 스타일은 `src/styles/global.css`에 있습니다.
- 색상, 글꼴, 본문·사이드바 너비: 파일 맨 위 `:root` 변수 (다크 모드 색은 바로 아래 `:root[data-theme='dark']`)
- 테마: 처음에는 시스템 설정을 따르고, 사이드바의 달/해 버튼으로 바꾸면 그 선택이 브라우저에 저장됩니다.
- 사이드바: `.sidebar` 구역. 화면 폭 860px 이하에서는 상단 가로 메뉴로 바뀝니다.
- 본문 Markdown 스타일: `.prose` 구역
- 코드 하이라이팅 테마: `astro.config.mjs`의 `shikiConfig.themes`

## 배포 (GitHub Pages)

1. `astro.config.mjs`의 `site`를 `https://<사용자명>.github.io`로 바꿉니다.
2. GitHub에 **`<사용자명>.github.io`** 라는 이름의 저장소를 만들고 이 프로젝트를 push합니다(기본 브랜치 `main`). `package-lock.json`도 함께 커밋합니다.
3. 저장소 **Settings → Pages → Source**를 **GitHub Actions**로 설정합니다.
4. 이후에는 `main`에 push할 때마다 자동으로 배포됩니다. 진행 상황은 Actions 탭에서 확인합니다.

```bash
git init && git add . && git commit -m "init"
git branch -M main
git remote add origin https://github.com/<사용자명>/<사용자명>.github.io.git
git push -u origin main
```

> 저장소 이름을 `<사용자명>.github.io`가 아닌 다른 이름(예: `blog`)으로 만들면 주소가 `/blog/` 아래가 됩니다.
> 이 경우 `astro.config.mjs`에 `base: '/blog'`를 추가해야 하고, 코드와 글 안에서 `/`로 시작하는 모든 내부 링크와 이미지 경로 앞에 `/blog`를 붙여야 합니다.
> 그래서 사용자 사이트(`<사용자명>.github.io` 저장소)를 권장합니다.

개인 도메인을 쓰려면 `public/CNAME` 파일에 도메인을 적고 `site`를 그 도메인으로 바꿉니다.
