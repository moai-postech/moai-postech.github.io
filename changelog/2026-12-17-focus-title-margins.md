# 2026-12-17 Research Focus 카드 제목: 여백을 줄이는 안 검토
작성자: Sangwoo Mo(sangwoomo) | 대상: `_themes/wide/includes/sections/focus.html` | 도구: Claude Code

> **한줄 결론: 카드 여백과 venue 간격을 줄여도 두 줄 제목이 한 줄로 바뀌지 않아, 지금 배치를 유지한다.**

교수 요청: 어제([Focus 제목 줄바꿈](2026-12-16-focus-title-wrap.md))에 비교하지 않은 안, 즉 venue 열 쪽 간격과 카드 여백을 줄이는 안을 비교해 보기.

## 측정(1440, 1280, 1100, 1024px, 줄 수는 탭별 논문 순, 괄호는 한 줄에 모자란 폭)
- 지금(카드 여백 32px, 제목과 venue 간격 24px): 1440 은 111 | 211 | 21, Bring My Cup(44), Instruct2Alert(106). 1100 은 222 | 221 | 22.
- 카드 여백 24px, 간격 16px: 줄 수 같음. 1440 Bring My Cup(20), 1280(40). 기각.
- 카드 여백 24px, 간격 12px: 줄 수 같음. 1440 Bring My Cup(16). 기각.
- venue 를 제목 아래 줄로(휴대폰 배치를 데스크톱에도): 1440·1280 에서 Bring My Cup 은 한 줄이 되지만 모든 논문이 제목 + venue 두 줄이 되어 카드가 29px 높아지고, 1100px 이하는 제목이 그대로 두 줄이다. 기각.
- 1100px 이하는 거의 모든 제목이 100~300px 모자라 여백으로는 한 줄을 만들 수 없다.

## 결정
- 지금 배치를 유지하고 판단 근거를 템플릿 머리 주석에 한 줄 더했다.

## 후속: 1024px 세 줄 제목(교수 "두 줄로 고쳐")
- 1024px 에서 Manufacturing AI 탭의 Instruct2Alert 제목이 세 줄이었다(어제 기록은 1100px 까지만 봤다).
- 961~1199px(원과 카드가 나란하고 카드가 좁은 구간)에서만 카드 여백 32 → 24px, 제목·venue 간격 24 → 16px(`theme.css`). 1200px 이상과 960px 이하는 그대로.
- 결과(줄 수): 1199·1100·1024px 모두 222 | 221 | 22, 카드 높이 1100px 383 → 367px. 1000px 이상은 세 줄이 없다.
- 남은 것: 961~999px 에서는 Instruct2Alert 가 아직 세 줄이다. 여백 16px, 간격 8px 로도 안 되고, 원을 4칸으로 줄이면 되지만 원 이름이 띠 밖으로 넘쳐(2026-11 기각 사유) 쓰지 않았다. 흔한 기기 폭이 아니라 그대로 둔다.

## 검사
- 읽은 규칙: 저장소 `AGENTS.md`. 렌더 측정: scratchpad playwright 스크립트(시스템 Chrome). `tools/check_design.js`(시스템 Chrome): 홈·Focus 실패 없음. 실패는 강의 project 표 머리 색, `course.css` 의 `.project-sort select` 글자 크기, `final_team07/script.html` 꼬리말로 이번 변경과 무관.
