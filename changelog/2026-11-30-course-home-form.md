# 강의 Home 고정 양식
작성자: Sangwoo Mo(sangwoomo) | 대상: 강의 Home 템플릿, 25F·26F Data Engineering, 26S·27S Programming | 도구: Claude Code

> **한줄 결론: 모든 강의 Home 을 Course Outline → Grading → Resources(Reference Courses, Past Exams) 한 양식으로 고정했다.**

## 변경

- 27S 에 Grading 절을 더했다. 2027 배점은 아직 정하지 않아(과목 TODO) Schedule 의 Midterm Exam 과 Team Project 를 `TBA` 로 두고, 출석 안내(1/4 초과 결석 시 F)를 넣었다. 지난 학기 배점은 복사하지 않았다.
- `home.html`: `grading_note` 만 있어도 Grading 절이 나오게 했다. Resources 하위 제목은 `Reference Courses` 로 고정하고 `resources_title` 을 없앴다(26S·27S 의 `References` 를 통일).
- `COURSE.md`: "Home 고정 양식" 절을 새로 두고, 모든 강의 Home 에 Grading 을 둔다는 규칙과 배점 미정 학기의 `TBA` 처리를 적었다(교수).

## 검수

Jekyll 빌드에서 네 강의 Home 의 절 순서가 `Course Outline | Grading | Resources | Reference Courses`(26F 는 `Past Exams` 까지)로 같음을 확인했다.

## 기각한 안과 이유

- 과목마다 Resources 제목을 데이터로 바꾸는 `resources_title`: 양식이 강의마다 달라져 없앴다.
- Past Exams 를 시험이 없을 때도 빈 제목으로 두는 안: 빈 절이 생겨 기각했다. 이전 학기에 공개한 시험이 있을 때만 나온다.

## 남은 것

- 27S 배점 확정 뒤 `TBA` 교체.
- 27S Past Exams 에 26S 중간고사를 넣을지는 공개 여부를 교수가 정한다(26S 시험은 아직 사이트에 없다).

## 추가: 27S 배점 확정

- 교수 결정(2026-11-30)으로 27S Programming for AX 배점을 2026 과 같은 Midterm Exam 40%, Team Project 60% 로 넣었다(TBA 대체). 결석 안내는 이미 1/4 초과 F 다.
- `COURSE.md` 의 "지난 학기 배점을 복사하지 않는다" 는 교수가 정하기 전까지만이라는 뜻으로 고쳤다.
- 27S 1강 덱에는 평가 안내 쪽이 없다. 덱 구조 확정 전이라 고치지 않고 과목 `TODO.md` 에 남겼다.
