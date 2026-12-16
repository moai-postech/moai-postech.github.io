# 2026-12-17 프로젝트 자료 링크 글자 Slide
작성자: Sangwoo Mo(sangwoomo) | 대상: `_themes/wide/includes/course/project.html`, `_themes/wide/includes/course/COURSE.md`, `_themes/wide/includes/course/course.css` | 도구: Claude Code

> **한줄 결론: 강의 Project 페이지 발표 칸의 링크 글자를 `PDF`·`HTML` 대신 `Slide` 하나로 바꿔 옆의 `Demo` 와 같은 기준(자료 종류)으로 맞췄다.**

## 요청
- 교수: Demo 를 추가하면서 PDF 와 기준이 섞였다. "슬라이즈 말고 슬라이드", "글자 수를 미니멀하게".

## 반영 내역
- 발표 칸 링크 글자: `PDF`(오늘 아침 HTML 덱이면 `HTML`) → `Slide`. 형식은 `aria-label`(`Team n Final slide (PDF|HTML)`)에만 남겼다. Publications 의 단수 `slide` 와 같다.
- 강의 일정표의 `PDF` 는 그대로 둔다. 열 머리 `Slides` 가 종류를 알려 주기 때문이다.
- COURSE.md 의 Project 규칙과 course.css 주석의 PDF 를 Slide 로 맞췄다.

## 검증
- 로컬 빌드로 26F Project 페이지를 1280px·375px 에서 확인했다. 12팀 Final `Slide Demo` 가 한 줄에 들어가고 겹침이 없다.
- 읽은 규칙: 저장소 AGENTS.md, course/COURSE.md.

## 기각한 안과 이유
- `Slides`(복수): 교수가 글자 수 최소를 원해 단수로 정했다.
- `PDF` 유지: 옆의 `Demo` 는 종류, `PDF` 는 형식이라 기준이 섞이고, HTML 덱이 생기면서 `PDF`/`HTML` 두 글자가 공존했다.
