# 2026-12-17 Project 팀원 이름에 공개 개인 사이트 연결
작성자: Sangwoo Mo(sangwoomo) | 대상: `_themes/wide/includes/course/project.html`, `_data/student_sites.yml`, `_themes/wide/includes/course/COURSE.md` | 도구: Claude Code

> **한줄 결론: 강의 Project 탭 팀원 이름을 그 학생의 공개 개인 사이트(없으면 LinkedIn)로 링크하고, 링크는 로컬 학생 DB 에서 생성한 `_data/student_sites.yml` 에서 가져온다.**

POSTECH 요구사항: 영향 없음

## 요청
교수: Project 탭에 나오는 학생의 개인 사이트나 LinkedIn 을 찾아 연결. 여러 수업을 듣는 학생이 있으니 DB 하나로 관리. DB 에는 이름·학번·사이트를 두되 학번은 교수만 보고, 홈페이지에는 공개 개인 사이트만 연결.

## 반영 내역
- 로컬 DB `My Files/2_lecture/_students/students.yml`(이 저장소 밖, 학번 포함)에 26F Data Engineering·26S Programming for Data Science 팀원 90명을 넣었다. `sync.py` 가 이름 → 사이트만 `_data/student_sites.yml` 로 내보낸다.
- 90명을 웹에서 찾아, POSTECH 소속(또는 연구실)이 이름과 함께 확인되는 8명만 넣었다. 개인 사이트 6, LinkedIn 2.
- `project.html`: 팀원 이름마다 `student_sites` 에 주소가 있으면 링크. 링크 색은 사이트 규칙대로 주변 글자색, hover 때 강조색.
- `COURSE.md`: 팀원 링크의 출처와 학번 비공개 원칙을 적었다.

## 기각한 안과 이유
- 링크된 팀원 이름을 색·밑줄로 구분하는 안: 교수가 hover 때만 보이면 충분하다고 함.
- 학번을 사이트 저장소 yml 에 같이 두는 안: 공개 저장소라 기각(교수: 학번은 나만 본다).
- 연구실 명단 페이지만 있는 학생을 그 명단으로 링크하는 안: 개인 사이트가 아니라 기각.
- GitHub 프로필만 있는 학생(김민규): 개인 사이트·LinkedIn 이 아니라 넣지 않았다.

- 추가(교수 같은 날): 링크된 이름은 링크 없는 이름과 똑같이 보이고 hover 때만 드러나는 지금 모양을 유지하기로 확정. `COURSE.md` 에 적음.

## 남은 것
- 동명이인이 생기면 이름 키가 겹쳐 둘 다 링크하지 않는다(`sync.py` 가 이슈로 알림).
