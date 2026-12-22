# 2026-12-22 형식·조작 검사의 오탐 정리
작성자: Sangwoo Mo(sangwoomo) | 대상: `tools/check_format.js`, `tools/check_interaction.js` | 도구: Claude Code

> **한줄 결론: 사이트는 규칙대로였고, 최근 바뀐 화면을 따라가지 못한 두 검사를 고쳤다.**

POSTECH 요구사항: 영향 없음

## 요청
교수: Courses 를 고치다 발견한 검사 실패 두 건도 고쳐 달라.

## 반영 내역
- `check_format` Talks 25건: 발표 목록이 색 띠가 된 뒤(2026-11-26) 띠 안쪽 여백까지 묶음 간격으로 쟀다. Lab Seminar 처럼 띠 가장자리에서 재게 했다. 실제 간격은 16px, 64px(휴대폰 48px)로 규칙과 같다.
- `check_format` Funding 5건: 접힌 `Completed` 목록(2026-12-04) 안의 보이지 않는 줄을 앞 항목으로 잡았다. 접힌 내용은 빼고, `Completed` 줄(`summary`)에서 재게 했다. 실제 간격은 48px 이다.
- `check_interaction`: `teaching/` 아래 `index.html` 을 모두 열어, 바로가기 링크가 없는 학생 데모 5개에서 멈췄다. 다른 검사와 같은 `templatePages`(공통 템플릿 페이지)만 연다.

## 기각한 안과 이유
- 사이트 간격을 검사 숫자에 맞추기: 실제 간격은 이미 규칙대로다.
- 두 페이지를 검사에서 빼거나 허용 오차를 늘리기: 진짜로 간격이 틀어져도 잡지 못한다.
- 학생 데모에 바로가기 링크 넣기: 학생 자료는 만든 그대로 둔다(교수 2026-12-17).

## 남은 것
없음
