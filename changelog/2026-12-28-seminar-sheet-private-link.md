# 2026-12-28 세미나 시트 주소를 저장소와 사이트에서 뺌
작성자: Sangwoo Mo(sangwoomo) | 대상: `tools/seminar_sync.py`, `_data/seminar.yml`, `.github/workflows/site-weekly.yml`, `_themes/wide/`, `tools/test_design.js`, `AGENTS.md` | 도구: Claude Code

> **한줄 결론: 랩 세미나 시트를 링크 있는 사람 모두 편집으로 열면서, 시트 주소를 공개 저장소와 Seminar 화면에서 뺐다.**

POSTECH 요구사항: 영향 없음

## 요청
교수: 저장소에서 시트 주소를 빼고, 시트는 링크 있는 사람 모두 편집자로 바꾸고, 홈페이지에서 시트로 가는 길을 막아 달라.

## 반영 내역
- 시트 ID 는 저장소 secret `SEMINAR_SHEET_ID` 로 옮겼다. `seminar_sync.py` 는 환경변수로 받고, 없으면 멈춘다.
- `_data/seminar.yml` 의 주소 두 곳과 Seminar 화면의 `Full schedule` 링크, 그 링크 전용 스타일과 검사를 뺐다.
- `AGENTS.md`: 시트 주소를 적지 않는다는 규칙을 더했다.
- 이어서(같은 날, 교수: 2027 탭도 반영): 동기화가 `2026` 탭만 읽던 것을 이름이 연도인 탭을 모두 읽게 고쳤다. 연도 탭을 하나도 못 찾으면 멈춘다.
- 2027년 1월 발표 네 건을 수요일 자동 반영을 기다리지 않고 바로 올렸다(교수). 영문 이름은 본인 지원서 표기를 따랐다.

## 기각한 안과 이유
- 편집자를 한 명씩 추가하기: 새 인턴이 올 때마다 요청을 받아야 한다(교수 결정).
- git 이력에서 옛 주소 지우기: 이력에 남는 것은 감수한다(교수 결정).

## 남은 것
없음
