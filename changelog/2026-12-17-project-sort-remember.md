# 2026-12-17 Project 정렬 기억
작성자: Sangwoo Mo(sangwoomo) | 대상: `_themes/wide/includes/course/project.html` | 도구: Claude Code

> **한줄 결론: Teams 의 Sort by 선택을 강의 페이지별로 브라우저(localStorage)에 저장해, 새로고침해도 고른 정렬이 유지된다.**

POSTECH 요구사항: 영향 없음

## 요청
교수: Final order 로 두고 새로고침하면 Team number 로 돌아가는 것이 거슬리니 고른 정렬을 유지해 달라.

## 반영 내역
- 메뉴 변경과 열 머리 버튼 클릭 때 `project-sort:<페이지 경로>` 키로 선택값을 저장한다.
- 페이지를 열 때 저장값이 그 페이지의 메뉴에 있는 값이면 그 정렬로 시작하고, 없으면 기존처럼 Team number 다.
- 처음 방문한 사람의 기본값(Team number)은 바뀌지 않는다. localStorage 를 못 쓰는 브라우저는 예전처럼 동작한다.

## 검증
Jekyll 빌드 통과. 로컬 26F Data Engineering Project 에서 Final order 를 고르고 새로고침해 Final order(발표일 2개 묶음)로 열리는 것을 확인했다.

## 기각한 안과 이유
- URL 쿼리(`?sort=final`)로 남기기: 주소를 직접 바꿔야 하고 메뉴 클릭만으로 새로고침 유지가 안 된다.

## 남은 것
없음.
