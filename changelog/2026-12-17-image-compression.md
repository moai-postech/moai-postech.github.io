# 2026-12-17 그림 압축 규칙과 안 쓰는 스케치 정리
작성자: Sangwoo Mo(sangwoomo) | 대상: `tools/compress_img.py`, `.githooks/pre-push`, `AGENTS.md`, `assets/img/`, `teaching/` | 도구: Claude Code

> **한줄 결론: PDF 압축 기준을 그림에도 넣고, 쓰지 않는 단체사진 스케치 PNG 4개를 지웠다.**

POSTECH 요구사항: 영향 없음

## 요청
교수: 홈페이지 자료가 화질을 지키며 압축됐는지 확인하다가, PDF 는 규칙(`compress_pdf.py`)이 있지만 그림은 없다는 것을 보고 "안 쓰는 스케치 png 는 지우고 그림도 규칙에 넣어".

## 반영 내역
- `assets/img/lab/group-2026-sketch.png`, `-refined.png`, `-faces.png`, `-google.png`(각 약 3 MB) 삭제. 2026-11-06 시안으로 어느 페이지도 쓰지 않는다. Home 은 `group-2026-sketch-hires.jpg` 를 쓴다.
- `tools/compress_img.py` 추가. `compress_pdf.py` 와 같은 화질 기준: 긴 변 2400px(격자 1200px 의 두 배) 초과만 축소, JPEG·WebP 품질 92·색 정보 유지, PNG 무손실 재저장, 형식·이름 유지, 5% 넘게 줄 때만 교체.
- 추적 중인 그림 전체에 적용: 56개, 8.8 MB → 7.3 MB. 다시 돌려 더 줄어드는 파일이 없음(0/81)을 확인했다.
- `.githooks/pre-push`: 새로 넣거나 바꾼 PNG·JPG·WebP 가 더 줄어들 수 있으면 push 를 멈춘다.
- `AGENTS.md`: 슬라이드 항목 끝에 그림 압축 규칙, tools 목록에 `compress_img.py`.

## 기각한 안과 이유
- PNG 를 JPEG·WebP 로 바꾸는 안: 파일 이름과 참조가 바뀌고 투명 배경이 깨질 수 있어 형식은 그대로 둔다.
- 쪽 렌더처럼 전후 그림을 눈으로 비교하는 절차: PDF 와 같이 흔히 쓰는 고화질 설정이라 생략(교수 2026-11-20 PDF 결정과 같은 판단).

## 이어서: 안 쓰는 아이콘과 덜 줄어든 PDF
- 교수: "안 쓰는 아이콘도 지워".
- 지움: `assets/img/icons/agentic.svg`, `assets/img/icons/manufacturing.svg`, `assets/img/logo-candidates/refinements/06-minimal-moai-preview.png`. Home 연구 방향 템플릿은 `focus.yml` 의 `icon` 을 그리지 않는다(카드에 방향 아이콘을 두지 않는 결정). `physical.svg` 는 AI Study 용어(`ai_study_terms.yml`)가 써서 남겼다.
- 지우지 않음: `icons/vision.png`, `language.png`, `robotics.png`. 파일 이름으로 찾았을 때는 안 쓰는 것처럼 보였지만, `research-overview.html`·`research.html` 이 `research.yml` 의 `icon` 으로 경로를 조립해 Research Overview 카드에 쓴다.
- 전체 PDF 249개 `compress_pdf.py --check` 결과 4개가 더 줄었다: `assets/publications/26_neurips_caft_poster.pdf`(3.6 → 2.0 MB), `teaching/26f-data-engineering/project/final/final_team04.pdf`, `final_team15.pdf`, `final_team17.pdf`. 넷 다 줄였다(합계 7 → 5 MB). 나머지 245개는 이미 기준을 지킨다.

## 남은 것
- `_data/focus.yml` 의 `icon: agentic`·`manufacturing` 줄과 주석은 템플릿이 쓰지 않는 값이지만, 연구 방향 파일은 모두에게 걸리는 결정이라 그대로 두었다.
