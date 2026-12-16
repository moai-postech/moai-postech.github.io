# 2026-12-17 26F 7팀 Final HTML 덱 보관
작성자: Sangwoo Mo(sangwoomo) | 대상: `teaching/26f-data-engineering/project/final/final_team07/`, `_data/courses/26f-data-engineering.yml`, `teaching/26f-data-engineering/project/archive-manifest.json`, `_themes/wide/includes/course/project.html` | 도구: Claude Code

> **한줄 결론: 7팀이 메일로 낸 HTML 발표 덱을 학생 호스팅 링크 대신 사이트 보관본으로 올리고, 강의 페이지 Final 칸에 `HTML` 링크로 걸었다.**

- 교수: "데이터 엔지니어링 팀7 메일 온 거 HTML 파일로 링크 말고 우리 자체 홈페이지 링크로 만들어서 게시".
- 원본: 2026-12-16 윤수원 메일 첨부 `port-analytics-deck.zip`. 압축을 그대로 풀어 `project/final/final_team07/` 에 두었다(index.html, js·css, 글꼴, three.js, demo.mp4, script.md, 4.6 MB). 외부 요청이 없는 자족형 덱이다.
- 메일의 학생 호스팅 주소(slides.suwonyoon.com)는 출처로만 manifest 에 남기고 링크하지 않는다(학생 자료 영구 보관 원칙).
- 자료 형식은 HTML > PDF 원칙대로 HTML 을 그대로 올렸다. 팀 자료 링크 이름이 늘 `PDF` 였으므로, slides 주소가 `.html` 이면 `HTML` 로 보이게 템플릿을 고쳤다.
- 확인: 로컬 http 서버로 덱 표지·애니메이션이 뜨고 콘솔 오류가 없음을 봤다. 로컬 Jekyll(bundler 4.0.23 없음)은 못 돌려 push 뒤 `checks` 로 본다.
