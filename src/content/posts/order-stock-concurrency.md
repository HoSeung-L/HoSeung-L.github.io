---
title: "[예시] 동시 주문 시 재고가 음수가 되는 문제와 락 선택"
description: 비관적 락, 낙관적 락, Redis 분산 락을 비교하고 재고 차감에 맞는 방법을 고른 과정
pubDate: 2026-12-05
tags: [Java, JPA, 동시성]
project: commerce-order
---

<!-- [예시] 프로젝트 상세 페이지와 글이 연결되는 모습을 보기 위한 임시 글입니다. 실제 글로 바꾸거나 삭제하세요. -->

> 이 글은 화면 확인용 예시입니다. 실제 경험이 아닙니다.

## 문제

같은 상품에 주문이 동시에 들어오면, 두 요청이 모두 "재고 1개 남음"을 읽고 각각 차감해 재고가 음수가 될 수 있습니다.

```java
@Transactional
public void order(Long productId, int quantity) {
    Product product = productRepository.findById(productId).orElseThrow();
    product.decreaseStock(quantity); // 두 요청이 같은 재고 값을 읽으면 초과 판매
}
```

## 고민한 선택지

| 방법 | 장점 | 단점 |
|---|---|---|
| 비관적 락 (`SELECT ... FOR UPDATE`) | 구현이 단순하고 정합성이 확실함 | 주문이 몰리면 대기 시간이 늘어남 |
| 낙관적 락 (`@Version`) | 충돌이 적을 때 빠름 | 충돌이 잦으면 재시도가 많아짐 |
| Redis 분산 락 | 서버가 여러 대여도 동작 | Redis 운영 부담, 락 해제 실패 처리 필요 |

## 선택과 이유

(작성 예정: 어떤 방법을 골랐고 왜 그랬는지)

## 결과

(작성 예정: 실제로 확인한 결과. 수치는 직접 측정한 것만)
