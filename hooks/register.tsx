import type { EngineInterface, Register, ThemeSetArgs, Timer } from 'claude-code'

import { ICONS, sceneSvg } from './ikony.ts'
import { makeColors } from './make-colors.js'

// Background color per sidebar section or per session folder of the Claude desktop
// app (macOS), read from ~/.claude/kolory-sekcji.json, else from kolory.json or
// kolory.przyklad.json in the mod's folder. The app keeps each session's section in
// its config file; side sessions inherit the section of the session that started
// them (followed through spawnedFrom). A session with no color sends plain grays,
// so it never keeps the color of the session shown before it. Checked every 30 s.
// /kolor [#rrggbb|off|auto] sets the color of one session by hand.
// The section's icon (ikony.ts) is scattered faintly over the background, drawn as
// the look's backdrop scene: the settings' "odznaki" map a section name or a
// folder to an icon key.

// Paths under the person's home folder (macOS desktop app).
let home: string | undefined
async function homeOf($: EngineInterface): Promise<string> {
  home ??= (await $.env.get('HOME')) ?? ''
  return home
}
const appOf = async ($: EngineInterface) => `${await homeOf($)}/Library/Application Support/Claude`
const logOf = async ($: EngineInterface) => `${await homeOf($)}/.claude/kolory-sekcji.log`
// Settings: the person's own file first, then the mod's kolory.json, then the example.
const settingsPaths = async ($: EngineInterface) => [
  `${await homeOf($)}/.claude/kolory-sekcji.json`,
  `${$.plugin.root}/kolory.json`,
  `${$.plugin.root}/kolory.przyklad.json`,
]
const CHECK_MS = 30_000
const MAX_PARENTS = 5
const NONE = 'none'

type Scope = { groups?: { id: string; name: string }[]; assignments?: Record<string, string> }
// A color is '#rrggbb' (accent and background tint) or { akcent, tlo } (tlo tints the background).
// mocniej: how strongly the background is tinted, 1 (default) to 2.
type Entry = string | { akcent?: string; tlo?: string; mocniej?: number }
type Settings = { sekcje?: Record<string, Entry>; foldery?: Record<string, Entry>; odznaki?: Record<string, string> }
type Choice = { color: string; why: string; section?: string; folder?: string; settings: Settings }
type Badge = { name: string; icon: string; color: string }

let applied: string | undefined
let scene: { name: string; source: string; alt: string } | undefined
let sceneCount = 0
const drawnLogged = new Set<string>()
let timer: Timer | undefined
const looks = new Map<string, ThemeSetArgs>()

function isHex(value: unknown): value is string {
  return typeof value === 'string' && /^#[0-9a-fA-F]{6}$/.test(value)
}

// One entry as the key the look is made from: 'accent' or 'accent/background'.
function keyOf(entry: Entry | undefined): string | undefined {
  if (isHex(entry)) return entry.toLowerCase()
  if (typeof entry === 'object' && entry !== null && isHex(entry.akcent)) {
    const strength = typeof entry.mocniej === 'number' ? Math.min(2, Math.max(1, entry.mocniej)) : 1
    return `${entry.akcent}/${isHex(entry.tlo) ? entry.tlo : entry.akcent}/${strength}`.toLowerCase()
  }
  return undefined
}

function hueOf(hex: string): number {
  const n = parseInt(hex.slice(1), 16)
  const r = ((n >> 16) & 255) / 255
  const g = ((n >> 8) & 255) / 255
  const b = (n & 255) / 255
  const max = Math.max(r, g, b)
  const d = max - Math.min(r, g, b)
  if (d === 0) return 0
  let h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4
  h *= 60
  return h < 0 ? h + 360 : h
}

function hsl(h: number, s: number, l: number): string {
  const c = (1 - Math.abs(2 * l - 1)) * s
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = l - c / 2
  const [r, g, b] =
    h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x]
  return `#${[r, g, b].map(v => Math.round((v + m) * 255).toString(16).padStart(2, '0')).join('')}`
}

// A whole look from one accent color: tinted surfaces, readable text, both modes.
function lookFor(key: string): ThemeSetArgs {
  const cached = looks.get(key)
  if (cached !== undefined) return cached
  const [accent = '#808080', background, strengthText] = key.split('/')
  const h = hueOf(background ?? accent)
  const k = Number(strengthText ?? '1') - 1
  const ds = Math.min(0.75, 0.3 * (1 + k))
  const { theme } = makeColors({
    label: `Kolor ${accent}`,
    roles: { accent, danger: '#c23a3a', success: '#2f7a47', warning: '#a8650a', pro: '#7a4fb0' },
    light: {
      gray: {
        anchors: {
          'surface-0': hsl(h, Math.min(1, 0.75 + 0.25 * k), 0.94 - 0.04 * k),
          'surface-1': hsl(h, Math.min(1, 0.8 + 0.2 * k), 0.96 - 0.035 * k),
          'surface-2': hsl(h, Math.min(1, 0.9 + 0.1 * k), 0.98 - 0.03 * k),
          'text-primary': hsl(h, ds, 0.14 + 0.02 * k),
          'text-secondary': hsl(h, 0.25, 0.27),
          'text-muted': hsl(h, 0.2, 0.35),
        },
      },
    },
    dark: {
      gray: {
        anchors: {
          'surface-0': hsl(h, ds, 0.12 + 0.02 * k),
          'surface-1': hsl(h, ds, 0.14 + 0.02 * k),
          'surface-2': hsl(h, ds, 0.16 + 0.02 * k),
          'surface-3': hsl(h, ds, 0.18 + 0.02 * k),
          'text-primary': hsl(h, 0.6, 0.95),
          'text-secondary': hsl(h, 0.35, 0.83),
          'text-muted': hsl(h, 0.2, 0.7),
        },
      },
    },
  })
  const look: ThemeSetArgs = { colors: theme }
  looks.set(key, look)
  return look
}

// The page color of a look (the app paints the transcript with surface-1), in
// both modes: the watermark scene paints it so the session keeps its color.
function pageOf(key: string): { light: string; dark: string } {
  if (key === NONE) return { light: '#f5f4ed', dark: '#262624' }
  const [accent = '#808080', background, strengthText] = key.split('/')
  const h = hueOf(background ?? accent)
  const k = Number(strengthText ?? '1') - 1
  const ds = Math.min(0.75, 0.3 * (1 + k))
  return { light: hsl(h, Math.min(1, 0.8 + 0.2 * k), 0.96 - 0.035 * k), dark: hsl(h, ds, 0.14 + 0.02 * k) }
}

// The app's own warm grays, sent as a look: a session with no color of its own
// would otherwise keep showing the color of the session viewed before it.
const NEUTRAL: ThemeSetArgs = {
  colors: makeColors({
    label: 'Zwykły',
    roles: { accent: '#d97757', danger: '#c23a3a', success: '#2f7a47', warning: '#a8650a', pro: '#7a4fb0' },
    light: {
      gray: {
        anchors: {
          'surface-0': '#f0eee6',
          'surface-1': '#f5f4ed',
          'surface-2': '#faf9f5',
          'text-primary': '#1f1e1d',
          'text-secondary': '#3d3d3a',
          'text-muted': '#5e5d59',
        },
      },
    },
    dark: {
      gray: {
        anchors: {
          'surface-0': '#1f1e1d',
          'surface-1': '#262624',
          'surface-2': '#30302e',
          'surface-3': '#353533',
          'text-primary': '#faf9f5',
          'text-secondary': '#c2c0b6',
          'text-muted': '#a6a39a',
        },
      },
    },
  }).theme,
}

async function log($: EngineInterface, line: string): Promise<void> {
  try {
    let old = ''
    try {
      old = await $.fs.read(await logOf($))
    } catch {
      old = ''
    }
    const kept = old.split('\n').filter(Boolean).slice(-300)
    kept.push(`${new Date().toISOString()} ${line}`)
    await $.fs.write(await logOf($), `${kept.join('\n')}\n`)
  } catch {
    // the log is only for checking; never block the session on it
  }
}

async function settingsOf($: EngineInterface): Promise<Settings> {
  let missing: unknown
  for (const path of await settingsPaths($)) {
    let text: string
    try {
      text = await $.fs.read(path)
    } catch (error) {
      missing = error
      continue
    }
    return JSON.parse(text) as Settings
  }
  throw missing
}

// Desktop session id (local_…) of a CLI session id, from the app's session records.
async function localIdOf($: EngineInterface, cliId: string): Promise<string | undefined> {
  const found = await $.process.run(
    ['/usr/bin/grep', '-rlF', '--include=local_*.json', `"cliSessionId":"${cliId}"`, `${await appOf($)}/claude-code-sessions`],
    { timeoutMs: 10_000 },
  )
  const path = found.stdout.split('\n').find(line => line.endsWith('.json'))
  return path ? path.slice(path.lastIndexOf('/') + 1, -'.json'.length) : undefined
}

async function recordOf($: EngineInterface, localId: string): Promise<any> {
  const found = await $.process.run(['/usr/bin/find', `${await appOf($)}/claude-code-sessions`, '-name', `${localId}.json`], { timeoutMs: 10_000 })
  const path = found.stdout.split('\n').find(line => line.endsWith('.json'))
  return path ? JSON.parse(await $.fs.read(path)) : undefined
}

// Name of the sidebar section of this session, or of the nearest session up its
// start chain that has one.
async function sectionOf($: EngineInterface): Promise<{ section?: string; localId?: string }> {
  const config = JSON.parse(await $.fs.read(`${await appOf($)}/claude_desktop_config.json`))
  const scopes: Record<string, Scope> = config?.preferences?.epitaxyPrefs?.['dframe-group-scopes'] ?? {}
  const names: Record<string, string> = {}
  const assignments: Record<string, string> = {}
  for (const scope of Object.values(scopes)) {
    for (const group of scope.groups ?? []) names[group.id] = group.name
    Object.assign(assignments, scope.assignments ?? {})
  }
  const localId = await localIdOf($, await $.session.id())
  let id = localId
  for (let depth = 0; id !== undefined && depth <= MAX_PARENTS; depth++) {
    const group = assignments[`code:${id}`]
    if (group !== undefined) return { section: names[group], localId }
    const record = await recordOf($, id)
    id = record?.spawnedFrom?.sessionId
  }
  return { localId }
}

// The folder of the settings (foldery or odznaki keys) that holds cwd, the longest one.
function folderOf(cwd: string, folders: string[]): string | undefined {
  let best: string | undefined
  for (const folder of folders) {
    if (!folder.startsWith('/')) continue
    const base = folder.replace(/\/+$/, '')
    const hits = cwd === base || cwd.startsWith(`${base}/`) || cwd.startsWith(`${base}-`)
    if (hits && (best === undefined || base.length > best.length)) best = base
  }
  return best
}

async function choose($: EngineInterface): Promise<Choice> {
  let settings: Settings = {}
  try {
    settings = await settingsOf($)
  } catch (error) {
    await log($, `ustawienia nieczytelne: ${String(error)}`)
  }

  let where = 'brak sekcji'
  let section: string | undefined
  try {
    const found = await sectionOf($)
    section = found.section
    where = `${found.localId ?? '?'} sekcja=${section ?? '-'}`
  } catch (error) {
    where = `sekcja nieczytelna (${String(error)})`
  }
  const cwd = await $.session.cwd()
  const folder = folderOf(cwd, [...Object.keys(settings.foldery ?? {}), ...Object.keys(settings.odznaki ?? {})])
  const found = { section, folder, settings }

  const manual = await $.store.get(`manual:${await $.session.id()}`)
  if (manual === NONE) return { ...found, color: NONE, why: 'ręcznie: wyłączony' }
  if (isHex(manual)) return { ...found, color: manual, why: 'ręcznie' }

  const color = keyOf(section !== undefined ? settings.sekcje?.[section] : undefined)
  if (color !== undefined) return { ...found, color, why: `${where} → kolor sekcji` }

  const colorFolder = folderOf(cwd, Object.keys(settings.foldery ?? {}))
  const folderColor = keyOf(colorFolder !== undefined ? settings.foldery?.[colorFolder] : undefined)
  if (colorFolder !== undefined && folderColor !== undefined) {
    return { ...found, color: folderColor, why: `${where}, folder ${colorFolder}` }
  }
  return { ...found, color: NONE, why: `${where}, cwd=${cwd} → zwykły motyw` }
}

function accentOf(entry: Entry | undefined): string | undefined {
  if (isHex(entry)) return entry
  if (typeof entry === 'object' && entry !== null && isHex(entry.akcent)) return entry.akcent
  return undefined
}

// The badge of this session: the section's icon, else the folder's; none without one.
function badgeOf({ section, folder, settings }: Choice): Badge | undefined {
  const odznaki = settings.odznaki ?? {}
  if (section !== undefined && odznaki[section] !== undefined) {
    const icon = odznaki[section]
    const color = accentOf(settings.sekcje?.[section]) ?? ICONS[icon]?.color
    return ICONS[icon] && color ? { name: section, icon, color } : undefined
  }
  if (folder !== undefined && odznaki[folder] !== undefined) {
    const icon = odznaki[folder]
    const color = accentOf(settings.foldery?.[folder]) ?? ICONS[icon]?.color
    const name = folder.slice(folder.lastIndexOf('/') + 1)
    return ICONS[icon] && color ? { name, icon, color } : undefined
  }
  return undefined
}

async function apply($: EngineInterface): Promise<void> {
  const choice = await choose($)
  const { color, why } = choice
  const shown = badgeOf(choice)
  const icon = shown !== undefined ? ICONS[shown.icon] : undefined
  const key = `${color}|${icon !== undefined ? shown?.icon : '-'}`
  if (key === applied) return
  applied = key
  await log($, `${await $.session.id()} ${key} (${why})`)
  const look = color === NONE ? NEUTRAL : lookFor(color)
  if (icon === undefined) {
    scene = undefined
    await $.theme.set(look)
    return
  }
  const page = pageOf(color)
  scene = { name: `znak-${++sceneCount}`, source: sceneSvg(icon, page.light, page.dark), alt: `Znak sekcji ${shown?.name ?? ''}` }
  try {
    // Panels stay opaque with glass false and hide the scene, so they get a thin
    // veil of their own color instead, unblurred: the watermark shows through.
    const result = await $.theme.set({ ...look, backdrop: { scene: scene.name, glass: { blur: 0, opacity: 0.55 } } })
    await log($, `znak wodny ${scene.name}: ${JSON.stringify(result)}`)
  } catch (error) {
    await log($, `znak wodny odrzucony: ${String(error)}`)
    scene = undefined
    await $.theme.set(look)
  }
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'kolor',
      description: 'Kolor tła tej sesji: #rrggbb, off (zwykły) albo auto (wg sekcji/folderu z ustawień)',
      argumentHint: '[#rrggbb|off|auto]',
    })
    await apply($)
    timer?.cancel()
    timer = $.clock.every(CHECK_MS, () => {
      void apply($)
    })
    return next(e)
  })

  on('command.run', { command: 'kolor' }, async ($, e) => {
    const key = `manual:${await $.session.id()}`
    const arg = e.args.trim().toLowerCase()
    let text: string
    if (arg === '' || arg === 'auto') {
      await $.store.delete(key)
      text = 'Kolor tej sesji znowu idzie za sekcją albo folderem (ustawienia).'
    } else if (arg === 'off') {
      await $.store.set(key, NONE)
      text = 'Ta sesja ma zwykły motyw.'
    } else if (isHex(arg)) {
      await $.store.set(key, arg)
      text = `Ta sesja ma kolor ${arg}.`
    } else {
      return { text: 'Podaj kolor #rrggbb, off albo auto.' }
    }
    await apply($)
    return { text }
  })

  // The watermark scene behind the conversation (desktop and mobile only).
  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    const shown = scene
    if (shown === undefined || e.props.scene !== shown.name) return next(e)
    if (e.surface !== 'desktop' && e.surface !== 'mobile') return next(e)
    if (!drawnLogged.has(shown.name)) {
      drawnLogged.add(shown.name)
      void log($, `znak wodny ${shown.name} rysowany (${e.surface})`)
    }
    const { Svg } = $.ui.resolve(e)
    return <Svg source={shown.source} alt={shown.alt} />
  })
}
