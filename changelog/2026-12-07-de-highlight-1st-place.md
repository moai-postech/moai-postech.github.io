# 2026-12-07 Data Engineering Highlights 를 순위 제목으로, 26F 팀 8 대상 추가
작성자: Sangwoo Mo(sangwoomo) | 대상: `_data/courses/25f-data-engineering.yml`, `_data/courses/26f-data-engineering.yml`, `teaching/26f-data-engineering/project/highlights/`, `_themes/wide/includes/course/COURSE.md` | 도구: Claude Code

> **한줄 결론: Highlights 제목을 순위(1st/5th Place)로, 둘째 줄을 상 이름으로 통일하고, 26F 팀 8의 데이터+AI 혁신 챌린지 대상(부총리상)을 맨 위에 넣었다.**

## 요청
- 교수: 장관상처럼 적은 것은 `1st` 로 바꾸는 게 직관적이다. 1st place 를 메인, 부총리상은 괄호처럼 곁에. 5등도 5등을 메인으로, 누가 줬는지는 서브로.
- 교수: 오늘 온 메일의 올해 1등도 추가하고 위로 올린다. 여러 개면 팀 번호순이 아니라 임팩트순.

## 반영
- 25F: `Grand Prize, 4th Retail Data Festa` → `1st Place, 4th Retail Data Festa`, when `Minister's Award` 유지.
- 26F: 팀 8 카드 추가(title `1st Place, 2026 Data+AI Innovation Challenge`, when `Deputy Prime Minister's Award`). 팀 1 카드는 `5th Place, 2026 DATA·AI Analysis Competition` / `Korea Coast Guard Commissioner's Award` 로 되돌리고 팀 8 아래로.
- 근거: 박규진 메일(2026-12-07, 8팀 박규진·박준희·엄희선·이승아·이신영, 본선 결과 대상(부총리상)). 첨부 수상작 안내 그림에서 부문(데이터레시피 제안 부문)과 작품명 RecallLink 확인. 팀원 5명과 제목이 yml 팀 8과 같다. 원본은 `2_lecture/26F_IMEN891K_DataEngineering/메일/261207_박규진_데이터AI챌린지/`.
- 사진: 시상 사진이 없어 팀 8 Proposal 21쪽(모니터링 대시보드 목업)을 1600x900 jpg 로 구웠다(팀 1과 같은 방식).
- 규칙: COURSE.md Highlights 절과 두 yml 주석에 "title 은 순위, when 은 상 이름", "임팩트순" 을 적었다.

## 기각한 안과 이유
- 2026-12-04 의 "상 이름을 제목에"(`Commissioner's Award, ...`): 교수가 순위를 메인으로 바꿈.
- 팀 번호순 배치: 교수가 임팩트순(높은 순위 위)으로 바꿈.
- 수상작 안내 그림을 사진으로 쓰기: 다른 수상팀 이름이 함께 있어 쓰지 않음.

## 남은 것
- 시상식(기말 발표 뒤) 사진이나 기사가 나오면 팀 8 `photo`·`url` 을 바꾼다. 부총리상의 부처(영문명)는 확인하지 못해 `Deputy Prime Minister's Award` 로 썼다.

## 후속: 1등 상 이름을 제목 괄호로
- 교수: 부총리상도 제목 괄호 안에.
- 26F 팀 8 `1st Place (Deputy Prime Minister's Award), 2026 Data+AI Innovation Challenge`, 25F 팀 2 `1st Place (Minister's Award), 4th Retail Data Festa`. 둘째 줄과 겹치지 않게 두 카드의 `when` 을 뺐다. 25F 는 같은 1등 카드라 함께 맞췄다.
- 5th Place 카드는 순위 제목, 둘째 줄 상 이름 그대로.
- COURSE.md 와 두 yml 주석의 규칙을 같은 내용으로 고쳤다.

## 후속: 문구·대표사진 검토
- 교수: 내용과 대표사진이 지금 최선인지 검토. 일단 이대로 두고 공식 기사가 나오면 링크를 걸고 사진을 바꾼다.
- 사진: 카드에서 사진이 폭의 2/5 라 슬라이드 통째로는 제목·쪽번호만 보이고 그림이 작았다. 팀 8은 Proposal 21쪽의 대시보드 목업만, 팀 1은 최종 자료 17쪽의 결빙 위험 지도 화면만 잘라 1600x900 흰 바탕에 다시 구웠다(팀 1 라디오 앱 화면은 뺐다). alt 도 맞췄다.
- 문구: 팀 8 설명의 `grand prize` 를 제목과 같은 `first place` 로, 대회 용어 `data recipe` 를 `proposal` 로 바꿨다. 25F 문장 꼴과 맞춘 것이다.
- 25F 카드는 시상 사진과 기사 링크가 있어 그대로 둔다.

## 후속: 괄호 롤백, 회차·연도 제거
- 교수: `4th Retail Data Festa` 는 4등으로 읽혀 `1st Place` 대신 엉뚱한 것이 강조된다. 회차는 중요하지 않다. 상 이름은 괄호보다 예전처럼 아래 작은 회색 글씨가 낫다.
- 세 카드 모두 `순위, 대회명` / `when: 상 이름` 꼴로 되돌렸다. 회차(`4th`)와 함께 연도(`2026`)도 뺐다. 과목 페이지가 이미 학기별이라 연도는 정보가 없고, 세 카드 꼴을 맞추려는 것이다.
- 사진은 나중에 기사에 나온 학생 시상 사진으로 바꾸는 것이 최선이라는 교수 판단을 COURSE.md 에 적었다.
- 기각: 1등 상 이름을 제목 괄호에(이 회차 앞 단계, 교수가 되돌림).

## 후속: 26S 카드 꼴로 맞춤
- 교수: 26S(AX) 강의 Project 의 Highlights 가 예쁘다.
- 26S 카드는 제목이 "무엇으로 몇 등"(`Rank 1 on Kaggle with an Autonomous Research Agent`), 회색 줄이 대회명이다. 같은 꼴로 세 카드를 바꿨다.
  - 25F `1st Place with a Generative AI Food Safety Service` / `Retail Data Festa · Minister's Award`
  - 26F 팀 8 `1st Place with an AI Monitor for Recalled Products Sold Online` / `Data+AI Innovation Challenge · Deputy Prime Minister's Award`
  - 26F 팀 1 `5th of 1,099 with a Highway Icing Risk Map` / `DATA·AI Analysis Competition · Korea Coast Guard Commissioner's Award`
- 대회명이 제목에서 빠져 회차가 순위처럼 읽히는 문제도 함께 사라진다.

## 후속: 과목 간 통일 규칙
- 교수: Data Engineering 과 AX 의 Project Highlights 양식은 일치해야 하고, 하나만 바꾸지 말고 바꿀 거면 통일감 있게. COURSE.md Highlights 절에 적었다.

## 후속: 참가 규모는 본문에만
- 교수: `5th of 1,099 ...` 는 다른 카드와 통일감이 없고 참가자 수를 제목에 넣으니 어색하다. → `5th Place with a Highway Icing Risk Map`. 1,099명은 설명 문장에 이미 있다. COURSE.md 에 "참가 규모는 제목에 넣지 않는다"를 적었다.

## 후속: `순위, 대회명` / 상 이름 / 본문 구조로 확정, 26S 도 함께
- 교수: `1st Place, 대회명` 이 낫다. 무엇을 만들었는지는 본문으로 충분하다. 구조는 `[1st Place, Retail Data Festa](기사)` / 작은 회색 `Minister's Award` / 본문. 링크는 제목 전체에.
- 25F `1st Place, Retail Data Festa` / `Minister's Award`, 26F `1st Place, Data+AI Innovation Challenge` / `Deputy Prime Minister's Award`, `5th Place, DATA·AI Analysis Competition` / `Korea Coast Guard Commissioner's Award`.
- 과목 통일 규칙에 따라 26S 도 바꿨다: `Rank 1, Kaggle VSB Power Line Fault Detection` / `Private leaderboard, late submission`. 상이 아니고 마감 뒤 제출이라 `1st Place` 로 쓰지 않았다.
- 템플릿은 이미 링크를 제목 전체에 걸어 바꿀 것 없음.
- 기각: 순위 + 무엇으로(`1st Place with ...`, 앞 단계). 교수가 대회명 쪽을 택함.

## 후속: 본문(text) 통일
- 교수: 본문을 통일감 있고 매력적으로.
- 네 카드 모두 두 문장으로 맞췄다. 첫 문장은 "팀이 수업 프로젝트를 무엇으로 키웠는지"(`grew their course project ... into ...`), 둘째 문장은 결과와 규모(부문, 참가 수, 주최). 사실은 기존 문장과 근거 메일·자료에 있는 것만 썼다(225팀, 1,099명, KISTI, 100 m, 0.6537→0.7202, 48시간, 1,446팀). 8팀은 참가 규모를 확인하지 못해 부문만 적었다.
- 26S 는 "six phases of trials" 를 빼 문장을 줄였다(단계 수는 그림이 보여 준다).
- COURSE.md 에 두 문장 꼴을 적었다.

## 후속: 본문 길이 맞춤, 구조 확정
- 교수: 구조는 이대로 고정. 26F 팀 1 본문만 길어 다른 카드와 길이를 맞춘다.
- 26F 팀 1 236자 → 약 200자, 26S 221자 → 약 205자로 줄여 네 카드를 약 200자로 맞췄다(뜻은 그대로, 100 m·1,099명·KISTI 유지).

## 후속: 길이 대신 매력
- 교수: 길어서 나쁠 건 없다. 모든 카드를 가장 매력적인 방향으로.
- 길이 맞춤 규칙을 빼고 "사실 범위 안에서 가장 매력적으로"로 바꿨다.
- 25F `It beat 224 other teams`(225팀), 26F 팀 8은 팀 자료의 문제 제기(해외 리콜 제품이 국내 온라인에 유통)를 첫 문장으로 두고 안전 기관용이라는 쓰임을 넣었다(Proposal 제목 "for Korean Product Safety Agencies"). 팀 1은 "even on stretches with no road sensor" 를 살렸다. 26S 는 "runs its own experiments", "In just 48 hours", 늦은 제출이라 순위를 "ranks 1st ... (late submission)" 으로.
- 근거 밖의 수식(시장 규모, 사용자 수 등)은 넣지 않았다.

## 마무리
- 교수: 이대로 마무리. index 요약 줄을 최종 상태(세 과목 공통 구조)로 고쳤다.

## 후속: 본문에서 순위 반복 제거
- 교수: 제목에 있는 순위(placed 5th 등)를 본문에 또 쓰면 별로다. 네 카드 둘째 문장에서 순위를 빼고 부문·참가 규모·주최만 남겼다(`It competed in ...`). COURSE.md 에 적었다.
