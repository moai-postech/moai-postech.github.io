# 2026-12-15 PDF와 Demo 가로 배치
작성자: Sangwoo Mo(sangwoomo) | 대상: `_themes/wide/includes/course/project.html`, `_themes/wide/includes/course/course.css`, `_themes/wide/includes/course/COURSE.md` | 도구: Codex

> **한줄 결론: 발표 날짜·순서 아래의 PDF와 Demo 링크를 같은 줄에 나란히 배치한다.**

POSTECH 요구사항: 영향 없음

## 요청과 반영
- 교수 요청에 따라 PDF와 Demo를 공통 자료 묶음 안에 두고 가로로 배치했다.
- 데스크톱에서는 발표 칸 가운데에, 모바일에서는 기존 발표 줄에서 왼쪽에 배치한다. 기존 역할 글자·색·간격 토큰을 유지한다.
- 자료가 하나만 있는 칸과 두 개 모두 있는 칸을 같은 양식으로 처리한다.
- 공통 course 규칙에 표시 방식을 기록했다.

## 검증
- 로컬 빌드 화면에서 12팀 Final의 PDF와 Demo가 같은 y좌표에 놓이고 링크가 유지됨을 확인했다. 390px에서도 두 링크의 y좌표가 같고 가로 넘침이 없음을 확인했다. push 전 훅으로 기록 검사와 커밋 빌드를 검증한다.

## 기각한 안과 이유
- PDF와 Demo를 각각 줄바꿈하는 기존 배치는 같은 발표의 자료가 분리되어 보여 바꿨다.

## 남은 것
없음.
