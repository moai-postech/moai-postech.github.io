# 2026-12-22 push 검사 경고 두 건 정리
작성자: Sangwoo Mo(sangwoomo) | 대상: `tools/check_link_arrows.js`, `_themes/wide/design-contract.json`, `TODO.md` | 도구: Claude Code

> **한줄 결론: 화살표 검사에서 학생 데모를 빼고, 본문색으로 두기로 한 링크를 디자인 계약에 별도 역할로 등록했다.**

POSTECH 요구사항: 영향 없음

## 요청
교수: 사이트 검사 경고 두 건도 고쳐 달라.

## 반영 내역
- `check_link_arrows`: 4팀 데모 `benefitlens.html` 의 버튼이 우리 사이트 버튼으로 잡혔다. 학생 자료는 디자인 검사 대상이 아니므로(교수 2026-12-17), 다른 검사와 같은 `templatePages`(공통 템플릿을 쓰는 페이지)만 본다. 새로 빠지는 페이지는 학생 자료와 리다이렉트뿐임을 확인했다.
- `test_design`: Home 히어로의 scalable priors 링크를 본문색으로 정했는데(교수 2026-12-21) 계약은 강조색을 요구했다. `.hero-quiet`·`.lede-quiet` 를 `accent-prose-link` 에서 빼고, 본문색을 요구하는 새 역할 `quiet-prose-link` 로 옮겼다. 색이 바뀌면 여전히 실패한다.
- `TODO.md` 의 해당 항목을 지웠다.

## 기각한 안과 이유
- 학생 데모 버튼에 화살표 붙이기: 학생 자료는 만든 그대로 둔다.
- 두 링크를 검사에서 빼기만 하기: 색이 잘못 바뀌어도 잡지 못한다.

## 규칙·검사
- 로컬에서 `check_link_arrows`, `test_design` 통과. Home·Overview·Contact 계약 위반 0건, 링크를 강조색으로 바꾸면 실패하는 것도 확인.

## 남은 것
없음
