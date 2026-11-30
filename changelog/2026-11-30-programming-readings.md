# Programming 강의 Reading 복원
작성자: Sangwoo Mo(sangwoomo) | 대상: 26S Programming for Data Science, 27S Programming for AX Schedule·Home, 26S 1강 슬라이드 | 도구: Claude Code

> **한줄 결론: 두 Programming 강의에 Data Engineering 과 같은 Reading 열과 약칭 Reference Courses 를 붙이고, 26S 1강 슬라이드의 결석 기준을 1/4 로 고쳤다.**

## 경위

26S 스케줄 시트(`26S_IMEN574_ProgrammingForDataScience_Schedule`)를 다시 읽었다. 강의별 Reading 칸은 처음부터 없었고, 오른쪽 Resources 목록(CS146S, Intermediate Python, scikit-learn, PyTorch, HuggingFace)만 있었다. 그래서 2026-10-22 사이트 이전 때 Reading 이 비었다. 이번에 각 강의 슬라이드 내용을 보고 새로 붙였다.

## 변경

- 출처(약칭): MSD Stanford CS146S, NLP Stanford CS224N(Winter 2026), IP Intermediate Python, PDA Python for Data Analysis 3E, ML Stanford CS229 main notes, ISL(27S 만), IML Interpretable Machine Learning, DLCV Stanford CS231n(Spring 2026). 강의 번호와 장 번호는 각 사이트의 목차와 슬라이드 파일 이름에서 확인했다. CS146S 는 사이트에 주차별 목록이 없어 약칭만 걸고 강의 홈으로 링크한다.
- 26S: Slides | Lab | Reading. 27S: 실습을 HTML 덱에 합쳐 Lab 열 없이 Slides | Reading.
- Reading 이 없는 줄: 1강 Overview, AI for Data Science(맞는 기본 강의가 없음).
- `COURSE.md`: Schedule 자료 열 순서와 Reading 규칙을 모든 강의 공통으로 적었다(교수).
- 26S 1강 슬라이드(`teaching/26s-programming-for-data-science/slides/1_overview-logistics.pdf`) 25쪽 `F if absence > 1/3` 을 `1/4` 로 고쳤다. 원본 pptx 를 고치고 PowerPoint 로 다시 구웠다. 서체 목록과 다른 쪽 텍스트는 원본과 같다(15쪽은 그림 안 글자가 텍스트로 추출되지 않을 뿐 렌더는 같다).

## 검수

Jekyll 빌드에서 26S Schedule 머리가 `Date # Topic Slides Lab Reading`, 27S 가 `Date # Topic Slides Reading` 이고 Reading 칸에 약칭이 나오는 것을 확인했다.

## 기각한 안과 이유

- scikit-learn·PyTorch·Hugging Face 문서를 Reading 으로 쓰기: Resources 규칙(라이브러리 문서 제외)과 어긋난다.
- PyTorch 회차에 CS231n PyTorch Review Session(Colab)을 걸기: 강의가 아니라 실행 노트북이라 Lec 4(Neural Networks and Backpropagation)로 했다.

## 추가: 26S AI for Data Science Reading

- 22강(AI for Data Science, 표·시계열 데이터의 트리 부스팅, TabPFN, Prophet, 시계열 foundation model)에 `ISL Ch 8`(Tree-Based Methods)을 달았다. 교수 요청.
- 강의 전반부의 기준선인 XGBoost·LightGBM 을 받치는 기본 교재 장이라 골랐다. 시계열 교재(Hyndman, Forecasting: Principles and Practice)는 한 출처 규칙 때문에 넣지 않았다.
- 26S Reference Courses 에 ISL 을 ML 다음에 더했다(27S 와 같은 순서).
- 결석 1/3 문구: 교수가 이미 만든 슬라이드는 그대로 두고 새로 만드는 자료부터 1/4 로 쓰기로 했다(2026-11-30). 26S 1강 슬라이드는 이 결정 전에 이미 1/4 로 고쳐 push 되어 있다.
- 이 결정을 `_themes/wide/includes/course/COURSE.md` 출석 규칙 줄에 덧붙였다.
