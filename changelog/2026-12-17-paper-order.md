# 2026-12-17 논문 순서 통일

작성자: Sangwoo Mo(sangwoomo) | 대상: `_data/focus.yml`, `_data/members.yml`, `_data/news.yml`, `_data/research.yml`, `_themes/wide/includes/sections/focus.html` | 도구: Claude Code

- 요청: 논문 순서를 impact(논문상 → oral → spotlight·highlight → 일반 → 별도 트랙) → 랩 주도(교수 1저자·교신) → 1저자 성 순으로 바꾸고, 논문이 여럿 나오는 모든 자리를 이 순서에 맞춘다. 정방향/역순은 자리 성격으로 정한다(교수).
- 규칙 정본: `../AGENTS.md` 「논문 순서」(자리별 방향 표).
- 바꾼 데이터
  - `_data/focus.yml`: 대표 논문 데이터를 publications.yml 순서로(정방향). 화면은 `focus.html` 이 `reversed` 로 뒤집어 연구 흐름이 보이게 한다(교수: accept 논문이 위, arXiv 가 아래). 화면 순서 Agentic: Distractors(EMNLP'26) → Why Where How → Loud and Clear. Physical: Bring My Cup(ICML'26) → INDI(ICLR'27) → Rethinking Active Perception. Manufacturing: Instruct2Alert → PRISM.
  - `_data/members.yml` Other Mentees: Woomin Song(TMLR'25, ICLR'24), Hyunwoo Kang(CVPRW'22, NeurIPS'21)을 최신이 앞으로.
  - `news.yml`, `research.yml`, `focus.yml`, `members.yml` 머리 주석에 방향 규칙 한 줄.
- News 문구(교수): ICLR'27 소식의 `VLA models` → `VLA learning`, `representation convergence` → `PRH analysis`(너무 모호하고 PRH 가 안 보인다는 지적. 중간안 `intent distillation for VLAs`, `the Platonic representation hypothesis` 는 교수가 위 표현으로 바꿈. INDI 의 `intent-aware VLAs`, `VLA supervision` 도 너무 좁거나 낯설어 기각, `VLA learning` 유지). NeurIPS'26 소식의 `VLM learning` → `VLM adaptation`(learning 은 너무 일반적).
- 그대로인 것: publications.yml(새 규칙으로도 순서가 같음), Research 칩(역순 유지, 2026-10-26 결정), 개인 사이트, CV.
- 기각: 저자 역할 없이 impact → 성 순만 쓰는 안(NeurIPS 2023 S-CLIP, NeurIPS 2026 TARA 가 아래로 감). Home 대표 논문을 정방향(preprint 가 위)으로 보이는 안(교수가 흐름이 보이는 역순으로 바꿈).
- 검사: `tools/paper_sync_check.py`(순서 검사 추가) "세 결과물 일치: 논문 38편", Jekyll 빌드.
- 고침: 처음 넣은 `limit: 3 reversed` 는 Liquid 가 무시해 배포본이 뒤집히지 않았다. `reversed limit: 3` 으로 바꿨다(배포본에서 확인).
