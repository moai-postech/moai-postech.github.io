# 2026-12-03 Publications 공식 venue 링크 채움

작성자: Sangwoo Mo(sangwoomo) | 대상: `_data/publications.yml`, `AGENTS.md` | 도구: Claude Code

> **한줄 결론: venue 가 있는데 공식 링크(`official`, 제목 링크)가 비어 있던 5편 중 4편을 채웠다. WACV 2027 은 공식 페이지가 아직 없어 비워 둔다.**

POSTECH 요구사항: 영향 없음

## 요청
교수: Publications 에서 venue 링크가 빠진 것을 다 채워라. 워크숍은 처음에 publication 페이지로 하라고 했다가 같은 날 워크숍 홈페이지로 바꿈.

## 반영 내역
- EMNLP 2026 (oral) Distractors → `https://aclanthology.org/2026.emnlp-main.1114/` (ACL Anthology EMNLP 2026 목록에서 제목·저자 확인)
- CVPRW 2022 OAMixer → T4V @ CVPR 2022 홈페이지 `https://sites.google.com/view/t4v-cvpr22` (워크숍 당시 제목 ReMixer, 저자 일치 확인)
- ICMLW 2021 Logic-guided Generation → ICML 2021 SSL for Reasoning and Perception 워크숍 홈페이지 `https://icml21ssl.github.io/` (Accepted Papers 목록에서 확인)
- CVPRW 2020 FreezeD → CVPR 2020 AI for Content Creation 워크숍 페이지 `https://visual.cs.brown.edu/workshops/aicc2020` (accepted works 가 이 페이지에 있음, 목록에서 확인)
- 규칙: `publications.yml` 머리 주석과 `AGENTS.md` 에 "워크숍은 그 워크숍의 홈페이지" 추가.

- 추가(같은 날 교수): 공식 venue 링크는 Publications 와 CV 논문 목록에만 쓰고 나머지는 arXiv 로 통일. Publications 밖에서 공식 링크가 걸린 곳은 Other Mentees Woomin Song 의 ICLR'24(OpenReview) 하나라 arXiv `2404.10308` 로 바꿈(`_data/members.yml`). Research 의 EIT-NN·EIT-NN2(IROS'19, T-RO'21)는 arXiv 가 없어 IEEE Xplore 그대로. News 의 학회 이름 링크(WACV'27 등)는 논문이 아니라 학회 사이트라 그대로. 규칙은 `AGENTS.md` 의 publications.yml 항목.

## 기각한 안과 이유
- 워크숍을 accepted papers 페이지로 링크(처음 반영본): 교수가 같은 날 워크숍 홈페이지로 바꾸라고 함.
- 워크숍 논문을 arXiv 나 학회 본 행사 페이지로 링크: 교수가 워크숍 페이지를 지정했다.

## 남은 것
- WACV 2027 (application) Instruct2Alert: CVF open access(`openaccess.thecvf.com/WACV2027`)가 아직 없다(404). 학회 뒤 공개되면 채운다. `TODO.md` 에 올림.
