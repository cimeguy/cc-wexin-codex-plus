# cc-weixin

WeChat bridge for Claude Code and Codex via the official iLink Bot API.

  - 上游仓库根目录：https://github.com/qufei1993/cc-weixin/tree/main
  - 上游插件包定义：https://github.com/qufei1993/cc-weixin/blob/main/plugins/weixin/package.json
  - 上游 Codex 安装文档：https://github.com/qufei1993/cc-weixin/blob/main/docs/INSTALL-CODEX.md

## What It Does

- Runs as a long-lived WeChat bridge.
- Forwards WeChat messages into Codex turns.
- Supports access control, pairing, and media messages.
- Supports a real in-chat session reset flow with `清理上下文` and `新会话`.
- Can run as a standalone always-on service with `start-codex.sh`.

## Layout

- `server.ts` - Claude Code bridge
- `server-codex.ts` - Codex bridge
- `start-codex.sh` - one-command Codex + bridge launcher
- `src/` - API, polling, sending, pairing, and Codex client code
- `skills/` - Codex/Claude skills for access and setup
- `.codex-plugin/` and `.claude-plugin/` - plugin manifests

## Quick Start

```bash
bun install
bun run start:codex
```

## Session Reset

Send one of these in the same WeChat chat:

- `清理上下文`
- `新会话`
- `重置上下文`

The bridge will create a fresh Codex thread and continue from there.

## Notes

- This repo is intended to be GitHub-friendly and shareable.
- Runtime state lives outside the repo under `~/.claude/channels/weixin`.
