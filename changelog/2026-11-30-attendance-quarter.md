# 결석 기준 1/4, Resources 학술 자료만
작성자: Sangwoo Mo(sangwoomo) | 대상: 강의 Home(26F Data Engineering, 26S Programming for Data Science, 27S Programming for AX) | 도구: Claude Code

> **한줄 결론: 결석 F 기준을 1/3 초과에서 1/4 초과로 고치고, 27S Resources 의 POSTECH 학사력 링크를 뺐다.**

## 변경

- 26F·26S `grading_note`: `missing more than 1/4 of the classes results in an F.` 근거는 POSTECH 학사운영 지침(2026.09.07.)이다. 학부 `바. 출석의무`와 대학원 `라. 출석인정` 모두 "총 수업시간의 3/4 이상을 출석하여야 성적을 인정"이라고 쓴다(regulations reg_3188, reg_3189). 2026-10-28 의 1/3 은 근거 없이 들어간 값이었다.
- `COURSE.md` 출석 안내 규칙을 1/4 와 근거로 고쳤다.
- 27S `resources` 에서 `Academic Calendar 2027`(POSTECH) 을 뺐다. Resources 에는 강의 내용과 관련된 학술 자료만 두고 학사력·행정 안내 같은 비학술 링크는 넣지 않는다는 규칙을 `COURSE.md` 에 더했다(교수).

## 검수

Jekyll 빌드에서 26F·26S Home 에 1/4 문구가 나오고, teaching 전체에 `1/3 of the classes`·`Academic Calendar` 가 남지 않음을 확인했다.

## 남은 것

- 27S 에는 평가 안내(`grading_note`)가 아직 없어 결석 문구도 없다. 평가 방식이 정해지면 같은 문장을 넣는다.
- 25F 는 출석이 배점 항목이라 문구를 바꾸지 않았다.
