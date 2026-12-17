# 강의 템플릿

[공통 규칙](README.md)을 먼저 적용한다. `/teaching/<id>/`의 Home·Schedule·Project 양식이며, 머리는 과목명과 세 탭으로 구성한다.

## 새 강의 페이지 만들기

1. `_data/courses/<id>.yml` 에 내용을 쓴다. `<id>` 는 `학기-과목명` 소문자와 하이픈이다. 학수번호는 쓰지 않는다(주소만 보고 무슨 강의인지 알게, 2026-10-22 사용자)(`26f-data-engineering`, `26s-programming-for-data-science`). 필드 설명은 `_data/courses/26f-data-engineering.yml` 머리 주석이 정본이다.
2. `teaching/<id>/index.md`(Home)와 `teaching/<id>/schedule/index.md`(`view: schedule`)를 만든다. 내용은 front matter 뿐이다. 팀 프로젝트가 있으면 `teaching/<id>/project/index.md` 도 같은 꼴로 만들고 `view: project` 를 더한다.
   ```yaml
   ---
   layout: course
   course: "<id>"
   title: "<과목명> (<학기>)"
   head_title: "<과목명>, <학기> · MOAI Lab"
   description: "<학수번호> <과목명> at POSTECH, <학기>: schedule, slides, and resources."
   ---
   ```
3. `_data/teaching.yml` 의 해당 과목 `terms` 맨 앞에 최신 학기와 `teaching/<id>/` 주소를 추가한다. 과목의 `url` 은 학기 없는 고정 주소(`teaching/data-engineering/`, `teaching/programming-for-ax/`)로 유지한다. 새 과목은 고정 주소에 `layout: course-redirect` 페이지를 만들면 `terms` 의 첫 학기로 자동 연결된다. Other Courses 도 이 목록에서 자동으로 생긴다.

## Home 고정 양식

모든 강의 Home 은 같은 절을 같은 순서와 같은 제목으로 둔다(교수 2026-11-30). 과목마다 절 제목이나 순서를 바꾸지 않고, 데이터 키로 제목을 바꾸는 장치(옛 `resources_title`)도 두지 않는다.

1. 제목·소개와 운영 정보 칸
2. `Course Outline`(`parts`)
3. `Grading`(`grading`, `grading_note`). 배점이 정해지지 않은 학기도 절을 둔다(아래 출석 안내 절)
4. `Resources`: 하위 제목은 `Reference Courses`(`resources`)와 `Past Exams`(`exams`) 두 개뿐이다. Past Exams 는 이전 학기에 공개한 시험이 있을 때 나온다

Schedule 의 자료 열도 모든 강의가 같은 규칙을 따른다(교수 2026-11-30). 강의 줄은 `Slides` → (`Lab`) → `Reading` 순서다. 노트북 실습이 따로 있는 강의(25F, 26S)만 Lab 열이 생기고, 2027 과목처럼 실습을 HTML 덱에 합친 강의는 Lab 없이 Slides 다음에 Reading 이 온다. 내용을 가르치는 강의 줄에는 Reading 을 단다. Reading 은 한 출처만 가리키고(`약칭 Lec n`, `약칭 Ch a-b`), 약칭은 Reference Courses 의 `abbr` 이며 그 목록은 `[약칭] 전체 이름` 으로 보인다. Reading 출처는 명문대 기본 강의와 교재만 쓴다.

## 강의마다 달라도 되는 것

- 머리글은 POSTECH 워드마크 옆에 원 학수번호(`code` 의 첫 번호, IMEN)와 강의명을 둔다(`IMEN891K Data Engineering`). 크로스리스팅 전체는 본문 머리의 `code` 한 줄에만 둔다. 휴대폰에서도 머리글에 학수번호를 강의명과 같은 크기로 둔다. 360px 미만에서는 한 줄에 맞도록 학수번호·강의명·POSTECH 을 한 단계(`--text-control`) 줄인다(교수 2026-11-04, 2026-11-02 의 480px 이하 숨김을 대체).
- 칸과 절은 데이터가 있을 때만 나온다: 운영 정보의 Location & time(`location`, `meetings`)·Teaching assistants(`teaching_assistants`)·Office hours(`office_hours`)·Other terms(`other_terms`), Reading 칸(`reading`), Lab 링크(`lab`), office hours, 링크 버튼, Past exams(`exams`). 운영 정보의 Other Courses 는 `_data/teaching.yml` 에서 현재 과목을 제외한 모든 과목의 고정 주소를 가져오며, 학기 없이 과목명만 표시한다. 모든 학기에 표시하고 25F Data Engineering 도 포함한다(교수 2026-11-03, 앞선 학기만 링크하던 규칙을 대체). Other Terms(`other_terms`)는 나중 학기가 지난 학기만 가리킨다(교수 2026-10-30).
- 파트 이름은 자유다(`Part I`, `Software 3.0`).
- Resources(`resources`)에는 강의 내용과 관련된 학술 자료(다른 대학의 참고 강의, 교재)만 넣는다. 학사력(Academic Calendar), 학교 행정 안내, 시설·서비스 링크 같은 비학술 링크는 넣지 않는다. Python·scikit-learn·PyTorch 공식 문서와 튜토리얼처럼 라이브러리 문서도 넣지 않는다(교수 2026-11-30).
- 스케줄 표는 강의마다 같은 격자를 쓴다(교수 2026-11-03: "세 강의 양식이 모두 동일", "맨 오른쪽 열은 끝에서 어느 정도 마진", "Topic 은 너무 길지도 작지도 않게", "PDF랑 Lab을 다른 열로, 가운데 정렬"). Date 108px, # 40px, Slides 56px(링크 글자는 `PDF`), Lab 56px 는 머리글과 함께 가운데 정렬하고 Topic 이 나머지 폭을 쓴다. Lab 열은 lab 이 있는 강의에만 생긴다. Reading 은 있으면 맨 오른쪽 열이고 오른쪽 정렬한다(넓은 화면 168px, 좁은 화면 136px). 맨 오른쪽 열은 행 끝에서 여백(1000px 이상 64px, 그 아래 12px)을 둔 선에서 끝나고, 초청 행 장소·시간은 그 열의 마지막 글자 끝(Reading 끝, 또는 가운데 정렬된 Lab 글자 끝)에 맞춘다. 표 최대 폭은 사이트 폭 그대로다.
- 강의 스케줄 줄에는 종류 딱지를 붙이지 않는다. 종류는 색과 제목(`Project Proposal I`, `Midterm Exam`)으로 드러낸다(교수 2026-10-30).

## 지켜야 할 것

- 라벨(절 제목, 운영 정보 이름, 평가 항목, Timeline 단계, 평가 묶음)은 단어마다 대문자로 쓴다(`Location & Time`, `Past Exams`, `Team Evaluation`, `Final Presentation`). 저장소 `AGENTS.md` 의 하이픈 단어 규칙과 같은 원칙이다. 문장과 설명 글은 첫 글자만 대문자다(교수 2026-10-30).
- 팀 인원은 강의마다 `Up to N students` 한 꼴로 쓴다(교수 2026-10-30). Timeline 의 Team Building 카드는 다른 단계 카드처럼 굵은 핵심 정보(팀 인원)를 제목 바로 아래, 설명을 그 아래에 둔다(2026-11-03 디자인 검토).
- YAML 값 `off`, `no`, `yes`, `on` 은 true/false 로 읽힌다. 스케줄의 휴강 종류는 `break` 다. 수업의 일부지만 모이지 않는 날(프로젝트 준비, 동료 평가)은 `break` 가 아니라 `outside` 로 쓰고, 제목은 할 일을 앞에 두어 `Project Preparation (Out of Class)`, `Peer Evaluation (Out of Class)`, `Study Day (Out of Class)` 로 쓴다. `No Class` 로 쓰지 않는다(교수 2026-11-02: 이것도 수업의 일부라는 것을 노란색으로 강조). `No Class (...)` 와 `break` 는 공휴일, 출장, 학회, 시험 기간처럼 학생이 할 일이 없는 날에만 최소한으로 쓴다.
- 지난 시험과 풀이는 이미 공개한 것만 넣는다. 그 학기 자기 시험은 어느 강의든 Past Exams 에 넣지 않는다(교수 2026-10-30). 시험 파일도 이 저장소 사본으로 링크한다.
- 슬라이드 폴더 전체 링크는 넣지 않는다. 슬라이드는 스케줄의 강의마다 링크한다(2026-10-22 사용자).
- 성적은 넣지 않는다. 팀원 이름과 학생 발표 슬라이드는 프로젝트 페이지에 넣는다(2026-10-22 교수 결정).
- Teams 의 팀원 이름은 그 학생의 공개 개인 사이트(없으면 LinkedIn, 그것도 없으면 그 학생이 올라 있는 연구실 구성원 페이지)로 링크한다. 어느 연구실·지도교수의 학생인지 알 수 있게 하려는 것이다(교수 2026-12-17). 링크는 `_data/student_sites.yml`(이름 → 주소)에서 가져오고, 이 파일은 로컬 학생 DB `My Files/2_lecture/_students/` 의 `sync.py` 가 만든다. 학번은 그 로컬 DB 에만 두고 이 저장소에 넣지 않는다. 링크는 링크 없는 이름과 똑같이 보이고 마우스를 올렸을 때만 드러난다. 링크된 이름을 색이나 밑줄로 구분하지 않는다(교수 2026-12-17). 손으로 고치지 않는다. 새 학기 팀원을 yml 에 옮긴 뒤 `sync.py` 를 돌리면 새 학생이 DB 에 들어간다.

## 팀 프로젝트: 시트 → 페이지

- 팀 프로젝트 제목은 저장소 `AGENTS.md`의 Title Case 규칙을 따른다. 학생 시트에서 제목을 옮길 때도 주요 단어·하이픈 단어의 첫 글자를 대문자로 맞추고, 중간 관사·짧은 전치사·등위접속사는 소문자로 둔다. 약어·고유명사와 한국어는 보존한다(2026-12-15 교수).

학생은 `project.sheet`(구글 시트, 링크 편집)에 팀·제목·발표 자료를 입력한다. 교수가 그 내용을 yml 의 `project.teams` 로 옮긴다. 시트 열 배치는 학기마다 다르니 옮길 때 팀원 수, 발표 순서를 하나씩 대조한다.

## 슬라이드와 발표 자료는 이 저장소에 둔다

강의 슬라이드(PDF·HTML)와 학생 발표 자료(PDF)는 Google Drive 링크 대신 이 저장소의 `teaching/<id>/` 아래 파일로 올리고 사이트 루트 기준 경로로 링크한다(2026-10-26 교수 결정). 방문자가 Drive 를 거치지 않고 사이트에서 바로 연다. Drive 에는 같은 파일을 백업으로 둔다.

- 강의: `teaching/<id>/slides/<n>_<slug>.{pdf,html}`. HTML 은 자산을 인라인한 단일 파일이라 그대로 열린다. HTML 은 줄 제목의 링크로 걸고, Materials 칸에는 PDF → Lab 만 둔다. 그래서 PDF 가 모든 줄에서 같은 자리에 선다(2026-10-30 교수, 2026-10-28 의 HTML·PDF·Lab 나란히 두기 대체). 시험 줄은 해설이 든 판 하나만 PDF 로 건다. Home 의 Past Exams 에는 지난 학기 시험만 넣고 그 학기 시험은 넣지 않는다(2026-10-30 교수)
- 학생 발표: `teaching/<id>/project/<회차>/<회차>_teamNN.pdf`(pptx 는 올리지 않는다)
- 파일 하나는 GitHub 한도(100 MB) 아래여야 한다. 지금 가장 큰 파일은 수 MB 다
- 새 파일이 생기면 Drive 와 이 저장소에 각각 복사한다. yml 에 Drive 링크를 넣었으면 `python3 tools/localize_slides.py` 가 받아서 링크를 바꾼다(사이트 전체 원칙, 저장소 `AGENTS.md`). 26F Data Engineering 은 강의 저장소의 `tools/publish-site.py` 가 Drive 배포본을 이 폴더로 복사하고 yml 링크를 점검한다 시트 링크는 지난 학기에도 유지한다.

## 초청 강의·학과 세미나

- `guest`와 `seminar`는 공통 노랑으로 표시한다. `project`·`exam`도 공통 노랑이다. 번호 없는 줄의 # 칸에는 종류 아이콘(`kind-icon.html`)을 두고, project·exam 아이콘만 강조색이다. guest·seminar 는 마이크 아이콘이 종류를 알리므로 연사 줄 앞에 종류 이름(Guest lecture 등)을 쓰지 않는다(2026-10-30 교수). guest·seminar 행은 모두 같은 양식(제목, 연사·소속, 오른쪽 장소·시간)이고, 소속은 Seminar 페이지처럼 `_data/institutions.yml` 에서 같은 이름을 찾아 공식 사이트로 링크한다(회색, 마우스를 올리면 강조색, 교수 2026-11-30). 새 소속을 쓰면 그 표에 한 줄 더한다. 이 행들은 PDF·Lab 을 달지 않는다. 템플릿도 이 행에서는 Materials 칸을 그리지 않는다(교수 2026-11-02). `outside`(수업 밖에서 하는 수업일)도 행은 공통 노랑이고 아이콘은 기본 톤이며, 제목은 휴강처럼 회색 보통 굵기다(교수 2026-11-02). `break`는 회색이다. 행 바탕색은 Part 셋과 공통 노랑, 회색만 쓴다. 장소·시간은 두 줄(장소, 시간)로 Reading 과 같은 오른쪽 선에 맞춘다. 세로로는 장소가 제목, 시간이 연사 줄과 같은 기준선에 선다(두 쪽 모두 24px 줄, 교수 2026-11-03). Reading 이 있든 없든 세 강의가 같은 선이다(교수 2026-11-03).
- 복습 회차(Review Session, Midterm Review)는 `kind: review`로 쓴다. 강 번호를 매기지 않고 공통 노랑으로 표시한다(교수 2026-10-30).
- 초청 행은 제목 아래에 연사·소속을 두고, 장소·시간은 오른쪽 끝에 두 줄로 둔다. 자료 링크가 없으면 빈 Materials 칸까지 활용한다. 제목이 없으면 연사 이름을 주 정보로 쓴다.
- 초청·세미나 행의 연사 이름에는 개인 사이트나 LinkedIn을 연결한다. 홍보 포스터가 있으면 `poster`에 사이트 안 PDF 경로를 넣고 발표 제목에서 연다(교수 2026-11-10). 장소와 소속에는 링크를 달지 않는다. 공학4동은 `Sci. Bldg. 4` 로 줄여 쓴다(AGENTS.md 콘텐츠 표기 규칙).
- 회차별 `time`·`location`을 선택적으로 받는다. 별도 시간은 KST로 쓰고 연사와 같은 줄에 시간·장소를 표시한다. 한쪽만 확인됐으면 그 값만 표시한다.
- 시간·장소는 POSTECH Outlook 캘린더와 공식 안내로 확인한다. 회차의 장소가 없다고 정규 강의실을 추정해 넣지 않는다.

## 교수·TA·장소와 시간

- 운영 정보는 [공통 규칙](README.md#공통-운영-정보)의 순서와 컴포넌트를 따른다.
- `instructor`는 기존 `name`, `url`을 유지한다. 선택 필드는 `photo`, `affiliation`이며 현재 교수와 이름이 같으면 Faculty 데이터의 사진을 사용한다.
- TA가 정해지면 `teaching_assistants` 배열에 `name`과 선택 필드 `email`, `url`, `photo`, `affiliation`을 추가한다. 현재 강의에는 TA를 기입하지 않는다.
- 장소는 `location: { building, rooms }`, 시간은 `meetings: { day, time }`으로 넣는다. 옛 `lectures` 문자열도 폴백으로 읽지만 새 데이터는 두 필드를 쓴다.
- TA를 추가하면 Instructor 다음, Location & time 이전에 자동으로 표시된다. 이메일은 ` [at] `로 가려 출력한다.

## 출석 안내와 시트 링크

- 모든 강의 Home 은 Course Outline 바로 아래에 Grading 절을 둔다(교수 2026-11-30). 배점이 아직 정해지지 않은 학기는 Schedule 의 평가 항목을 `weight: TBA` 로 두고, 교수가 정하기 전에는 지난 학기 배점을 복사하지 않는다(27S 는 교수가 2026 과 같은 배점으로 정함, 2026-11-30). 출석 안내(`grading_note`)는 배점과 무관하게 넣는다.
- 출석에 별도 점수가 없는 강의도 총 수업시간의 1/4을 초과해 결석하면 F라는 기준을 명확히 표시한다. 근거는 POSTECH 학사운영 지침(학부 `출석의무`, 대학원 `출석인정`)의 "총 수업시간의 3/4 이상을 출석하여야 성적을 인정"이다(2026-11-30 교수 확인, 그 전 1/3 은 오류). 실제 출석 배점은 각 강의의 `grading`을 따른다. 이미 만든 강의 슬라이드에 남은 1/3 문구는 다시 고치지 않고, 새로 만드는 자료부터 1/4 로 쓴다(2026-11-30 교수).
- Home의 평가 안내에 AI 도구 허용 여부를 덧붙이지 않는다.
- 스케줄 시트는 쓰지 않는다. 스케줄은 교수가 관리하므로 이 yml 이 정본이고, 학생 자료는 사이트와 PLMS 에만 올린다(2026-10-30 교수). 옛 스케줄 시트는 Drive 에 백업으로 남긴다. 학생이 직접 고치는 `project.sheet` 만 남기고, 링크는 Project 페이지 머리가 아니라 Teams 절 첫 줄에 둔다.
- 자료가 없어진 칸(학생이 원본을 지운 발표 자료 등)은 비우지 않는다. 다른 칸과 같은 링크 글자(강의 일정표 `PDF`, 프로젝트 표 `Slide`)를 두고 그 링크가 자기 페이지로 돌아오게 한다(교수 2026-10-30). yml 에 이유를 주석으로 남긴다.
- Project 페이지의 시트 안내(Teams 첫 줄, Team Building 문장)는 지난 학기도 지금 시점 안내 그대로 둔다. 학기별로 시제를 바꾸지 않는다(교수 2026-10-30).
- 시트는 원래 공개했던 해당 학기 링크를 사용하고, 자료의 정본·웹 페이지 관리 방식은 유지한다.

## Project 정보와 발표 칸

- 발표 슬라이드(`slides`)는 사이트 안 보관 파일을 가리킨다. 팀 프로젝트 `demo`는 원본 소스를 받았으면 그대로 내려받아 사이트에 보관하고 임베드한다. 원본 소스 없이 링크만 받은 경우에는 팀이 제출한 링크를 그대로 쓴다(2026-12-17 교수). `demo`가 있으면 날짜·발표 순서 아래에서 Slide와 Demo를 같은 줄에 나란히 표시한다(2026-12-15 교수). 발표 열은 가운데 정렬이고 Slide·Demo 묶음도 날짜 아래 가운데에 둔다. 그 줄의 Slide 만 다른 줄보다 왼쪽에 서지만, 칸마다 날짜와 링크가 한 축에 모이는 편이 낫다. 열 전체 왼쪽 정렬은 2026-12-17 에 적용했다가 비교 뒤 되돌렸다(교수 2026-12-17). 링크 글자는 자료 종류를 단수로 짧게 쓴다. 발표 칸에는 열 머리가 종류를 알려 주지 않으므로 형식 이름 `PDF` 대신 `Slide`이고, Publications 의 `slide` 와 같은 단수다(2026-12-17 교수: 글자 수를 미니멀하게). 원본 소스를 보관한 동적 서비스 중 사이트에서 실행할 수 없는 기능은 정적 보관본에 제한을 명시한다(2026-12-15 교수).

- Teams 정렬은 사이트 공통 `.filter-bar`·`.filter-btn`을 사용한다. Team number(기본값) · Proposal order · Final order처럼 각 라벨을 최대 두 단어로 쓰는 텍스트 버튼으로 두고, 선택 항목은 공통 강조색·밑줄로 표시한다. 브라우저 기본 select나 별도 상자 스타일을 쓰지 않는다(2026-12-15 교수). 정렬 버튼은 `Teams` 제목 줄 오른쪽 끝(`.project-teams-head`)에 두고, 시트 안내 상자 바로 아래에 표가 오게 한다. 안내와 표 사이에 정렬 줄을 끼우면 둘이 멀어진다(2026-12-15 교수).
- Teams는 Team number(기본값), Proposal presentation order, Final presentation order로 정렬한다. 발표순은 날짜 → 같은 날의 순서 → 팀 번호순이며 미정 값은 뒤에 둔다. JavaScript가 없어도 팀 번호순으로 표시한다(2026-12-15 교수). 정렬은 Teams 제목 줄 오른쪽의 `Sort by` 드롭다운 하나로 고른다(버튼 나열이 아님, 2026-12-15 교수). 메뉴는 회색 알약(데스크톱 36px, 폰 44px·16px 글자)이고 폭은 가장 긴 항목에 맞춰 고정해, 고를 때 `Sort by`와 메뉴가 움직이지 않는다. `Sort by`와 메뉴 사이는 12px 이다(2026-12-15 교수). 발표순으로 정렬해도 `#n`은 날짜와 같은 작은 크기로 두고 굵기만 올린다(2026-12-15 교수). 데스크톱 표 머리의 Team·Proposal·Final 을 눌러도 같은 정렬을 고르고, 메뉴 값이 따라 바뀐다(2026-12-15 교수). 발표순 항목은 그 과목의 `project.rounds` 회차마다 하나씩 만든다(회차가 Final 하나면 Final order만). 데스크톱 표의 마지막 회차 칸은 행 안쪽 여백(12px)까지 붙여 오른쪽 끝에 둔다. 강의 일정표의 64px 끝 여백을 쓰지 않는다(2026-12-15 교수). 발표순으로 정렬하면 발표일마다 강의 일정표 Part 머리 행과 같은 꼴의 날짜 머리(`Tue, Oct 20  8 teams`)를 넣는다. Slide·Demo 링크는 팀과 회차를 담은 `aria-label`을 붙이고, 정렬을 바꾸면 화면낭독기에 알린다(2026-12-15 디자인 검토). 폰에서 정렬한 회차 줄은 날짜를 숨기고 `#n` 바로 뒤에 Slide를 둔다. Slide 시작 위치는 같은 종류의 줄끼리 맞춘다(2026-12-15 교수).

- 반복적인 Overview 제목·장문 소개 대신 Timeline → Evaluation → Teams 순으로 표시한다. 과제 요구사항은 단계 설명·평가 기준에 보존한다. `project.intro: false`이면 반복 소개를 생략한다.
- 모든 수업의 팀 구성 마감은 첫 수업이 있는 주(월요일 시작)를 1주차로 센 3주차 일요일이다. 새 학기를 만들 때 첫 수업 날짜로 계산해 `project.team_formation.deadline`에 넣는다. 별도 마감 시각은 정하지 않는다.
- Timeline은 팀 구성과 두 프로젝트 단계의 세 블록을 왼쪽부터 배치한다. 날짜·단계·핵심 할 일만 표시하고 주차 기준·배점은 반복하지 않는다. 모바일에서는 순서대로 세로로 접는다.
- Teams의 발표 열 제목과 날짜·순서·Slides 링크는 가운데 정렬한다. PC에서는 발표 열 최소 폭과 좌우 여백으로 Proposal·Final을 구분한다.
- `project.team_formation`에 마감 날짜·기준·시트 입력 안내를 둔다. 인원 제한은 `project.team_size`의 Up to 5처럼 짧게 쓰고 핵심 사실만 굵게 한다.
- 발표 칸은 날짜·순서를 윗줄, Slides를 아랫줄에 둔다. 아직 배정하지 않은 회차는 `rounds[].date_placeholder`로 Date TBD만 표시한다. 순서는 확정된 값이 있을 때만 표시한다. 실제 값이 있으면 실제 값을 우선한다.
- 26F Final의 팀별 날짜·순서는 미정이다. 전체 발표 예정일 Dec 15 & 17과 구분한다.
- 외부 시트 링크는 [공통 규칙](README.md#외부-시트-링크)을 따른다.

- Evaluation은 가로 한 줄의 기준을 평가 주체별로 묶는다. Problem·Method·Results는 교수와 다른 팀, Teamwork는 팀 내 동료가 평가한다. `project.evaluation`은 묶음 라벨, `criteria[].individual`은 개인 평가 기준을 정한다. 별도 점수 합산 도식이나 배점을 반복하지 않는다. 모바일은 한 열이다.
- 26F Data Engineering 평가 기준은 Problem·Method·Results·Teamwork 네 가지다(2026-10-28 교수 변경). 지난 학기의 기준은 별도로 유지한다.
- Timeline은 날짜·번호·연결선·화살표로 흐름을 보여 준다. 팀 구성은 등록할 일을 먼저, 인원 제한을 다음에 표시한다.
- 26F Proposal은 문제·방법·데이터 선택 근거, 수집·전처리·DB 접근, 기초 분석까지 기대한다. 상세 구현·DevOps는 요구하지 않고 데모는 선택이다(2026-10-14 교수 메일). Proposal·Final 모두 Q&A 포함 10분이다(2026-10-28 교수 확인). Timeline 에는 단계마다 한 줄 설명(`steps[].text`)과 발표 시간(`presentation`)만 둔다. 할 일 목록(`deliverables`)과 범위 메모(`scope_note`)는 쓰지 않는다(교수 2026-10-30: 25F 처럼 깔끔하게).

## Highlights

- Project 페이지 맨 아래 `Highlights` 는 프로젝트로 낸 성과(수상, 리더보드 등)를 카드로 보인다(교수 2026-10-30). 카드마다 사진과 영문 설명을 둔다. 링크는 공식 언론사 기사가 있을 때만 그 원 기사로 건다(학과 홈페이지 소식, SNS 글은 걸지 않는다). 기사가 한글이어도 나머지는 영어로 쓴다.
- 개인을 강조하지 않는다. 팀원 이름 대신 `Team 2 won ...` 처럼 팀 번호로 쓴다.
- 모든 강의(Data Engineering, Programming for AX 등)의 Project Highlights 는 같은 양식이다. 한 과목만 바꾸지 않고, 바꿀 때는 모든 과목의 카드를 같은 turn 에 함께 맞춘다(교수 2026-12-07). 사진은 데스크톱에서 카드 폭의 32% 이내·최대 352px로 표시한다. 모바일은 최대 256px 사진을 카드 가운데 정렬하고, 아래에 제목·상 이름·설명을 두어 읽을 수 있는 크기를 확보한다. 작은 썸네일 옆에 긴 제목을 좁게 끼우지 않는다. 이 디자인을 확정 양식으로 유지한다. 앞으로 추가하는 Highlights도 데이터만 등록하고 기존 공통 템플릿·CSS·역할 토큰을 사용하며, 학기별 별도 디자인을 만들지 않는다(2026-12-15 교수 확정).
- `title` 은 `순위, 대회명` 이다(`1st Place, Retail Data Festa`). 기사 링크는 제목 전체에 건다. 대상·장관상 같은 이름 대신 `1st Place`, `5th Place` 처럼 쓰고, 대회의 연도·회차(`4th` 가 순위로 읽힌다)와 참가 규모(1,099명 중)는 넣지 않는다. `when`(아래 작은 회색 글씨)은 상 이름이고(`Minister's Award`) 제목 괄호에 넣지 않는다. 무엇을 만들었는지는 `text` 에만 쓴다. `text` 는 첫 문장(또는 문제를 짚는 한 문장 뒤)에서 팀이 수업 프로젝트를 무엇으로 키웠는지 구체적으로(`Team 2 grew their course project, ..., into ...`), 둘째 문장은 결과와 규모(부문, 참가 팀 수, 주최)다. 제목에 있는 순위는 본문에서 되풀이하지 않고 부문·참가 규모·주최만 둔다(교수 2026-12-07). 길이를 억지로 맞추지 않고, 사실 범위 안에서 가장 매력적으로 쓴다(교수 2026-12-07). 이 구조(제목 `순위, 대회명` / 회색 상 이름 / 두 문장 본문)는 2026-12-07 교수가 확정했다. 상이 아닌 리더보드 순위는 `Rank 1, 대회명` 으로 쓰고 `when` 에 그 성격(`Private leaderboard, late submission`)을 적는다(교수 2026-12-07).
- 사진은 기사에 나온 학생들의 시상 사진이 가장 좋다. 없으면 팀 발표 자료의 핵심 그림만 잘라 넣고, 기사가 나오면 `url` 과 함께 바꾼다(교수 2026-12-07).
- 여러 개면 팀 번호순이 아니라 임팩트순으로 둔다. 순위가 높은 것이 위다(교수 2026-12-07). 임팩트는 순위만이 아니라 대회 규모와 상의 격으로 본다. 26F 에서 한 기관 아이디어톤 1등(팀 4)을 전국 대회 5등(팀 1) 아래에 두었다(교수 2026-12-17).
- 수업 전에 받은 상처럼 수업 프로젝트에서 나온 성과가 아니면, 프로젝트가 상을 낳은 것으로 읽히지 않게 `text` 에서 순서를 밝힌다(`Before this course, Team 4 took first place ... In the course they built ...`). 이때는 위 `grew their course project into` 꼴을 쓰지 않는다(교수 2026-12-17).
- 데이터는 `project.highlights[]` 의 `title`, `when`, `photo`, `photo_alt`, `url`, `text`. 사진은 `teaching/<id>/project/highlights/` 에 둔다.
