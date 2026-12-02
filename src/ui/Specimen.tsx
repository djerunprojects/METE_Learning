import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { branches } from '../content'
import { MILESTONES, buildSpecimen, grainAt, grainInfo, grainToward, milestoneCount } from '../game/microstructure'
import type { Grain, GrainInfo, MilestoneKey } from '../game/microstructure'
import type { Progress } from '../game/progress'
import { nodeById } from '../game/unlock'
import { prefersReducedMotion } from './motion'
import { Icon } from './Icon'
import { RichText } from './RichText'
import { useThemeKey } from './useThemeKey'

// "Your microstructure": one etched grain per skill, drawn on a canvas like a micrograph. Milestones add effects
// (twins, facets, gold boundary, Bragg glint). Grains are clickable and keyboard-navigable and open a small card.

const GRAINS: Grain[] = buildSpecimen()
const SEEN_KEY = 'mete-learning-grains-seen'

/** Branch → colour token for its grains. */
const TINT: Record<string, string> = {
  root: 'accent',
  structure: 'c-metal',
  thermo: 'c-composite',
  kinetics: 'c-natural',
  properties: 'c-ceramic',
  characterization: 'c-polymer',
  physmet: 'c-metal',
  extractive: 'c-composite',
  processing: 'c-natural',
  ceramics: 'c-ceramic',
  polymers: 'c-polymer',
  composites: 'c-composite',
  corrosion: 'c-natural',
  functional: 'c-ceramic',
  bio: 'c-polymer',
  aero: 'c-ceramic',
  energy: 'c-composite',
  failure: 'c-metal',
  selection: 'c-natural',
}
const TOKENS = ['plate', 'etch-ink', 'text', 'surface', 'accent', 'gold', 'c-metal', 'c-ceramic', 'c-polymer', 'c-composite', 'c-natural']
type Colors = Record<string, string> & { dark: boolean }

function readColors(): Colors {
  const cs = getComputedStyle(document.documentElement)
  const c = { dark: false } as Colors
  for (const t of TOKENS) c[t] = cs.getPropertyValue(`--${t}`).trim() || '#888888'
  // Dark themes have a dark plate.
  c.dark = luminance(c.plate) < 0.3
  return c
}

function parseHex(hex: string): [number, number, number] {
  const h = hex.replace('#', '')
  const full = h.length === 3 ? h.replace(/./g, (x) => x + x) : h
  const n = parseInt(full, 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}
const luminance = (hex: string) => {
  const [r, g, b] = parseHex(hex)
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
}
const rgba = (hex: string, a: number) => {
  const [r, g, b] = parseHex(hex)
  return `rgba(${r},${g},${b},${a})`
}
const WHITE = '#ffffff'
const ease = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3)

/** Effects inside a grain, in its own coordinates (shared by the specimen and the small milestone swatches). */
interface Look {
  c: CanvasRenderingContext2D
  colors: Colors
  tint: string
  reached: Record<MilestoneKey, boolean>
  /** Grain centre, a radius that covers it, orientation and a stable random salt. */
  cx: number
  cy: number
  R: number
  angle: number
  salt: number
}

function fillGrain({ c, colors, tint, reached, cx, cy, R, angle, salt }: Look) {
  const box = () => c.fillRect(cx - R - 2, cy - R - 2, 2 * R + 4, 2 * R + 4)
  c.fillStyle = colors.plate
  box()
  if (!reached.etched) return
  // Orientation contrast: each grain a slightly different shade of its branch tint.
  c.fillStyle = rgba(tint, (colors.dark ? 0.34 : 0.26) + (salt % 7) * 0.035 + (reached.gold ? 0.1 : 0))
  box()
  c.save()
  c.translate(cx, cy)
  c.rotate(angle)
  c.strokeStyle = rgba(colors['etch-ink'], colors.dark ? 0.1 : 0.07)
  c.lineWidth = 1
  c.beginPath()
  for (let y = -R; y < R; y += 5) {
    c.moveTo(-R, y)
    c.lineTo(R, y)
  }
  c.stroke()
  if (reached.twins) {
    // Annealing twins: two straight-sided lighter bands.
    const w = Math.max(4, R * 0.16)
    c.fillStyle = rgba(WHITE, colors.dark ? 0.16 : 0.42)
    c.fillRect(-R, -R * 0.35, 2 * R, w)
    c.fillRect(-R, R * 0.2, 2 * R, w * 0.7)
    c.strokeStyle = rgba(tint, 0.9)
    c.beginPath()
    for (const [y, h] of [
      [-R * 0.35, w],
      [R * 0.2, w * 0.7],
    ]) {
      c.moveTo(-R, y)
      c.lineTo(R, y)
      c.moveTo(-R, y + h)
      c.lineTo(R, y + h)
    }
    c.stroke()
  }
  c.restore()
  if (reached.facets) {
    // Facets: three faces from a point just off the centre (light, shadow, plain) with ridge lines.
    const [ax, ay] = apex(cx, cy, R, angle)
    const a0 = angle * 2 + 0.4
    const ang = [a0, a0 + 2, a0 + 4.1]
    const wedge = (a: number, b: number) => {
      c.beginPath()
      c.moveTo(ax, ay)
      c.arc(ax, ay, R * 3, a, b)
      c.closePath()
    }
    wedge(ang[0], ang[1])
    c.fillStyle = rgba(WHITE, colors.dark ? 0.14 : 0.34)
    c.fill()
    wedge(ang[1], ang[2])
    c.fillStyle = rgba(colors['etch-ink'], colors.dark ? 0.22 : 0.14)
    c.fill()
    c.strokeStyle = rgba(colors['etch-ink'], 0.55)
    c.lineWidth = 1
    c.beginPath()
    for (const a of ang) {
      c.moveTo(ax, ay)
      c.lineTo(ax + Math.cos(a) * R * 3, ay + Math.sin(a) * R * 3)
    }
    c.stroke()
  }
}

const apex = (cx: number, cy: number, R: number, angle: number): [number, number] => [
  cx + Math.cos(angle) * R * 0.12,
  cy + Math.sin(angle) * R * 0.12,
]

/** Bragg glint: a four-point sparkle with curved sides and a soft halo. */
function drawGlint(c: CanvasRenderingContext2D, colors: Colors, x: number, y: number, L: number, flare = 0) {
  c.save()
  c.translate(x, y)
  c.rotate(flare * 0.3)
  const star = () => {
    c.beginPath()
    c.moveTo(0, -L)
    c.quadraticCurveTo(0, 0, L * 0.75, 0)
    c.quadraticCurveTo(0, 0, 0, L)
    c.quadraticCurveTo(0, 0, -L * 0.75, 0)
    c.quadraticCurveTo(0, 0, 0, -L)
  }
  c.shadowColor = rgba(WHITE, 0.9)
  c.shadowBlur = 8 + flare * 10
  c.fillStyle = WHITE
  star()
  c.fill()
  c.shadowBlur = 0
  if (!colors.dark) {
    c.strokeStyle = rgba(colors['etch-ink'], 0.35)
    c.lineWidth = 0.8
    star()
    c.stroke()
  }
  c.restore()
}

/** A small hexagonal grain showing the effects up to one milestone (for the card and the next-milestone line). */
export function MilestoneSwatch({
  upTo,
  branch,
  size = 28,
  theme,
}: {
  upTo: MilestoneKey | 'locked'
  branch: string
  size?: number
  theme: number
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current
    const c = cv?.getContext('2d')
    if (!cv || !c) return
    const colors = readColors()
    const d = Math.min(2, window.devicePixelRatio || 1)
    cv.width = size * d
    cv.height = size * d
    c.setTransform(d, 0, 0, d, 0, 0)
    const idx = upTo === 'locked' ? -1 : MILESTONES.findIndex((m) => m.key === upTo)
    const reached = Object.fromEntries(MILESTONES.map((m, i) => [m.key, i <= idx])) as Record<MilestoneKey, boolean>
    const w = size
    const poly = [
      [0.5, 0.06],
      [0.92, 0.3],
      [0.9, 0.74],
      [0.48, 0.95],
      [0.1, 0.72],
      [0.08, 0.28],
    ].map(([x, y]) => [x * w, y * w])
    const path = new Path2D()
    poly.forEach(([x, y], i) => (i ? path.lineTo(x, y) : path.moveTo(x, y)))
    path.closePath()
    c.clearRect(0, 0, w, w)
    c.save()
    c.clip(path)
    fillGrain({
      c,
      colors,
      tint: colors[TINT[branch]],
      reached,
      cx: w / 2,
      cy: w / 2,
      R: w * 0.6,
      angle: 0.5,
      salt: 3,
    })
    c.restore()
    if (reached.gold) {
      c.strokeStyle = colors.gold
      c.lineWidth = 2.5
      c.stroke(path)
    }
    c.strokeStyle = rgba(colors['etch-ink'], reached.etched ? 0.85 : 0.3)
    c.lineWidth = 1.2
    c.stroke(path)
    if (reached.glint) drawGlint(c, colors, ...apex(w / 2, w / 2, w * 0.6, 0.5), w * 0.3)
  }, [upTo, branch, size, theme])
  return <canvas ref={ref} className="milestone-swatch" style={{ width: size, height: size }} aria-hidden="true" />
}

function statusLabel(g: GrainInfo): string {
  return g.status === 'mastered' ? 'Mastered' : g.status === 'learned' ? 'Learned' : g.status === 'available' ? 'Ready to start' : 'Locked'
}

function describe(g: GrainInfo): string {
  const s = g.sessions ? `, ${g.sessions} session${g.sessions === 1 ? '' : 's'}` : ''
  return `${g.node.title}: ${statusLabel(g).toLowerCase()}${s}.`
}

/** Remembers how many milestones each grain had last time, and returns the grains that grew since. */
function takeGrowth(infos: GrainInfo[]): {
  grown: Set<string>
  nucleated: Set<string>
} {
  const grown = new Set<string>()
  const nucleated = new Set<string>()
  try {
    const raw = localStorage.getItem(SEEN_KEY)
    const seen = raw ? (JSON.parse(raw) as Record<string, number>) : null
    const now: Record<string, number> = {}
    for (const g of infos) {
      const n = milestoneCount(g)
      if (n) now[g.node.id] = n
      if (!seen) continue
      const before = seen[g.node.id] ?? 0
      if (n > before) (before === 0 ? nucleated : grown).add(g.node.id)
    }
    localStorage.setItem(SEEN_KEY, JSON.stringify(now))
  } catch {
    // Storage unavailable: no growth animation.
  }
  return { grown, nucleated }
}

// The etch-in sweep plays once per app open.
let introPlayed = false

export function Specimen({
  progress,
  onStart,
  onChapter,
  onTree,
}: {
  progress: Progress
  onStart: (nodeId: string) => void
  onChapter: (nodeId: string) => void
  onTree: () => void
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const scopeRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const theme = useThemeKey()
  const infos = useMemo(() => GRAINS.map((g) => grainInfo(progress, nodeById(g.id))), [progress])
  const [open, setOpen] = useState<{ index: number; byKey: boolean } | null>(null)
  const [focusIdx, setFocusIdx] = useState(-1)
  const [announce, setAnnounce] = useState('')
  const [cardPos, setCardPos] = useState<{ left: number; top: number }>({
    left: 0,
    top: 0,
  })

  // Everything the animation loop needs, kept in a ref so the loop never restarts.
  const live = useRef({
    infos,
    colors: null as Colors | null,
    size: 0,
    dpr: 1,
    start: 0,
    intro: !introPlayed && !prefersReducedMotion(),
    anims: [] as { id: string; kind: 'grow' | 'burst'; start: number }[],
    ripples: [] as { x: number; y: number; start: number }[],
    focus: -1,
    focused: false,
    reduced: prefersReducedMotion(),
    visible: true,
    raf: 0,
  })

  const draw = useCallback((now: number) => {
    const L = live.current
    const cv = canvasRef.current
    const c = cv?.getContext('2d')
    if (!cv || !c || !L.size || !L.colors) return
    const colors = L.colors
    const size = L.size
    const toPx = (x: number, y: number): [number, number] => [(x * 0.5 + 0.5) * size, (y * 0.5 + 0.5) * size]
    const pathOf = (g: Grain, inset = 0) => {
      const p = new Path2D()
      g.poly.forEach(([x, y], i) => {
        const [px, py] = toPx(g.centre[0] + (x - g.centre[0]) * (1 - inset), g.centre[1] + (y - g.centre[1]) * (1 - inset))
        if (i) p.lineTo(px, py)
        else p.moveTo(px, py)
      })
      p.closePath()
      return p
    }
    c.setTransform(L.dpr, 0, 0, L.dpr, 0, 0)
    c.clearRect(0, 0, size, size)
    c.lineJoin = 'round'
    GRAINS.forEach((g, i) => {
      const info = L.infos[i]
      const tint = colors[TINT[g.branch]]
      const path = pathOf(g)
      const [cx, cy] = toPx(g.centre[0], g.centre[1])
      const R = (g.outer * size) / 2
      const grow = L.anims.find((a) => a.id === g.id && a.kind === 'grow')
      let k = L.intro ? ease((now - L.start - Math.hypot(g.centre[0], g.centre[1]) * 900) / 700) : 1
      if (grow) k = ease((now - grow.start) / 1400)
      c.save()
      c.clip(path)
      if (k < 1 && info.reached.etched) {
        // Nucleation and growth: the etched grain spreads out from its seed.
        fillGrain({
          c,
          colors,
          tint,
          reached: { ...info.reached, etched: false },
          cx,
          cy,
          R,
          angle: g.angle,
          salt: g.salt,
        })
        const [sx, sy] = toPx(g.seed[0], g.seed[1])
        c.beginPath()
        c.arc(sx, sy, Math.max(0.1, k * R * 2.2), 0, Math.PI * 2)
        c.clip()
      }
      fillGrain({
        c,
        colors,
        tint,
        reached: info.reached,
        cx,
        cy,
        R,
        angle: g.angle,
        salt: g.salt,
      })
      c.restore()
      if (info.reached.gold) {
        c.strokeStyle = colors.gold
        c.lineWidth = 3
        c.stroke(pathOf(g, 0.04))
      }
      c.strokeStyle = rgba(colors['etch-ink'], info.reached.etched ? 0.85 : 0.22)
      c.lineWidth = info.reached.etched ? 1.6 : 0.8
      c.stroke(path)
      if (info.reached.glint) {
        const flare = L.reduced ? 0 : Math.pow(Math.max(0, Math.sin(now / 1100 + g.salt)), 12)
        const [ax, ay] = apex(cx, cy, R, g.angle)
        drawGlint(c, colors, ax, ay, Math.max(7, Math.min(17, R * 0.45)) * (1 + 0.4 * flare), flare)
      }
      if (info.status === 'available') {
        // A nucleus marks a skill you can start now.
        const [nx, ny] = toPx(g.seed[0], g.seed[1])
        const ph = L.reduced ? 0.5 : (Math.sin(now / 520 + g.salt) + 1) / 2
        c.fillStyle = rgba(tint, 0.25 + 0.25 * ph)
        c.beginPath()
        c.arc(nx, ny, 5 + ph * 5, 0, Math.PI * 2)
        c.fill()
        c.fillStyle = tint
        c.beginPath()
        c.arc(nx, ny, 3.2, 0, Math.PI * 2)
        c.fill()
      }
      if (info.today) {
        const ph = L.reduced ? 0.6 : (Math.sin(now / 700 + g.salt) + 1) / 2
        c.strokeStyle = rgba(colors.accent, 0.35 + 0.5 * ph)
        c.lineWidth = 2 + ph * 2
        c.stroke(pathOf(g, 0.08))
      }
    })
    if (!L.reduced) {
      // A slow beam of light turning across the specimen.
      const g = c.createConicGradient?.(now / 7000, size / 2, size / 2)
      if (g) {
        g.addColorStop(0, rgba(colors.accent, 0))
        g.addColorStop(0.06, rgba(colors.accent, colors.dark ? 0.1 : 0.14))
        g.addColorStop(0.14, rgba(colors.accent, 0))
        g.addColorStop(1, rgba(colors.accent, 0))
        c.fillStyle = g
        c.beginPath()
        c.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2)
        c.fill()
      }
    }
    for (let i = L.anims.length - 1; i >= 0; i--) {
      const a = L.anims[i]
      const t = (now - a.start) / (a.kind === 'grow' ? 1400 : 1000)
      if (a.kind === 'burst') {
        const g = GRAINS.find((x) => x.id === a.id)!
        const [x, y] = toPx(g.centre[0], g.centre[1])
        c.fillStyle = rgba(colors.gold, Math.max(0, 1 - t))
        for (let j = 0; j < 10; j++) {
          const ang = (j / 10) * Math.PI * 2
          const d = 8 + ease(t) * g.outer * size * 0.9
          c.beginPath()
          c.arc(x + Math.cos(ang) * d, y + Math.sin(ang) * d, 3, 0, Math.PI * 2)
          c.fill()
        }
      }
      if (t >= 1) L.anims.splice(i, 1)
    }
    for (let i = L.ripples.length - 1; i >= 0; i--) {
      const r = L.ripples[i]
      const t = (now - r.start) / 600
      c.strokeStyle = rgba(colors.text, Math.max(0, 0.5 * (1 - t)))
      c.lineWidth = 2
      c.beginPath()
      c.arc(r.x, r.y, 6 + t * 40, 0, Math.PI * 2)
      c.stroke()
      if (t >= 1) L.ripples.splice(i, 1)
    }
    if (L.intro && now - L.start > 2000) {
      L.intro = false
      introPlayed = true
    }
    if (L.focused && L.focus >= 0) {
      c.strokeStyle = colors.text
      c.lineWidth = 3
      c.setLineDash([5, 4])
      c.stroke(pathOf(GRAINS[L.focus], 0.1))
      c.setLineDash([])
    }
  }, [])

  // The loop runs only while the specimen is on screen, the page is visible and motion is allowed.
  const kick = useCallback(() => {
    const L = live.current
    const tick = (now: number) => {
      draw(now)
      const busy = L.anims.length > 0 || L.ripples.length > 0 || L.intro
      if (L.visible && document.visibilityState === 'visible' && (!L.reduced || busy)) L.raf = requestAnimationFrame(tick)
      else L.raf = 0
    }
    if (!L.raf) L.raf = requestAnimationFrame(tick)
  }, [draw])

  useEffect(() => {
    const L = live.current
    L.infos = infos
    L.focus = focusIdx
    L.colors = readColors()
    kick()
  }, [theme, infos, focusIdx, kick])

  useEffect(() => {
    const L = live.current
    L.start = performance.now()
    const cv = canvasRef.current!
    const ro = new ResizeObserver(() => {
      const w = cv.getBoundingClientRect().width
      L.dpr = Math.min(2, window.devicePixelRatio || 1)
      L.size = w
      cv.width = Math.round(w * L.dpr)
      cv.height = Math.round(w * L.dpr)
      kick()
    })
    ro.observe(cv)
    const io = new IntersectionObserver(([e]) => {
      L.visible = e.isIntersecting
      if (L.visible) kick()
    })
    io.observe(cv)
    const onVis = () => kick()
    document.addEventListener('visibilitychange', onVis)
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    const onMotion = () => {
      L.reduced = prefersReducedMotion()
      kick()
    }
    mq?.addEventListener?.('change', onMotion)
    // Grains that grew since the last visit nucleate or flash once.
    const { grown, nucleated } = takeGrowth(L.infos)
    if (!L.reduced) {
      const t = performance.now() + (L.intro ? 1200 : 300)
      for (const id of nucleated) L.anims.push({ id, kind: 'grow', start: t })
      for (const id of grown) L.anims.push({ id, kind: 'burst', start: t })
    }
    kick()
    return () => {
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      mq?.removeEventListener?.('change', onMotion)
      cancelAnimationFrame(L.raf)
      L.raf = 0
    }
  }, [kick])

  // Card placement beside the grain (phones show it as a bottom sheet instead, see CSS).
  useEffect(() => {
    if (!open) return
    const scope = scopeRef.current
    const card = cardRef.current
    if (!scope || !card) return
    const W = scope.clientWidth
    const g = GRAINS[open.index]
    const gx = (g.centre[0] * 0.5 + 0.5) * W
    const gy = (g.centre[1] * 0.5 + 0.5) * W
    const cw = card.offsetWidth
    const ch = card.offsetHeight
    let left = gx + 24
    if (left + cw > W + 40) left = gx - cw - 24
    setCardPos({
      left: Math.max(-20, Math.min(left, W - cw + 40)),
      top: Math.max(-10, Math.min(gy - ch / 2, W - ch + 10)),
    })
    if (open.byKey) card.querySelector<HTMLButtonElement>('.grain-card-close')?.focus()
  }, [open])

  const close = useCallback((refocus = true) => {
    setOpen(null)
    if (refocus) canvasRef.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node
      if (!cardRef.current?.contains(t) && t !== canvasRef.current) close(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open, close])

  const onClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const L = live.current
    const r = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    const i = grainAt(GRAINS, (x / r.width) * 2 - 1, (y / r.height) * 2 - 1)
    if (i < 0) return
    if (!L.reduced) L.ripples.push({ x, y, start: performance.now() })
    setFocusIdx(i)
    setOpen({ index: i, byKey: false })
    kick()
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLCanvasElement>) => {
    const dirs: Record<string, [number, number]> = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
    }
    const cur = focusIdx < 0 ? 0 : focusIdx
    if (dirs[e.key]) {
      e.preventDefault()
      const next = focusIdx < 0 ? 0 : grainToward(GRAINS, cur, ...dirs[e.key])
      setFocusIdx(next)
      setAnnounce(describe(infos[next]))
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      setFocusIdx(cur)
      setOpen({ index: cur, byKey: true })
    }
  }

  const g = open ? infos[open.index] : null
  const grain = open ? GRAINS[open.index] : null
  const branchName = (id: string) => branches.find((b) => b.id === id)?.name ?? ''

  return (
    <div className="specimen-scope" ref={scopeRef}>
      <canvas
        ref={canvasRef}
        className="specimen-canvas"
        tabIndex={0}
        role="img"
        aria-label="Your microstructure: one grain per skill. Use the arrow keys to move between grains and Enter to open one."
        aria-describedby="specimen-live"
        onClick={onClick}
        onKeyDown={onKeyDown}
        onFocus={() => {
          live.current.focused = true
          if (focusIdx < 0) {
            setFocusIdx(0)
            setAnnounce(describe(infos[0]))
          }
          kick()
        }}
        onBlur={() => {
          live.current.focused = false
          kick()
        }}
      />
      <span id="specimen-live" className="sr-only" aria-live="polite">
        {announce}
      </span>
      {g && grain && (
        <div
          className="grain-card"
          ref={cardRef}
          role="dialog"
          aria-labelledby="grain-card-title"
          style={{ left: cardPos.left, top: cardPos.top }}
        >
          <button type="button" className="grain-card-close" aria-label="Close" onClick={() => close()}>
            <Icon name="x" size={20} />
          </button>
          <p className="lesson-branch">
            {branchName(grain.branch)} · skill {grain.tier} of {grain.of}
          </p>
          <h3 id="grain-card-title">
            <RichText text={g.node.title} />
          </h3>
          <span className={`grain-chip is-${g.status}`}>
            {g.status === 'mastered' && <Icon name="check" size={14} />}
            {g.status === 'locked' && <Icon name="lock" size={14} />}
            {statusLabel(g)}
            {g.sessions > 0 && ` · ${g.sessions} session${g.sessions === 1 ? '' : 's'}`}
          </span>
          <ul className="grain-ladder" aria-label="Milestones for this grain">
            {MILESTONES.map((m) => {
              const done = g.reached[m.key]
              const next = g.next?.milestone.key === m.key
              const prog = done ? 'Done' : m.sessions ? `${Math.min(g.sessions, m.sessions)}/${m.sessions}` : m.need
              return (
                <li key={m.key} className={done ? 'is-done' : next ? 'is-next' : ''}>
                  <MilestoneSwatch upTo={m.key} branch={grain.branch} theme={theme} />
                  <span>{m.name}</span>
                  <small>{prog}</small>
                </li>
              )
            })}
          </ul>
          <div className="grain-card-actions">
            {g.status === 'locked' ? (
              <button type="button" className="secondary" onClick={onTree}>
                See what it needs
              </button>
            ) : (
              <>
                <button type="button" className="primary" onClick={() => onStart(g.node.id)}>
                  <Icon name="play" size={18} /> {g.status === 'available' ? 'Start' : 'Practice'}
                </button>
                <button type="button" className="secondary" onClick={() => onChapter(g.node.id)}>
                  <Icon name="book" size={18} /> Chapter
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
