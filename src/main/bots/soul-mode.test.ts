import { randomUUID } from 'node:crypto'
import { afterEach, expect, it, vi } from 'vitest'
import type { Bot } from '../../shared/bot-types'
import { formatBotRulesUpdate } from '../../shared/bots/turns/bot-rules-update-text'
import { generatedBotHomeFiles } from './workspaces/bot-home'
import { buildBotPreamble } from './turns/bot-preamble'
import { botLaunchedTurnRules, botRulesKey, resolvedBotTurnRules } from './turns/bot-turn-rules-update'
import { usesSoulIdentity } from './soul-mode'

afterEach(() => { vi.unstubAllEnvs() })

it('uses stable IDs, keeps the routing label, and updates running sessions on rename', () => {
  const id = randomUUID()
  vi.stubEnv('ORCA_SOUL_BOT_IDS', ' ' + randomUUID() + ', ' + id + ' ')
  const bot = { id, name: 'Route', agent: 'claude' } as Bot
  const files = generatedBotHomeFiles(bot)
  expect(files[0].text).not.toContain('You are Route')
  expect(JSON.parse(files.find(f => f.path === 'bot.json')!.text).name).toBe('Route')
  const prompt = buildBotPreamble({...bot, soul:'Name: Violet',memory:null},'TOOLS')
  expect(prompt).toContain('Name: Violet')
  expect(prompt).toContain('TOOLS')
  expect(prompt).not.toContain('Your name is Route')
  const ordinaryLaunched = botLaunchedTurnRules({name:'Route', block:'TOOLS', delivered:true, recorded:null, rebuilt:false})
  const soulLaunched = botLaunchedTurnRules({name:'Route', soulIdentity:true, block:'TOOLS', delivered:true, recorded:null, rebuilt:false})
  expect(botRulesKey(soulLaunched)).not.toBe(botRulesKey(ordinaryLaunched))
  const optedIn = resolvedBotTurnRules(ordinaryLaunched, id, bot)
  expect(optedIn.soulIdentity).toBe(true)
  expect(botRulesKey(optedIn)).toBe(botRulesKey(soulLaunched))
  const next = resolvedBotTurnRules(soulLaunched, id, {...bot,name:'Renamed'})
  expect(botRulesKey(next)).not.toBe(botRulesKey(soulLaunched))
  expect(formatBotRulesUpdate(next)).toContain('routing label only: Renamed')
  expect(formatBotRulesUpdate(next)).not.toContain('If SOUL.md')
  vi.stubEnv('ORCA_SOUL_BOT_IDS', '')
  const optedOut = resolvedBotTurnRules(soulLaunched, id, bot)
  expect(optedOut.soulIdentity).toBeUndefined()
  expect(botRulesKey(optedOut)).toBe(botRulesKey(ordinaryLaunched))
  expect(formatBotRulesUpdate(optedOut)).toContain('If SOUL.md')
  expect(usesSoulIdentity(undefined)).toBe(false)
  expect(usesSoulIdentity('Route')).toBe(false)
  const ordinary = {...bot,id:randomUUID()}
  expect(generatedBotHomeFiles(ordinary)[0].text).toContain('You are Route')
  expect(buildBotPreamble({...ordinary,soul:'Violet',memory:null},'TOOLS')).toContain('Your name is Route.')
  expect(formatBotRulesUpdate(ordinaryLaunched)).toContain('If SOUL.md')
})
