# 2026-12-22 Contact 를 준비 상태에 따른 두 갈래로
작성자: Sangwoo Mo(sangwoomo) | 대상: `contact.md`, `contact-block.html`, `theme.css`, `assets/img/`, `AGENTS.md` | 도구: Claude Code

> **한줄 결론: 1단계 → 2단계 카드를, "기본기가 없으면 공부 / 준비됐으면 인턴 연락" 두 카드로 바꿨다.**

POSTECH 요구사항: 영향 없음

## 요청
교수: 같은 날 넣은 "Know one or two of these basics before starting research: …" 표현이 별로다. 기본기가 없으면 스터디를 보고 DL, FM, LLM 등을 공부하고, 연구할 준비가 있으면 인턴 연락을 하라는 느낌이다. 구조 자체를 갈아엎어야 한다.

## 반영 내역
- 카드 제목이 방문자의 상태를 묻고 할 일을 말한다: `New to AI? Study the Basics`, `Ready for Research? Contact Us`.
- 순서로 읽히게 하던 번호와 오른쪽 흐름 그림(`contact-join.svg`, 삭제)을 없애고, 그 그림의 책과 서류를 카드 아이콘으로 옮겼다(`icons/contact-study.svg`, `icons/contact-cv.svg`). 카드는 같은 폭으로 나란히, 960px 이하에서 위아래.
- 소개 문단의 "Planning to apply? Contact us first." 는 둘째 카드가 같은 말을 하므로 뺐다. 대학원 지원 전 연락은 둘째 카드에 있다.
- `contact-block.html` 은 `steps`·`image` 대신 `paths` 를 받는다. 쓰지 않는 CSS 를 지웠다.
- CSS 일부는 같은 폴더에서 동시에 일하던 세션의 커밋 77cd7360 에 함께 들어갔다.

## 기각한 안과 이유
- "한두 개를 알아야 한다"는 문장(같은 날 [contact-basics](2026-12-22-contact-basics.md)): 자격 요건처럼 읽힌다(교수).
- 번호를 유지하고 제목만 바꾸기: 준비된 학생도 1번을 거쳐야 하는 것처럼 보인다.

## 이어서: 흐름 그림을 되살림 (같은 날)
- 교수: "원래 있던 그림 왜 버림?" 에이전트가 순서로 읽힌다며 묻지 않고 뺀 것이었다.
- `contact-join.svg` 를 되살려 오른쪽 5칸에, 두 카드는 왼쪽 7칸에 위아래로 둔다. 그림은 "공부하고 연락하면 MOAI 로" 라는 길을 보여 두 카드와 맞는다.
- 카드 아이콘 두 개(`icons/contact-study.svg`, `icons/contact-cv.svg`)는 그림과 겹쳐 지웠다.
- 위 "반영 내역"의 그림 삭제, 아이콘, 나란한 배치는 이 결정으로 대체됐다.

## 규칙·검사
- 1440·1280·820·390px 렌더 확인, `test_design`, `check_postech`, `check_selection`, `check_link_arrows`, Contact 디자인 계약.

## 남은 것
없음
