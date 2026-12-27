/** Server-local opt-in. Never accept this flag from a chat payload. */
export function usesSoulIdentity(id?: string): boolean {
  return !!id && /^[a-f0-9-]{36}$/i.test(id) &&
    !!process.env.ORCA_SOUL_BOT_IDS?.split(',').some(entry => entry.trim() === id)
}
