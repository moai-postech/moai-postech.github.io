# 2026-12-18 Data Engineering 12·17팀 데모
작성자: Sangwoo Mo(sangwoomo) | 대상: `_data/courses/26f-data-engineering.yml`, `teaching/26f-data-engineering/project/demo/team17/`, `teaching/26f-data-engineering/project/archive-manifest.json` | 도구: Codex

> **한줄 결론: 12팀은 동적 원본을 기본 링크로, 17팀은 제출 HTML을 자체 보관해 임베드한다.**

POSTECH 요구사항: 영향 없음

## 요청
- 교수: 17팀 GrocEyes 데모 공개 승인. 12팀 정적 사본보다 동적 원본 선호.
## 반영 내역
- 17팀 제출 HTML을 바이트 그대로 복원할 수 있도록 무손실 압축해 저장했다. 별도로 내려받을 수 있고, 사이트에서는 격리된 프레임에서 연다. 최종 PDF는 변경하지 않았다.
- 12팀 링크는 접속을 확인한 NAVRIFT 동적 원본으로 연결하고, 기존 정적 보관본은 남겼다.
## 기각한 안과 이유
- 17팀을 외부 링크로만 연결: 제출 HTML을 자체 보관하는 강의 원칙과 다르다.
## 남은 것
- 배포 후 링크와 임베드 확인.
