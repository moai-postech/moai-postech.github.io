# Overview 의 scalable priors 에 잡톡 링크

- 날짜: 2026-12-21
- 작성자: Sangwoo Mo(sangwoomo)
- 대상: Research > Overview(`overview.md`)

## 무엇을 왜

- 외부 피드백: 랩의 핵심 개념인 scalable priors 가 충분히 강조되지 않는다.
- Research Areas 머리말의 **scalable priors** 를 잡톡 슬라이드(`assets/talks/2025-scalable-priors-for-foundation-models.pdf`, Invited Talks 에 이미 공개)로 링크했다. `.lede` 링크라 강조색(POSTECH Red)이 되어, 같은 문단의 검은 굵은 글씨(perceives, reasons, acts) 사이에서 혼자 눈에 띈다.
- 이 사이트에서 문단 속 강조색은 링크를 뜻하므로, 링크 없이 색만 칠하지 않고 링크와 색을 함께 줬다.

## 이어서: 색을 검정으로 (같은 날)

- 교수: 다시 보니 크림슨보다 검은색이 더 예쁘다. 링크는 유지하고 색만 본문색(검은 굵은 글씨)으로 되돌렸다.
- `.lede` 링크는 강조색이 기본이라, `theme.css` 에 News 의 `news-quiet` 와 같은 방식으로 `.lede a.lede-quiet`(본문색, hover 때 강조색과 밑줄)를 더하고 `overview.md` 링크에 `{: .lede-quiet}` 를 붙였다.

## 기각한 안과 이유

- 크림슨(강조색) 링크: 적용해 봤으나 검정이 더 예쁘다고 함(교수 2026-12-21).

- 절 제목 Research Areas 를 Scalable Priors 로 바꾸는 안: 교수가 Research Areas 가 낫다고 함(2026-12-21).
- Research Areas 절을 Paper Stella 지도 위로 올리는 안: 교수가 지도를 위에 두는 쪽이 낫다고 함(2026-12-21).
- 색 없이 검은 굵게 유지: 지금 상태라 강조 문제를 풀지 못함.

## 규칙·검사

- 읽은 규칙: 저장소 `AGENTS.md`(링크 강조색, 문단 굵게), `../AGENTS.md`. 결정은 `AGENTS.md` Overview 설명에 한 줄로 적음.
- 검사: push 전 훅(changelog, jekyll build), 로컬 화면 확인.

## 이어서: scalable 의 뜻을 한 구절로 더함

교수 요청: "scalable 이 뭔지 설명이 꼭 필요할까, 글은 늘리고 싶지 않다. 디자이너·로직 관점의 최선안을 만들고 기존과 무엇이 바뀌었는지 알려 달라."

- 바꾼 문장(`overview.md`):
  - 전: `We design scalable priors for AI. Foundation models learn mostly from data, but data alone misses much of what we already know about the world. We build that knowledge into ...`
  - 후: `We design scalable priors for AI: knowledge that stays useful as models grow. Foundation models learn mostly from data, which misses much of what we already know about the world. We build that knowledge into ...`
  - 셋째 문장(perceives·reasons·acts)은 그대로.
- `theme.css`: `.section-lead .lede { text-wrap: balance; }`. 1280px 에서 세 줄이 될 때 마지막 줄에 `how it acts.` 만 남던 것을 고른 세 줄로 바꾼다.
- 줄 수: 1440px 2줄(전과 같음), 1280px 3줄(고르게), 1024px 3줄, 375px 9줄.
- 근거: 잡톡의 "priors accelerate scaling laws"(모델이 커져도 이득이 유지됨)를 넘지 않게 `stays useful as models grow` 로 썼다. Home 문장(`makes data go further`, 데이터 효율)과 겹치지 않고 규모 쪽을 보탠다.

새 검토자 점수(현행 O0, 첫 문장 뒤 쉼표 O1, 마지막 문장 O9, 고쳐 쓴 두 줄 O7):
- 디자이너(가벼움·줄바꿈·굵은 말·아래 절과의 맞물림·아름다움, 50점): O0 42, O7 36, O1 33, O9 29. 판정은 현행 유지였고, 큰 약점으로 "scalable 의 뜻을 말하지 않는다"를 들며 고친다면 줄 끝 토막 없이 하라고 했다.
- 로직(논리·비전문가 이해·정확성·간결성·톤·Home 과의 맞물림, 60점): O0 50, O7 49, O9 45, O1 52, O1+콜론 53. 판정은 O1+콜론.
- 반영안은 로직 쪽 O1+콜론에, 디자이너가 든 조건(줄 끝 토막 없음, 1440px 두 줄)을 둘째 문장 축약과 고른 줄로 맞춘 것이다. 둘째 문장은 디자이너가 O7 에서 `which misses` 가 느슨하다고 본 표현을 쓰므로 교수 판단에 맡긴다.

기각한 안과 이유:
- 마지막 문장 끝이나 콜론 목록 앞에 뜻을 붙이는 안(O9 등): 용어에서 멀고 perceives·reasons·acts 목록을 끊는다.
- 쉼표 동격 `for AI, knowledge that ...`: AI 를 꾸미는 말로 읽힌다.
- 첫 문장에 콜론, 셋째 문장에도 콜론을 두고 둘째·셋째를 `so` 로 잇는 O7: 콜론 둘과 이어 쓴 긴 문장이 무겁다.
- 둘째 문장을 원래대로 두고 세 줄로 가는 안: 1440px 에서 마지막 줄이 짧게 남는다.

남은 것: 교수 피드백(현행 유지로 되돌릴지, 둘째 문장을 원래대로 돌릴지).

## 이어서: 갈린 판정을 제3자 판정으로 정함

교수 지적: "꼼꼼하게 검토하고 위반 충돌이 있으면 제3자를 너가 에이전트 써서 판단하란 말이야." 앞 회차에서 디자이너(현행 유지)와 로직(구절 추가)이 갈렸는데 에이전트가 한쪽을 반영하고 교수에게 물었다.

- 경위를 모르는 판정 에이전트에게 후보 셋(A 원문, B 반영안, C 구절만 추가하고 둘째 문장 원문 유지), 두 검토의 점수·근거, 저장소 `AGENTS.md`와 전역 글쓰기 규칙 경로를 주고 규칙 위반부터 확인하게 했다.
- 판정자가 본 규칙 위반:
  - A: Home 히어로 규칙이 "scalable 의 뜻은 링크가 맡는다"고 넘겼는데, 그 링크 끝인 이 문단에 답이 없다.
  - B: 요청 밖인 둘째 문장까지 `which misses` 로 고쳤고, `alone` 이 빠져 "데이터만으로는 부족하다"는 뜻이 약해졌다("요청받은 것만 바꾼다" 위반).
  - C: 위반 없음. 앞서 "1440px 마지막 줄이 짧다"며 기각한 이유는 `text-wrap: balance` 로 사라졌다.
- 판정: C. Home 규칙이 풀이를 이 절에 넘겼으므로 로직 쪽이 맞다. 디자이너 조건 중 토막 줄과 이어 쓴 긴 문장은 C에서 해결되고, 콜론 둘은 서로 다른 문장의 정의형 콜론이라 무겁지 않다.
- 반영: 둘째 문장을 원문 `but data alone misses ...` 로 되돌림. 1440px·1280px 모두 고른 세 줄이다(전에는 두 줄).
- 판정자가 남긴 약점: 1440px 에서 두 줄이 세 줄이 된다. `data, but data alone` 의 data 반복은 원문 그대로다.
- 이슈(고치지 않음): 문단의 굵게가 넷(scalable priors, perceives, reasons, acts)이라 "한 문단 두세 개" 규칙을 넘는다. perceives·reasons·acts 굵게는 교수가 2026-11-23 에 정한 것이라 그대로 둔다.

기각한 안과 이유: B(둘째 문장 축약): 요청 밖 수정이고 뜻이 약해짐. A(현행 유지): Home 링크가 넘긴 답이 없음.
남은 것: 없음.

## 이어서: 원래 문장으로 되돌림

교수 판단: "옛날 게 낫지 않나? scalable 파트가 깔끔하지 않은 건 인정하지만 knowledge that stays useful as models grow 는 군더더기 말을 쓰는 것 같고, 강조하는 것도 구리다. 깔끔한 게 좋다."

- `overview.md`: 머리말을 이 회차 첫머리의 원문으로 되돌림(첫 문장 `We design scalable priors for AI.`, 둘째·셋째 문장 원문). 위 주석에 결정을 적음.
- `theme.css`: `.section-lead .lede { text-wrap: balance; }` 를 뺌. 원문은 1440px·1280px 에서 원래대로 두 줄이다.
- `AGENTS.md`: Overview 설명의 풀이 문장 규칙을 "풀이를 넣지 않는다"로 바꾸고, Home 규칙의 "뜻은 링크가 맡는다"가 이 절과 잡톡 슬라이드까지를 뜻한다고 적어 다음 검토가 같은 안을 다시 꺼내지 않게 함.

기각한 안과 이유: 풀이 구절 추가(B, C 모두): 군더더기 말이고 강조가 과하다. 교수는 깔끔한 원문을 택함.
남은 것: 없음.
