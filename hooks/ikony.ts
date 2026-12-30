// Section icons in a chunky game-UI style (outline #39323A,
// gloss, gradients). Each icon is the inside of a 100×100 viewBox.

const O = '#39323A'
const S = `stroke="${O}" stroke-linejoin="round" stroke-linecap="round"`

function grad(id: string, top: string, bottom: string): string {
  return `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient>`
}

// One crayon, tip up, crossing the middle of the box, tilted by deg.
function kredka(gradId: string, dark: string, deg: number): string {
  return `<g transform="rotate(${deg} 50 50)">
<path d="M42 26 L47 11 C48 8 52 8 53 11 L58 26 Z" fill="${dark}" ${S} stroke-width="4"/>
<rect x="39" y="25" width="22" height="66" rx="5" fill="url(#${gradId})" ${S} stroke-width="5"/>
<rect x="39" y="42" width="22" height="30" fill="#fff8e7" ${S} stroke-width="4"/>
<path d="M44 49 H56 M44 65 H56" stroke="${dark}" stroke-width="3.5" stroke-linecap="round"/>
<path d="M44 31 V37 M44 77 V85" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>
</g>`
}

export type Icon = { defs: string; body: string; color: string }

export const ICONS: Record<string, Icon> = {
  pad: {
    color: '#5b6ee1',
    defs: grad('ia', '#ffffff', '#c3cce0'),
    body: `<path d="M24 32 H76 C84 32 88 37 90 44 L95 66 C97 77 90 84 81 82 C76 81 72 76 68 70 H32 C28 76 24 81 19 82 C10 84 3 77 5 66 L10 44 C12 37 16 32 24 32 Z" fill="url(#ia)" ${S} stroke-width="5"/>
<path d="M26 42 H34 V48 H40 V56 H34 V62 H26 V56 H20 V48 H26 Z" fill="${O}"/>
<circle cx="70" cy="44" r="5" fill="#FF4B3E" ${S} stroke-width="3"/><circle cx="80" cy="53" r="5" fill="#4FD3F0" ${S} stroke-width="3"/>
<circle cx="60" cy="53" r="5" fill="#5DBB45" ${S} stroke-width="3"/><circle cx="70" cy="62" r="5" fill="#FFC93C" ${S} stroke-width="3"/>
<path d="M22 38 H46" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>`,
  },
  serce: {
    color: '#d42a3c',
    defs: grad('ib', '#ff9fb1', '#e11d48'),
    body: `<path d="M50 86 C20 66 8 50 8 35 C8 22 18 13 30 13 C39 13 46 18 50 26 C54 18 61 13 70 13 C82 13 92 22 92 35 C92 50 80 66 50 86 Z" fill="url(#ib)" ${S} stroke-width="5"/>
<path d="M20 34 C20 27 25 23 31 23" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
<path d="M80 4 L83 12 L91 15 L83 18 L80 26 L77 18 L69 15 L77 12 Z" fill="#ffffff" ${S} stroke-width="3"/>`,
  },
  krysztal: {
    color: '#4c2a92',
    defs: grad('ic', '#efe3ff', '#8b5cf6'),
    body: `<path d="M50 6 L74 30 L68 80 L50 94 L32 80 L26 30 Z" fill="url(#ic)" ${S} stroke-width="5"/>
<path d="M50 40 L26 30 L32 80 L50 70 Z" fill="#5b21b6" fill-opacity="0.35"/>
<path d="M26 30 L50 40 L74 30 M50 40 L50 70 M32 80 L50 70 L68 80" ${S} stroke-width="3"/>
<path d="M36 28 L44 19" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
<path d="M14 10 L16 16 L22 18 L16 20 L14 26 L12 20 L6 18 L12 16 Z" fill="#4FD3F0" ${S} stroke-width="2.5"/>
<path d="M86 58 L88 64 L94 66 L88 68 L86 74 L84 68 L78 66 L84 64 Z" fill="#FFC93C" ${S} stroke-width="2.5"/>`,
  },
  ryba: {
    color: '#0ea5e9',
    defs: grad('id', '#ffe08a', '#f77f00'),
    body: `<path d="M42 32 C46 18 60 16 68 30" fill="#f77f00" ${S} stroke-width="4"/>
<path d="M24 50 L5 32 C3 44 3 56 5 68 Z" fill="#f77f00" ${S} stroke-width="5"/>
<path d="M16 50 C28 26 64 22 90 50 C64 78 28 74 16 50 Z" fill="url(#id)" ${S} stroke-width="5"/>
<path d="M46 36 C42 44 42 56 46 64" ${S} stroke-width="3"/>
<circle cx="71" cy="46" r="6.5" fill="#ffffff" ${S} stroke-width="3"/><circle cx="72.5" cy="46" r="3" fill="${O}"/>
<path d="M28 46 C32 40 38 36 44 35" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
<circle cx="88" cy="20" r="6" fill="#c9f3ff" ${S} stroke-width="3"/><circle cx="78" cy="10" r="3.5" fill="#c9f3ff" ${S} stroke-width="2.5"/>`,
  },
  laptop: {
    color: '#9b1b30',
    defs: grad('ie', '#f3f4f6', '#9ca3af'),
    body: `<rect x="17" y="16" width="66" height="50" rx="7" fill="url(#ie)" ${S} stroke-width="5"/>
<rect x="24" y="23" width="52" height="36" rx="3" fill="#26213a"/>
<path d="M40 33 L33 41 L40 49 M60 33 L67 41 L60 49" stroke="#5DBB45" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M53 31 L47 51" stroke="#4FD3F0" stroke-width="4" stroke-linecap="round"/>
<path d="M7 68 H93 L87 81 C86 83 85 84 83 84 H17 C15 84 14 83 13 81 Z" fill="url(#ie)" ${S} stroke-width="5"/>
<path d="M42 70 H58" ${S} stroke-width="3"/>`,
  },
  klodka: {
    color: '#b04ad0',
    defs: grad('if', '#ffe9a8', '#f59e0b'),
    body: `<path d="M32 46 V32 C32 20 40 11 50 11 C60 11 68 20 68 32 V46" stroke="${O}" stroke-width="15" stroke-linecap="round"/>
<path d="M32 46 V32 C32 20 40 11 50 11 C60 11 68 20 68 32 V46" stroke="#d7dbe4" stroke-width="5" stroke-linecap="round"/>
<rect x="18" y="42" width="64" height="48" rx="11" fill="url(#if)" ${S} stroke-width="5"/>
<circle cx="50" cy="61" r="7" fill="${O}"/><path d="M46.5 63 L44.5 76 H55.5 L53.5 63 Z" fill="${O}"/>
<path d="M27 51 H40" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>`,
  },
  slime: {
    color: '#ec2f8b',
    defs: grad('ih', '#ffc2e2', '#ec2f8b'),
    body: `<path d="M12 80 C10 56 26 26 50 24 C74 26 90 56 88 80 C88 86 84 89 78 89 H22 C16 89 12 86 12 80 Z" fill="url(#ih)" ${S} stroke-width="5"/>
<path d="M50 24 C45 15 52 8 60 11" ${S} stroke-width="4.5"/>
<ellipse cx="38" cy="57" rx="5.5" ry="7.5" fill="${O}"/><ellipse cx="62" cy="57" rx="5.5" ry="7.5" fill="${O}"/>
<circle cx="40" cy="54" r="2.2" fill="#ffffff"/><circle cx="64" cy="54" r="2.2" fill="#ffffff"/>
<path d="M45 68 Q50 73 55 68" ${S} stroke-width="3"/>
<ellipse cx="28" cy="68" rx="5" ry="3" fill="#ff4b8b" fill-opacity="0.7"/><ellipse cx="72" cy="68" rx="5" ry="3" fill="#ff4b8b" fill-opacity="0.7"/>
<path d="M24 52 C26 42 32 35 39 32" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round"/>`,
  },
  kredki: {
    color: '#b9a3ee',
    defs: grad('il', '#e9d5ff', '#9b5de5') + grad('im', '#fff3b0', '#f7b801'),
    body: `${kredka('il', '#6d28d9', -32)}${kredka('im', '#c98a00', 32)}
<path d="M50 2 L53 9 L60.5 9.5 L55 14.5 L57 22 L50 18 L43 22 L45 14.5 L39.5 9.5 L47 9 Z" fill="#ff7ab8" ${S} stroke-width="3"/>
<path d="M50 84 V94 M42 88 L37 93 M58 88 L63 93" stroke="#ff7ab8" stroke-width="3.5" stroke-linecap="round"/>`,
  },
  popcorn: {
    color: '#f4a07f',
    defs: grad('in', '#fffbea', '#ffd76a'),
    body: `<circle cx="29" cy="36" r="11" fill="url(#in)" ${S} stroke-width="4"/><circle cx="71" cy="35" r="11" fill="url(#in)" ${S} stroke-width="4"/>
<circle cx="42" cy="26" r="12" fill="url(#in)" ${S} stroke-width="4"/><circle cx="58" cy="25" r="12" fill="url(#in)" ${S} stroke-width="4"/>
<circle cx="50" cy="37" r="11" fill="url(#in)" ${S} stroke-width="4"/>
<circle cx="38" cy="21" r="3" fill="#ffffff"/><circle cx="54" cy="20" r="3" fill="#ffffff"/>
<path d="M20 44 H80 L72 92 H28 Z" fill="#fff8e7"/>
<path d="M20 44 H32 L36.8 92 H28 Z M44 44 H56 L54.4 92 H45.6 Z M68 44 H80 L72 92 H63.2 Z" fill="#e8483b"/>
<path d="M20 44 H80 L72 92 H28 Z" fill="none" ${S} stroke-width="5"/>
<rect x="15" y="40" width="70" height="10" rx="5" fill="#e8483b" ${S} stroke-width="4.5"/>
<path d="M27 58 L30 82" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>
<circle cx="86" cy="15" r="6" fill="url(#in)" ${S} stroke-width="3"/>
<path d="M12 8 L14 14 L20 16 L14 18 L12 24 L10 18 L4 16 L10 14 Z" fill="#5EDAAF" ${S} stroke-width="2.5"/>`,
  },
  dino: {
    color: '#2e9e57',
    defs: grad('ik', '#a7eea0', '#2e9e57'),
    body: `<path d="M26 30 L14 20 L32 22 Z" fill="#FFC93C" ${S} stroke-width="4"/>
<path d="M17 44 L4 40 L15 55 Z" fill="#FFC93C" ${S} stroke-width="4"/>
<path d="M62 60 L65 67 L68 60 Z M73 60 L76 67 L79 60 Z" fill="#ffffff" ${S} stroke-width="2.5"/>
<path d="M14 92 V56 C14 34 28 18 50 18 H74 C85 18 93 26 93 37 V47 C93 54 88 60 80 60 H58 V72 C58 83 51 92 41 92 Z" fill="url(#ik)" ${S} stroke-width="5"/>
<path d="M60 52 H86" ${S} stroke-width="3"/>
<circle cx="62" cy="34" r="8" fill="#ffffff" ${S} stroke-width="3"/><circle cx="64.5" cy="34" r="4" fill="${O}"/>
<circle cx="85" cy="29" r="2.2" fill="${O}"/>
<path d="M24 56 C24 44 29 34 37 29" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round"/>`,
  },
}

// The session's background as a scene: the look's own page color (light and
// dark, so nothing else changes) with the section's icon scattered over it as a
// faint pattern, big and small, tilted every which way. The tile repeats, so some
// icons show on the left, right and in the middle whatever panes are open.
const SCATTER: [number, number, number, number][] = [
  // x, y, size, degrees (in a 760×560 tile)
  [40, 50, 150, -12],
  [400, 30, 80, 14],
  [250, 280, 110, 8],
  [560, 300, 170, -6],
  [30, 400, 64, 20],
  [640, 60, 56, -18],
]

export function sceneSvg(icon: Icon, light: string, dark: string): string {
  const copies = SCATTER.map(([x, y, size, deg]) => {
    const k = size / 100
    return `<g transform="translate(${x} ${y}) rotate(${deg} ${size / 2} ${size / 2}) scale(${k})">${icon.body}</g>`
  }).join('')
  return `<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
<style>.bg { fill: ${light} } .wm { opacity: 0.22 } @media (prefers-color-scheme: dark) { .bg { fill: ${dark} } .wm { opacity: 0.18 } }</style>
<defs>${icon.defs}<pattern id="rozsyp" x="0" y="0" width="760" height="560" patternUnits="userSpaceOnUse">${copies}</pattern></defs>
<rect class="bg" x="-200" y="-200" width="2000" height="1400"/>
<rect class="wm" x="-200" y="-200" width="2000" height="1400" fill="url(#rozsyp)"/>
</svg>`
}
