# 2026-12-24 Home Paper Stella 띠를 새 배치에 맞춤
작성자: Sangwoo Mo(sangwoomo) | 대상: `index.md`, `_themes/wide/includes/theme.css`, `assets/img/paper-stella-poster.webp` | 도구: Claude Code

> **한줄 결론: Paper Stella 별 배치가 더 퍼진 모양으로 바뀌어, Home 띠의 정지 그림과 세로 위치를 새 배치에 맞췄다.**

POSTECH 요구사항: 영향 없음

## 요청
교수: Paper Stella 배치를 바꾸면 홈페이지에 넣은 두 곳(Home 띠, Research > Overview)도 디자인에 문제가 없는지 같이 점검하자.

## 반영 내역
- `paper-stella-poster.webp`: 새 배치로 다시 만듦(972×740, 가운데 기준으로 자름)
- `theme.css`: 정지 그림의 가로세로 비를 새 그림에 맞춤
- `index.md`: `poster_height` 86.4 → 92.5, `poster_y` 52 → 51, 미리보기 `valign` 0.54 → 0.51. 새 구름이 세로로 더 커서 0.54 에서는 아래 가장자리에 붙었다
- Overview 지도: 이 저장소에서 고칠 것은 없다. 휴대폰에서 논문 이름이 겹치던 것은 Paper Stella 쪽에서 고쳤다(좁은 화면에서 겹치는 이름은 숨기고 확대하면 나타남)
- 1440px, 390px 에서 두 곳의 정지 그림과 실제 지도를 봄

### 같은 날 두 번째: 분야 구조를 살린 배치
- 교수: 고르게 펴니 전체 분야의 구조가 뭉개졌다. 구조를 살리면서 우리 논문도 퍼지게 하고, 두 곳도 다시 점검하자
- `paper-stella-poster.webp`: 새 배치로 다시 만듦(950×822). Home 이 쓰는 확대 비율(1.2)로 찍어 실제 지도와 크기가 같다
- `index.md`: `poster_height` 92.5 → 85.6. `theme.css`: 가로세로 비, 휴대폰 정지 그림 높이 78% → 72%(틀 높이 84% × 85.6%)
- 1440px, 390px 에서 두 곳을 봄. 정지 그림과 실제 지도의 크기와 자리가 맞는다. Overview 지도에는 큰 분야 이름 넷이 흐리게 들어갔다(Paper Stella 쪽 변경)

## 기각한 안과 이유
- `zoom` 1.35: 가로가 좁은 틀에서 구름 가장자리가 잘림
- `valign` 0.49: 실제 지도가 위로 치우침

## 남은 것
없음. 관련: [띠 세로 균형](2026-11-17-home-stella-valign.md), [모바일](2026-11-17-home-stella-mobile.md)
