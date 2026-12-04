# NeurIPS 2026 포스터(StayFair, ToMA)

- 작성자: Sangwoo Mo(sangwoomo)
- 대상: `_data/publications.yml`, `assets/publications/`

## 바꾼 것

- StayFair poster: Slack `#proj-fair-guidance` 2026-11-30 김명수 최종본(`StayFair_NeurIPS2026_poster_140x90cm.pdf`, 교수 확인 뒤 인쇄본) → `assets/publications/26_neurips_stayfair_poster.pdf`(7.6 → 6.2 MB).
- ToMA poster: 유준원 2026-11-26 메일 첨부 `ToMA poster NeurIPS 2026 v3.pdf`(스레드 마지막 첨부) → `assets/publications/26_neurips_toma_poster.pdf`(2.9 → 2.3 MB). 메일 원본은 저장소 밖 `academic-profile/메일/261126_유준원_ToMA포스터/`.
- 두 파일 모두 `tools/compress_pdf.py` 로 줄였고 첫 쪽을 렌더해 내용 확인.
- 링크 순서: StayFair 는 arXiv, project, poster, code(4개), ToMA 는 arXiv, poster, code.
- `publications.yml` 머리 주석: 새 poster 를 Drive `public/` 에 먼저 올리라는 옛 안내를 고쳤다. 그 폴더(`9_public`)는 2026-11-13 정리로 휴지통에 있고, 공개 결과는 홈페이지 한 곳에만 두는 규칙이라 Drive 에는 올리지 않았다.

## 다른 결과물

- 개인 사이트 Publications 는 slide·poster 를 싣지 않고, CV 도 poster 를 싣지 않아 바꿀 것 없음.

## 검사

- 읽은 규칙: 저장소 `AGENTS.md`(poster 사본, compress_pdf), `../AGENTS.md`. push 전 훅(빌드, changelog, PDF 압축 검사).
