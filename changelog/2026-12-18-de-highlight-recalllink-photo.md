# 2026-12-18 Data Engineering 8팀 Highlight 사진 교체
작성자: Sangwoo Mo(sangwoomo) | 대상: `teaching/26f-data-engineering/project/highlights/2026-data-ai-innovation-challenge.jpg`, `_data/courses/26f-data-engineering.yml` | 도구: Claude Code

> **한줄 결론: 8팀 Highlight 사진을 제안 발표의 대시보드 시안에서 최종 발표 20쪽의 대상(부총리상) 수상 배너로 바꿨다.**

## 요청
- 교수: 8팀 발표 슬라이드 그림으로 사진 교체(수상 기사에 학생 시상 사진이 없음).

## 반영 내역
- 원본: `project/final/final_team08.pdf` 20쪽에 들어 있는 그림(546×170 JPEG)을 그대로 꺼냈다. 다른 쪽에는 더 큰 판이 없다.
- Highlight 칸이 사진을 16:9로 잘라 보이므로, 배너를 1440px 폭으로 키워 1600×900 남색(#022658) 바탕 가운데에 두고 가장자리 40px를 바탕으로 흐리게 이었다. 파일 이름은 그대로 두었다.
- `photo_alt` 를 새 그림에 맞췄다.

## 기각한 안과 이유
- 배너만 그대로 넣기: 16:9 cover 로 좌우가 잘린다.
- 쪽 전체 렌더: 배너가 쪽의 일부라 작게 보이고 원본 해상도도 같다.

## 남은 것
- 시상식 학생 사진이 실린 기사가 나오면 다시 바꾼다.
