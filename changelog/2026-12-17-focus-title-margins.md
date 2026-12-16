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

## 이슈
- 1024px 에서 Manufacturing AI 탭의 Instruct2Alert 제목이 세 줄이다(어제 기록은 1100px 까지만 봤다). 카드 여백 24px·간격 16px 안을 쓰면 두 줄이 된다. 교수 판단을 기다린다.

## 검사
- 읽은 규칙: 저장소 `AGENTS.md`. 렌더 측정: scratchpad playwright 스크립트(시스템 Chrome).
