# 사이트용 파이썬 환경 다시 만듦

- 날짜: 2026-12-22
- 작성자: Sangwoo Mo(sangwoomo)
- 대상: `tools/setup.sh`, 이 맥의 `~/.cache/moai-site/py`, 시스템 python3 사용자 패키지

## 무엇이 깨졌나

- 2026-12-21 19:53 Homebrew 가 `python3` 를 3.15.2 로 올렸다. 사이트용 venv 는 python@3.9 를 가리켰는데 그 실행 파일이 없어져 링크가 깨졌고, 시스템 python3(3.15)에는 pyyaml·pymupdf 가 없었다.
- 그래서 같은 날 push 때 논문 대조 검사(`../tools/paper_sync_check.py`)가 `No module named 'yaml'` 로 돌지 못했다. push 자체는 통과했다.

## 고친 것

- 깨진 venv 를 `~/_delete/261222/` 로 옮기고 `tools/setup.sh` 로 다시 만들었다(python 3.15).
- 이 Intel 맥에는 python 3.15 용 pymupdf 최신 휠이 없어 소스 빌드가 실패했다. `--only-binary=:all:` 로 휠이 있는 1.28.2 를 받게 했다.
- 시스템 python3 설치 줄에 pyyaml 을 더했다. Homebrew 파이썬이 PEP 668 로 `pip install --user` 를 막아 `--break-system-packages` 를 붙였다(사용자 영역에만 설치, Homebrew 쪽 파일은 그대로).
- venv 가 있어도 import 가 안 되면 `~/_delete/` 로 옮기고 다시 만들도록 setup.sh 를 고쳤다.

## 확인

- `sh tools/setup.sh` → 준비됨. `python3 ../tools/paper_sync_check.py` → 세 결과물 일치 38편. `compress_pdf.py --check`, `check_changelog.py` 정상.
