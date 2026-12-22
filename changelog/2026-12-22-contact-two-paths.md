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

## 이어서: 새 검토자 루프로 문구를 다듬음 (같은 날)
- 교수: "너가 알아서 그 루프 돌면서 최고의 버전으로 만들어줘."
- 회차별 점수(60점): 1차 현행 A 는 디자이너 47·학생 47, 수정안 B 는 49·51. 2차 C 는 새 디자이너 51, 새 문구 검토자 53. 2차 두 검토자 모두 큰 약점 없음이라 끝냈다.
- 첫 카드 제목 `New to AI? Study the Basics` → `Need the Basics? Study First`. 머신러닝은 배웠지만 LLM 은 모르는 학생이 자기 얘기로 읽지 못했다. 본문 끝에 `then reach out` 을 넣어 공부가 연락으로 이어진다. `public slides` 로 타 대학생도 볼 수 있음을 밝힌다.
- 둘째 카드는 인턴과 대학원을 한 줄씩: `For an internship, email …` / `For graduate school, do the same before you apply.` 묻혀 있던 대학원 안내가 보인다.
- 소개 문단: 쉼표를 빼고 세미콜론을 마침표로 나눔. 뜻은 그대로.
- 그림: 휴대폰에서 이름표가 9px 로 작아 12px 로 키움(PC 는 그대로). 교수 이름은 줄 사이에서 갈리지 않게.
- 기각: 소개 문단을 카드 폭(7칸)으로 줄이기(전체 폭은 교수 2026-10-22 결정). 그림을 세로로 꺾어 두 카드 높이에 맞추기(원래 그림 유지). 대학원 카드를 따로 두기(두 갈래가 흐려진다).

## 규칙·검사
- 1440·1280·820·390px 렌더 확인, `test_design`, `check_postech`, `check_selection`, `check_link_arrows`, Contact 디자인 계약.

## 남은 것
없음
