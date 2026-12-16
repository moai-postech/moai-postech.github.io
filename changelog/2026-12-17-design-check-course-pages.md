# 2026-12-17 디자인 검사 실패 정리(강의 Project, 7팀 보관본)
작성자: Sangwoo Mo(sangwoomo) | 대상: `_config.yml`, `_themes/wide/includes/course/course.css`, `_themes/wide/page-design.json` | 도구: Claude Code

> **한줄 결론: `tools/check_design.js` 실패 8,452건을 세 원인으로 묶어 고쳤고, 화면은 바뀌지 않는다. 검사는 위반 0건으로 통과한다.**

교수 요청: 디자인 검사에 실패한 강의 페이지들도 고치기.

## 원인과 조치
- 7팀 보관본(`project/final/final_team07/`): 학생 원본 `script.md` 를 GitHub Pages 의 optional-front-matter 가 사이트 틀을 씌운 `script.html` 로 올렸고, 덱 전용 글꼴·색이 사이트 틀과 섞여 실패 거의 전부가 여기서 나왔다. `_config.yml` `defaults` 로 `teaching/*/project/*/*` 에는 레이아웃을 씌우지 않는다. 학생 파일은 건드리지 않았고 `script.md` 원본은 그대로 함께 올라간다. `script.html` 은 틀 없는 본문으로 남는다.
- Project Teams 표 머리(25F·26F DE, 26S PDS): 정렬 기준 열 머리만 본문색인 것은 교수 2026-12-15 결정이다. 디자인은 그대로 두고 `page-design.json` 에 페이지 조정 `project-sort-key-head` 로 등록했다(`page-design.md` 재생성). 세 페이지 검토 문구의 "발표 열은 가운데 정렬"도 지금 화면(왼쪽 정렬)에 맞췄다.
- `course.css` 휴대폰 정렬 메뉴: `16px`·`500` 을 같은 값의 역할 토큰 `var(--text-body)`·`var(--weight-medium)` 으로 바꿨다.

## 검사
- 읽은 규칙: 저장소 `AGENTS.md`. `node tools/check_design.js`(시스템 Chrome): 29페이지, 위반 0건.
- `course.css` 에 다른 세션이 아직 커밋하지 않은 발표 열 왼쪽 정렬 수정이 있어, 이 커밋에는 위 한 줄만 넣었다.
