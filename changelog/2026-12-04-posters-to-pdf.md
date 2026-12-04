# 2026-12-04 PNG 포스터를 PDF 로, 자료 파일은 PDF 만

- 작성자: Sangwoo Mo(sangwoomo)
- 대상: `assets/publications/`, `_data/publications.yml`, `tools/drive_sources.json`, `AGENTS.md`

## 요청

- 교수: PNG 포스터를 전부 PDF 로 바꾸고, 앞으로 파일은 무조건 PDF 로 바꿔 넣는 것을 규칙에 넣기.

## 반영

- PNG 포스터 넷(21 LAMP, 23 DPM-SNC, 23 S-CLIP, 26 PDS)을 한 쪽 PDF 로 바꿨다. 그림은 다시 그리지 않고 PNG 그대로 담아(페이지 크기는 150 dpi 기준) 픽셀 크기가 원본과 같은지 확인했다. 그 뒤 `compress_pdf.py` 를 거쳤다(S-CLIP 0.6 → 0.3 MB, PDS 2.1 → 1.7 MB, 나머지 둘은 5% 미만이라 그대로).
- `publications.yml` 의 poster 경로와 `drive_sources.json` 의 S-CLIP 키를 `.pdf` 로 고치고 PNG 는 git 에서 지웠다(이력에 남음).
- 규칙: 저장소 `AGENTS.md` 의 슬라이드 사본 단락과 `publications.yml` 머리 주석에 "올리는 자료 파일은 무조건 PDF" 를 적었다.

## 남은 것

- 예전 PNG 주소(`.../23_neurips_s-clip_poster.png` 등)는 이제 404 다. 교수가 2026-11-24 유준원에게 보낸 메일에 S-CLIP PNG 주소가 있다.
