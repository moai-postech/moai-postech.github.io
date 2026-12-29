# 2026-12-29 Lab Seminar: 제목 줄바꿈, 세로 가운데, π 표기
작성자: Sangwoo Mo(sangwoomo) | 대상: `_themes/wide/includes/sections/seminar.html`, `_themes/wide/includes/theme.css`, `tools/seminar_sync.py`, `tools/ai_study_sync.py`, `tools/title_notation.py`, `_data/seminar.yml`, `_data/ai_study.yml`, `AGENTS.md` | 도구: Claude Code

> **한줄 결론: 긴 제목은 콜론 뒤에서 줄을 바꾸고, 날짜와 이름은 세로 가운데에 두고, 정기 회차 띠를 옅게 하고, `pi1` 은 원 제목대로 `π₁` 로 쓴다.**

POSTECH 요구사항: 영향 없음

## 요청
교수: 긴 제목은 콜론에서 줄을 바꾸고, 날짜와 이름은 가운데에 두는 게 낫지 않나. 페이지가 안 예뻐 보인다. 시트에는 pi 로 써도 사이트에서는 원 제목 표기를 따른다.

## 반영 내역
- `seminar.html`, `theme.css`: 제목을 첫 콜론(없으면 물음표) 앞뒤로 나눠, 1000px 이상에서 한 줄에 안 들어갈 때만 그 자리에서 줄을 바꾼다. 날짜·소속·연사는 세로 가운데.
- `theme.css`: 정기 회차(Research Sync, Internal Review, Sharing Session 등) 띠를 14% → 5%. 주제 발표와 같은 진하기라 목록 전체가 한 덩어리로 보였다.
- `seminar_sync.py`: `pi1`, `pi0.5`, `π0` 을 `π₁`, `π₀.₅`, `π₀` 으로 바꾼다. 슬라이드 파일 이름 별칭은 `pi1` 그대로다. 표기는 Physical Intelligence 공식 글(pi.website/blog/pi1)의 제목에서 확인했다(그리스 문자 π, 아래첨자 1). 시트는 고치지 않았다.
- 확인: 로컬 빌드를 1280px, 768px, 375px 로 봄. 읽은 규칙: `AGENTS.md`.

## 기각한 안과 이유
- 휴대폰에서도 콜론 뒤 줄바꿈: `π₁:` 만 한 줄에 홀로 남는다.
- 시트의 제목을 고치기: 학생이 다시 영어로 적으면 되풀이된다.

## 남은 것
없음

## 이어서: AI Study 도 원 제목 표기로
- 요청: 교수가 스터디 페이지도 원 제목대로 쓰자고 했다.
- `title_notation.py`: `display_title` 을 공용 파일로 옮겨 세미나와 스터디 동기화가 함께 쓴다.
- `ai_study.yml`: Fall 2026 10회차(VLA)의 `π0` → `π₀`, `π0.7` → `π₀.₇`. 시트는 고치지 않았다.

## 이어서: 짧은 이름표의 띄어쓰기 규칙
- 요청: 교수가 `SAM2` 처럼 붙여 쓰는 쪽이 깔끔하다며, 원문을 최대한 따르되 보기 좋게 쓰는 것을 원칙으로 정했다.
- 긴 제목은 원문 그대로, AI Study 의 짧은 이름표는 이름 뒤 버전 숫자를 붙인다(`title_notation.py` 의 `short_name`). `Gemini 3` → `Gemini3`. `SAM2`, `Genie3`, `Veo3`, `DeepBlue` 는 그대로 둔다.
- 기각한 안: `SAM 2`, `Genie 3` 처럼 띄어 쓰기. 이름들이 띄어쓰기로만 나뉘는 칸에서 이름 경계가 흐려진다.
