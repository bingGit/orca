#!/bin/bash
set -eu
export ORCA_BACKGROUND_LAUNCH=1
if [ "$#" -gt 0 ]; then
  git rev-parse --verify "$1^{commit}" >/dev/null
  git diff --exit-code "${PERSONA_BASE:?set upstream base tag}" "$1" -- src/main/bots/{workspaces/bot-home,turns/bot-preamble,chats/bot-session-instructions,turns/bot-turn-rules-update}.ts src/shared/bots/turns/bot-rules-update-text.ts config/scripts/orcad-distribution
fi
pnpm test src/main/bots/soul-mode.test.ts src/main/bots/workspaces/bot-home.test.ts --maxWorkers=2
pnpm build:orcad --target linux-x64-glibc
