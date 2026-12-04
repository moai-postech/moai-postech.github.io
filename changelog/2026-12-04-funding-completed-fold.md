# 2026-12-04 Funding 종료 과제 접기

작성자: Sangwoo Mo(sangwoomo) | 대상: `_data/funding.yml`, `_themes/wide/includes/sections/funding.html`, `AGENTS.md` | 도구: Claude Code

> **한줄 결론: Funding 에서 종료 과제는 묶음(Government, Industry, Advisory)마다 목록 바로 아래 "Completed ↓" 를 눌러야 펼쳐진다.**

POSTECH 요구사항: 영향 없음

## 요청
교수: 종료된 과제는 더보기를 눌러야 나오게, 아래 화살표처럼 누르면 과거가 쭉 나오게.

## 반영 내역
- `funding.yml` 에 `ended: true` 필드. 종료 판정은 `1_project/과제진행/done/` 에 있는 과제: LG Electronics(온톨로지 API), Korea Real Estate Board(표본가격 적합도).
- `funding.html`: 진행 중 과제만 묶음별로 보이고, 진행 중이 없는 묶음(Advisory)은 위에서 빠진다. 종료 과제는 Invited Talks 의 "Earlier talks" 와 같은 `details.more-news`(↓/↑ 화살표) 안에 묶음 소제목(`h3.sub`)과 함께 둔다. 열 폭이 같아 위 목록과 과제명 시작이 맞는다.
- `funding.yml` 머리 주석의 "진행 중과 종료를 나누지 않는다(2026-10-21)" 를 이 결정으로 바꿈. `AGENTS.md` 의 funding.yml 줄에 한 줄.
- 확인: 로컬 빌드 후 1280px 화면에서 접힘·펼침 확인.

- 같은 날 2차(교수): 첫 반영본의 빨간 작은 링크 "Completed projects ↓" 가 Industry 묶음의 일부처럼 보이고, 펼치면 INDUSTRY·ADVISORY 소제목이 한 단계 더 생겼다. Government·Industry 와 같은 크기의 묶음 제목 "Completed" 에 회색 ↓ 를 붙이고(누르면 ↑, 마우스를 올리면 강조색), 펼치면 소제목 없이 과제 줄만 나오게 바꿨다. 스타일은 `theme.css` 의 `.funding-ended`.

- 같은 날 3차(교수): 교수의 뜻은 묶음마다 Completed 를 두는 것이었다. 페이지 끝 한 곳 대신 각 묶음 목록 바로 아래 회색 작은 "Completed ↓"(본문 메타 크기, 마우스를 올리면 강조색)를 두고, 그 묶음의 종료 과제만 펼친다. 종료 과제만 있는 Advisory 는 제목 아래 "Completed ↓" 만 남는다. 묶음 한 개 그리기는 `includes/funding-group.html`. 2차의 묶음 제목 꼴 "Completed" 와 페이지 끝 모음은 뺐다.
- 같은 날 4차(디자인 비평 후 교수 승인): 진행 중 마지막 줄과 4px 로 붙어 그 줄의 설명처럼 읽혀, 목록 뒤의 Completed 위에 12px(`--space-3`)를 둔다(종료 과제만 있는 Advisory 는 제목 간격 그대로). 휴대폰(680px 이하)에서는 보이지 않는 `::before` 로 누르는 영역을 30px → 44px 로 키운다(Publications 링크와 같은 방식). 확인: 1280px·375px 렌더.

## 기각한 안과 이유
- 페이지 끝 하나의 "Completed ↓" 묶음(2차): 교수는 묶음마다 두려 했다.
- 빨간 작은 링크 "Completed projects ↓"(첫 반영본, Earlier talks 와 같은 꼴): 위 2차 이유로 교수가 묶음 제목 꼴을 고름.
- 제목에 건수 "Completed 2": 교수가 숫자는 필요 없다고 함.
- 펼친 목록에 묶음 소제목(Industry, Advisory): 기관 칸으로 충분하고 위계만 늘어난다.
- (첫 반영 때 기각했던) 묶음마다 따로 더보기: 3차에서 교수 뜻대로 채택. Advisory 는 제목과 "Completed ↓" 만 남는다.
- 연도로 자동 판정(끝 연도 < 올해): 2026 에 끝난 과제(LG, 부동산원)를 못 잡는다. 실제 종료는 과제진행 폴더 이동이 정본이다.
