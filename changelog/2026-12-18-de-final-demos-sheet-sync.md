# 2026-12-18 Data Engineering 최종 데모 추가와 시트 맞춤
작성자: Sangwoo Mo(sangwoomo) | 대상: `_data/courses/26f-data-engineering.yml`, `teaching/26f-data-engineering/project/demo/team04/` | 도구: Claude Code

> **한줄 결론: 프로젝트 시트에만 있던 2팀 유튜브 데모와 4팀 HTML 데모를 사이트 Final 에 걸었다. 4팀 데모는 원본 파일을 받아 보관했다.**

## 요청
- 교수: 구글 시트에 추가로 올라온 것을 확인하고 반영.

## 반영 내역
- 2팀: 시트 demo (final) 의 YouTube 링크를 그대로 `demo` 에 넣었다(링크만 제출한 데모는 팀 링크를 그대로 건다).
- 4팀: 시트의 Drive 파일 `BenefitLens_PoSID_Demo.html`(소유 장신형, 7,283,294 bytes, SHA-256 5b521537…9440)을 받아 `demo/team04/benefitlens.html` 로 두고, 13팀과 같은 꼴의 `index.html` 이 iframe 으로 감싼다. 외부 데이터 요청(fetch) 없는 단일 파일이라 그대로 동작한다. 학생 원본은 그대로 둔다.
- 시트 쪽(사이트 밖): 3·10팀 slide (final), 3팀 demo (final) 를 채우고, 4·15팀 slide (final) 를 학생 Drive 링크에서 사이트 보관본으로 바꿨다. 4팀 demo (final) 도 보관본 `BenefitLens (archived)` 로 바꿨다.

## 남은 것
- 11·16팀 Final 슬라이드 미제출.
