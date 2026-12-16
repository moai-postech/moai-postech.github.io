# 2026-12-17 디자인 검사 실패 정리(강의 Project, 7팀 보관본)
작성자: Sangwoo Mo(sangwoomo) | 대상: `_config.yml`, `_themes/wide/includes/course/course.css`, `_themes/wide/page-design.json` | 도구: Claude Code

> **한줄 결론: `tools/check_design.js` 실패 8,452건을 세 원인으로 묶어 고쳤고, 화면은 바뀌지 않는다. 검사는 위반 0건으로 통과한다.**

교수 요청: 디자인 검사에 실패한 강의 페이지들도 고치기.

## 원인과 조치
- 7팀 보관본(`project/final/final_team07/`): 학생 원본 `script.md` 를 GitHub Pages 의 optional-front-matter 가 사이트 틀을 씌운 `script.html` 로 올렸고, 덱 전용 글꼴·색이 사이트 틀과 섞여 실패 거의 전부가 여기서 나왔다. `_config.yml` `defaults` 로 `teaching/*/project/*/*` 에는 레이아웃을 씌우지 않는다. 학생 파일은 건드리지 않았고 `script.md` 원본은 그대로 함께 올라간다. `script.html` 은 틀 없는 본문으로 남는다.
- Project Teams 표 머리(25F·26F DE, 26S PDS): 정렬 기준 열 머리만 본문색인 것은 교수 2026-12-15 결정이다. 디자인은 그대로 두고 `page-design.json` 에 페이지 조정 `project-sort-key-head` 로 등록했다(`page-design.md` 재생성). 세 페이지 검토 문구의 "발표 열은 가운데 정렬"도 지금 화면(왼쪽 정렬)에 맞췄다.
- `course.css` 휴대폰 정렬 메뉴: `16px`·`500` 을 같은 값의 역할 토큰 `var(--text-body)`·`var(--weight-medium)` 으로 바꿨다.

## 검사
- POSTECH 요구사항: 영향 없음. `_config.yml` 의 `defaults` 만 더했고 머리글·꼬리말과 강의 페이지(P3~P5, P7)는 그대로다. 틀을 뺀 것은 학생 보관본의 md 뿐이다.
- 읽은 규칙: 저장소 `AGENTS.md`. `node tools/check_design.js`(시스템 Chrome): 29페이지, 위반 0건.
- `course.css` 에 다른 세션이 아직 커밋하지 않은 발표 열 왼쪽 정렬 수정이 있어, 이 커밋에는 위 한 줄만 넣었다.

## 후속: 강의에서 연결되는 자료는 POSTECH 검사에서 뺀다
- 교수: "내 강의 사이트 말고 강의 사이트에서 연결되는 PDF나 HTML 같은 것들은 다 포스텍 검사에서 빼야지."
- 로컬 `tools/check_postech.js` 가 7팀 덱 `final_team07/index.html`(학생이 만든 HTML)에 꼬리말 P3~P5 가 없다고 6건 실패했다.
- `check_postech.js` 의 강의 대상을 "`teaching/` 아래 `index.html` 전부(`slides/` 제외)"에서 "사이트 틀(`assets/style.css`)을 쓰는 페이지"(`templatePages`, 디자인 검사와 같은 기준)로 바꿨다. `POSTECH.md` P7 줄에 대상 범위를 적었다.
- 빠진 대상: 26F 12팀 데모, 7팀 덱(학생 자료), `teaching/data-engineering/`·`programming-for-ax/`(최신 학기로 넘기는 리디렉트, 넘어간 강의 페이지는 그대로 검사). 새로 빠진 실제 강의 페이지는 없다.
- POSTECH 요구사항: P7 확인(강의 사이트 페이지는 계속 P3~P5 검사).
- 검사: `check_postech.js` 연구실 13 · 강의 15페이지 통과, `check_design.js` 위반 0건.

## 이슈
- 메인 작업 폴더(iCloud) `.git/objects` 의 git 객체 2,412개가 iCloud 에서 내용이 비워진(dataless) 상태라, 그 객체를 읽는 git 명령이 멈춘다. `brctl download` 에도 내려오지 않았다. 다른 세션의 `git pull --rebase`(autostash 에 `_data/ai_study.yml` 수정)가 rebase 도중에 남아 있어 건드리지 않았고, 이 후속은 scratchpad 의 새 clone 에서 push 했다.
