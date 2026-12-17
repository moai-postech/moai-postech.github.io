# 2026-12-17 개인 사이트가 없는 팀원은 연구실 구성원 페이지로 링크
작성자: Sangwoo Mo(sangwoomo) | 대상: `_data/student_sites.yml`, `_themes/wide/includes/course/COURSE.md`, `_themes/wide/includes/course/project.html` | 도구: Claude Code

> **한줄 결론: 개인 사이트·LinkedIn 이 없는 팀원은 그 학생이 올라 있는 연구실 구성원 페이지로 링크해, 링크된 팀원이 8명에서 65명이 됐다.**

POSTECH 요구사항: 영향 없음

## 요청
교수: 학생 사이트가 없으면 연구실 페이지의 students 링크라도 건다. 어느 지도교수, 어느 연구실 학생인지 알고 싶다.

## 반영 내역
- 링크 순서: 개인 사이트 > LinkedIn > 연구실 구성원 페이지. 로컬 DB(`My Files/2_lecture/_students/`)에 연구실·지도교수·구성원 페이지 칸을 더했다.
- 26F 는 2026-10-20 에 POVIS 와 연구실 페이지(이름·메일 대조)로 확인해 둔 `student_info.tsv` 에서 옮겼다. 26S 는 연구실 명단을 새로 찾아 현재 구성원 명단에서 확인된 12명만 넣었다.
- BRAINs Lab 페이지는 TLS 인증서가 만료돼 열리지 않아 링크하지 않았다(DB 에는 연구실 기록).

## 기각한 안과 이유
- 같은 날 회차(`2026-12-17-student-sites.md`)에서 기각한 "연구실 명단 페이지 링크"는 교수가 이번에 채택해 되살렸다.
- 로마자가 비슷하지만 본인인지 불확실한 명단 항목은 넣지 않았다.

## 남은 것
- 링크 없는 25명: 교환학생 7, 학부생 3, 연구실 명단에서 찾지 못한 학생 13, BRAINs 2.
