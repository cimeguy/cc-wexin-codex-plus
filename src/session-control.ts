const RESET_SESSION_COMMANDS = new Set([
  "清理上下文",
  "清空上下文",
  "重置上下文",
  "新会话",
  "开启新会话",
  "开始新会话",
  "重新开始",
  "reset context",
  "new session",
  "/reset",
  "/new",
]);

export function isResetSessionCommand(text: string): boolean {
  return RESET_SESSION_COMMANDS.has(text.trim().toLowerCase());
}

export function isThreadNotFoundError(err: unknown): boolean {
  return String(err).includes("thread not found");
}
