# Home·Research 논문 링크를 Publications 정본에서 가져오기

- 작성자: Sangwoo Mo(sangwoomo)
- 대상: `_themes/wide/includes/sections/research.html`, `focus.html`, `_data/research.yml`·`focus.yml` 머리말, `AGENTS.md`

## 왜

교수 지적(2026-12-15): ActPer 의 arXiv 가 Research Overview 에 안 걸려 있었다. 원인은 Research 템플릿이 `research.yml` 의 `url` 이 있을 때만 칩을 링크하고, `match` 로 찾은 논문은 제목 툴팁에만 썼기 때문이다. 2026-12-04 세션은 "research.yml 은 match 로 publications 를 따른다"고 보고 Research 를 고치지 않았다. 같은 이유로 Instruct2Alert(WACV'27, arXiv 2612.12805)도 Research 칩과 Home 연구 방향 카드에 링크가 없었다.

## 바꾼 것

- Research 칩: `url` 이 없으면 match 로 찾은 정본 논문의 `url`(arXiv), 없으면 `official` 로 링크한다.
- Home 연구 방향 카드: `url` 이 없으면 같은 제목의 정본 논문에서 같은 방식으로 링크를 가져온다.
- 결과: ActPer, I2A 가 Home·Research 양쪽에 arXiv 로 링크된다. PRISM 은 아직 arXiv 가 없어 링크 없이 둔다.
- 규칙: `AGENTS.md` 콘텐츠 표기 규칙에 "논문 링크는 publications.yml 한 곳, 새 논문은 Research 칩과 Home 대표 논문도 함께 본다" 한 줄, 두 데이터 파일 머리말을 맞췄다.

## 검사

- 읽은 규칙: `AGENTS.md`. 빌드 후 `_site/index.html`·`_site/overview.html` 에서 세 논문의 링크 여부를 확인했다. push 전 훅.
