# 2026-12-04 Funding 종료 과제 접기

작성자: Sangwoo Mo(sangwoomo) | 대상: `_data/funding.yml`, `_themes/wide/includes/sections/funding.html`, `AGENTS.md` | 도구: Claude Code

> **한줄 결론: Funding 에서 종료 과제는 맨 아래 "Completed projects ↓" 를 눌러야 묶음별로 펼쳐진다.**

POSTECH 요구사항: 영향 없음

## 요청
교수: 종료된 과제는 더보기를 눌러야 나오게, 아래 화살표처럼 누르면 과거가 쭉 나오게.

## 반영 내역
- `funding.yml` 에 `ended: true` 필드. 종료 판정은 `1_project/과제진행/done/` 에 있는 과제: LG Electronics(온톨로지 API), Korea Real Estate Board(표본가격 적합도).
- `funding.html`: 진행 중 과제만 묶음별로 보이고, 진행 중이 없는 묶음(Advisory)은 위에서 빠진다. 종료 과제는 Invited Talks 의 "Earlier talks" 와 같은 `details.more-news`(↓/↑ 화살표) 안에 묶음 소제목(`h3.sub`)과 함께 둔다. 열 폭이 같아 위 목록과 과제명 시작이 맞는다.
- `funding.yml` 머리 주석의 "진행 중과 종료를 나누지 않는다(2026-10-21)" 를 이 결정으로 바꿈. `AGENTS.md` 의 funding.yml 줄에 한 줄.
- 확인: 로컬 빌드 후 1280px 화면에서 접힘·펼침 확인.

## 기각한 안과 이유
- 묶음마다 따로 더보기: Advisory 처럼 종료 과제만 있는 묶음이 빈 제목으로 남고, 더보기가 여러 개 생긴다.
- 연도로 자동 판정(끝 연도 < 올해): 2026 에 끝난 과제(LG, 부동산원)를 못 잡는다. 실제 종료는 과제진행 폴더 이동이 정본이다.
