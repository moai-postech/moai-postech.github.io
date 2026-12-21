---
layout: page
title: Overview
head_title: "Research · MOAI Lab"
description: "Research of MOAI Lab at POSTECH: vision and multimodal, language and reasoning, robotics and embodied AI; current focus on agentic, physical, and manufacturing AI."
sections:
  # 두 부분을 절 제목으로 나눈다: 위는 지도(Research Landscape), 아래는 세 단계(Research Areas)(교수 2026-11-23).
  # 지도를 설명하는 문장은 두지 않는다. 지도 안의 제목 막대와 범례가 이미 보여 준다(교수 2026-11-23)
  - type: embed
    title: Research Landscape
    id: paper-stella
    url: "https://moai-lab.duckdns.org/paper-stella-public/"
    label: "Paper Stella: our papers in the landscape of the papers we read"
    ratio: "2 / 1"
    next: "[Open in full screen ↗](https://moai-lab.duckdns.org/paper-stella-public/)"
  # 세 단계의 머리말. perceives, reasons, acts 가 아래 레일을 연다(교수 2026-11-23)
  # scalable priors 는 잡톡 슬라이드로 링크하되 검은 굵은 글씨로 둔다(.lede-quiet, 강조색은 hover 때만). 절 제목 Research Areas 와 지도 먼저 순서는 유지(교수 2026-12-21)
  # 첫 문장 뒤 콜론으로 scalable 의 뜻(knowledge that stays useful as models grow)만 더하고 나머지 두 문장은 원문 그대로 둔다. Home 링크가 여기로 오므로 답이 바로 있어야 한다. 줄은 theme.css 의 .section-lead .lede 고른 줄(text-wrap: balance)로 맞춘다. 디자이너(현행 유지)와 로직(구절 추가) 판정이 갈려 제3자 판정으로 정함(교수 2026-12-21)
  - title: Research Areas
    id: research-areas
    class: section-lead
    body: |
      We design **[scalable priors](assets/talks/2025-scalable-priors-for-foundation-models.pdf){: .lede-quiet}** for AI: knowledge that stays useful as models grow.
      Foundation models learn mostly from data, but data alone misses much of what we already know about the world.
      We build that knowledge into every step of an intelligent system: how it **perceives** the world, how it **reasons** about what it perceives, and how it **acts**.
      {: .lede}
  # _data/research.yml 의 분야마다 절 하나씩, 단계 이름이 절 제목
  - type: research
  # 맺음: 올해 응용을 요약한 뒤 관련 논문을 보는 한 경로로 닫는다
  - class: section-next
    body: |
      In 2026, we apply these priors to agents, robots, and factories. [Full publication list →](publications.html)
---
