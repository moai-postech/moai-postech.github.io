# 2026-12-16 Instruct2Alert arXiv 를 News·Other Mentees 에도
작성자: Sangwoo Mo(sangwoomo) | 대상: `_data/news.yml`, `_data/members.yml`, `AGENTS.md` | 도구: Claude Code

> **한줄 결론: WACV'27 Instruct2Alert 의 arXiv 가 Publications·Research·Home 에만 걸리고 News·Other Mentees 에서 빠져 있어 두 곳에 걸고, 이 두 곳을 손으로 거는 예외로 규칙에 적었다.**

POSTECH 요구사항: 영향 없음

## 요청
교수가 News 의 safety monitoring 소식에 링크가 빠진 것을 짚고, 논문이 추가될 때 링크를 걸 곳 전체를 검토하라고 했다.

## 반영 내역
- News 2026/10 WACV'27 소식: `safety monitoring (application)` 에 arXiv(2612.12805) 링크.
- Other Mentees Yoel Shin: `WACV'27 (application)` 에 같은 링크.
- 원인: Home·Research 는 템플릿이 `publications.yml` 에서 링크를 가져오지만 News·Mentees 는 손으로 쓴 글이라 accept 뒤 나온 arXiv 가 따라가지 않는다.
- `AGENTS.md` 「논문 링크(arXiv)는 publications.yml 한 곳에만」 항목에 News·Mentees 예외를 적었다.
- 검사: `../tools/paper_sync_check.py` 가 링크 없이 남은 News 논문 주제와 Mentees venue 를 잡도록 보강(academic-profile changelog 2026-12-16).

## 기각한 안
- News·Mentees 도 템플릿이 정본에서 링크를 가져오게 구조를 바꾸는 안: 소식 문장 안 어느 낱말에 링크를 걸지 데이터로 표현해야 해서 복잡해진다. 검사로 막는 쪽을 골랐다.

## 검증
- `python3 tools/paper_sync_check.py`: 고치기 전 2건 검출, 고친 뒤 「세 결과물 일치: 논문 38편」.
