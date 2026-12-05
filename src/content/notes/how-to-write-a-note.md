---
title: "[예시] 노트 작성 방법"
description: "Notes에 새 글을 추가하는 방법. 실제 노트를 작성한 뒤 삭제하세요."
pubDate: 2026-12-06
tags:
  - Guide
---

`src/content/notes/` 폴더에 `.md` 파일을 하나 추가하면 됩니다. 파일 이름이 URL이 됩니다.

```text
src/content/notes/jpa-dirty-checking.md  →  /notes/jpa-dirty-checking/
```

필수 Frontmatter는 `title`과 `pubDate` 두 가지뿐입니다.

```yaml
---
title: "노트 제목"
pubDate: 2026-12-06
---
```

`draft: true`를 추가하면 개발 서버에서만 보이고 배포되지 않습니다.
