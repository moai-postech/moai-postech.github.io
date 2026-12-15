# 2026-12-15 학생 프로젝트 자료 영구 보관
작성자: Sangwoo Mo(sangwoomo) | 대상: `_data/courses/26f-data-engineering.yml`, `_themes/wide/includes/course/project.html`, `_themes/wide/includes/course/COURSE.md`, `tools/drive_sources.json`, `teaching/26f-data-engineering/project/` | 도구: Codex

> **한줄 결론: 제출된 Final 8팀 PDF와 12팀 데모 정적 보관본을 사이트에 저장하고 시트의 자료 링크도 사이트 보관본으로 교체한다.**

POSTECH 요구사항: 보관 데모에도 공통 꼬리말의 P3·P4·P5·P8 유지

## 요청
교수가 새 메일을 반영하고 학생 원본 변경·삭제에 영향받지 않도록 자료를 직접 보관하며 시트 링크도 사이트로 바꾸도록 지시했다.

## 반영 내역
- 시트 Final 제출 1·2·5·6·9·12·14팀 PDF와 12/15 메일 첨부로 받은 8팀 PDF를 final/final_teamNN.pdf에 저장했다. 내려받은 원본과 보관본 해시·크기·쪽수는 archive-manifest.json, Drive 출처는 tools/drive_sources.json에 기록했다. PDF는 기존 compress_pdf.py 기준으로 처리했다.
- 8팀 최종 표지대로 제목에 Product를 추가했다. 주제 변경이 아니므로 note를 추가하지 않는다.
- 12팀 NAVRIFT 데모는 demo/team12/에 홈페이지, 회사 상세, 스트레스·온체인·방법론 등 12개 화면과 표시 데이터·스타일·폰트를 보관했다. archive-source.zip에 저장 당시 원문 페이지와 자산을 담았다. 서버 API·실시간 시세·클라이언트 조작은 포함되지 않는 정적 보관본임을 화면 상단에 명시했다.
- Final 발표 칸에 선택 Demo 링크를 지원한다. 기존 CSS와 PDF 표시를 그대로 사용한다.
- 시트 Proposal 17개·Final 8개·Demo 1개의 링크를 moai.postech.ac.kr 보관본으로 바꾸는 범위다. 원본은 이동·삭제하지 않는다.
- 메일의 개인 출석 사유와 별도 증빙 이미지는 공개하지 않는다.

## 검증
- PDF 8개를 열어 쪽수와 표지를 확인하고 재렌더했다. 시트 팀 번호·제출 현황은 쓰기 직전 다시 읽는다.
- 전역·경로별 AGENTS, Sheets·Drive·PDF 스킬, secrets·changelog 규칙, 프로젝트·course 템플릿 규칙을 확인했다. 공개 자료와 이메일의 비공개 내용을 구분했다.
- push 전 훅으로 changelog와 커밋 빌드를 검증한다. 시트 링크는 실제 공개 파일이 준비된 뒤 교체한다.

## 기각한 안과 이유
- 학생 원본 링크만 두는 안은 원본 변경·삭제로 소실될 수 있어 제외했다.
- 동적 서비스 전체를 보존했다고 보고하지 않는다. 보관한 화면·데이터와 기능 제한을 명시한다.

## 남은 것
Final 미제출 9팀은 이후 제출 때 같은 기준으로 보관한다. 시트 변경 결과는 과목 기록에 남긴다.

## 동시 작업 분리
- 같은 COURSE.md에서 진행 중이던 Highlights 규칙 변경은 이번 보관 작업과 무관해 작업 폴더에 보존하고 게시 변경에서 제외했다.

## 보관본 생성과 학교 꼬리말
- tools/archive_demo.py가 원문 페이지·자산을 수집하고 지연 렌더링 본문을 정적 HTML로 복원한다. 사이트 빌드 결과의 공통 꼬리말을 재사용해 학교 로고·개인정보·연구실 홈 링크를 보존한다.
- 재현 명령: `python3 tools/archive_demo.py https://navrift.vercel.app teaching/26f-data-engineering/project/demo/team12 --date 2026-12-15` (BeautifulSoup가 있는 Python, 기존 사이트 빌드 필요).

## 최종 공개·시트 확인
- 공개 버전 4a6786c에서 데모 일반 URL이 로컬 보관 HTML과 같은 SHA-256이며 공통 로고·개인정보 꼬리말을 포함함을 확인했다.
- 공개 Proposal 17개와 Final 8개가 사이트 보관본의 SHA-256과 일치한다.
- 시트 실제 href 26개(Proposal 17·Final 8·Demo 1)가 모두 사이트 보관 경로다. 17팀 제목이 데이터와 일치하고 2·8·9팀 note는 비어 있으며 12팀 주제 변경 이력은 유지된다.
