# 2026-12-22 Study Group 에 배우는 순서 안내
작성자: Sangwoo Mo(sangwoomo) | 대상: `study-group.md`, `_themes/wide/includes/study-term-row.html`, `_themes/wide/includes/theme.css`, `AGENTS.md` | 도구: Claude Code

> **한줄 결론: Study Group 목록이 배우는 순서임을 소개 줄에 밝혔다. 이번 학기 `Now` 표시는 넣었다가 교수 결정으로 뺐다.**

POSTECH 요구사항: 영향 없음

## 요청
교수: 스터디 그룹 페이지도 새 검토자 루프를 돌면서 다듬어 달라.

## 반영 내역
- 1차 검토: 디자이너 90·88·94·87·90·95·88(구조·위계·정렬·찾기·휴대폰·통일감·코드), 방문자 93·76·95·92·98(찾기·성격과 순서·사실·영어·군더더기). 방문자가 큰 약점 하나를 짚었다: 묶음 안이 배우는 순서인데 그 말이 없어 Summer 2026 → Fall 2025 → Spring 2026 이 잘못 정렬된 것처럼 보인다.
- 소개 줄: `A weekly AI study group for POSTECH undergraduates. New to AI? Start with the Basic topics, in order.` `with` 는 이미 모인 사람들의 모임처럼 들려 스터디 Home 과 같은 `for` 로. 검색 설명문도 `for … advised by`(Schedule 의 Advisor 표기).
- 이번 학기에 `Now`: Schedule 탭과 같은 색·굵기, 같은 계산(`ai_study_terms.yml` 의 `upcoming` 이 아닌 가장 최신 학기). 학기 앞에 두어 오른쪽 끝선이 맞는다. 의견이 갈려(디자이너 찬성, 방문자 반대) 경위를 모르는 제3자가 찬성으로 판정했다.
- 학기 링크에 `주제, 학기` 이름(aria-label). 휴대폰에서 주제와 학기의 누르는 영역을 줄 높이(약 41px)만큼, 옆줄과 겹치지 않게.
- 2차 새 검토: 디자인 93·93·93·91·93·92·87, 문구 95·89·98·94·98. 둘 다 큰 약점 없음. 문구의 작은 개선(`New to AI?` 로 대상을 밝히기)까지 반영했다.

## 추가(같은 날): `Now` 를 뺌
- 교수: Study Group 에 `Now` 는 넣지 않는다. Teaching 에서는 상시로 유지될 수 있게, 때마다 바뀌는 것은 모두 뺀다.
- 반영: `study-term-row.html` 의 `Now` 와 이번 학기 계산, `theme.css` 의 `.term-now` 를 뺐다. 위 "이번 학기에 `Now`" 항목은 이 결정으로 대체됐다. Courses 에는 때마다 바뀌는 표시가 없었다.
- 스터디 사이트(`teaching/ai-study/`)의 Home·Schedule 에 있는 `Now` 는 별도 화면이고 교수 2026-11-23 결정이라 그대로 두었다.

## 기각한 안과 이유
- 학기순 정렬: 배우는 순서가 교수 결정(2026-11-23)이다.
- 다음 학기에 `Next`: Schedule 에서도 `Now` 만 두기로 했다(교수 2026-11-23).
- 주제별 설명, 참여 방법, 시간·장소: 스터디 Home 과 Schedule 에 있다.

## 남은 것
없음
