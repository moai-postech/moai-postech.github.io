# 2026-11-30 강의 Schedule 연사 소속에 기관 링크

작성자: Sangwoo Mo(sangwoomo) | 대상: `_themes/wide/includes/course/schedule.html`, `_themes/wide/includes/course/course.css`, `_themes/wide/includes/course/COURSE.md`, `_data/institutions.yml` | 도구: Claude Code

> **한줄 결론: 강의 Schedule 의 guest·seminar 행 소속 글자가 Seminar 페이지처럼 `_data/institutions.yml` 의 공식 사이트로 링크된다.**

POSTECH 요구사항: 영향 없음

## 요청
교수: Seminar 페이지(IME Seminar 포함)처럼 강의 Schedule 페이지에서도 기관을 다 링크해 달라.

## 반영 내역
- `schedule.html`: `r.affiliation` 을 `site.data.institutions` 에서 찾아 있으면 링크, 없으면 글자만(Seminar 페이지와 같은 방식).
- `course.css`: 소속 링크는 회색 그대로, 마우스를 올리면 강조색(Seminar 페이지 `.schedule-aff`, Invited Talks `.item-side` 와 같다).
- `institutions.yml`: `Principal Venture Partners` → `https://www.principalvc.com/` 추가(26S Songyee Yoon 행). 브라우저로 영문 첫 화면 확인. 머리 주석에 강의 Schedule 도 이 표를 쓴다고 적음.
- 강의 소속 7곳(Designovel, Financial Security Institute, Bain & Company, Google Korea, Principal Venture Partners, POSTECH, LG U+) 모두 링크됨을 빌드 결과로 확인. 데스크톱·390px 에서 배치 변화 없음.
- 검사: `check_design`, `check_typography`, `check_interaction` 통과.

## 기각한 안과 이유
- 연사 이름처럼 진한 글자로 링크: 소속은 회색 보조 정보라 다른 페이지와 같게 회색을 유지한다.
