// Shared formatting for a bot's name line and in-turn Orca rules updates (used by main and CLI eval).

/** The line that states the bot's name, shared between the launch prompt and a rename update. */
export function botNameLine(name: string, soulIdentity = false): string {
  if (soulIdentity) return `Use SOUL.md for your name and identity. Ignore earlier Orca name assignments. Orca routing label only: ${name}.`
  return `Your name is ${name}. If SOUL.md names you differently, use ${name}.`
}

export const BOT_RULES_UPDATE_COPY =
  '[Orca rules update: your name and the Orca instructions below replace all earlier Orca instructions (its Tools and Rules sections, or everything before SOUL.md); SOUL.md, MEMORY.md and the request are unchanged.]'

/** What an update sends: the launch prompt's name line, then the block. */
export const formatBotRulesText = ({ block, name, soulIdentity }: { block: string; name: string; soulIdentity?: boolean }): string =>
  `${botNameLine(name, soulIdentity)}\n\n${block}`

/** Turn-text prefix production sends when a running chat's rules block or name changes. */
export const formatBotRulesUpdate = (rules: { block: string; name: string; soulIdentity?: boolean }): string =>
  `${rules.soulIdentity ? BOT_RULES_UPDATE_COPY.replace('your name and the', 'the') : BOT_RULES_UPDATE_COPY}\n\n${formatBotRulesText(rules)}`
