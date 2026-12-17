# 2026-12-17 26F 데이터엔지니어링 최종 발표자료 3팀 추가
작성자: Sangwoo Mo(sangwoomo) | 대상: `_data/courses/26f-data-engineering.yml`, `teaching/26f-data-engineering/project/final/`, `teaching/26f-data-engineering/project/archive-manifest.json`, `_themes/wide/includes/course/COURSE.md` | 도구: Codex

> **한줄 결론: 4·15·17팀이 제출한 최종 슬라이드 PDF를 보관하고 강의 홈페이지 Final 칸에 연결했다.**

## 요청
메일과 프로젝트 시트로 제출된 최종 발표자료를 강의 홈페이지에 게시한다.

## 반영 내역
4·15·17팀의 Final 링크, PDF 보관본과 검증용 해시를 추가했다. 17팀 공개본에서는 학번만 제거했다. 기존 링크·발표 일시·순서·제출 원본은 유지했다.

## 기각한 안과 이유
Drive 원본 링크 대신 사이트에 PDF 사본을 두었다. 17팀 학생번호가 담긴 원본은 공개하지 않는다.

## 남은 것
확인 시점에 제출 자료를 찾지 못한 팀에는 Final 링크를 추가하지 않았다.

## 같은 날 후속 반영
교수 요청에 따라 17팀 최종 공개 PDF를 학생이 제출한 파일 그대로 교체했다. 기존 링크와 제안서는 그대로 두었다.
4팀과 15팀도 압축본 대신 원본 PDF로 교체했다. 세 최종 공개본의 해시는 각 제출본과 일치한다.
3팀이 메일로 제출한 최종 발표 PDF도 원본 그대로 Final 칸에 연결했다.
3팀은 데모 소스 없이 URL만 제출해, 교수 결정에 따라 팀의 Streamlit URL을 Final의 Demo에 연결했다. 소스를 받으면 사이트에 보관·임베드하고, 링크만 받으면 팀 링크를 쓰는 기준을 COURSE.md에 남겼다.
10팀이 메일로 제출한 최종 발표자료를 PDF 원본 그대로 연결했다. 데모는 프로젝트 시트에 팀이 제출한 YouTube 링크를 사용했다.
13팀은 프로젝트 시트와 제출 PDF에서 확인한 최종 주제 Stride로 제목을 갱신하고, 제출 PDF 원본을 Final 칸에 연결했다. 기존 Proposal 링크와 발표 순서는 유지했다.
13팀 Stride 데모는 제출 HTML을 수정하지 않고 강의 홈페이지에 임베드했다. 팀이 제출한 ZIP 또한 원본 그대로 보관했다.
13팀 강상훈이 22:27 KST 회신으로 먼저 낸 데모에 외부 공개가 어려운 병원 수집 데이터가 들어 있다며 합성 데이터판 `Stride_Demo_version.zip`을 다시 냈다. 옛 `stride.html`과 `archive-source.zip`을 지우고, 새 zip을 원본 그대로 `archive-source.zip`에 두고 압축을 푼 `index.html`(→ `stride.html`)과 `stride_device.sqlite`·`stride_server.sqlite`를 올렸다. 새 데모는 옆 SQLite 파일을 같은 출처 fetch로 읽으므로 감싸는 `index.html`의 iframe sandbox에 `allow-same-origin`을 더했다. 로컬 http에서 두 SQLite 로드와 콘솔 오류 없음을 확인했다. 옛 파일은 git 이력에 남아 있다(이력 재작성은 교수 결정 대기).
