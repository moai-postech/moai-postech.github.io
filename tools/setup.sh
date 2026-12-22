#!/bin/sh
# 이 맥에서 처음 작업할 때 한 번 돌린다. 여러 번 돌려도 된다(이미 되어 있으면 몇 초 만에 끝난다).
# 1) Ruby 와 gem 을 iCloud 밖(~/.rubies, ~/.cache/moai-site)에 설치한다. sudo 와 Homebrew 는 필요 없다.
# 2) 검사 스크립트용 playwright 를 iCloud 밖(~/.cache/moai-site/node)에 설치하고 저장소의 node_modules 를 그곳으로 링크한다.
# 3) push 전 검사 훅(.githooks/pre-push)을 켠다. 훅은 push 할 커밋을 빌드하고 changelog 를 검사해, 실패하면 push 를 멈춘다.
# AGENTS.md "검사와 배포".
set -eu
root=$(git rev-parse --show-toplevel)
cd "$root"
. tools/site_env.sh

if [ ! -x "$MOAI_RUBY_DIR/bin/ruby" ]; then
  case "$(uname -s)-$(uname -m)" in
    Darwin-arm64) bottle="portable-ruby-$MOAI_RUBY_VERSION.arm64_big_sur.bottle.tar.gz" ;;
    *) echo "이 기기($(uname -s)-$(uname -m))는 자동 설치를 지원하지 않는다. Ruby 3 이상을 직접 설치한 뒤 tools/site_env.sh 의 MOAI_RUBY_DIR 을 고친다." >&2; exit 1 ;;
  esac
  tmp=$(mktemp -d)
  echo "Ruby $MOAI_RUBY_VERSION 받는 중"
  curl -fsSL -o "$tmp/$bottle" "https://github.com/Homebrew/homebrew-portable-ruby/releases/download/$MOAI_RUBY_VERSION/$bottle"
  echo "$MOAI_RUBY_SHA256  $tmp/$bottle" | shasum -a 256 -c - >/dev/null
  mkdir -p "$HOME/.rubies"
  tar -xzf "$tmp/$bottle" -C "$HOME/.rubies"
  rm -rf "$tmp"
fi

bundler=$(awk '/^BUNDLED WITH/{getline; print $1}' Gemfile.lock)
gem list -i bundler -v "$bundler" >/dev/null 2>&1 || gem install -N "bundler:$bundler" >/dev/null
bundle check >/dev/null 2>&1 || { echo "gem 설치 중(처음 한 번, 1분 남짓)"; bundle install --quiet; }

# --only-binary: 새 파이썬에 맞는 휠이 없으면 소스 빌드(실패) 대신 휠이 있는 옛 판을 받는다. 이 Intel 맥은 python 3.15 용
# pymupdf 최신 휠이 없어 빌드가 깨졌다(2026-12-22). venv 는 깨진 링크로 남을 수 있어 import 가 안 되면 지우고 다시 만든다.
"$MOAI_PY" -c "import fitz, PIL" 2>/dev/null || {
  echo "PDF 압축 도구(pymupdf) 설치 중"
  if [ -e "$MOAI_CACHE/py" ]; then mkdir -p "$HOME/_delete/$(date +%y%m%d)"; mv "$MOAI_CACHE/py" "$HOME/_delete/$(date +%y%m%d)/moai-site-py-$$"; fi
  python3 -m venv "$MOAI_CACHE/py" && "$MOAI_CACHE/py/bin/pip" install -q --only-binary=:all: pymupdf pillow pypdf
}
# 시트 동기화(tools/ai_study_sync.py, seminar_sync.py)는 머리말대로 시스템 python3 로 돈다. 거기에도 같은 패키지를 넣어야
# 회차 PDF 를 합칠 때 압축이 빠지지 않는다(2026-11-21: 없어서 지난 학기 PDF 4개가 동기화마다 압축이 풀린 채 다시 만들어졌다). CI 는 워크플로가 따로 설치한다.
# pyyaml 은 push 전 훅이 부르는 논문 대조 검사(../tools/paper_sync_check.py)용이다. Homebrew 파이썬은 PEP 668 로 막혀 있어
# 사용자 영역(--user)에만 넣도록 --break-system-packages 를 준다(Homebrew 쪽 파일은 건드리지 않는다, 2026-12-22).
python3 -c "import fitz, PIL, pypdf, yaml" 2>/dev/null || {
  echo "시스템 python3 에 pymupdf·pillow·pypdf·pyyaml 설치 중"
  python3 -m pip install --user --break-system-packages -q --no-warn-script-location --only-binary=:all: pymupdf pillow pypdf pyyaml
}

# 검사 스크립트(tools/check_*.js)의 playwright. CI(format.yml)와 같은 버전이다. node_modules 는 iCloud 에 두지 않는다(전역 rules/environments.md):
# 실체는 이 맥의 캐시에 두고 저장소에는 링크만 둔다. 링크가 다른 맥에서 비어 보이면 이 스크립트를 다시 돌린다(2026-12-17)
PLAYWRIGHT_VERSION=1.48.2
if command -v npm >/dev/null 2>&1; then
  node_dir="$MOAI_CACHE/node"
  [ "$(cat "$node_dir/node_modules/playwright/package.json" 2>/dev/null | sed -n 's/.*"version": "\(.*\)".*/\1/p')" = "$PLAYWRIGHT_VERSION" ] || {
    echo "playwright $PLAYWRIGHT_VERSION 설치 중"
    mkdir -p "$node_dir" && npm install --prefix "$node_dir" --no-save --no-package-lock --silent "playwright@$PLAYWRIGHT_VERSION"
  }
  # Chromium 은 playwright install 대신 직접 받아 ditto 로 푼다. 이 맥의 node 에서 playwright install 이 압축 풀기에서 멈췄다(2026-12-17)
  rev=$(sed -n '/"name": "chromium"/,/}/s/.*"revision": "\([0-9]*\)".*/\1/p' "$node_dir/node_modules/playwright-core/browsers.json" | head -1)
  browser="$HOME/Library/Caches/ms-playwright/chromium-$rev"
  if [ ! -f "$browser/INSTALLATION_COMPLETE" ]; then
    echo "Chromium $rev 받는 중(140MB)"
    tmp=$(mktemp -d)
    curl -fsSL -o "$tmp/chromium.zip" "https://playwright.azureedge.net/builds/chromium/$rev/chromium-mac-arm64.zip"
    rm -rf "$browser" && mkdir -p "$browser" && ditto -xk "$tmp/chromium.zip" "$browser" && touch "$browser/INSTALLATION_COMPLETE"
    rm -rf "$tmp"
  fi
  if [ ! -L node_modules ] || [ "$(readlink node_modules)" != "$node_dir/node_modules" ]; then
    [ -e node_modules ] && [ ! -L node_modules ] && { mkdir -p "$HOME/_delete/$(date +%y%m%d)"; mv node_modules "$HOME/_delete/$(date +%y%m%d)/moai-site-node_modules-$$"; }
    rm -f node_modules 2>/dev/null; ln -s "$node_dir/node_modules" node_modules
  fi
else
  echo "npm 이 없어 검사 스크립트용 playwright 를 건너뛴다(brew install node 뒤 다시 돌린다)" >&2
fi

git config core.hooksPath .githooks
echo "준비됨: $(ruby -v | cut -d' ' -f1-2), push 전 검사 훅 켜짐"
