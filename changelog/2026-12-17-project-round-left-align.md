# 2026-12-17 Project 발표 열 Slide 시작점 맞춤
작성자: Sangwoo Mo(sangwoomo) | 대상: `_themes/wide/includes/course/course.css`, `_themes/wide/includes/course/COURSE.md` | 도구: Claude Code

> **한줄 결론: 데스크톱 Teams 표의 Proposal·Final 열을 왼쪽 정렬로 바꿔, Slide Demo 가 있는 줄도 Slide 가 다른 줄과 같은 자리에서 시작하게 했다.**

POSTECH 요구사항: 영향 없음

## 요청
- 교수: PDF 대신 Slide 로 바꾼 뒤 Proposal 과 Final 간격이 맞는지, Final 이 왼쪽으로 당겨져 보인다. 디자인 스킬로 다시 보기.

## 진단(1920px 실측)
- 두 열 너비는 112px 로 같고, 날짜·Slide·열 머리의 가운데도 열마다 일치했다(Proposal 1384.5, Final 1498.5). 열 간격 자체는 맞았다.
- 원인은 12팀 Final 칸 하나다. `Slide Demo` 묶음을 가운데 정렬해 그 줄의 Slide 가 다른 줄 Slide 보다 25px 왼쪽(1458 대 1483)에 섰다. 12-15 의 PDF 보다 `Slide` 가 넓어 어긋남이 더 눈에 띄었다.

## 반영 내역
- `course.css`: 681px 이상에서 `.project-teams` 의 `.project-round` 머리·칸을 왼쪽 정렬, `.project-materials` 를 `flex-start` 로. 날짜는 모두 같은 폭이라 열의 모양은 그대로이고, Demo 는 Slide 오른쪽으로 칸 안(오른쪽 끝 1538, 칸 1553)에 들어간다. 12-15 의 "묶음 가운데 정렬" 주석을 바꿨다.
- `COURSE.md`: Project 발표 칸 규칙에 정렬 기준 한 줄.
- 휴대폰(680px 이하)은 원래 왼쪽 정렬이라 바뀌지 않는다.

## 검증
- 로컬 Jekyll 1920px: 열 머리·날짜·Slide 왼쪽 x 가 Proposal 1345, Final 1457 로 모든 줄에서 하나. Team number·Proposal order·Final order 세 정렬에서 좌표가 같다.

## 기각한 안과 이유
- Slide 는 가운데에 두고 Demo 만 오른쪽에 띄우기: Demo 가 표 오른쪽 끝을 약 10px 넘는다.
- Demo 를 Slide 아래 줄로: 그 줄만 높아진다(12-15 교수 결정과 어긋남).
- 묶음 가운데 정렬 유지: Final 의 Slide 가 그 줄에서만 당겨지는 지금 문제.

## 남은 것
없음
