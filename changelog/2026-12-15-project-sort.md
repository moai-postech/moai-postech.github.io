# 2026-12-15 Project 팀 정렬 옵션
작성자: Sangwoo Mo(sangwoomo) | 대상: 강의 Project Teams 공통 템플릿 | 도구: Codex

> **한줄 결론: Teams에 팀 번호·Proposal 발표순서·Final 발표순서 정렬을 추가하고 기본값은 팀 번호로 설정했다.**

POSTECH 요구사항: 영향 없음

## 요청
교수가 수업 Project 페이지에서 세 가지 정렬을 선택하고 기본값은 팀 번호로 두도록 요청했다.

## 반영 내역
- 공통 Project 템플릿의 Teams 표 위에 접근 가능한 Sort by 선택 상자를 추가했다.
- 기본 HTML도 팀 번호순이며, 페이지 진입 시 Team number를 선택한다.
- 발표순은 날짜, 해당 날짜 발표순서, 팀 번호순이다. 날짜·순서 미정 값은 뒤에 둔다.
- 기존 팀 정보와 PDF 링크를 유지하며 표의 행만 이동한다.
- 공통 강의 CSS의 글자·간격 토큰을 사용하며 강의 템플릿 문서에 동작을 기록했다.

## 검증
Jekyll 빌드와 changelog 검사를 통과했다. Chrome에서 26F·25F Data Engineering 및 26S Programming 페이지의 세 가지 정렬, 팀 번호순 복귀, 행·링크 보존과 JavaScript 오류 없음을 확인했다. 데스크톱 1440px 및 모바일 390·375px 화면을 확인했다.

## 기각한 안과 이유
없음.

## 남은 것
없음.
