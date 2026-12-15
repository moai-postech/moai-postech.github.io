# 2026-12-15 Project Highlights 수상 사진과 기사
작성자: Sangwoo Mo(sangwoomo) | 대상: 26F Data Engineering Project Highlights | 도구: Codex

> **한줄 결론: 팀 1의 발표 그림을 실제 수상 사진으로 바꾸고 작년 카드처럼 제목 전체에 원 기사 링크를 연결했다.**

POSTECH 요구사항: 영향 없음

## 요청
공식 수상 기사가 나왔으면 시상 사진과 기사 링크를 작년과 같은 양식으로 반영한다.

## 반영 내역
- 팀 1 카드 제목에 [충청뉴스 원 기사](https://ccnnews.co.kr/news/articleView.html?idxno=418543)를 연결했다. 기사는 2026-11-27 게시됐으며 에임하이 팀의 결빙위험도 분석과 해양경찰청장상을 명시한다.
- 사진은 [학과 수상 소식](https://betaime.postech.ac.kr/ime/news/intro.do?articleNo=56197&mode=view)에 실린 팀원 4명의 실제 수상 사진으로 바꿨다. [공개 원본](https://betaime.postech.ac.kr/_attach/postech/editor-image/2026/12/KxJotXTWRIeDdrXClvNjuPZhMG.jpg)은 2400×1600이며, 얼굴·상패와 현수막을 보존해 2400×1350으로 잘랐다. alt도 수상 사진에 맞췄다.
- 제목, 회색 상 이름, 영문 설명, 제목 전체 기사 링크는 25F Retail Data Festa 카드와 같은 공통 템플릿을 유지한다. 개인 사이트·CV에는 대응 항목이 없다.
- 팀 8 RecallLink는 팀·프로젝트·팀원·대회·부문명으로 검색했으나 해당 수상을 다룬 언론 기사와 시상 사진을 확인하지 못해 기존 그림을 유지했다. 학과·SNS 링크를 언론 기사로 대신하지 않았다.

## 규칙과 검증
전역 AGENTS 지침, memory/MEMORY.md, rules/delegation.md·changelog.md·memory-location.md, 작업 경로상의 AGENTS.md 및 공통 COURSE.md Highlights 규칙을 확인했다. 변경 전 작성자 기록을 확인했으며, 기존 사용자 변경은 커밋에서 제외한다. Jekyll 로컬 빌드와 Chrome의 기사 제목·에임하이 본문·카드 링크·2400px 사진 로드를 확인했다. 데스크톱 1440px와 모바일 390·375px에서 카드 표시와 가로 넘침 없음을 확인했다. 사진 현수막의 2026 표기도 확대 확인했다. push 전 훅이 changelog 검사와 커밋 빌드를 수행한다.

## 기각한 안과 이유
충청뉴스 기사에 실린 전체 참가자 단체사진보다 해당 팀이 상패를 든 고해상도 사진이 수상 성과를 더 직접적으로 보여 주므로 학과 공개 원본을 사용했다.

## 남은 것
없음. 팀 8 기사·사진은 이번 검색에서 확인되지 않았다.
