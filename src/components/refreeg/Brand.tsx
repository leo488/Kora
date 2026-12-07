import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { useInView } from '../ipaybtc/Scenes'
import lockup from '../../assets/refreeg/rf-lockup.svg?raw'
import mark from '../../assets/refreeg/rf-mark.svg?raw'
import './brand.css'

/* Refreeg case study plates drawn in code, so type, logo and colour stay
   sharp at any size. Colours and fonts from the Refreeg brand book
   (docs/brands/refreeg/STYLE.md). */

const still = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Steps through `n` states every `ms` while the plate is on screen. */
function useStep(n: number, ms: number | number[]) {
  const [ref, on] = useInView<HTMLDivElement>(0.3, false)
  const [i, setI] = useState(0)
  useEffect(() => {
    if (!on || still()) return
    const wait = Array.isArray(ms) ? ms[i % ms.length] : ms
    const id = window.setTimeout(() => setI((k) => (k + 1) % n), wait)
    return () => clearTimeout(id)
  }, [on, i, n, ms])
  return [ref, i, on] as const
}

/** The capital-R lockup, white on Refreeg Blue. The mark settles, the word
    wipes in behind it, then the ™. */
export function RfLogo() {
  const [ref, on] = useInView<HTMLDivElement>(0.4, true)
  return (
    <div ref={ref} className={`rfb rf-logo${on ? ' is-on' : ''}`} role="img" aria-label="Refreeg logo, white on Refreeg Blue">
      <div className="rf-logo-lockup">
        <span dangerouslySetInnerHTML={{ __html: lockup }} />
        <sup>TM</sup>
      </div>
    </div>
  )
}

/** The blue mark on the warm gradient, portrait. */
export function RfMarkWarm() {
  return (
    <div className="rfb rf-warm rf-markwarm" role="img" aria-label="The Refreeg mark in Refreeg Blue on the warm gradient">
      <span className="rf-markwarm-mark" dangerouslySetInnerHTML={{ __html: mark }} />
      <sup>TM</sup>
    </div>
  )
}

/* Two type plates side by side; the grounds change colour together. */
const TYPE_GROUNDS: Array<[string, string, string, string]> = [
  // [display ground, display ink, interface ground, interface ink]
  ['#0A3CB5', '#FFFFFF', '#F0EEE9', '#0E1B14'],
  ['#0E1B14', '#CFF454', '#CFF454', '#0E1B14'],
  ['#F0EEE9', '#0A3CB5', '#0A3CB5', '#FFFFFF'],
  ['#0B5D3B', '#F0EEE9', '#F4C95D', '#0E1B14'],
]

export function RfType() {
  const [ref, i] = useStep(TYPE_GROUNDS.length, 3200)
  const [g1, c1, g2, c2] = TYPE_GROUNDS[i]
  return (
    <div ref={ref} className="rfb rf-type" role="img" aria-label="Typefaces: Recoleta for display, Geist for the interface">
      <TypeHalf ground={g1} ink={c1} name="Recoleta" role="Display" family="rf-recoleta" />
      <TypeHalf ground={g2} ink={c2} name="Geist" role="Interface" family="rf-geist" />
    </div>
  )
}

function TypeHalf({ ground, ink, name, role, family }: { ground: string; ink: string; name: string; role: string; family: string }) {
  return (
    <div className="rf-type-half" style={{ background: ground, color: ink }}>
      <span className="rf-type-top">{name}</span>
      <span className={`rf-type-aa ${family}`}>Aa</span>
      <span className="rf-type-bottom">{role}</span>
    </div>
  )
}

/* The palette: thin bars stacked at the top; one at a time opens downward
   to show its name and value. */
const PALETTE = [
  { name: 'Refreeg Blue', role: 'Primary', hex: '#0A3CB5', ink: '#FFFFFF' },
  { name: 'Ink', role: 'Anchor', hex: '#0E1B14', ink: '#F0EEE9' },
  { name: 'Forest', role: 'Support', hex: '#0B5D3B', ink: '#F0EEE9' },
  { name: 'Lime', role: 'Support', hex: '#CFF454', ink: '#0E1B14' },
  { name: 'EIZA Gold', role: 'Support', hex: '#F4C95D', ink: '#0E1B14' },
  { name: 'Canvas', role: 'Support', hex: '#F0EEE9', ink: '#0E1B14' },
]

export function RfPalette() {
  const [ref, i] = useStep(PALETTE.length, 2600)
  return (
    <div ref={ref} className="rfb rf-palette" role="img" aria-label="Colour palette: Refreeg Blue, Ink, Forest, Lime, EIZA Gold and Canvas">
      {PALETTE.map((c, k) => (
        <div key={c.hex} className={`rf-bar${k === i ? ' is-open' : ''}`} style={{ background: c.hex, color: c.ink }}>
          <div className="rf-bar-label">
            <span>{c.name}</span>
            <small>{c.role}</small>
            <span>{c.hex}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

/** The two brand gradients, full width, taking turns. */
export function RfGradient() {
  const [ref, i] = useStep(2, 5200)
  return (
    <div ref={ref} className="rfb rf-gradient" role="img" aria-label="The Refreeg gradients: blue that warms into lime, and the warm light">
      <div className={`rf-grad rf-grad-blue${i === 0 ? ' is-on' : ''}`} />
      <div className={`rf-grad rf-warm${i === 1 ? ' is-on' : ''}`} />
    </div>
  )
}

/* The five product icons: stickers with some character, then the sticker
   comes off and they become the quiet outline icons, then they line up in
   the app's sidebar. */
type Icon = { key: string; label: string; colour: string; edge: ReactNode; ink: ReactNode; detail: ReactNode }

const ICONS: Icon[] = [
  {
    key: 'heart',
    label: 'Campaigns',
    colour: '#9DB6FF',
    edge: <path d="M50 86 C22 66 8 50 10 33 C12 19 23 12 34 13 C42 14 47 19 50 25 C53 19 58 14 66 13 C77 12 88 19 90 33 C92 50 78 66 50 86Z" />,
    ink: <path d="M50 86 C22 66 8 50 10 33 C12 19 23 12 34 13 C42 14 47 19 50 25 C53 19 58 14 66 13 C77 12 88 19 90 33 C92 50 78 66 50 86Z" />,
    detail: (
      <>
        <path d="M19.5 38 C19.5 31 23 26.5 28.5 25.5" />
        <path d="M35 55 q4 -4.5 7.5 0 t7.5 0 t7.5 0 t7.5 0" />
      </>
    ),
  },
  {
    key: 'flag',
    label: 'Petitions',
    colour: '#CFF454',
    edge: (
      <>
        <path d="M24 22 C40 15 52 28 78 20 C75 32 75 44 80 56 C56 64 42 52 24 60Z" />
        <path d="M22 16 L22 92" />
        <circle cx="22" cy="14" r="5" />
      </>
    ),
    ink: (
      <>
        <path d="M24 22 C40 15 52 28 78 20 C75 32 75 44 80 56 C56 64 42 52 24 60" />
        <path d="M22 18 L22 92" />
      </>
    ),
    detail: (
      <>
        <path d="M36 39 q3.5 -4 7 0 t7 0 t7 0 t7 0" />
        <circle cx="22" cy="14" r="5.5" className="rf-ic-dot" />
      </>
    ),
  },
  {
    key: 'trophy',
    label: 'Bounties',
    colour: '#F4C95D',
    edge: (
      <>
        <path d="M30 18 H70 V38 C70 52 61 60 50 60 C39 60 30 52 30 38Z" />
        <path d="M30 24 H20 C14 24 14 42 32 46" />
        <path d="M70 24 H80 C86 24 86 42 68 46" />
        <rect x="33" y="70" width="34" height="14" rx="3" />
        <path d="M44 60 V70 M56 60 V70" />
      </>
    ),
    ink: (
      <>
        <path d="M30 18 H70 V38 C70 52 61 60 50 60 C39 60 30 52 30 38Z" />
        <path d="M30 24 H22 C16 24 16 40 32 44" />
        <path d="M70 24 H78 C84 24 84 40 68 44" />
        <path d="M45 60 L43 70 M55 60 L57 70" />
        <rect x="33" y="70" width="34" height="13" rx="3" />
      </>
    ),
    detail: <path className="rf-ic-dot" d="M50 26 L53.5 33.5 L61.5 34 L55.3 39.2 L57.3 47 L50 42.7 L42.7 47 L44.7 39.2 L38.5 34 L46.5 33.5Z" />,
  },
  {
    key: 'wallet',
    label: 'Wallet',
    colour: '#9FD8B8',
    edge: (
      <>
        <path d="M26 32 L58 20 L64 32Z" />
        <rect x="16" y="32" width="66" height="48" rx="8" />
        <rect x="62" y="48" width="22" height="16" rx="6" />
      </>
    ),
    ink: (
      <>
        <path d="M28 32 L57 21 L63 32" />
        <rect x="16" y="32" width="64" height="48" rx="8" />
        <rect x="64" y="48" width="20" height="16" rx="6" />
      </>
    ),
    detail: (
      <>
        <path d="M26 66 q3.5 -4 7 0 t7 0 t7 0" />
        <circle className="rf-ic-dot" cx="72" cy="56" r="3.2" />
      </>
    ),
  },
  {
    key: 'pencil',
    label: 'Writer',
    colour: '#FF9A6E',
    edge: (
      <>
        <path d="M24 84 L30 66 L68 28 C72 24 78 24 82 28 C86 32 86 38 82 42 L44 80Z" />
        <path d="M24 14 Q26 24 34 26 Q26 28 24 38 Q22 28 14 26 Q22 24 24 14Z" />
      </>
    ),
    ink: (
      <>
        <path d="M24 84 L30 66 L68 28 C72 24 78 24 82 28 C86 32 86 38 82 42 L44 80Z" />
        <path d="M30 66 L44 80" />
      </>
    ),
    detail: (
      <>
        <path d="M61 35 L75 49" />
        <path d="M24 14 Q26 24 34 26 Q26 28 24 38 Q22 28 14 26 Q22 24 24 14Z" />
        <path className="rf-ic-dot" d="M24 84 L27 75 L33 81Z" />
      </>
    ),
  },
]

const STAGES = ['sticker', 'outline', 'system'] as const

export function RfIcons() {
  const [ref, i] = useStep(STAGES.length, [4200, 2400, 4200])
  const stage = STAGES[i]
  return (
    <div ref={ref} className={`rfb rf-icons is-${stage}`} role="img" aria-label="Refreeg product icons: stickers that turn into outline icons in the app sidebar">
      <div className="rf-icons-panel" />
      {ICONS.map((icon, k) => (
        <div key={icon.key} className={`rf-ic rf-ic-${icon.key}`} style={{ ['--k' as string]: k }}>
          <div className="rf-ic-move">
            <svg viewBox="-9 -9 118 118" aria-hidden>
              <g className="rf-ic-edge" fill={icon.colour} stroke={icon.colour}>
                {icon.edge}
              </g>
              <g className="rf-ic-ink">{icon.ink}</g>
              <g className="rf-ic-detail">{icon.detail}</g>
            </svg>
          </div>
          <span className="rf-ic-label">{icon.label}</span>
        </div>
      ))}
    </div>
  )
}

/** A landscape artwork centred on Refreeg Blue; it rises in when seen. */
export function RfOnBlue({ src, srcSet, label }: { src?: string; srcSet?: string; label: string }) {
  const [ref, on] = useInView<HTMLDivElement>(0.35, true)
  return (
    <div ref={ref} className={`rfb rf-onblue${on ? ' is-on' : ''}`}>
      <img src={src} srcSet={srcSet} sizes="80vw" alt={label} loading="lazy" />
    </div>
  )
}

/* The wishlist from the launch film, live on the phone in the hand. */
const GIFTS = [
  { name: 'Ada', amount: 25000 },
  { name: 'Tunde', amount: 50000 },
  { name: 'Chioma', amount: 10000 },
  { name: 'Mum', amount: 100000 },
  { name: 'Kelechi', amount: 15000 },
]
const naira = (n: number) => `₦${n.toLocaleString('en-NG')}`

export function RfHandPhone({ src, srcSet, label }: { src?: string; srcSet?: string; label: string }) {
  const [ref, step] = useStep(GIFTS.length + 2, [1600, 1100, 1100, 1100, 1100, 1100, 2600])
  const shown = Math.min(step, GIFTS.length)
  const raised = GIFTS.slice(0, shown).reduce((t, g) => t + g.amount, 0)
  const goal = 250000
  return (
    <div ref={ref} className="rfb rf-warm rf-hand">
      <div className="rf-hand-stage">
        <img src={src} srcSet={srcSet} sizes="60vw" alt={label} loading="lazy" />
        <div className="rf-screen" aria-hidden>
          <div className="rf-screen-bar">
            <span>9:41</span>
          </div>
          <div className="rf-screen-body">
            <p className="rf-s-kicker">Wishlist</p>
            <h4 className="rf-recoleta">Ada&rsquo;s birthday</h4>
            <div className="rf-s-card">
              <div className="rf-s-car" />
              <div>
                <b>A blue convertible</b>
                <small>Goal {naira(goal)}</small>
              </div>
            </div>
            <p className="rf-s-raised rf-recoleta">{naira(raised)}</p>
            <div className="rf-s-track">
              <i style={{ width: `${(raised / goal) * 100}%` }} />
            </div>
            <ul className="rf-s-list">
              {GIFTS.map((g, k) => (
                <li key={g.name} className={k < shown ? 'is-in' : ''}>
                  <span className="rf-s-av">{g.name[0]}</span>
                  <span>{g.name} chipped in</span>
                  <b>{naira(g.amount)}</b>
                </li>
              ))}
            </ul>
          </div>
          <div className="rf-screen-cta">Chip in</div>
          <span className="rf-screen-notch" />
        </div>
      </div>
    </div>
  )
}
