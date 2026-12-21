# 2026-12-21 Home 히어로에 연구 철학 한 문장 추가
작성자: Sangwoo Mo(sangwoomo) | 대상: `index.md`, `AGENTS.md`, `theme.css` | 도구: Claude Code

> **한줄 결론: Home 히어로 글을 "무엇을 → 어떻게(scalable priors)" 두 문장으로 늘렸다.**

POSTECH 요구사항: 영향 없음

## 요청
scalable priors 가 사이트에서 약하다는 외부 피드백 뒤, 교수가 Home 첫 문장(We orchestrate …) 뒤에 연구 철학 한 문장을 더하자고 했다. 단 scalable priors 만 튀지 않고 첫 문장과 무게가 맞아야 한다. 같은 날 Overview 링크 작업([2026-12-21-scalable-priors-link.md](2026-12-21-scalable-priors-link.md))의 후속이다.

## 반영 내역
- `index.md` 히어로 body 둘째 문장: "We do this by designing scalable priors that build what we know about the world into these systems, rather than relying on data alone." 굵게·링크 없음. 머리 주석에 두 문장 구성을 적었다.
- `AGENTS.md` 방문자 절에 "Home 히어로 글은 두 문장이다" 규칙 한 줄.
- 확인: 1440×900 에서 글이 4줄이 돼도 오른쪽 그림(337px) 안이라 히어로 높이와 단체사진 위치(489–889px)는 그대로다. 375px 휴대폰도 렌더로 봤다.

## 기각한 안과 이유
후보 다섯을 작성 경위를 모르는 독립 검토자에게 비교받았다.
- perceive·reason·act 세 쌍을 넣는 안: 첫 문장에 이미 세 쌍 나열이 둘이라 셋째가 겹친다.
- `Our approach is scalable priors:` 표어형: 철학을 앞세워 첫 문장보다 무겁다.
- `We believe data alone is not enough …` 선언형, `every model we build`: Overview 문장보다 세다.
- `not just more data` 대조형: "X 가 아니라 Y" 꼴이라 AI 티가 난다.
- `these models learn …`: foundation model 을 랩이 직접 학습시키는 것처럼 읽힌다.
- scalable priors 를 굵게·강조색·링크로: 교수 요청(한 말만 튀지 않게)과 어긋난다.

## 이어서: 긍정형 문장, Overview 링크, 두 문단 (같은 날)
교수 요청: scalable priors 에서 Overview 로 링크를 걸고, `rather than relying on data alone` 같은 부정 대비 대신 긍정형으로, scalable priors 가 무엇인지 조금 더 풀어 달라. 이어 붙일지 줄을 바꿀지도 시각적으로 따져 달라.
- 문장: "We do this by designing [scalable priors](overview.html#research-areas), knowledge of how the world is structured, built into these models so they generalize better and improve faster as they scale." 근거는 Overview 머리말과 잡톡(statistical priors → generalization, priors accelerate scaling laws). 독립 검토자에게 후보 넷을 비교받아 1위 안을 다듬은 것이다.
- 배치: 두 문단으로 나눴다. 한 문단 안은 1440px 에서 "scalable / priors" 가 줄 끝에서 갈리고 둘째 문장이 줄 중간에서 시작해 무엇→어떻게 경계가 안 보였다. 두 문단은 1440·1024·375px 에서 2+2·3+3·4+4 줄로 균형이 맞고 링크가 한 줄에 온전하다. 문단 사이는 기본 `p` 간격(16px)이라 CSS 를 더하지 않았다. 1440×900 에서 히어로 높이와 단체사진 위치(489–889px)는 그대로다.
- 링크 색: `theme.css` 에 `.hero-text a.hero-quiet`(진한 본문색, hover 때 강조색). 회색 inherit, 진한색, 강조색을 렌더해 비교했다.
- 기각: 한 문단 안(위 이유), 강조색 링크(제목 머리글자 M·O·A·I 의 빨강과 겹쳐 강조가 다섯 군데가 됨), 회색 링크(링크로 보이지 않음), `these systems`(improve faster as they scale 은 모델을 가리키고 잡톡 제목도 foundation models), `keeps paying off as they scale`(구어체라 첫 문장보다 가벼움), `how the world works`·`learn efficiently`(잡톡 근거보다 넓음), `Our tool is scalable priors`(철학을 도구로 낮춤).

## 이어서: 디자이너·로직 검토 루프로 가볍게 (같은 날)
교수: 두 문단 안이 무겁고 예쁘지 않다. 디자이너와 로직 검토를 루프로 돌려 최선을 만들라.
- 방법: 매 회 시안을 1440·1024px 로 렌더해, 작성 경위를 모르는 새 디자이너 검토자(가벼움, 위계, 그림과 균형, 줄 끊김, 링크 표시)와 새 로직 검토자(무엇→어떻게, 비전문가 이해, 근거 대비 정확성, 가벼움, 어조)에게 항목 점수와 MAJOR/minor 약점을 받았다. 서로 다른 새 검토자 둘이 연달아 MAJOR 를 못 찾을 때 끝냈다.
- 점수(디자이너 50점 만점): 1회 V0(두 줄 둘째 문단) 29, 한 줄 안 40~41 → 2회 콜론 한 줄안 42(MAJOR 없음) → 3회 최종안 42(MAJOR 없음, 수렴).
- 점수(로직 50점 만점): 1회 V0 36(MAJOR: 무거움), 한 줄안 40 → 2회 `helps models scale` 38(MAJOR: scalable 을 scale 로 풀이한 같은 말 반복, scale 뜻 모호) → 3회 최종안 42(MAJOR 없음) → 4회 최종안 확정(MAJOR 없음, 수렴).
- 반영: `index.md` 둘째 문단 `We do this with [scalable priors](overview.html#research-areas){: .hero-quiet}: world knowledge that makes data go&nbsp;further.`, 첫 문단 `to&nbsp;drive`(1440px 첫 줄이 `to` 로 끝나던 것). `theme.css` 에 `.hero-text p:not(:last-child)` 간격 12px. 1440·1024·375px 에서 2+1·3+2·4+2 줄, 단체사진 위치(489–889px) 그대로.
- 기각: 위 두 문단 긴 안, 한 문단 이어 쓰기(링크가 줄에서 갈림·경계 안 보임), 간격 0 강제 줄바꿈(실수처럼 보임), `Our approach: … grows with the model`(줄 끝 외톨이, 근거와 다름), `helps models scale (better)`(같은 말 반복), `built-in world knowledge …`(85자로 첫 문단보다 길게 튀어나옴), `helps models learn more from data`(두 줄로 넘침), 둘째 문단 16px 로 줄이기(철학 격이 내려감), 글상자 폭을 줄여 줄 끊김 맞추기(전역 폭 대신 &nbsp; 로 해결).

## 남은 것
없음. 개인 사이트·CV 에는 이 히어로 문장의 대응 자리가 없어 건너뛰었다.
