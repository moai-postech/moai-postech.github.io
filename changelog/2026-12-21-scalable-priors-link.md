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
