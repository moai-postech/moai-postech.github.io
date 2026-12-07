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

## 추가: 평가 기준에 Presentation (같은 날, 교수 결정)
- 기말 팀 평가를 Problem, Method, Results, Presentation 4개(각 10점)로 정했다. PLMS 246038 에 Results 를 더했고, 사이트 `project.criteria` 에 Presentation("Clarity and delivery of the presentation")을 Results 다음에 넣었다.
- 기각: Presentation 을 빼고 Results 로 바꾸는 3개안. 학생은 발표만 보고 매기므로 전달력을 따로 받아야 Results 점수에 섞이지 않고, Proposal 과도 이어진다.

## 추가: 팀 6 날짜 변경 (같은 날, 교수 결정)
- 팀 6 박태의 학생이 12/16~17 서울 출장으로 12/17 → 12/15 변경을 요청했다. 팀 6이 12/17 마지막(9번)이어서 12/15 마지막(9번)으로 옮겼다. 다른 팀의 날짜·순서는 그대로다.
  - 12/15: 12, 2, 14, 8, 9, 5, 1, 11, 6
  - 12/17: 3, 15, 4, 17, 10, 16, 7, 13
- 같은 값을 project sheet `team!L7` 에 썼다.
