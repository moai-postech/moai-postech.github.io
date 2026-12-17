# 2026-12-17 node_modules·vendor 를 iCloud 밖으로
작성자: Sangwoo Mo(sangwoomo) | 대상: `tools/setup.sh`, `.gitignore`, `AGENTS.md` | 도구: Claude Code

> **한줄 결론: 저장소 안의 `vendor/`·`.bundle/`(안 쓰는 옛 gem)을 치우고, 검사용 playwright 는 `~/.cache/moai-site/node` 에 두고 `node_modules` 는 그곳 링크로 바꿨다.**

교수: "node_modules 랑 vendor 도 iCloud 밖으로 옮겨 -> 그게 맞아? 검토하고 해줘". 오늘 iCloud 저장 공간 최적화가 `.git` 객체, `vendor/bundle` 8,892개, `node_modules` 를 비워 git 과 빌드가 멈춘 뒤다.

## 검토
- `vendor/bundle`(124MB, Ruby 3.3·4.0 gem)과 `.bundle/config` 는 옛 설정의 잔재였다. 빌드는 `tools/site_env.sh` 의 `BUNDLE_PATH`·`BUNDLE_APP_CONFIG` 로 `~/.cache/moai-site` 를 쓴다. 옮길 것이 아니라 치울 것이라 `~/_delete/261217/` 로 옮겼다.
- `node_modules`(playwright 1.48.2, 11MB)는 로컬 검사 스크립트가 쓴다. 전역 `rules/environments.md`(venv·node_modules 는 iCloud 에 두지 않는다)대로 실체를 캐시로 옮기고 링크만 둔다(paper-stella `.venv` 와 같은 방식).

## 반영
- `tools/setup.sh`: playwright 를 CI 와 같은 버전으로 `~/.cache/moai-site/node` 에 설치하고, 저장소 `node_modules` 를 그곳 링크로 만든다(실제 폴더가 있으면 `~/_delete/` 로 옮김). Chromium 은 `playwright install` 이 이 맥의 node 에서 압축 풀기 단계마다 멈춰, 같은 주소에서 받아 `ditto` 로 풀고 `INSTALLATION_COMPLETE` 를 남긴다.
- `.gitignore`: `node_modules/` → `node_modules`(링크도 무시되게).
- `AGENTS.md` 로컬 확인 단계: setup 이 하는 일과 "저장소 안에 `vendor/`·`.bundle/`·실제 `node_modules` 를 만들지 않는다".

## 기각한 안과 이유
- `node_modules.nosync`: iCloud 가 그 이름을 동기화하지 않아 링크만 퍼진다(전역 규칙).
- 검사 스크립트가 시스템 Chrome 을 쓰게 고치기: CI 와 브라우저가 달라져 결과가 갈릴 수 있다.

## 검사
- 읽은 규칙: 저장소 `AGENTS.md`, 전역 `rules/environments.md`. `sh tools/setup.sh` 두 번째 실행이 바로 끝남, `node tools/check_postech.js` 통과(번들 Chromium).
- POSTECH 요구사항: 영향 없음.
