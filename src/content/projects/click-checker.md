---
title: Click Checker
description: 웹 이벤트 수집 및 분석 서비스
period: 2025.03 — 진행 중   # TODO: 임시값. 실제 기간으로 수정
role: 1인 개발 · 기획부터 배포, 운영까지   # TODO: 임시값
highlights:   # TODO: 임시값. 실제 한 일로 수정 (2~3줄)
  - 실제 도메인에 배포해 운영 중인 서비스
  - 웹 이벤트 수집 API와 분석 대시보드 개발
  - AWS 기반 배포 환경 구성
tech:
  - Java
  - Spring Boot
  - PostgreSQL
  - Next.js
  - AWS
url: https://clickchecker.dev/
github: https://github.com/HoSeung-L/click-checker
order: 1
---

<!--
  프로젝트 상세는 짧게 유지하고, 깊은 내용은 Posts 글로 씁니다.
  - 기간 · 역할 · 기술 · 핵심 포인트 · 링크는 위 Frontmatter에서 자동으로 상단 요약에 표시됩니다.
  - 문제 해결은 2~3줄 요약만 씁니다. 글을 쓰면 소제목을 링크로 만들고(### [제목](/posts/글-주소/))
    요약 아래에 [자세히 보기 →](/posts/글-주소/) 한 줄을 추가합니다. 둘 다 같은 글로 이동합니다.
  - 글의 Frontmatter에 `project: click-checker`를 적으면 맨 아래 "관련 글"에 자동으로 붙습니다.
  TODO: 아래는 모두 임시 문구입니다. 확인되지 않은 성과나 수치는 넣지 마세요.
-->

## 소개

웹사이트에서 발생하는 클릭, 페이지 방문 같은 이벤트를 수집하고 분석하는 서비스입니다. (임시 문구: 왜 만들었는지 1~2문장)

## 아키텍처

(작성 예정: 구성도 이미지 한 장과 요청 흐름 2~3줄)

<!-- 이미지 예: ![Click Checker 아키텍처](/images/click-checker/architecture.png) -->

## 문제 해결

<div class="solutions">

### [이벤트 대량 수집 시 DB 쓰기 부하](/posts/event-write-load/)

이벤트가 몰릴 때 요청마다 DB에 바로 쓰면 부하가 커지는 문제가 있었습니다. 쓰기 방식을 비교해 수집 구조를 정했습니다. (임시 문구)

[자세히 보기 →](/posts/event-write-load/)

### 수집 스크립트를 다른 사이트에 쉽게 붙이기

여러 사이트에 설치할 수 있도록 수집 스크립트와 API를 설계했습니다. (임시 문구)

</div>

## 회고

(작성 예정: 아쉬운 점, 다음에 개선할 점)
