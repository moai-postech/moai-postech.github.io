# 2026-12-07 Data Engineering 26F 기말 발표 순서
작성자: Sangwoo Mo(sangwoomo) | 대상: `_data/courses/26f-data-engineering.yml` | 도구: Claude Code

> **한줄 결론: 17팀의 기말 발표 순서를 무작위로 정해 프로젝트 페이지 Final 열에 날짜·순서를 넣었다.**

POSTECH 요구사항: 영향 없음

## 요청
교수: 기말 프로젝트 발표 순서를 랜덤 배정해 시트와 홈페이지에 반영.

## 반영 내역
- 배정: Python `random.Random(215517958).shuffle(1..17)`, 앞 8팀 12/15(Tue), 뒤 9팀 12/17(Thu). Proposal 의 8/9 나눔을 따랐다.
  - 12/15: 12, 2, 14, 8, 9, 5, 1, 11
  - 12/17: 3, 15, 4, 17, 10, 16, 7, 13, 6
- 팀마다 `final: {date, order}` 를 넣고, Final 회차의 `date_placeholder: "TBD"` 를 뺐다.
- 같은 순서를 project sheet `team!L`(order (final)) 에 `12/15 (Tue) - N` 꼴로 썼다.

## 기각한 안과 이유
- 없음

## 남은 것
- 기말 발표 슬라이드를 받으면 `final.slides` 를 채운다.
