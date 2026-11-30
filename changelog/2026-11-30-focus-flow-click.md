# 2026-11-30 Research Focus 흐름 힌트를 누를 수 있게

작성자: Sangwoo Mo(sangwoomo) | 대상: `_themes/wide/includes/sections/focus.html`, `_themes/wide/includes/scripts.html`, `_themes/wide/includes/theme.css`, `AGENTS.md` | 도구: Claude Code

> **한줄 결론: 카드 오른쪽 위 `BRAIN → BODY → IMPACT` 의 각 단계를 누르면 그 방향의 원을 누른 것과 같이 카드가 바뀐다.**

POSTECH 요구사항: 영향 없음

## 요청
교수: 연구실 홈페이지 도입 그림에서 brain body impact 도 클릭 가능하게 만들면 어때.

## 반영 내역
- `focus.html`: 힌트의 각 `li` 안에 `button[data-focus-tab]` 을 두고, 대상은 그 방향 원의 탭 id(`tab-<절>-<방향>`)다. `aria-label` 은 방향 이름.
- `scripts.html`: 버튼을 누르면 대상 원 탭에 click 을 보낸다. 탭 전환과 분홍 면(beam) 다시 그리기는 원을 누를 때와 같은 경로를 탄다.
- `theme.css`: 버튼은 글자 모양을 그대로 물려받고(테두리·배경 없음), 마우스를 올리면 강조색, 포인터 커서.
- 로컬 serve 에서 BODY → Physical AI, IMPACT → Manufacturing AI 로 바뀌고 모양이 전과 같은 것을 확인했다.

## 기각한 안과 이유
- 밑줄이나 링크색으로 누를 수 있음을 상시 표시: 작은 대문자 꼬리표가 링크 줄처럼 보여 카드가 어수선해진다. 마우스 올림 색과 커서로 충분하다.
