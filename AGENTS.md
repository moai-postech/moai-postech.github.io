# MOAI Lab 홈페이지

https://moai-postech.github.io 의 소스다. 사람과 AI 에이전트(Claude Code, Codex, Gemini, Cursor, Copilot 등) 모두 이 파일 하나를 규칙으로 따른다. `CLAUDE.md`, `GEMINI.md` 는 이 파일을 불러오는 포인터일 뿐이니 규칙은 여기에만 쓴다.

## 구조: 콘텐츠와 테마를 나눈다

GitHub Actions가 push 때마다 Jekyll로 빌드하고 검수 성공 뒤 GitHub Pages에 배포한다. 배포 전환 상태와 검수 절차는 `_qa/visual-review/README.md`를 따른다. 콘텐츠는 테마를 모르고, 테마는 콘텐츠를 담지 않는다. 테마를 갈아 끼워도 콘텐츠 파일은 그대로 둔다.

```
_config.yml          사이트 이름, 메뉴, 사용할 테마
_data/               콘텐츠 데이터(YAML)
  focus.yml          연구 방향(Home 의 동심원, 안쪽 core 부터 바깥 application 순)과 방향별 대표 논문. Home 에만 나온다
  news.yml           Home 의 Research news
  media.yml          Home 의 Media
  research.yml       Research 의 분야별 표
  publications.yml   Publications 목록(제목은 공식 venue 페이지 링크(`official`), 워크숍은 그 워크숍의 홈페이지(교수 2026-12-03). 공식 venue 링크는 Publications(와 CV 논문 목록)에만 쓰고, Research·Home·Other Mentees·News 등 다른 곳의 논문 링크는 arXiv 로 통일한다. arXiv 가 없는 논문(IROS 2019, T-RO 2021)만 공식 페이지(교수 2026-12-03), links 에 project·code·poster·slide. 화면 순서 project·slide·poster·code, 셋 다 있으면 slide 생략)
  members.yml        People 의 Faculty(교수, 사진, Bio, 이력 cv), Members(연구실 멤버, 2026-11-18 Lab Members 에서 바꿈), Other Mentees(연구실 밖에서 지도한 학생). 멤버의 focus 는 연구 방향 패널에 이름을 띄운다. 연구실 멤버(Postdocs 포함, Alumni 제외)는 모두 Home 의 세 연구 방향 중 하나에 들어가야 하고, focus 가 빠진 멤버가 있으면 교수에게 물어 채운다(교수 2026-10-26)
  teaching.yml       Teaching 의 정규 강의
  talks.yml          Seminar > Invited Talks(talks.md). 상위 메뉴는 Research, Teaching, Seminar 세 묶음이다(교수 2026-11-23). Research 하위 탭은 Overview(두 절: Research Landscape 는 Paper Stella 지도, Research Areas 는 scalable priors 머리말과 세 단계. 지도를 설명하는 문장은 두지 않는다, 교수 2026-11-23. 머리말의 scalable priors 는 잡톡 슬라이드 `assets/talks/2025-scalable-priors-for-foundation-models.pdf` 로 링크하되 강조색 없이 검은 굵은 글씨로 둔다(`{: .lede-quiet}`, hover 때만 강조색. 크림슨은 적용했다가 검정이 낫다고 되돌림). 절 제목을 Scalable Priors 로 바꾸는 안과 이 절을 지도 위로 올리는 안은 기각, 교수 2026-12-21. 머리말은 원문 그대로 두고 scalable 의 뜻을 풀이하는 구절을 넣지 않는다. `: knowledge that stays useful as models grow` 를 첫 문장에 붙였다가 군더더기 같고 강조가 과해 깔끔한 원문으로 되돌렸다(제3자 판정이 고른 안이었지만 교수가 되돌림). Home 히어로 규칙의 "scalable 의 뜻은 링크가 맡는다"는 이 절과 잡톡 슬라이드 링크까지를 뜻하며, 이 문단에 풀이가 없다는 이유로 다시 넣자고 하지 않는다. 교수 2026-12-21), Publications(논문 목록), Funding 이고, Seminar 하위 탭은 Lab Seminar(우리가 여는 발표), Invited Talks(교수가 밖에서 한 발표)다(이름은 교수 2026-11-19: Seminar, Talks 에서 바꿈). Teaching 하위 탭은 Courses(정규 강의), Study Group(학부생 스터디 학기 목록, study-group.md. 기초 Basic 과 심화 Advanced 묶음(`_data/ai_study_groups.yml`)으로 나누고 묶음 안은 배우는 순서, 교수 2026-11-23) 둘이다(교수 2026-11-18: 연구 발표가 대부분이라 Teaching 에서 옮기고, 영어에서 study 가 연구로도 읽혀 AI Study 탭을 Study Group 으로 바꿈. 스터디 자체 이름 AI Study 는 유지). 장소(venues)는 기관이면 이름만 쓰고 _data/institutions.yml 이 링크하며, 행사 이름이면 {name, url} 로 단다. 장소 이름이 가리키는 가장 구체적인 대상으로 건다(MINDS 는 POSTECH 이 아니라 센터). 행사는 공식 행사 사이트가 있으면 그것(AI:Q 의 helpreg.kr/aiq2026), 없으면 주최 측 공식 안내 페이지(Physical AI Workshop 의 산업경영공학과 안내), 둘 다 없으면 주최 기관이다. 다른 곳의 홍보 글은 걸지 않는다(교수 2026-11-18)
  ai_study_groups.yml 학부생 AI 스터디 학기의 기초(Basic)·심화(Advanced) 묶음과 묶음 안 순서. Teaching > Study Group 과 스터디 Schedule 의 학기 탭이 함께 쓴다(교수 2026-11-23). 배우는 순서라 학기가 섞여 보이므로 Study Group 소개 줄이 순서를 말한다. Teaching 의 두 탭(Courses, Study Group)에는 `Now` 처럼 때가 지나면 바뀌는 표시를 두지 않고, 늘 맞는 내용만 둔다(교수 2026-12-22)
  ai_study.yml       학부생 AI 스터디 페이지(teaching/ai-study/)의 학기별 일정. tools/ai_study_sync.py 가 스터디 구글시트에서 만든다(GitHub Actions `site-weekly` 가 수 21:00 KST, Actions 탭 Run workflow 로 바로). 손으로 고치지 않는다. 시트 References 의 논문 링크 우선순위: (1) Nature·Science 본지면 공식 페이지(`nature.com/articles/…`, `science.org/doi/…`) (2) arXiv 초록 페이지 (3) 공식 venue 페이지(ScienceDirect 제외) (4) Semantic Scholar 논문 페이지 (5) ScienceDirect 는 가장 마지막. `doi.org` 주소는 쓰지 않는다. Science Robotics 같은 자매지는 본지가 아니라 arXiv 를 쓴다(교수 2026-11-24. Deep Blue 는 arXiv 가 없고 공식 venue 가 ScienceDirect 라 Semantic Scholar)
  seminar.yml        Seminar > Lab Seminar 의 발표 목록. tools/seminar_sync.py 가 랩 세미나 구글시트에서 만든다. 손으로 고치지 않는다(아래 "세미나 발표 올리기")
  institutions.yml   기관 이름 → 공식 영문 사이트. Seminar 소속 글자의 링크(키는 affiliation 과 글자 그대로 같게)
  funding.yml        Research 맨 아래 Funding(과제명은 공식 명칭 원문). 종료 과제는 `ended: true` 를 붙이면 그 묶음(Government 등) 목록 바로 아래 회색 작은 "Completed ↓" 안으로 접히고, 누르면 펼쳐진다. 페이지 끝에 하나로 모으지 않고 숫자도 붙이지 않는다. 종료 판정은 `1_project/과제진행/done/` 으로 옮긴 과제(교수 2026-12-04)
index.md 외 *.md     페이지 하나에 파일 하나(overview·publications·funding, seminar·talks, faculty·members·other-mentees, courses·study-group, contact, news). news.md 는 전체 뉴스 보관 페이지로 메뉴에 없다. 메뉴의 People, Research, Teaching, Seminar 는 하위 탭이 있다. 파일 이름(곧 주소)은 메뉴 탭 이름을 소문자·하이픈으로 쓴 것이다(Other Mentees → `other-mentees.html`, 교수 2026-11-03). front matter 에 소개글, 절 순서
_themes/wide/        테마(현재 사용 중: 넓은 화면 전제, 12칸 격자, 전역 토큰)
_themes/editorial/   예전 테마(한 기둥 편집형)
_themes/classic/     예전 테마(카드·좌우 배치). 둘 다 참고용이다. 그 뒤에 생긴 절 종류(seminar, profile-cv, contact-block, talks, media 등)가 없어 그대로는 동작하지 않는다
  layouts/           default.html(머리·메뉴·꼬리), page.html(소개 + 절 목록)
  includes/          section.html, sections/<type>.html, theme.css 등
assets/style.css     테마의 theme.css 를 내보내는 진입점(고치지 않는다)
assets/seminar/      랩 발표 슬라이드 PDF(16:9 로 맞춘 사본, 날짜-제목별칭.pdf). seminar_sync.py 가 만들고 지운다
assets/img/          그림, 아이콘(icons/), 사진(people/, 랩 단체사진 lab/), 로고 아이콘(logo-mark.svg, `_config.yml` 의 logo). 콘텐츠가 경로로 가리킨다
people.html, join.html  옛 주소를 faculty.html, contact.html 로 넘기는 리다이렉트(members.html 은 2026-11-18 부터 Members 페이지 자체다)
students.html, mentees.html, research.html, teaching.html, list.html  2026-11-03 탭 이름에 맞춰 바꾼 주소로 넘기는 리다이렉트(# 뒤 위치도 넘긴다)
list-view.html  2026-11-23 메뉴 개편으로 publications.html 로 넘기는 리다이렉트
landscape.html, map-view.html, map.html  2026-11-23 지도를 Overview 로 합치며 overview.html#paper-stella 로 넘기는 리다이렉트
invited-talks.html, ai-study.html, lab-members.html  2026-11-18 탭 이름을 바꾸며 talks.html, study-group.html, members.html 로 넘기는 리다이렉트
POSTECH.md           정보기술팀이 요구한 POSTECH 필수 요소(P1~P9)와, 바꾸자는 요청을 그것에 비춰 보는 검토 절차
changelog/           수정 기록(아래 규칙)
discussions/         의견이 갈려 결정을 기다리는 안건(아래 규칙)
tools/               검사 스크립트(check_changelog.py: 기록·안건·서로 되돌리기, check_format.js: 사이트 전체 형식, check_typography.js: 모든 페이지·숨은 상태의 크기·행간·자간·줄바꿈, check_postech.js: POSTECH 필수 요소, maintainers.txt: 결정 권한자), 세미나 동기화(seminar_sync.py)와 스터디 동기화(ai_study_sync.py). 둘 다 주간 검수 .github/workflows/site-weekly.yml 이 돌린다, 슬라이드 사본(drive_pdf.py, localize_slides.py), PDF 압축(compress_pdf.py), 그림 압축(compress_img.py)
```

### 무엇을 어디서 고치나

| 바꾸려는 것 | 고칠 곳 |
| --- | --- |
| 뉴스, 논문, 멤버, 연구 분류, 강의, 과제 | `_data/*.yml` |
| 세미나 발표(일정, 제목, 슬라이드, 연사 링크) | 랩 세미나 구글시트와 Drive 폴더(아래 "세미나 발표 올리기") |
| 그림, 아이콘 | `assets/img/` |
| 페이지 소개글, 절 제목, 절 순서, 자유 문단 | 해당 `*.md` 의 front matter |
| 메뉴(하위 메뉴는 `children`), 사이트 이름, 꼬리말 | `_config.yml` |
| 색, 글꼴, 배치, HTML 구조 | `_themes/<테마>/` |

**모든 정규 강의의 과목명 링크는 학기 없는 고정 주소(`teaching/<과목명>/`)로 통일한다.** Teaching 목록과 Other Courses 에 같은 주소를 쓰고, 고정 주소는 최신 학기로 자동 연결한다. 학기 이름 링크는 해당 학기의 주소를 유지한다. 새 과목과 새 학기도 이 규칙을 따른다. 추가 절차는 [`_themes/wide/includes/course/COURSE.md`](_themes/wide/includes/course/COURSE.md)의 "새 강의 페이지 만들기"를 따른다(교수 2026-11-03).

**기관·회사 이름은 약어만 듣고 바로 아는 곳(KAIST, POSTECH, UNIST, DGIST, LG U+, 과제 기관 NRF·KEIT·IITP 처럼 널리 쓰는 이름)이 아니면 영문 정식 명칭을 쓴다**(교수 2026-11-19: Seminar 소속 "FSI" 가 무엇인지 헷갈려 `Financial Security Institute` 로 바꿈. 2026-11-09 의 약칭 통일을 되돌림). 소속, 장소, 기관 칸 모두 같고, `_data/institutions.yml` 키도 같은 글자로 둔다.

문장 안 링크와 강조는 마크다운으로 쓴다(`[글](주소)`). 문단에 CSS 클래스를 주려면 문단 바로 아랫줄에 `{: .muted}` 처럼 쓴다.

### 테마 계약

새 테마는 `_themes/<새이름>/` 에 아래 파일을 모두 갖추면 된다. 그 뒤 `_config.yml` 의 `layouts_dir`, `includes_dir` 두 줄만 새 이름으로 바꾼다.

- `layouts/page.html`: 페이지 front matter 의 `heading`(없으면 `title`), `intro`(마크다운), `sections` 를 그린다.
- `includes/section.html`: 절 하나를 그린다. `type` 이 없으면 `title` + `body`(마크다운), 있으면 `includes/sections/<type>.html` 로 넘긴다.
- `includes/sections/` 의 type 별 파일: `hero`(Home 첫 화면), `focus`, `research-overview`(Research 맨 위 분야 카드), `news`(`data: news|media`), `research`, `funding`, `embed`(다른 사이트를 iframe 으로), `publications`, `professor`, `members`, `mentees`, `media`, `profile-cv`(Faculty 의 이력), `teaching`, `talks`, `seminar`(초청 연사 표).
- 페이지 이름은 메뉴가 이미 알려 주므로 본문에 큰 페이지 제목을 다시 쓰지 않는다(h1 은 화면에 숨긴다). 절 제목은 본문 위에 두고 왼쪽 칸에 따로 세우지 않는다.
- `includes/header.html`(메뉴와 하위 메뉴), `includes/subnav.html`(하위 메뉴 페이지의 전환 탭), `includes/scripts.html`(연구 방향 동심원 같은 탭 동작).
- **POSTECH 필수 요소**(정보기술팀이 moai.postech.ac.kr 연결 조건으로 요구, 2026-09-15 권장사항). 테마를 바꾸거나 디자인을 고쳐도 빼지 않는다. 요구사항 원문(P1~P9), 출처, 바꾸자는 요청이 들어왔을 때의 검토 절차는 `POSTECH.md` 가 정본이고, `node tools/check_postech.js` 가 모든 페이지에서 검사한다. 아래는 지금 구현의 요약이다. 값은 `_config.yml` 의 `postech`(대표홈·로고·개인정보 링크)와 `footer`(학과·주소·전화)에 둔다. POSTECH 링크는 영어판(`/eng/`)이고, 개인정보 링크 이름은 영어판 본부 꼬리말의 공식 명칭 `Personal Information Policy` 이며 본문색으로 구분한다(굵게 하지 않음).
  - `includes/header-brand.html`: 머리글 왼쪽. 좌상단 연구실 로고와 이름(홈 링크) 뒤에 가는 세로선과 회색 `POSTECH` 글자(대표홈 링크)를 둔다("MOAI Lab | POSTECH"). 강의는 로고 자리에 로고와 같은 강조색 학수번호, 이름 자리에 과목명이 선다("IMEN891K Data Engineering | POSTECH", 휴대폰에서도 학수번호를 둔다, 교수 2026-11-04). 스터디는 세로선 뒤에 AI Study 를 진하게 둔 "MOAI Lab | AI Study" 다(회색 가는 글씨는 소속인 POSTECH 에만)(교수 2026-11-03). 스터디 머리말은 "연구실 > 그 아래 스터디" 경로라서 MOAI Lab 을 맨 왼쪽에 일부러 두고 연구실 홈으로, AI Study 는 스터디 Home 으로 따로 링크한다(랩이 하는 하위 항목임을 드러내려는 것). 강의 머리말에는 MOAI Lab 을 일부러 넣지 않는다(강의는 랩만의 것이 아니다). 둘 다 교수 2026-11-03 결정이니 "좌상단은 그 사이트 홈" 같은 일반 원칙으로 바꾸자고 하지 않는다. 방문자가 좌상단 로고를 홈으로 기대해서 머리글에서는 POSTECH 로고를 빼고 글자로 소속을 보인다(교수 2026-11-03). 꼬리말의 POSTECH 로고도 같은 워드마크를 쓴다(2026-10-26). 한 줄에 다 들어가지 않는 폭에서는 메뉴 전체를 아랫줄로 내린다(`.site-head` 의 `flex-wrap`).
  - `includes/footer.html`: 전 페이지 꼬리말(연구실, 강의, 스터디 공통). 선 하나 아래 한 덩어리로, 왼쪽에 연구실 로고와 이름(홈 링크)·학과·주소, 오른쪽에 POSTECH 로고(대표홈 링크)와 그 아래 개인정보 링크(본문색, 보통 굵기)·저작권. 정보기술팀 의무는 ③④⑤뿐이라 그 밖의 것은 연구실이 정한다(교수 2026-11-03). 연구실 주소는 꼬리말 한 곳에만 둔다(2026-10-27 교수, Contact 의 Visit us 를 뺐다). 호실과 전화는 Faculty 에만 둔다(교수 2026-11-03, 값은 `_config.yml` 의 `footer.office`·`footer.phone`).
  - 강의·스터디 페이지(`layouts/course.html`)도 같은 `footer.html` 을 쓴다(교수 2026-11-03, 바닥 한 줄을 바꿈).
  - 꼬리말은 본문 바로 뒤에 온다. 짧은 페이지도 화면 높이까지 늘려 꼬리말을 맨 아래에 붙이지 않는다(교수 2026-10-30: Teaching·Contact 아래 흰 여백이 다른 탭보다 길다. 2026-10-23 의 화면 맨 아래 고정을 되돌림).
- `includes/theme.css`: 사이트 전체 CSS. `assets/style.css` 가 이것을 그대로 내보낸다. 글꼴은 Pretendard 하나(로고 글자만 Outfit), 굵기는 400·600·700 과 Seminar 발표 제목에만 쓰는 500(`--weight-medium`, 교수 2026-11-02).
- **종류를 색으로 가를 때는 사이트 종류 색 팔레트 한 벌만 쓴다**(교수 2026-11-23). `theme.css` 의 `--kind-1`~`--kind-4`(파랑, 초록, 주황, 노랑, 이 순서)와 중립 `--kind-none`(회색)이다. dataviz 스킬의 `validate_palette.js` 로 네 색을 모든 쌍에서 검증했다(흰 바탕, 색약 ΔE ≥ 8.8, 일반 ΔE ≥ 15.8). 회색은 "종류 없음·가장 덜 중요함" 하나에만 쓰고 네 색과 일반 ΔE ≥ 15 를 지킨다. 각 종류는 그 색 하나에서 네 단계를 만든다(`course.css` 의 `.tone-*`): 작은 표시·범례 사각형 `--tone-mark`(색 그대로), 막대·테두리 `--tone-tint`, 줄·카드 바탕 `--tone-row`, 그 바탕 위 글자 `--tone`(4.5:1 이상). 지금 쓰는 곳: 강의 파트 1–3(파랑·초록·주황)과 운영 일정(노랑), Lab Seminar(Lab 초록, Invited 노랑, IME Seminar 회색), Invited Talks(Research 초록, Education 회색). 필터 버튼의 색 사각형은 목록 줄 색의 범례다. Invited Talks 줄은 Lab Seminar 와 같은 띠(바탕 `--tone-row`, 줄 사이 4px, 제목 500)라 Seminar 두 탭이 한 가족으로 읽힌다. 두 탭 모두 데스크톱 띠 안쪽 위아래는 `--band-pad`(10px, 한 줄 46px)다. 12px(50px)는 두껍고 8px(42px)는 빡빡했다(교수 2026-11-26). 휴대폰 카드 안쪽은 12px 그대로다. 띠 바탕은 범례 색의 14%(`--band-row`)로, 강의 카드의 `--tone-row`(8%)보다 진하다. 8% 에서는 초록·회색 띠가 거의 흰색이라 구별되지 않았다(독립 검수 2026-11-26). 초록은 두 탭 모두 "우리 연구"(Lab, Research), 회색은 그 밖(IME Seminar, Education)이다. 새 색을 꺼내지 않고, 같은 역할은 사이트 어디서나 같은 색이다. POSTECH Red 는 강조색으로만 쓰고 종류 색으로 쓰지 않는다. 새 종류가 더 필요하면 다섯째 색을 만들지 말고 묶거나 회색으로 낮춘다.
- **링크는 주변 글자색 그대로 두고, 강조할 링크만 강조색으로 칠한다**(교수 2026-10-22: "하이퍼링크라고 무조건 색 넣지 말고 강조할 것만"). 마우스를 올리면 모든 링크가 강조색과 밑줄로 바뀐다. 평소에 강조색인 링크는 방문자가 눌러야 할 것뿐이다: Contact 카드 안 링크, Faculty 프로필 링크 줄, Faculty Bio 안 링크(교수 2026-10-22, 개인 사이트 Bio 와 같게), 페이지 소개(`.lede`) 링크(Study Group 의 AI study group 포함, 교수 2026-11-17. Teaching 소개도 2026-11-18 부터 `.lede`), 절을 닫는 안내 줄(`.section-next`)과 알림 띠(`.section-callout`)의 링크, 그림의 `Open in full screen`, Home Paper Stella 띠의 링크(어두운 바탕이라 연한 강조색 `--accent-soft`. 레드 계열(진한 강조색, 밝힌 레드)은 남색 위에서 튀어 교수가 2026-11-18 에 되돌림. 링크 표시는 화살표가 한다), News 의 논문·워크숍 링크(괄호 속 `(oral)` 등은 칠하지 않음, 교수 2026-10-22 되돌림). 새로 강조할 링크는 `theme.css` 의 그 한 줄에 선택자를 더한다. Faculty 이력의 host·지도교수 이름, 워크숍 이름은 칠하지 않는다.
- **목록 한 줄의 "무엇"은 굵게 한다**(교수 2026-10-22: "랩 사이트가 너무 plain, bold 가 들어가는 게 가독성이 좋다"). 기관(Appointments, Education), 역할·워크숍·상 이름(Services, Honors), 논문·강의·발표 제목, 사람 이름, 과제 기관이 해당한다. 그 뒤의 직함, 장소, 금액, 괄호는 보통 굵기다. 데이터에서는 `**이름**` 으로 쓴다. Seminar 목록은 발표 제목을 모두 중간 굵기(500, 16px)로 하고, 연사 이름은 제목과 같은 크기(16px)에 굵게(600) 둔다. 연사는 맨 오른쪽 열에 왼쪽 정렬, 소속은 그 왼쪽 회색 열(오른쪽 정렬)이다. 휴대폰에서는 이름 뒤에 소속을 잇는다(교수 2026-10-26, 굵기·크기는 2026-11-02 변경). 한 줄에 안 들어가는 제목은 넓은 화면(1000px 이상)에서 콜론이나 물음표 뒤에서 줄을 바꾸고, 날짜·소속·연사는 그 줄의 세로 가운데에 둔다. 정기 회차 띠는 주제 발표보다 옅다(5%, 교수 2026-12-29).
- **크기와 배치는 전역 토큰으로만 정한다.** `theme.css` 맨 위 `:root` 에 세 층으로 둔다. (1) 기본값: 색, 본문 글자 크기 6단계(`--fs-1`~`--fs-6`)와 탐색용 control 단계, 간격 단계(`--space-1`~`--space-9`), 둥글기. (2) 레이아웃: 전체 폭 `--container`, 격자 `--columns`(12), 칸 사이 `--gutter`, 문단 최대 폭 `--measure`, 절 간격 `--section-gap`. (3) 역할: `--text`, `--accent`, `--text-h2` 같은 용도 이름. 제목 크기는 역할로 고른다: 그 자체로 한 절인 제목(Home 의 절, Contact 의 두 절, Research 단계, Faculty 이름)은 `--text-h2`, 목록을 묶는 제목(연도, Funding 기관 묶음, 멤버·멘티 묶음, 강의 묶음, Faculty 의 Bio·Appointments 등)은 `--text-group` 이다. 새 페이지도 이 둘 중 하나를 쓴다(교수 2026-10-27: "폰트 사이즈도 사이트 전체적으로 통일감 있게"). 목록을 묶는 제목도 절 제목처럼 본문색이다. 강조색으로 바꾸는 안은 2026-11-23 적용했다가 강조색이 과해 되돌렸다(교수, `changelog/2026-11-23-group-heading-red.md`). 컴포넌트의 폭·간격·글자 크기는 2·3층 토큰만 쓴다. 아이콘, 사진, 머리글 높이처럼 요소 자체의 크기만 px 로 둔다. 기본은 이 토큰을 따르되, 정보량·배치·가독성 때문에 필요한 페이지 조정은 `_themes/wide/page-design.json`에 왜·어떻게 바꿨는지 기록하고 적용한다. 사이트 전체를 바꿀 때(예: 더 넓게)는 토큰 하나를 고친다. 좁은 화면은 미디어 쿼리에서 토큰 값만 바꾸고, 여러 칸 배치를 한 칸으로 접는다(교수 2026-10-21).
- 논문 저자 문자열 규칙: 쉼표로 구분, 이름 끝의 `*` 는 equal contribution, `†` 는 equal advising, 연구실 멤버(`_data/members.yml` 의 교수와 학생)는 교수와 학생 구분 없이 같은 양식으로 강조한다(굵게 하지 않고 회색 저자 사이에서 본문색).

테마를 바꾼 뒤에는 모든 공통 템플릿 페이지를 빌드하고 검수 절차에 따라 콘텐츠와 상태를 확인한다.

## 누구를 위한 사이트인가: 방문자 세 부류

이 사이트는 아래 세 부류 모두에게 매력적이어야 한다. 페이지나 디자인을 고칠 때마다 세 관점에서 다시 본다. 한 부류에게만 좋아지고 다른 부류가 원하는 것을 찾기 어려워지는 수정은 "논의가 필요한 수정"으로 올린다.

| 방문자 | 찾는 것 | 첫 화면에서 바로 보여야 하는 것 |
| --- | --- | --- |
| 지원하려는 학생 | 무슨 연구를 하나, 함께하고 싶은 곳인가, 어떻게 지원하나 | 연구 방향, 최근 소식, 지원 방법(Contact) |
| 과제 지원 기관·산업체 | 무엇을 잘하나, 믿고 맡길 실적이 있나, 누구에게 연락하나 | 연구 방향, 대표 논문과 venue, Funding 이력, 연락처 |
| 동료 연구자 | 어떤 문제를 푸나, 최근 논문, 누가 있나 | 연구 방향, News, Publications, People |

- **사이트 안에서 끝나게(self-contained) 만든다.** 교수 개인 사이트(Google Sites)로 링크하지 않는다. 필요한 내용(발표 목록 등)은 이 사이트 안으로 들여온다. 논문, 코드, 발표 자료, 강의 시트, 다른 사람의 페이지, 외부 프로필(Google Scholar, GitHub) 같은 원자료 링크는 괜찮다.
- **슬라이드는 Drive 링크 대신 이 저장소의 파일로 링크한다**(교수 2026-10-26). 원본은 구글시트·Drive 에 그대로 두고, PDF 사본을 받아 올린다(Google Slides·pptx 는 PDF 로 굽고, 그림은 그대로). 받는 도구는 `tools/drive_pdf.py`, 사본과 원본 Drive 링크의 짝은 `tools/drive_sources.json` 이다. 자리: 강의 슬라이드 `teaching/<id>/slides/`, 학생 발표 `teaching/<id>/project/<회차>/`, 학부생 AI 스터디 `teaching/ai-study/<학기>/`(`tools/ai_study_sync.py` 가 시트에서 받는다), 초청 발표 `assets/talks/`. 강의·발표 yml 에 Drive 슬라이드 링크를 새로 넣었으면 `python3 tools/localize_slides.py` 를 돌린다. 노트북(ipynb)과 시험지·해설도 같은 방식으로 받아 올린다(강의 실습 `teaching/<id>/labs/`, 시험 `teaching/<id>/exams/<시험>/`). 예외는 학생이 직접 고치는 project sheet 하나다(교수 2026-10-30: "모든 파일은 다 asset 으로"). Colab 주소는 파일이 아니라 실행 화면이라 그대로 둔다. Publications 의 poster·slide 도 `assets/publications/` 에 사본을 둔다(파일 이름은 `_slides`). **올리는 자료 파일의 형식은 HTML > PDF > 그림(PNG·JPG) 순으로 고른다**(교수 2026-12-04). HTML 덱이 있으면 HTML 을 그대로 올리고, 없으면 PDF 다. PNG·JPG 로 받은 포스터나 pptx 슬라이드는 PDF 로 바꾼 뒤 `compress_pdf.py` 를 거친다(그림은 픽셀을 줄이지 않고 한 쪽짜리 PDF 에 그대로 담는다). 그림 파일을 그대로 올리지 않는다. 2026-12-04 에 PNG 포스터 넷(LAMP, DPM-SNC, S-CLIP, PDS)을 PDF 로 바꿨다. 링크 이름은 단수 `slide` 이고 순서는 arXiv, project, slide, poster, code 다. 링크는 arXiv 를 포함해 최대 4개다. 그래서 project·slide·poster 가 모두 있으면 slide 를 뺀다(교수 2026-11-09 확정). 이렇게 빠지는 slide 는 `_config.yml` exclude 로 배포하지 않는다. **올리는 PDF 는 모두 `tools/compress_pdf.py` 로 화질을 지키며 줄인다**(교수 2026-11-20: "용량 때문에 화질을 희생하진 마", 무손실까지는 아니어도 눈으로 저화질 느낌이 나지 않아야 한다. 2026-11-09 의 3 MB 넘는 파일만·150 dpi·JPEG 80 기준을 대체). 화면에서 450 dpi 보다 촘촘한 그림만 300 dpi 로 줄이고, 사진 같은 그림은 JPEG 품질 92(색 정보 줄이지 않음)로, 단색 그래픽은 무손실로 둔다. 투명 마스크는 그대로 둔다. 흔히 쓰는 고화질 설정이라 쪽 렌더 비교는 하지 않고(교수 2026-11-20), 5% 넘게 줄지 않거나 쪽 수가 달라지면 원본을 둔다. `drive_pdf.py`, `seminar_sync.py`, `ai_study_sync.py` 는 받은 PDF 를 바로 줄이고, push 전 훅은 새로 넣거나 바꾼 PDF 가 더 줄어들 수 있으면 멈춘다. 손으로 넣은 PDF 는 `python3 tools/compress_pdf.py <파일>` 을 먼저 돌린다(파이썬은 `tools/setup.sh` 가 만든 `~/.cache/moai-site/py`). 링크가 비공개라 받을 수 없는 파일은 Drive 링크로 남기고 changelog 에 적는다. Pages 사이트는 1 GB 한도라 큰 파일(수십 MB)을 더할 때 전체 크기를 본다. **사이트에 쓰는 그림(PNG·JPG·WebP)도 `tools/compress_img.py` 로 같은 기준을 지켜 줄인다**(교수 2026-12-17). 격자 최대 폭 1200px 의 두 배인 긴 변 2400px 를 넘는 그림만 2400px 로 줄이고, JPEG·WebP 는 품질 92(색 정보 줄이지 않음), PNG 는 무손실로 다시 저장한다. 형식과 파일 이름은 바꾸지 않고 5% 넘게 줄 때만 바꾼다. 그림을 넣거나 바꾸면 `python3 tools/compress_img.py <파일>` 을 먼저 돌리고, push 전 훅이 덜 줄어든 그림을 막는다. SVG·GIF 는 대상이 아니다. 어디서도 쓰지 않는 시안·옛 그림은 저장소에 남기지 않는다(git 이력이 백업이다).
- **같은 내용은 한 곳에만 둔다.** 다른 페이지에서 필요하면 내용을 복사하지 말고 그 자리로 링크한다. 지금 자리: 연구 방향 동심원은 Home, 분야별 연구는 Research > Overview, 논문 목록은 Research > Publications, Paper Stella 지도는 Research > Overview 의 첫 절 Research Landscape(`#paper-stella`, 분야별 구조는 그 아래 Research Areas. Home 에는 실적 문장 뒤에 깐 미니 미리보기 띠만, 누르면 그 절), 랩 세미나와 초청 연사는 Seminar > Lab Seminar(`_data/seminar.yml`), 과제는 Research > Funding, 교수 이메일·호실·전화는 Faculty, 지원 방법은 Contact, 연구실 주소는 꼬리말.
- **Paper Stella 지도 안의 화면은 이 사이트의 검토 대상이 아니다**(교수 2026-11-23). 지도 안 UI 의 한국어(검색 칸, 별 이름, 태그, 지도 모드, 조작 안내)와 지도 제목의 `(Public)` 은 그대로 두고, 이슈로 보고하거나 고치자고 하지 않는다.
- **검수에서 이슈로 올리지 않는 것**(교수 2026-11-25). (1) Funding 과제명은 공식 명칭 그대로 쓴다. 띄어쓰기(`AI기반`·`AI 기반`)나 표기가 줄마다 달라도 맞추지 않는다. (2) AI Study 는 기본 요일(화요일)을 쓰고 며칠만 다른 요일로 옮긴 것이라, 운영 정보의 요일과 일부 회차 날짜가 다른 것은 정상이다. (3) 아직 시작 전인 강의의 비어 있는 강의실·시각·Office hours 는 정상이다.
- **정돈된 분류를 위에, 탐색용 그림은 그 아래에 둔다.** 처음 온 사람이 먼저 분류를 보고, 더 보고 싶은 사람이 지도 같은 interactive 요소로 내려간다.
- **컴퓨터 화면에서는 넓게 쓴다.** 전체 폭은 `--container`(1200px), 모바일처럼 좁은 기둥으로 줄이지 않는다(교수 2026-10-21). `--measure`도 가용 폭 100%를 사용한다. 문단 폭을 760px로 좁히는 안은 기존 결정으로 기각됐다. 좁은 화면에서만 한 칸으로 접는다.
- **넓은 화면을 전제로 설계하고 12칸 격자에 칸을 배분한다.** 좁은 기둥을 늘려 쓰지 않는다(교수 2026-10-21: "공간은 넓은데 컨텐츠는 좁은 걸 상정해 억지로 늘리면 안 예쁘다"). 나란히 놓는 것은 내용이 대등할 때만(예: 연구 분야 셋) 쓰고, 긴 목록(뉴스 등)은 전체 폭을 쓴다.  절 이름만 왼쪽 칸에 세우는 라벨 칸은 쓰지 않는다.
- **왼쪽에는 "무엇", 오른쪽 끝에는 "언제·어디·누구"를 둔다.** 눈은 왼쪽을 위에서 아래로 훑으므로, 항목을 고르는 기준(제목, 과제명, 직함, 상 이름)이 왼쪽에 와야 한다. 딸린 정보(학기, 기간, 연도, 장소, 소속, 발표자, venue)는 오른쪽 끝에 맞춘다(교수 2026-10-21). 오른쪽에는 짧은 꼬리표만 둔다. 학회 목록처럼 그 줄의 내용 자체인 것은 오른쪽으로 떼지 않고 왼쪽 문장 안에 둔다(예: Reviewer 의 "Conference: NeurIPS, ICML, ..."). 일의 일부인 학회 이름도 왼쪽에 쉼표로 잇는다(예: "Area Chair, ICLR 2027", 워크숍 이름 뒤 ", ICCV'25"). 기사의 매체 이름은 제목 뒤에 구분점 없이 8px 간격과 15px 보조색으로 둔다(Home 의 Media, 교수 2026-10-28). 예외는 셋이다. (1) 시간순 기록(News, Seminar)은 날짜가 곧 순서이므로 왼쪽 첫 칸에 고정 폭으로 둔다. (2) 같은 범주로 묶어 읽는 칸(과제의 기관)은 왼쪽 첫 칸에 고정 폭으로 두어 그 뒤 제목의 시작을 맞춘다. (3) Courses 는 계절 묶음(`Spring Semester`, `Fall Semester`, 묶음 제목)으로 나누고, 개설 학기는 오른쪽 끝에 최신부터 연도만 잇는다(`2027 · 2026`). 학기가 쌓여도 줄바꿈으로 버틴다. 휴대폰에서는 연도 칸만 줄바꿈해 과목명과 학수번호를 한 줄로 지킨다(교수 2026-12-22)(교수 2026-11-17·18·23, 연도 열 표와 최신 학기만은 기각). 정보가 많은 항목(논문)은 여러 줄로 두고 venue·링크를 아래 줄에 둔다. 멘티는 한 줄이다(이름·소속 왼쪽, 함께 낸 논문의 venue 오른쪽). 휴대폰에서도 연도·venue 는 첫 줄 오른쪽 끝에 둔다(아래 휴대폰 항목). 데이터를 쓸 때부터 이 둘을 나눈다(예: 교수 이력은 `{ text, side }`).
- **휴대폰은 웹과 같은 시각 언어를 쓴다**(교수 2026-11-25). 좁은 폭 때문에 열을 쌓는 것만 바꾸고, 크롭·선·들여쓰기·오른쪽 꼬리표 위치는 웹과 같게 둔다. 목록의 연도·venue 는 휴대폰에서도 첫 줄 오른쪽 끝에 두고, Research 단계 레일과 Contact 카드의 들여쓰기도 휴대폰에서 유지한다. Seminar 일정 카드의 소속·연사는 웹처럼 오른쪽 끝에 소속 → 연사 순서로, Home 히어로 그림은 태블릿에서 웹과 같은 두 열, 휴대폰에서 문장 아래에, AI Study 학기 카드는 웹처럼 아이콘 위·글 아래로, 강의 메타 줄은 과목명 한 줄 뒤 `코드 · 학기` 로 `·` 를 유지한다(줄 첫머리에 `·` 가 오면 잘라 숨긴다). 그 전의 휴대폰 전용 예외(히어로 그림 숨김 10-27, 메타 줄 한 줄에 하나 11-24, 아이콘 옆 배치)는 이날 모두 폐기했다
- **연도 범위는 en dash 양옆에 좁은 공백(thin space, U+2009)을 둔다**: `2026 – 2031`, `2025 – present`(교수 2026-10-21). 과제 기간, 교수 이력 등 사이트 전체가 같다. 같은 해라도 `2026 – 2026` 처럼 시작–끝을 쓴다. 논문·발표 제목 안의 대시는 원문 그대로 둔다.
- **세로 간격은 두 단계 토큰만 쓴다.** 한 줄 항목 사이는 `--row-gap`, 여러 줄 항목 사이는 `--item-gap`. 한 항목 안의 줄 사이는 하나의 작은 간격으로 고르게 둔다. 항목 안 간격이 항목 사이 간격보다 크거나 비슷하면 어느 줄이 어느 항목인지 흐려진다. 묶음(묶음 제목 + 목록) 사이는 `--section-gap`(64px)이다. 묶음마다 한 줄 항목 몇 개뿐인(제목 포함 약 170px 이하) 목록 페이지는 그 페이지만 `--section-gap` 을 `--space-7`(48px, 휴대폰 값)로 둔다. 지금 Courses, Study Group, Funding, Other Mentees 다(`theme.css` 의 `.page-*`, 교수 2026-11-23). 여러 줄 항목이나 카드 묶음(Publications, Members, Faculty)과 Talks(Lab Seminar 와 같은 연도 묶음)는 64px 이다.
- **구분선은 꼭 필요할 때만 쓴다.** 절과 목록 줄은 간격으로 나누고 선을 긋지 않는다. 지금 남은 선은 메뉴 아래 하나와 꼬리말 위 경계 하나다.
- **탭이나 버튼으로 내용을 바꾸는 요소는 바꿔도 가로 위치가 움직이지 않게 한다.** 칸과 글자의 가로 위치가 1px 도 움직이면 안 된다. 표는 모든 행을 기준으로 잰 칸 폭을 고정하고(Seminar, `scripts.html` 의 lock), 페이지 길이가 바뀌어도 스크롤바 자리는 `scrollbar-gutter: stable` 로 늘 비워 둔다. 고친 뒤에는 탭마다 요소 좌표를 재서 같은지 확인한다. 세로 길이는 맞추지 않는다. 내용이 짧은 탭을 가장 긴 탭 높이로 늘리면 카드가 빈 채로 길어져 휴대폰에서 어색하다(교수 2026-10-22, 이전 "세로 길이 고정" 규칙을 뺐다).
- 글보다 그림을 먼저 쓴다. 같은 내용이면 카드, 아이콘, 그림으로 보여 주고 문장은 짧게 줄인다.
- **Home 히어로 글은 무엇을 → 어떻게 두 문단이고, 둘째 문단은 한 줄로 가볍게 둔다**: 첫 문단(We orchestrate …, 데스크톱 두 줄), 둘째 문단 `We do this with scalable priors: world knowledge that makes data go further.`(데스크톱 한 줄, 82자 이내). 문단 사이 12px(일반 문단 16px 보다 좁혀 한 덩어리로 읽힘). scalable priors 는 Overview Research Areas 로 링크하되 굵게 하지 않고 진한 본문색만(`.hero-quiet`, 강조색은 hover 때만). `to&nbsp;drive`·`go&nbsp;further` 로 줄 끝 외톨이 단어를 막는다. 기각: 두 줄짜리 긴 둘째 문단(무겁다), 한 문단에 이어 쓰기(scalable priors 가 줄에서 갈리고 무엇→어떻게 경계가 안 보임), 간격 0 의 강제 줄바꿈(실수처럼 보임), `scale` 로 scalable 을 풀이(같은 말 반복), 부정 대비(`rather than relying on data alone`), `grows with the model`(근거와 다름), `Our approach:` 표어형, 빨강·회색 링크, scalable 의 뜻까지 풀어 둘째 문단을 두 줄로 늘리는 안(둘째 문단이 첫 문단만큼 무거워져 위계가 무너지고, `the gains grow as models scale` 은 근거보다 셈. scalable 의 뜻은 링크가 맡는다)(교수 2026-12-21, 디자이너·로직 검토 루프 3~4회와 최종 점검).
- **Home 연구 방향(Research Focus in 2026)은 동심원으로 둔다**(교수 2026-11-24: 원이 더 예쁘다). 안쪽 Agentic → Physical → 바깥 Manufacturing 이고, 원 안에는 이름만 둔다. 흐름의 힌트는 오른쪽 카드의 방향 이름 줄 오른쪽 끝의 `BRAIN → BODY → IMPACT`(`_data/focus.yml` 의 `hint`, 고른 단계만 강조색)다. 각 단계는 누를 수 있고 그 방향의 원과 같은 탭을 연다(교수 2026-11-30). 원 안에 힌트를 두면 지저분하다(교수 2026-11-24). 카드에는 방향 아이콘을 두지 않고, 대표 논문 줄은 제목 왼쪽·venue 오른쪽 끝 회색이며 약칭 배지를 붙이지 않는다(교수 2026-11-24). 데스크톱 카드는 원과 같은 높이로 늘리지 않고 내용 높이로, 분홍 면은 고른 방향 길이만큼만 칠한다(교수 2026-11-24, People 위 빈칸). 가로 화살표(`Agentic → Physical → Manufacturing`) 배치, 원 사이 꺾쇠(11-24 넣었다가 교수가 별로라 뺌), 층 이름 Core·Embodiment·Application(11-23 사족으로 뺌)은 다시 제안하지 않는다.
- **Home 단체사진은 고해상도 원본 전체를 한 번에 바꾼 색연필 스케치를 쓴다**(교수 2026-11-17). 현재 파일은 `group-2026-sketch-hires.jpg`다. 원본은 Drive `MOAI Lab/9_gallery/2026-1/0904_MOAI_단체사진_5.jpg`(6960×4640)이고, 사람 중심 16:9 로만 잘라 Gemini 이미지 모델에 통째로 넣는다. 얼굴을 완전히 보존하는 것보다 사이트와 어울리는 예쁜 그림이 우선이되, 각 사람을 알아볼 수 있어야 한다. 얼굴 크롭·붙이기·머리 마스크 합성은 쓰지 않는다. 배치는 히어로 바로 아래 격자 전체 폭(1200px)에 두고, 화면에서는 CSS 로 3:1(400px)로 자른다. 머리부터 허리 아래까지 또렷하고 아래 64px 가 허벅지에서 흰 바탕으로 번진다(교수 2026-11-23: 전신 2.2:1·560px 는 첫 화면에서 세로가 너무 길다. 아래 11-17 의 전신·발 아래 여백, 허벅지·정강이에서 끊지 않는다는 규칙은 그림 파일에만 해당한다). 같은 날 2.8:1·2.6:1·2.4:1 을 나란히 놓고 다시 봤고 3:1 을 유지한다. 2.8:1(429px)은 번짐이 무릎 관절에, 2.6:1(462px)은 정강이에, 2.4:1(500px)은 발목에 걸려 3:1 의 허벅지보다 어색하고, 1440×900 첫 화면에 히어로와 사진이 모두 들어오는 것은 3:1 뿐이다(사진 아래 끝 889px, 2.8:1 은 918px). 비율을 다시 바꾸려면 이 비교(끊기는 신체 위치, 첫 화면 아래 끝)를 먼저 본다. 휴대폰(680px 이하)도 같은 3:1 크롭(머리부터 무릎께)으로 웹과 같은 장면을 보이고, 띠가 낮으니 아래 번짐만 24px 로 줄인다(교수 2026-11-25. 그 전에는 얼굴이 작아질까 그림 전체를 보였는데, 3:1 로 잘라도 폭이 같아 얼굴 크기는 그대로다). 그림 파일 자체는 전신이 다 들어가는 비율(약 2.2:1)로 둔다. 좌우 여백을 두고 가운데에 좁게 놓지 않는다(제목의 왼쪽 격자선과 어긋난다). 위·아래 가장자리만 흰 바탕으로 번지게 구워 두고 상자·둥근 모서리는 쓰지 않는다. 가장 키 큰 사람의 머리 위에도 여백을 두고, 머리가 번짐 영역에 걸리지 않게 한다. 넓은 띠로 잘라 허벅지·정강이에서 끊는 배치는 쓰지 않는다. 그림은 1200px 폭 기준 가장 키 큰 사람 머리 위 56px, 발 아래 28px(원본이 허락하는 최대)을 두고, 위 32px·아래 24px 만 흰색으로 번지게 한다(560px). 첫 화면에 발까지 들어오게 하려고 히어로 여백과 연구 분야 도식을 줄이지 않는다. 발이 첫 화면 아래로 넘치는 것은 괜찮고, 도식이 작아지는 것이 더 나쁘다(교수 2026-11-17). 생성 스크립트·프롬프트·시안은 로컬 `visual-review-bundle/hires-sketch/`에 있다.
- **Home 의 News 는 첫 소식(MOAI Lab started)까지 전부 보인다.** `limit` 를 두지 않고, 교수가 따로 말할 때까지 이대로 둔다. News 가 아주 길어지면 그때 "All news" 모양과 함께 다시 정한다(교수 2026-11-03).
- 랜딩 페이지(Home)가 가장 중요하다. 스크롤 없이 보이는 첫 화면에서 세 부류가 각자 다음에 누를 곳을 찾을 수 있어야 한다.
- 리뷰 방법: 사람이든 리뷰어 에이전트든 세 부류를 하나씩 맡아 그 사람이 되어 사이트를 훑는다. 부류마다 (1) 30초 안에 찾고 싶은 것을 찾았나 (2) 매력적이지 않거나 헷갈린 곳 (3) 고칠 점 세 개를 적는다. 결과는 바로 반영하지 않고 `discussions/` 안건으로 올린다.

## 세미나 발표 올리기

Seminar 페이지의 정본은 랩 세미나 구글시트와 랩 세미나 Drive 폴더다(교수 2026-10-26). 학생이 시트와 Drive 만 고치면 GitHub Actions(`site-weekly`, 주간 홈페이지 검수)가 수 21:00 KST 에 사이트를 고치고, 바뀐 것이 있으면 `format` 을 불러 배포까지 한다. 저장소의 `_data/seminar.yml`, `assets/seminar/` 를 손으로 고치면 다음 동기화에 덮어쓰인다. **시트는 링크를 아는 사람 누구나 고칠 수 있게 열어 두었으므로, 시트 주소나 ID 를 이 저장소와 사이트 어디에도 적지 않는다**(교수 2026-12-28, Seminar 화면의 `Full schedule` 링크도 뺐다). 동기화는 저장소 secret `SEMINAR_SHEET_ID` 로 읽고, 로컬에서 돌릴 때는 같은 이름의 환경변수를 준다. 시트에서 이름이 연도 네 자리인 탭(`2026`, `2027` …)을 모두 읽으므로, 새해에는 탭만 만들면 된다(교수 2026-12-28).

1. 슬라이드를 Drive 폴더의 그해 폴더에 올린다. PDF 를 권장한다(pptx 도 받지만 자동 동기화는 GitHub Actions 에서 LibreOffice 로 바꿔 글꼴이 달라질 수 있다. 맥에서 손으로 돌리면 `tools/office_pdf.py` 가 PowerPoint 로 굽는다). 파일 이름은 `yymmdd_짧은제목.pdf`.
2. 시트의 그 날짜 행에 `topic`(발표 제목), `slide`(올린 파일 이름. 비워 두면 동기화가 폴더에서 발표일 `yymmdd_` 로 시작하는 파일이 하나뿐일 때 그것을 쓴다. 정기 회차는 제외, 교수 2026-11-26), `name_en`(영문 이름, `_data/members.yml` 과 같은 표기)을 채운다. **`name_en` 을 채운 행만 사이트에 나온다.** 시험, 휴식, 공개 전 연구(코드명)는 비워 둔다. 다 같이 하는 회차(Research Sync, Internal Review, 학회 공유)는 `name`·`name_en` 에 `everyone`·`Everyone` 을 넣는다. 사이트에서는 랩 발표와 같은 양식으로 나온다. 목록은 랩 내부와 초청 두 가지로만 가른다(교수 2026-11-02). 페이지는 연도 탭 없이 연도 머리 줄과 함께 전부 스크롤로 보이고(목록과 같은 최신순), 그 안에서 All / Lab / Invited / IME Seminar 로 거른다(교수 2026-11-03, 연도 탭은 2026-11-17 에 없앴다). IME Seminar 는 교수가 산업경영공학과 세미나·강의 guest lecture 로 직접 부른 연사만 `_data/ime_seminar.yml` 에 적는다. 강의 스케줄에서 자동으로 가져오지 않는다(교수가 부르지 않은 학과 세미나 연사가 섞인다). 강의에 교수가 부른 게스트를 넣으면 같은 칸을 이 파일에도 옮겨 적는다. 색은 Lab 세이지, Invited 버터, IME Seminar 중립 회색이다(교수 2026-11-09).
3. 초청 발표는 `affiliation_en`(영문 소속, 처음 나오는 기관이면 `_data/institutions.yml` 에 공식 영문 사이트 한 줄을 더한다. 소속 글자가 그 사이트로 링크된다, 교수 2026-11-10), `slide` 칸에 연사 홈페이지, `paper` 에 연사의 해당 논문(arXiv 초록 주소, 여러 개면 연사가 1저자인 대표 하나)을 채운다. 외부 연사 슬라이드는 올리지 않는다. 랩 발표는 슬라이드에만 링크를 건다. 아직 슬라이드가 없으면 제목에 링크를 걸지 않고 원 논문(`paper`)으로도 보내지 않는다(교수 2026-11-03). 인턴처럼 People 에 없는 랩 발표자는 `homepage` 에 본인 홈페이지를 넣는다.
4. 바로 보고 싶으면 GitHub 의 Actions > site-weekly > Run workflow 를 누른다(스터디 시트도 같이 반영한다). 손으로 돌리면 바뀐 것이 없어도 배포까지 하고, 5분 안팎 뒤 반영된다. 슬라이드를 못 찾으면 실행 기록에 경고가 남는다.

동기화는 슬라이드를 PDF 로 바꾸고, 모든 쪽을 16:9(960x540pt)로 맞추고(비율이 다른 쪽은 줄여서 가운데), 이름을 `날짜-제목별칭.pdf`(예: `2026-07-22-memeye.pdf`)로, PDF 정보에 제목과 발표자를 넣는다. 제목 별칭은 시트 `nickname` 칸에 적은 것, 비어 있으면 제목의 콜론 앞 짧은 이름(`MemEye`, `ESI-Bench`)이나 기능어를 뺀 앞 3단어다. 자동 별칭이 어색하면 `nickname` 을 채운다(교수 2026-10-26). 슬라이드 내용은 고치지 않는다. **제목은 원 논문의 표기를 따른다.** 시트에 `pi1`, `pi0.5` 로 적어도 사이트에는 그리스 문자와 아래첨자(`π₁`, `π₀.₅`)로 나온다(`tools/title_notation.py` 의 `display_title`). **표기 원칙은 원문을 최대한 따르되 보기 좋게 쓰는 것이다**: 긴 제목(Lab Seminar)은 띄어쓰기까지 원문 그대로 두고, 나란히 놓는 짧은 이름표(AI Study 의 논문·데모)는 원문의 철자와 기호를 따르되 이름 뒤 버전 숫자를 붙인다(`SAM2`, `Genie3`, `Veo3`, `Gemini3`, `short_name`). 이름들이 띄어쓰기로만 나뉘어 이름 안의 빈칸이 헷갈리기 때문이다. 다른 기호가 영어로 풀려 있으면 원 제목을 확인해 같은 함수에 더한다(교수 2026-12-29). 바뀐 것이 있으면 `changelog/{날짜}-seminar-sync.md` 에 스스로 기록한다.

## 형식은 전역 규칙으로 (페이지 하나만 보고 고치지 않는다)

형식은 사이트 전체에서 같아야 깔끔하다(교수 2026-10-27: "페이지만 보고 고치지 말고 사이트 전체에 통용되는 global rule 을 정하고, 그 룰을 따라 개별 페이지를 고친다"). 사람이든 에이전트든 디자인을 고칠 때 아래 순서를 지킨다.

1. **고칠 요소의 역할부터 정한다.** "Teaching 의 Study group 제목"이 아니라 "목록을 묶는 제목"처럼 사이트 전체에서 쓰는 역할 이름으로 본다.
2. **템플릿을 기본으로 실제 페이지를 검토한다.** 글자 양·배치·정보의 중요도를 보고 기본 유지 또는 필요한 조정을 판단한다. 기계적으로 같은 크기에 맞추지 않는다.
3. **공통 변경과 페이지 조정을 구분해 근거를 남긴다.** 모두에게 필요한 변경은 기본 템플릿을 고친다. 특정 페이지에만 필요하면 `page-design.json`에 대상·조정값·이유를 기록한다. 검사는 기본 템플릿과 등록된 조정을 함께 기준으로 삼는다.
4. **전체 검사는 요청할 때만 한다.** 평소에는 빌드가 되는지와 고친 화면만 한 번 보고 바로 올린다. 여러 화면 폭에서 검사 함수를 돌리거나 조합을 하나하나 재는 꼼꼼한 확인은 평소에 하지 않는다. push 뒤에는 같은 실행의 `checks` 결과만 본다(교수 2026-11-02). push 하면 `format` 이 빌드 뒤 바로 배포한다. 교수가 전수 검사를 요청하면 GitHub Actions 의 `audit` 를 돌리거나 로컬에서 `node tools/check_design.js`(템플릿 계약, 7개 화면 폭), `check_format.js`(묶음 제목 간격), `check_typography.js`(모든 텍스트·숨은 상태의 크기·행간·줄바꿈)를 돌린다. 새 역할 규칙을 만들면 검사에도 더한다. 자동 검사는 역할 일치와 잘림을 확인하는 수단이며, 실제 화면의 시각적 균형은 별도로 판단한다(아래 "검사와 배포").

세부 역할표·예외·수정 절차는 [`_themes/wide/README.md`](_themes/wide/README.md), 기본값은 [`design-contract.json`](_themes/wide/design-contract.json), 페이지별 검토와 조정 근거는 [`page-design.md`](_themes/wide/page-design.md)와 그 원본 JSON이 정본이다. 템플릿에 역할을 명시하고 `node tools/check_design.js`로 모든 페이지·탭·필터·펼침 상태를 검사한다. 상단 메뉴는 같은 문서 틀 안에서 페이지 이동 뒤에도 항목·순서·위치·굵기를 유지한다. 새 페이지는 빌드 결과에서 자동으로 발견하며, 역할 없는 제목이나 콘텐츠의 임의 style은 실패다.

**문단 안의 굵게는 짧은 핵심어만 쓴다.** 문장을 통째로 굵게 하지 않고, 한 문단에 두세 개를 넘기지 않는다. 그 문단이 말하려는 "누구·무엇·무엇을 하라"만 고른다(예: Research 소개의 *scalable priors*, Contact 의 *undergraduate interns*). 문장째 굵게 하면 강조가 흩어지고 굵지 않은 핵심 문장이 묻힌다(교수 2026-10-27). 목록 한 줄의 "무엇"을 굵게 하는 규칙(테마 계약)은 그대로다.

굵게, 링크 색, 왼쪽·오른쪽 배치, 구분선은 위 "테마 계약"과 "방문자 세 부류"의 규칙이 전역 규칙이다.

**키보드 탐색도 공통 동작을 따른다.** 첫 Tab은 Skip to content로 본문에 바로 이동한다. 페이지 안 탭은 좌우 화살표와 Home·End를 지원하고 해당 키로 페이지를 스크롤하지 않는다. 링크의 Ctrl·Cmd·Shift 클릭은 브라우저 기본 동작을 유지한다.

**본문 링크의 장식은 역할에 맞춰 제한한다.** 일반 본문·논문 제목·메뉴 링크는 주변 글자색 규칙을 따르고 이모지·화살표를 붙이지 않는다. 홀로 서는 짧은 이동 링크에는 반드시 화살표를 붙인다. 이 사이트 안의 페이지·위치로 가면 `→`, 시트·전체 화면 같은 다른 화면으로 가면 `↗` 다(교수 2026-11-02: Full schedule 에서 `↗` 가 빠진 것을 지적). 해당하는 링크: 절을 닫는 안내 줄(`.section-next`: See our publications, Full publication list, All news, Open in full screen), 도구 줄·제목 줄 끝의 링크(`Study sheet`, `Members sheet`, `Meet the members`), 버튼(AI Study Home 의 `Contact the student representative`), 시트로 보내는 `project sheet`. `node tools/check_link_arrows.js` 가 빌드 결과에서 확인한다. 화살표를 붙이지 않는 링크와 이유: (1) 문장 안의 명사 링크(Publications 소개의 Google Scholar, Contact 카드 안 링크, 스터디 참고 강의, 404·옛 주소 안내)는 문장의 일부라 화살표가 읽기를 끊는다. (2) 메뉴·하위 탭·강의 메뉴·꼬리말은 위치 자체가 이동을 알려 준다. (3) 표·목록·카드의 데이터 링크(논문 제목과 arXiv·code·project, 연구 칩, 사람 이름, 세미나 제목·연사, 슬라이드 PDF·읽을거리, 학기 카드, 통계 막대)는 수십 개가 반복돼 화살표가 잡음이 된다. (4) Faculty 프로필 링크 줄(Google Scholar, GitHub, CV, X)은 이름만으로 바깥 프로필임이 분명하고, 네 개에 모두 `↗` 를 달면 줄이 무거워진다. (5) Home 모집 링크 한 곳은 화살표 대신 `Join us! 🚀` 로 표시한다(교수 2026-10-28). (6) Home Paper Stella 띠의 hover 캡션 `Explore Paper Stella` 는 그림 전체가 링크이고 가리킬 때만 나타나는 설명이라 화살표를 붙이지 않는다. 띠 안의 화살표는 `See our publications →` 하나만 둔다(교수 2026-11-03: 화살표 둘이 별로). 여기에 추가 bold를 겹치지 않는다. 문장 안의 짧은 명사나 설명 뒤의 짧은 행동 문구(예: See our publications, See how to apply)를 링크한다. 굵기는 제목과 핵심 정보에 쓰고, 버튼·선택 상태·성과 표시는 그 역할의 굵기를 유지한다. 모든 텍스트는 드래그로 선택 가능하며, 선택색은 배경과 구분되는 강조색 바탕·흰 글자다. `node tools/check_selection.js`로 실제 드래그와 일반 클릭을 함께 검사한다.

## 고치는 절차

1. `git pull` 로 최신을 받는다.
2. **논의가 필요한 수정인지 먼저 판정한다(아래 "논의가 필요한 수정").** 해당하면 고치지 않고 `discussions/` 에 안건을 올린 뒤 멈춘다. 고칠 파일마다 `python3 tools/check_changelog.py --who 파일` 로 최근 30일 안에 누가 왜 고쳤는지 본다(아래 "공동 작업: 서로 되돌리기 막기").
3. **POSTECH 요구사항에 걸리는지 본다(`POSTECH.md` 의 검토 절차).** 머리글·꼬리말·강의 바닥·로고·`_config.yml` 을 바꾸는 요청이면 걸리는 항목을 찾고, 어기는 안은 받지 않는다.
4. 고친다.
5. 로컬에서 본다. 그 맥에서 처음이면 `sh tools/setup.sh` 를 먼저 돌린다(Ruby 와 gem, 검사 스크립트용 playwright·Chromium 을 iCloud 밖 `~/.cache/moai-site` 에 설치하고 저장소의 `node_modules` 를 그곳 링크로 둔 뒤 push 전 검사 훅을 켠다. 여러 번 돌려도 된다). 저장소 안에 `vendor/`·`.bundle/`·실제 `node_modules` 폴더를 만들지 않는다(2026-12-17, iCloud 가 비우거나 맥끼리 충돌 사본을 만든다). `node tools/check_*.js` 가 playwright 를 못 찾으면 이 스크립트를 다시 돌린다.
   ```bash
   tools/jekyll.sh serve
   ```
   http://localhost:4000 에서 확인한다. POSTECH 필수 요소는 `node tools/check_postech.js` 로 확인한다(push 마다 `checks` 도 돌린다).
6. **changelog 를 쓴다(아래, 필수).** 작성자 ID 는 push 하는 GitHub 계정이다.
7. 변경의 위험과 검토 필요성으로 반영 경로를 정한다(교수 2026-10-28).
   - **Minor 수정**(문구·링크·작은 스타일·설정·문서, 항목 추가, 이미 결정된 안의 후속 조정)은 관련 검증 뒤 `main`에 직접 커밋·push한다. 수정마다 PR을 만들지 않고 같은 작업의 관련 변경을 한 커밋으로 묶는다. 파일이나 페이지가 여러 개라는 이유만으로 큰 수정으로 분류하지 않는다.
   - **큰 수정**(테마 교체, 큰 구조·동작 변경 등 사람의 검토가 필요한 변경)이나 사용자가 명시적으로 PR을 요청한 경우에만 브랜치와 PR을 사용한다. 같은 목적의 후속 수정은 기존 PR에 모으고 검토 가능한 한 단위로 제시한다. 이미 승인받은 반영은 다시 승인을 묻지 않는다.
   - 의도한 변경만 커밋하며 다른 작업자의 미완성 변경을 섞지 않는다. 검사가 실패하면 원인을 고친다.
8. `main` push 뒤 GitHub Pages 반영을 확인한다.

## 논의가 필요한 수정 (바로 반영하지 않는다)

사람마다 취향과 판단이 다르니, 다른 사람의 결정과 부딪히는 수정은 바로 반영하지 않는다. 대신 `discussions/` 에 안건으로 올리고 교수와 연구실 멤버가 보고 결정한다. 사람이든 에이전트든 같다. 에이전트는 사용자가 "그냥 바꿔 줘"라고 해도 아래에 해당하면 안건만 만들고, 왜 안건으로 돌렸는지 사용자에게 알린다.

**요청받은 것만 바꾼다.** 사람이든 에이전트든 요청에 없는 디자인 요소(폭, 글꼴, 색, 배치, 문구)는 바꾸지 않는다. 같이 바꾸면 좋겠다고 보이면 제안으로 묻거나 안건으로 올린다(교수 2026-10-21, 배치만 바꿔 달라는 요청에 폭까지 좁혀 지적받음). 단 교수가 디자인 점검·판단을 맡긴 경우, 점검에서 찾은 작은 개선(한 요소의 크기·간격·정렬처럼 위 판정 기준 1~4에 걸리지 않는 것)은 묻지 않고 여러 안을 렌더해 비교한 뒤 나은 쪽을 반영하고 결과만 보고한다(교수 2026-12-17: "이런 것들은 알아서 하라").

**판정 기준.** 고치기 전에 `discussions/index.md` 와 `changelog/` 의 최근 회차를 읽고, 하나라도 해당하면 논의 안건이다.

1. **되돌리기**: 다른 사람이 changelog 에 남긴 결정을 되돌리거나 바꾼다. 또는 changelog 의 "기각한 안"을 다시 꺼낸다. 최근 30일 안에 다른 사람이 고친 줄을 바꾸는 push 는 검사가 막는다(아래 "공동 작업: 서로 되돌리기 막기").
2. **열린 안건과 겹침**: `discussions/index.md` 에 상태가 `논의 중` 인 안건과 같은 대상(같은 파일의 같은 부분, 같은 디자인 요소)을 고친다.
3. **모두에게 걸리는 결정**: 테마 교체, 메뉴·페이지 구성, 색·글꼴·전체 배치, 이 `AGENTS.md` 의 규칙, 연구 방향(`_data/focus.yml`)을 바꾼다. 어떤 논문이나 소식을 첫 화면에 앞세울지 고르는 것도 여기에 든다.
4. **의견이 갈림**: 요청한 사람들끼리 의견이 다르거나, 어느 쪽이 맞는지 판단이 서지 않는다.

**바로 반영해도 되는 것.** 본인 멤버 정보(이름, 링크, 주제), 오타, 깨진 링크, 이미 결정된 안건을 그대로 반영하는 것.

**안건 올리는 법.**

- 파일 `discussions/{YYYY-MM-DD}-{slug}.md` 를 만들고 `discussions/index.md` 표 맨 위에 한 줄을 더한다. 안건만 올리는 push 에는 changelog 가 필요 없다.
- 이미 같은 대상의 열린 안건이 있으면 새 파일을 만들지 않고 그 파일의 "의견"에 덧붙인다.
- 안건 파일 양식:
  ```markdown
  # 2026-10-21 한국어 제목
  상태: 논의 중 | 제안자: 이름(GitHub ID) | 대상: 페이지나 파일

  ## 쟁점
  무엇을 정해야 하는지 한두 문장. 관련 changelog 회차가 있으면 링크.
  POSTECH 요구사항: 영향 없음 (또는 걸리는 항목, POSTECH.md)

  ## 선택지
  ### 안 A: 한 줄 요약 (제안: 이름)
  무엇을 어떻게 바꾸는지, 근거. 가능하면 스크린샷이나 브랜치 링크.
  ### 안 B: 현재 상태 유지 (제안: 이름)
  근거.

  ## 의견
  - 이름(날짜): 의견.

  ## 결정
  (결정 전에는 비워 둔다)
  ```
- `대상:` 줄에는 걸리는 파일 경로를 백틱으로 적는다(`_data/news.yml`). 상태가 `논의 중` 인 동안 그 파일을 고치는 push 는 검사(`tools/check_changelog.py`)에서 실패한다.
- 선택지에는 현재 상태를 하나의 안으로 반드시 넣는다. 미리 만들어 보고 싶으면 `main` 이 아닌 브랜치에 만들고 링크한다.

**결정과 반영.**

- 결정은 교수가 하거나 랩 미팅에서 정한다. 안건을 올린 사람이나 에이전트가 스스로 결정하지 않는다.
- 결정되면 "결정"에 날짜, 결정한 사람, 고른 안, 이유를 쓰고 상태를 `결정됨` 으로 바꾼다. 미루기로 하면 `보류` 다.
- 결정된 안을 반영할 때는 평소처럼 changelog 회차를 쓰고, 그 회차에 안건 파일을 링크한다. 고르지 않은 안은 changelog 의 "기각한 안과 이유"로 옮긴다.
- index 표의 상태와 결정 changelog 칸도 같이 고친다.

## 공동 작업: 서로 되돌리기 막기

연구실 구성원 모두가 이 저장소를 고친다. 취향이 다른 두 사람이 서로의 수정을 번갈아 되돌리면(A→B, B→A) 사이트가 흔들리고 기록만 쌓인다. 그래서 다른 사람이 최근에 고친 것은 바로 바꾸지 않고 안건으로 정한다. 사람의 판단에만 맡기지 않고 검사가 막는다.

- **누가 고쳤는지는 changelog 의 작성자로 본다.** 커밋 작성자(에이전트면 "Claude")가 아니라, 그 커밋이 쓴 changelog 회차의 `작성자: 이름(GitHub ID)` 가 그 줄의 주인이다. 작성자 ID 는 push 하는 GitHub 계정과 같아야 한다(Actions 가 확인한다. 교수 계정 push 는 경고만 남긴다).
- **고치기 전에 본다.** `python3 tools/check_changelog.py --who 파일` 이 그 파일을 최근 30일 안에 고친 회차, 작성자, 걸린 안건을 보여 준다.
- **검사가 막는 것.** push 가 다른 사람이 최근 30일 안에 고친 줄을 지우거나 바꾸면 `tools/check_changelog.py` 가 실패한다(줄 단위로 `git blame` 을 따라가 그 줄을 마지막으로 고친 회차의 작성자를 본다). 자기 줄을 다시 고치는 것, 새 줄을 더하는 것, 동기화 봇이 쓰는 파일(`_data/seminar.yml`, `_data/ai_study.yml`, `assets/seminar/`, `teaching/ai-study/`)은 막지 않는다.
- **막혔을 때.** 고집하지 말고 `discussions/` 에 안건을 올린다(상대의 회차를 링크하고, 상대의 안을 "현재 상태 유지" 안으로 넣는다). 교수나 랩 미팅이 결정하면, 대상에 그 파일이 들어간 결정된 안건을 changelog 회차에 링크해서 push 하면 통과한다.
- **교수.** `tools/maintainers.txt` 의 사람(교수)은 막히지 않고 알림만 받는다. 결정 권한이 있기 때문이다. 교수가 다른 사람의 수정을 바꿨으면 그 사람에게 알린다.
- **기각한 안.** 검사는 30일이 지난 되돌리기나 "기각한 안"을 다시 꺼내는 것까지는 잡지 못한다. 고치기 전에 그 파일의 changelog 회차에서 "기각한 안과 이유"를 읽는 것은 여전히 사람과 에이전트의 몫이다.
- **브랜치 보호와 올리는 길.** 저장소는 개인 계정 `moai-postech` 소유다. 현재 ruleset과 `main` 보호는 꺼져 있어 Write 권한의 collaborator는 직접 push할 수 있다(2026-10-28 확인). Minor는 위 고치는 절차7에 따라 직접 반영하고, 큰 수정만 PR로 묶는다. `changelog`·`format` 검사는 push마다 계속 실행한다. 나중에 보호 규칙 때문에 직접 push가 막히면 관련 minor를 묶은 PR 하나로 처리하며, 설정을 임의로 완화하지 않는다. changelog 작성자 ID는 실제 작업자 GitHub 계정을 쓴다.

## Changelog 규칙 (필수)

**저장소의 파일을 바꾼 커밋에는 반드시 `changelog/` 기록이 같이 들어간다.** 누가 고쳤든, 사람이든 에이전트든 같다. 기록이 없는 push 는 `tools/check_changelog.py` 검사(GitHub Actions)에서 실패한다. 교수 계정(`tools/maintainers.txt`)의 push 는 실패 대신 경고로 남는다. 예외는 `CNAME` 하나다. Pages 의 커스텀 도메인 설정이 따로 커밋하므로, 설정을 바꾼 사람이 뒤이어 changelog 를 올린다.

- 회차 파일: `changelog/{YYYY-MM-DD}-{slug}.md`. slug 는 영어 소문자와 하이픈(`2026-10-21-news-wacv`).
- 같은 날 같은 작업을 이어서 하면 새 파일을 만들지 않고 그 파일에 덧붙인다.
- `changelog/index.md` 의 표 맨 위에 한 줄을 추가한다. 열은 `날짜 | 회차(파일 링크) | 작성자 | 대상 | 한 줄 요약`.
- 회차 파일 양식:
  ```markdown
  # 2026-10-21 한국어 제목
  작성자: 이름(GitHub ID) | 대상: 바꾼 페이지나 파일 | 도구: 사람 직접, Claude Code, Codex 등

  > **한줄 결론: 무엇을 바꿨는지 한 문장.**

  POSTECH 요구사항: 영향 없음 (머리글·꼬리말·강의 바닥·로고·`_config.yml` 을 바꿨으면 필수. 걸리면 "P3, P4 확인")

  ## 요청
  누가 왜 바꾸자고 했는지.
  ## 반영 내역
  바꾼 파일과 내용.
  ## 기각한 안과 이유
  검토했다가 버린 안. 없으면 "없음".
  ## 남은 것
  다음에 할 일. 없으면 "없음".
  ```
- **기각한 안과 이유를 반드시 적는다.** 다음 사람이 같은 안을 다시 꺼내지 않게 하는 것이 이 폴더의 목적이다.
- 현재 상태와 원칙은 changelog 가 아니라 이 파일과 `_data/` 에 둔다. changelog 에는 경위만 쓴다.
- push 전에 로컬에서 검사할 수 있다: `python3 tools/check_changelog.py`

## 콘텐츠 표기 규칙

- **건물 이름**: 공학4동(제4공학관)은 영문으로 `Science Building 4` 라고 쓴다(`Engineering Building 4` 아님). 강의 Home·Faculty 처럼 칸이 넉넉한 곳은 `Science Building 4, Room 302`, 강의 스케줄의 회차별 장소처럼 좁은 칸은 `Sci. Bldg. 4, Room 302` 로 줄인다(교수 2026-10-30).

- News와 Media 날짜는 `YYYY/MM`으로 쓴다. Media의 발행월은 기사 원문에서 확인한다. 사무실 전화의 표시 이름은 `Tel.:`다(교수 2026-10-28). 전화는 Faculty 에만 둔다(교수 2026-11-03).

- **강의 스케줄의 초청 강연·세미나 행**: 1줄은 발표 제목, 2줄은 연사와 소속으로 모든 강의가 같은 양식이다. 제목은 학과 안내 메일·포스터, 교내회보, 연사가 보낸 강연자료처럼 원본에서 원문 그대로 가져온다. 원본을 찾지 못하면 제목을 지어 넣거나 연사 이름으로 대신하지 않고 비워 둔 채 교수에게 알린다. 제목이 빈 행이 있으면 `checks` 의 `check_guest_titles` 가 실패한다(교수 2026-11-02). 연사 이름에는 연사 프로필 링크(`url`)를 반드시 건다. 연사나 교수가 준 주소가 없으면 검색해서 넣는다. 홈페이지가 있으면 홈페이지, 없으면 LinkedIn 이다(교수 2026-11-09). `affiliation` 에는 기관 이름만 쓰고 CEO·팀장 같은 직함은 넣지 않는다(교수 2026-11-09). 교수가 직접 부른 연사면 `_data/ime_seminar.yml` 에도 같은 칸을 옮겨 적는다(Seminar 페이지 IME Seminar 탭). 새 기관이면 `_data/institutions.yml` 에 공식 영문 사이트도 더한다.

- **Talks 수록 기준**: All · Research · Education 버튼으로 거르고, 줄은 Lab Seminar 와 같은 띠로 Research 초록, Education 회색이다. 연구가 색 있는 띠라 먼저 읽힌다. 버튼 사각형은 그 띠의 범례이고 제목은 모두 Lab Seminar 와 같은 500 굵기다(교수 2026-11-26. 같은 날 줄 앞 사각형, 연한 보통 굵기 제목, 진한·옅은 글자색을 거쳐 정함, `page-design.json` 의 `talks-seminar-bands`). 교수 본인이 직접 수행한 연구를 발표한 자료는 Research, 튜토리얼과 학과·교육 행사 발표는 Education(`_data/talks.yml` 의 `kind: education`)이다. 일반 AI 활용법 발표인 How to Use Agents는 추가하지 않는다(교수 2026-10-28). 기업·기관이 맡긴 외부 교육 강의(재직자·취업준비 교육, 온라인 강의 콘텐츠)도 넣지 않는다. 학회 튜토리얼·겨울학교는 Education 에 둔다(교수 2026-11-26).

이 사이트가 연구실의 논문, 저자, venue, 소식, 연구 방향, 멤버의 **정본**이다(2026-10-22, 교수 개인 사이트는 프로필 한 페이지로 줄였다). 이런 사실을 바꾸려면 교수에게 먼저 알린다. 교수 프로필을 포함한 공통 사실은 연구실 사이트에 먼저 반영하고, 게시 확인 뒤 교수 개인 사이트 → CV 순서로 각 수록 범위에 맞춰 갱신한다(교수 2026-10-28). Faculty 와 개인 사이트의 Bio 는 같은 한 문단을 쓴다. CV 는 짧은 소개와 기존 구성을 유지하며, 긴 Bio 나 문장을 그대로 맞추지 않는다. 사실 변경이 없는 Bio 문장 다듬기는 CV 수정 대상이 아니다. 다만 메뉴나 페이지 구성처럼 모두에게 걸리는 변경은 "논의가 필요한 수정"을 따른다. 본인 멤버 정보와 디자인 세부는 자유롭게 고친다.

- **Faculty 의 Honors & Awards 는 중요도순이다.** 연도순이나 최신순으로 바꾸지 않고, 같은 페이지 Appointments 가 최신순이라는 이유로 맞추자고 하지도 않는다(교수 2026-11-18, `changelog/2026-11-18-people-review.md`).
- **Contact 는 두 절로 나눈다: `Who We Look For`(흰 바탕) 다음 `How to Join`(연회색 상자)**(교수 2026-12-29). 묻는 것이 다르므로 색이 아니라 구조와 바탕으로 가른다. 한 상자에 흰 카드를 다섯 장 쌓으면 두 묶음이 구분되지 않는다. 인재상 셋(Integrity First → Passion for AI → Think First, Then Use AI)은 같은 레벨이라 하나만 색·크기·칸 폭을 다르게 하지 않는다. 항목마다 홈 그림과 같은 화풍의 선 그림(`icons/join-*.svg`, 56px)을 왼쪽에 두고, 글은 1280px 이상에서 모두 두 줄이 되게 길이를 맞춘다. 글만 띄우면 비어 보인다. AI 는 "빠른 생산성"으로 쓰지 않고 "기본기는 AI 없이 스스로, 그다음 AI 를 잘 쓰기"로 쓴다.
- **Contact 의 How to Join 은 순서 있는 단계가 아니라 준비 상태에 따른 두 갈래다**(교수 2026-12-22). 기본기가 없으면 스터디로 공부(Need the Basics?), 준비됐으면 인턴 연락(Ready for Research?). 카드 왼쪽에는 번호 1, 2 를 둔다(그림의 첫째, 둘째 칸과 짝. 뺐더니 썰렁해 같은 날 되살림). 번호 원(24px)은 제목 한 줄 높이를 넘기지 않고, 제목은 다른 카드와 같은 16px 굵은 글씨다(번호 32px 는 너무 크고 제목 18px 도 너무 크다는 교수 지적, 같은 날). 오른쪽 흐름 그림(`contact-join.svg`, Study → CV + transcript → MOAI)은 빼지 않는다(같은 날 에이전트가 임의로 뺐다가 교수 지적으로 되살림). "몇 개를 알아야 한다"는 자격 요건 문장도 쓰지 않는다. 기본기 주제는 스터디 Basic 묶음(`_data/ai_study_groups.yml`)에서 고르되 `deep learning and foundation models` 로만 쓰고 LLM 은 따로 적지 않으며(교수, 같은 날) 링크는 스터디 하나만 둔다.
- 논문 순서: 같은 연도 안에서 conference, journal, workshop 순. 각 묶음 안에서는 accept 통보일이 최신인 venue 가 위다.
- 이메일은 `{first_name}.{last_name} [at] postech.ac.kr`, `id [at] domain` 처럼 가리고 mailto 링크를 걸지 않는다.
- 링크에 밑줄을 넣지 않는다(hover 때만).
- **절·묶음·단계 제목은 사이트 전체에서 단어마다 대문자로 쓴다**(교수 2026-11-25: 자연스럽고 예쁘게, 가능하면 통일감). `What We Study`, `Join Us`, `During Faculty`, `Contact Us Before You Apply` 처럼 관사·짧은 전치사(a, the, to, in, of)만 소문자이고 끝 낱말은 대문자다. 11-18 의 "문장 조각은 첫 단어만 대문자" 규칙은 한 페이지 안에서도 `During PhD`·`During faculty` 가 섞여 폐기했다. 본문 문장, 버튼, 안내 줄은 문장식 그대로다.
- **수업 프로젝트 제목도 Title Case로 통일한다**(교수 2026-12-15). 주요 단어의 첫 글자를 대문자로 쓰고, 중간에 나오는 관사(a·an·the), 짧은 전치사(for·from·in·of·on·to·with 등), 등위접속사(and·but·or 등)는 소문자로 둔다. 첫 단어·마지막 단어·콜론 뒤 첫 단어는 대문자로 쓴다. 하이픈으로 연결된 주요 단어에도 적용하며 AI·LLM·EEG 같은 약어와 BenefitLens·RecallLink 같은 고유명사의 원래 표기는 보존한다. 아래 원문 표기 보존 규칙의 논문·초청 발표·워크숍 제목과 구분한다. 새 제목을 옮기거나 수정할 때 같은 기준을 적용한다.
- 하이픈 단어의 대소문자: 단어마다 대문자로 시작하는 라벨(멤버 주제, 연구 분야·방향 이름, 절 제목)에서는 하이픈 뒤도 대문자로 쓴다(`Time-Series Analysis`, `Vision-Language Models`). 문장 안에서는 둘 다 소문자다(`time-series`, `real-world`, `test-time scaling`). 논문·발표·워크숍 제목, 사람 이름, 주소는 원문 그대로 둔다(교수 2026-10-26).
- 교수 이름 링크는 그 교수의 개인 페이지나 연구실 사이트 안 교수 프로필로 건다.
- Venue 의 track·발표 형식 표시(`(application)`, `(oral)`)는 Publications, News, Mentees 에만 붙인다. Research 는 `약칭 (학회'연도)` 만 쓴다.
- **논문 링크(arXiv)는 `publications.yml` 한 곳에만 넣는다.** Home 연구 방향(`focus.yml`, 제목으로 찾음)과 Research 칩(`research.yml`, url 또는 match 로 찾음)은 템플릿이 정본의 `url`(arXiv), 없으면 `official` 을 가져와 링크한다. 그래서 arXiv 가 새로 나오면 `publications.yml` 의 `url` 만 채우면 Home·Research 에 저절로 걸린다. 예외는 손으로 쓴 글인 News(`news.yml`)와 Other Mentees(`members.yml`)다. 이 둘은 같은 turn 에 직접 arXiv 를 건다(2026-12-16 Instruct2Alert 가 두 곳에서 빠짐). 괄호 덧말은 링크 안에 두는 것이 기본이다(Mentees 의 `(oral)`, `(highlight)` 등, 교수 2026-12-17 그대로 두기로 함). 예외로 News 의 논문 소식 괄호(`[safety monitoring](url) (application)`, `[VLM reasoning](url) (oral)`)는 링크 밖에 둔다(교수 2026-12-16~17: 모두 뺐다가 되돌린 뒤 이 둘만 뺌). 워크숍 `SP4V (structural priors for vision)` 와 Mentees 는 링크 안이다. 새 논문을 Publications 에 넣을 때는 같은 turn 에 Research 칩(해당 주제 카드)과, 올해·작년 논문이면 Home 연구 방향 대표 논문(방향마다 최대 3편)에 넣을지도 본다. 빌드 뒤 `_site/index.html`·`_site/overview.html` 에서 그 논문이 링크로 나오는지 확인한다(교수 2026-12-15: ActPer·Instruct2Alert 의 arXiv 가 Publications 에만 걸리고 Research 칩에는 빠졌던 일)
- **News 에는 accept 된 논문만 올린다.** arXiv 공개나 투고만으로는 소식을 만들지 않고, Publications Preprints 와 Research 에만 둔다(교수 2026-12-04).
- News 의 `Paper(s) on X` 는 두 단어 안팎으로 짧게 쓴다. 셀 수 있는 명사는 복수로 쓴다(`personal robots`).

## 에이전트 호환

- 규칙의 정본은 이 `AGENTS.md` 하나다. Codex, Cursor, GitHub Copilot 은 이 파일을 바로 읽는다.
- 에이전트도 사람과 같은 절차를 따른다. 특히 고치기 전에 `--who` 로 다른 사람의 최근 수정을 보고, 막히면 우회하지 않고 안건을 올린 뒤 사용자에게 알린다. 사용자가 "그냥 바꿔"라고 해도 검사를 피하려고 작성자 ID 를 바꾸거나 안건을 꾸미지 않는다.
- `CLAUDE.md`(Claude Code), `GEMINI.md`(Gemini CLI)는 `@AGENTS.md` 한 줄로 이 파일을 불러온다. 규칙을 그 파일들에 복사하지 않는다.
- 다른 도구가 별도 파일명을 요구하면 같은 방식의 포인터만 추가하고 이 절에 적는다.

## 검사와 배포

평소에는 빠르게 빌드하고 올린다. 전체 형식은 교수가 요청할 때만 한꺼번에 본다(교수 2026-10-30).

- **평소 push 와 PR**: `format` 이 빌드하면 바로 배포한다(1분 남짓). 빠른 검사(`test_design`, `check_postech`, `check_selection`, `check_study_members`, `check_guest_titles`, `check_study_terms`, `check_link_arrows`)는 같은 워크플로의 `checks` 가 배포와 나란히 돌린다. 시각 검토 기록은 push 를 막지 않는다.
- **교수 계정 push 는 실패로 표시하지 않는다**(2026-11-02). 에이전트는 교수 계정으로 push 하므로, 실행이 실패하면 교수에게 GitHub 실패 메일이 간다. 그래서 `checks` 와 교수 계정의 `changelog` 검사는 문제를 실행 주석(warning)과 요약에만 남기고 성공으로 끝난다. 교수 계정 push 의 Jekyll 빌드가 깨져도 `format` 은 배포만 건너뛰고(이전 사이트 유지) 경고를 남긴 채 성공으로 끝난다(2026-11-03). 다른 사람의 push 와 PR 은 `changelog` 와 빌드가 그대로 실패한다. 주간 동기화(`site-weekly`)는 다른 push 와 겹쳐 충돌하면 최신 main 에서 다시 동기화해 최대 3번 시도하고, 그래도 안 되거나 동기화 자체가 고장 나면 그대로 실패 메일로 알린다.
- **push 전 검사로 실패를 미리 막는다**(2026-11-03). `tools/setup.sh` 가 켜는 `.githooks/pre-push` 훅이 push 할 커밋마다 `check_changelog.py`(작성자 ID 는 `gh` 로그인 계정과 맞춰 봄)와 `jekyll build` 를 돌리고, 하나라도 실패하면 push 를 멈춘다. 작업 폴더가 아니라 커밋을 빌드하므로 다른 사람의 커밋 안 한 수정은 섞이지 않는다. 걸리면 고쳐서 다시 push 하고, `--no-verify` 로 건너뛰지 않는다. 그 맥에 빌드 환경이 없으면 훅이 `tools/setup.sh` 를 먼저 돌린다(처음 한 번 1분 남짓, 그 뒤 push 마다 10초 안팎). 빌드가 10초를 넘기면 원인을 찾아 고친다. Jekyll 은 gitignore 를 모르므로 작업 폴더에만 있는 큰 폴더는 `_config.yml` exclude 에 넣는다(`visual-review-bundle` 153MB 때문에 로컬 빌드가 5분 걸렸다, 2026-11-10). `tools/site_env.sh` 가 `PAGES_DISABLE_NETWORK=1` 로 GitHub API 호출을 끄는 것이 그 예다. 이것이 없으면 빌드마다 10분 넘게 걸렸다(교수 2026-11-09: 고치면 바로 push). 실패 메일을 경고로 바꾸는 CI 설정은 메일을 막을 뿐이고, 깨진 커밋이 올라가지 않게 하는 것은 이 훅이다.
- **고쳤으면 커밋하고 바로 push 한다. 따로 빌드하거나 CI 를 기다리지 않는다**(교수 2026-11-10: "심플하게 빨리빨리 푸시"). push 전 훅이 2초 안팎에 빌드와 changelog 검사를 끝내므로 push 전에 `tools/jekyll.sh build` 를 따로 돌리지 않는다. 눈으로 볼 화면이 있을 때만 `serve` 로 본다. push 뒤 `gh run watch` 로 실행이 끝나기를 붙잡고 있지 않는다. 이번 실행 결과는 다음 작업을 시작할 때 `gh run list -L 3` 으로 한 번 보고, 경고가 있으면 그때 고친다. 그 세션에서 못 고치면 루트 `TODO.md` 에 한 줄(검사, 실행 링크, 원인)을 남기고 사용자에게 알린다.
- **게시 지연 복구와 완료 판정(2026-11-10 사용자).** GitHub Pages 게시가 멈추면 10분 방치하지 않고 3분 제한 뒤 같은 artifact로 한 번 자동 재시도한다. 빌드에 `deployment.json`(커밋·강의 파일 해시)을 포함하고 게시 뒤 공개 도메인에서 커밋을 대조한다. 평소 작업은 push 직후 종료하되 이를 공개 반영 완료라고 표현하지 않는다. 사용자가 공개 반영 확인이나 지연 해결을 요청하면 실제 공개 파일까지 대조한다. 다른 배포처(Drive·구글 시트·PLMS)를 요청했으면 각 저장본도 확인한다. 서버 게시 대기 때문에 즉시 공개를 보장한다고 말하지 않는다.

- **전수 검사**: 교수가 요청할 때만 Actions 에서 `audit` 워크플로를 수동으로 돌린다. 요청은 그 한 번이다. 결과를 보고 고친 뒤에도, 다른 수정을 이어서 한 뒤에도 사람이든 에이전트든 스스로 다시 돌리지 않는다(교수 2026-11-02: 매번 돌리는 것은 비효율). `check_design`, `check_format`, `check_typography`, `check_interaction` 을 포함한 모든 검사를 돌리고 모든 페이지·상태 화면을 고정 캡처하고, 배포를 막지 않는다. 실패해도 실행은 성공으로 끝나고 주석에 경고가 남는다. 그때는 artifact 의 로그와 갤러리를 보고 고친다.
- **별도 시각 검토**: 화면을 별도 검토자에게 보이는 절차는 `_qa/visual-review/README.md` 에 있고, 필요할 때만 쓴다.
- 자동 검사 통과를 시각 검토 완료로 보고하지 않는다. 페이지별 예외는 `page-design.json` 에 이유를 남긴다.
