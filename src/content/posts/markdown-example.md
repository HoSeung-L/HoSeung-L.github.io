---
title: "[예시] Markdown 표현 확인용 글"
description: "이 사이트에서 지원하는 Markdown 요소를 한눈에 확인하기 위한 예시 글입니다. 실제 글을 작성한 뒤 삭제하세요."
pubDate: 2026-12-06
tags:
  - Guide
---

이 글은 사이트의 Markdown 렌더링을 확인하기 위한 **예시**입니다. 실제 글을 작성한 뒤 이 파일(`src/content/posts/markdown-example.md`)은 삭제해도 됩니다.

## 문단과 목록

일반 문단입니다. **굵게**, *기울임*, `인라인 코드`, [내부 링크](/notes/), [외부 링크](https://docs.astro.build/)를 사용할 수 있습니다.

- 순서 없는 목록
- 두 번째 항목
  - 중첩 항목

1. 순서 있는 목록
2. 두 번째 항목

> 인용문은 이렇게 표시됩니다.

## 코드 블록

### Java

```java
@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;

    @Transactional
    public void cancel(Long orderId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new IllegalArgumentException("주문이 없습니다: " + orderId));
        order.cancel();
    }
}
```

### SQL

```sql
SELECT event_type, COUNT(*) AS cnt
FROM events
WHERE created_at >= NOW() - INTERVAL '1 day'
GROUP BY event_type
ORDER BY cnt DESC;
```

### YAML

```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/app
  jpa:
    open-in-view: false
```

### JSON

```json
{
  "eventType": "click",
  "path": "/pricing",
  "timestamp": "2026-12-06T10:00:00Z"
}
```

### Bash

```bash
./gradlew clean build
docker compose up -d
```

## 표

| 항목 | 설명 |
|---|---|
| Posts | 충분히 탐구한 기술 글 |
| Notes | 짧고 가벼운 기술 노트 |

## 이미지

이미지는 `public/images/` 폴더에 넣고 `/images/파일명`으로 참조합니다.

![예시 다이어그램](/images/example-diagram.svg)
