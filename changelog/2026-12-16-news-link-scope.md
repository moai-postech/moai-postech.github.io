# 2026-12-16 News 링크 범위
작성자: Sangwoo Mo(sangwoomo) | 대상: `_data/news.yml`, `_data/members.yml`, `_themes/wide/includes/theme.css` | 도구: Claude Code

> **한줄 결론: 괄호 덧말을 링크 밖에 두는 것은 News 의 `safety monitoring (application)` 하나뿐이다. 나머지는 원래대로 링크 안(`link-aside`)이다.**

- 교수 요청: "링크는 safety monitoring 에만 다는 걸로".
- 첫 push 는 WACV'27 소식 하나만 고쳤다. 이어서 교수 "나머지 () 도 마찬가지".
- 고친 곳: News `VLM reasoning (oral)`, `SP4V (structural priors for vision)`, Other Mentees `WACV'27 (application)`, `EMNLP'26 (oral)`, `CVPR'24 (highlight)`.
- 쓰이지 않게 된 `.link-aside` 스타일(`_themes/wide/includes/theme.css`)을 지웠다. 10-21 결정(괄호는 링크 안에 두되 색칠하지 않음)을 대체한다.
- 그대로 둔 것: 이름의 일부인 워크숍 약칭 `(SP4V)`, `(PixFoundation)`, `(POETS)` 와 `X (Twitter)`.
- 규칙: `AGENTS.md` 논문 링크 항목에 한 줄 보탰다.

## 이어서
- 교수: "SP4V (structural priors for vision) 이거는 그냥 전체에 거는 걸로". 워크숍 이름과 풀이는 한 덩어리라 링크를 전체에 다시 걸었다. 논문 소식의 `(oral)` 같은 덧말만 링크 밖이다.
- 교수: "safety monitoring (application) 딱 이런 느낌만 괄호를 링크에서 빼고, 나머지는 원래 버전으로". News `VLM reasoning (oral)`, Mentees 의 `(application)`·`(oral)`·`(highlight)` 를 링크 안으로 되돌리고 `.link-aside` 스타일을 복구했다. 기각: 모두 링크 밖(첫 판).
