# 2026-12-02 AI 스터디 Fall 2026 에 A5 Robot-Use Agent 추가

작성자: Sangwoo Mo(sangwoomo) | 대상: 스터디 시트 `schedule!A33:G33`, `_data/ai_study.yml`(다음 동기화) | 도구: Claude Code

> **한줄 결론: Physical AI 선택 주제 A5 Robot-Use Agent 를 더했다. 논문은 Code as Policies 와 Isola 에세이, Demo 는 Robocurve 의 GPT-6 Astra 평가 페이지.**

POSTECH 요구사항: 영향 없음

## 요청
교수: Physical AI 스케줄 A5 에 robot-use agent 를 넣고 싶다. 최신 Astra 가 로봇을 쓰는 것을 보여 주고 싶다.

## 반영 내역
- 시트 `schedule` 탭 A4 아래(33행)에 행을 끼워 넣음(서식은 윗줄 상속). 값: `A5 | - | robot-use agent (optional) | Code as Policies, Robot-Use Agents | GPT-6 Astra | LLM as policy, code generation, tool use | -`.
- 링크는 모두 외부 주소라 하이퍼링크(칩 아님): Code as Policies `arxiv.org/abs/2209.07753`, Robot-Use Agents `web.mit.edu/phillipi/www/writing/robot-use-agents.html`(Phillip Isola 에세이, 2026-09-07), GPT-6 Astra `openai.robocurve.org/gpt-6-astra/`(Robocurve 평가, 2026-09-04).
- `tools/ai_study_sync.py` 의 `parse` 로 시트를 읽어 A5 가 위 값과 링크로 나오는 것을 확인. `_data/ai_study.yml` 은 손대지 않고 다음 동기화(site-weekly)에 맡김.

## 기각한 안과 이유
- Gemini Robotics 1.5: 교수가 Astra 를 보여 주고 싶다고 함.
- An Unexpected Robot Policy(arXiv 2609.24170, Astra 를 RoboDojo policy 로 평가): 교수가 마음에 안 든다고 함.
- ENPIRE(arXiv 2606.19980): agent 가 로봇을 직접 쓰기보다 policy 학습을 자동화하는 논문이라 주제와 어긋나고, 교수가 빼도 된다고 함.
- Robocurve 페이지를 논문 칸에: OpenAI 가 아닌 제3자 평가(주소의 `openai` 는 하위 도메인일 뿐)이고 과제당 20회, 모델별 다른 rig, 사람 채점이라 Demo 칸에 둠.

## 남은 것
- 없음.
