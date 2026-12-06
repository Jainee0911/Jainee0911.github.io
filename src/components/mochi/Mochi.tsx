import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react"
import { MoonIcon } from "lucide-react"
import { useCallback, useEffect, useRef, useState } from "react"
import { BunnyArt, type Pose } from "@/components/mochi/BunnyArt"
import { firstTime, onMochi } from "@/lib/mochi"
import { cn } from "@/lib/utils"

/*
 * Mochi lives ON the page, not over it.
 *
 * Perches: any element with `data-perch="<fx>"` is somewhere she can sit,
 * on its top edge at fraction fx of its width. She tilts with tilted cards
 * and rides along when a card moves. Optional attributes:
 *   data-perch-min / data-perch-max  how far along the edge she may walk
 *   data-perch-say                   a line she says the first time she lands
 *   data-perch-start                 where she first pops up
 *
 * Getting around: hover a perch for a moment and she hops over to it, in an
 * arc. When you scroll and her perch leaves the screen, she picks the best
 * perch in view. If it's far away she burrows down and pops out of the new
 * perch instead of flying across the page. Touch: tap a card to call her.
 * While the cursor is over her perch she shuffles along the edge toward it.
 *
 * Being a bunny: eyes follow the cursor, she blinks, washes her face when
 * you go quiet, and curls up asleep after a while. Click to pet her; three
 * quick pets make her binky (a happy flip). The moon button tucks her into
 * a burrow in the corner until you call her back.
 */

const W = 62
const H = Math.round((W * 106) / 100)
const GROOM_AFTER = 9_000
const SLEEP_AFTER = 24_000

type Perch = { el: HTMLElement; fx: number }
type Pt = { x: number; y: number; sx: number; sy: number; angle: number }
type Trip =
  | {
      kind: "jump"
      to: Perch
      from: { x: number; y: number; angle: number }
      t0: number
      dur: number
      lift: number
      spin: boolean
    }
  | { kind: "dig"; to: Perch | null; t0: number }
  | { kind: "emerge"; t0: number }

type Line = { text: string; from?: HTMLElement }
type Bubble = Line & { id: number; align: "left" | "center" | "right" | "side" }

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2)
const easeOutBack = (t: number) => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2

/** The point on an element's top edge at fraction fx, following its rotation. */
function edgePoint(el: HTMLElement, fx: number): Pt {
  const r = el.getBoundingClientRect()
  const cs = getComputedStyle(el)
  let angle = 0
  let scale = 1
  if (cs.transform && cs.transform !== "none") {
    const m = new DOMMatrixReadOnly(cs.transform)
    angle += Math.atan2(m.b, m.a)
    scale = Math.hypot(m.a, m.b)
  }
  if (cs.rotate && cs.rotate !== "none") angle += (parseFloat(cs.rotate) * Math.PI) / 180
  const w = el.offsetWidth * scale
  const h = el.offsetHeight * scale
  const lx = (fx - 0.5) * w
  const ly = -h / 2
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)
  const sx = r.left + r.width / 2 + lx * cos - ly * sin
  const sy = r.top + r.height / 2 + lx * sin + ly * cos
  return { x: sx + window.scrollX, y: sy + window.scrollY, sx, sy, angle: (angle * 180) / Math.PI }
}

function perchOf(el: HTMLElement, fx?: number): Perch {
  return { el, fx: fx ?? (parseFloat(el.dataset.perch ?? "") || 0.2) }
}

function onScreen(pt: Pt) {
  return pt.sy > 110 && pt.sy < window.innerHeight - 24 && pt.sx > 24 && pt.sx < window.innerWidth - 24
}

/** The perch in view that is nearest where the reader's eyes probably are. */
function bestPerch(fromSx: number, exclude?: HTMLElement) {
  let best: HTMLElement | null = null
  let score = Infinity
  document.querySelectorAll<HTMLElement>("[data-perch]").forEach((el) => {
    if (el === exclude) return
    const pt = edgePoint(el, perchOf(el).fx)
    if (!onScreen(pt)) return
    const s = Math.abs(pt.sy - window.innerHeight * 0.6) + Math.abs(pt.sx - fromSx) * 0.35
    if (s < score) {
      score = s
      best = el
    }
  })
  return best as HTMLElement | null
}

function readHidden() {
  try {
    return localStorage.getItem("mochi-hidden") === "1"
  } catch {
    return false
  }
}

export function Mochi({ active }: { active: boolean }) {
  const reduce = useReducedMotion() ?? false
  const [hidden, setHidden] = useState(readHidden)
  const visible = active && !hidden

  // Where she is (document coordinates of her feet) and how she's tilted.
  const px = useMotionValue(-200)
  const py = useMotionValue(-200)
  const tilt = useMotionValue(0)
  const left = useTransform(px, (v) => v - W / 2)
  const top = useTransform(py, (v) => v - H)
  // Body language.
  const sqx = useSpring(1, { stiffness: 700, damping: 17 })
  const sqy = useSpring(1, { stiffness: 700, damping: 17 })
  const splay = useSpring(0, { stiffness: 360, damping: 8 })
  const spin = useMotionValue(0)
  const sink = useMotionValue(1)
  const sinkY = useTransform(sink, (v) => v * (H + 10))
  const lookX = useMotionValue(0)
  const lookY = useMotionValue(0)

  const [pose, setPoseState] = useState<Pose>("sit")
  const [blink, setBlink] = useState(false)
  const [blush, setBlush] = useState(false)
  const [hole, setHole] = useState(false)
  const [burst, setBurst] = useState(0)
  const [hearts, setHearts] = useState<number[]>([])
  const [bubble, setBubble] = useState<Bubble | null>(null)

  const poseRef = useRef<Pose>("sit")
  const perch = useRef<Perch | null>(null)
  const trip = useRef<Trip | null>(null)
  const screen = useRef<Pt | null>(null)
  const pointer = useRef<{ x: number; y: number } | null>(null)
  const hoverEl = useRef<HTMLElement | null>(null)
  const hoverSince = useRef(0)
  const lastTrip = useRef(0)
  const lastScroll = useRef(0)
  const needsCheck = useRef(false)
  const lastActive = useRef(0)
  const groomed = useRef(false)
  const pets = useRef<number[]>([])
  const queue = useRef<Line[]>([])
  const shown = useRef<Bubble | null>(null)
  const talking = useRef(false)

  const setPose = useCallback((p: Pose) => {
    poseRef.current = p
    setPoseState(p)
  }, [])

  /** A pose that lasts a moment, unless something else happened meanwhile. */
  const flash = useCallback(
    (p: Pose, ms: number) => {
      setPose(p)
      setTimeout(() => {
        if (poseRef.current === p) setPose("sit")
      }, ms)
    },
    [setPose]
  )

  /* ---------------- speech ---------------- */

  const say = useCallback((text: string, once?: string, from?: HTMLElement) => {
    if (once && !firstTime(once)) return
    if (queue.current.length >= 2) queue.current.shift()
    queue.current.push({ text, from })
    if (talking.current) return
    const next = () => {
      const line = queue.current.shift()
      if (!line) {
        talking.current = false
        return
      }
      talking.current = true
      const sx = screen.current?.sx ?? window.innerWidth / 2
      const sy = screen.current?.sy ?? window.innerHeight
      // Near the top the bubble would sit on the nav, so put it beside her.
      const align =
        sy < 200 && sx < window.innerWidth - 300
          ? "side"
          : sx < 130
            ? "left"
            : sx > window.innerWidth - 130
              ? "right"
              : "center"
      const id = performance.now()
      const b: Bubble = { ...line, id, align }
      shown.current = b
      setBubble(b)
      setTimeout(() => {
        setBubble((cur) => (cur?.id === id ? null : cur))
        setTimeout(next, 400)
      }, Math.min(5200, 1900 + line.text.length * 45))
    }
    next()
  }, [])

  /* ---------------- getting around ---------------- */

  const emerge = useCallback(() => {
    trip.current = { kind: "emerge", t0: performance.now() }
    sink.set(1)
    setHole(true)
    setBurst((b) => b + 1)
  }, [sink])

  const travel = useCallback(
    (to: Perch, opts: { lift?: number; spin?: boolean } = {}) => {
      const now = performance.now()
      lastTrip.current = now
      const from = perch.current
      if (poseRef.current === "sleep" || poseRef.current === "groom") setPose("sit")
      if (from && to.el !== from.el) {
        queue.current = queue.current.filter((l) => !l.from || l.from === to.el)
        if (shown.current?.from && shown.current.from !== to.el) {
          shown.current = null
          setBubble(null)
        }
      }

      if (reduce || !from || !from.el.isConnected) {
        perch.current = to
        trip.current = null
        sink.set(0)
        return
      }
      const a = edgePoint(from.el, from.fx)
      const b = edgePoint(to.el, to.fx)
      const dist = Math.hypot(b.x - a.x, b.y - a.y)

      if (dist > Math.max(760, window.innerHeight * 0.95)) {
        // Too far to jump: burrow and pop out of the new perch.
        if (onScreen(a)) {
          trip.current = { kind: "dig", to, t0: now }
          setHole(true)
          setBurst((n) => n + 1)
        } else {
          perch.current = to
          emerge()
        }
        return
      }

      const lift = opts.lift ?? 34 + dist * 0.2 + Math.max(0, a.y - b.y) * 0.35
      trip.current = {
        kind: "jump",
        to,
        from: { x: a.x, y: a.y, angle: a.angle },
        t0: now + 110,
        dur: clamp(280 + dist * 0.55, 300, 820),
        lift: lift * 2, // a quadratic curve peaks at half its control height
        spin: Boolean(opts.spin),
      }
      // Crouch before take-off.
      sqx.set(1.14)
      sqy.set(0.8)
      splay.set(12)
    },
    [emerge, reduce, setPose, sink, splay, sqx, sqy]
  )

  const land = useCallback(
    (to: Perch) => {
      perch.current = to
      trip.current = null
      spin.set(0)
      if (poseRef.current === "air") setPose("sit")
      sqx.set(1.2)
      sqy.set(0.78)
      splay.set(28)
      setTimeout(() => {
        sqx.set(1)
        sqy.set(1)
        splay.set(0)
      }, 90)
      const line = to.el.dataset.perchSay
      if (line) say(line, `perch:${line}`, to.el)
    },
    [say, setPose, spin, splay, sqx, sqy]
  )

  const hopInPlace = useCallback(
    (lift: number, withSpin = false) => {
      const p = perch.current
      if (p && !trip.current) travel(p, { lift, spin: withSpin })
    },
    [travel]
  )

  const wake = useCallback(() => {
    lastActive.current = performance.now()
    groomed.current = false
    if (poseRef.current === "sleep") {
      flash("surprised", 900)
      hopInPlace(14)
    }
  }, [flash, hopInPlace])

  /* ---------------- arriving ---------------- */

  useEffect(() => {
    if (!visible) return
    lastActive.current = performance.now()
    const t = setTimeout(() => {
      const start = document.querySelector<HTMLElement>("[data-perch-start]")
      const startOk = start && onScreen(edgePoint(start, perchOf(start).fx))
      const el = startOk ? start : (bestPerch(window.innerWidth / 2) ?? start)
      if (!el) return
      perch.current = perchOf(el)
      if (reduce) sink.set(0)
      else emerge()
      let met = false
      try {
        met = localStorage.getItem("mochi-met") === "1"
        localStorage.setItem("mochi-met", "1")
      } catch {
        /* private mode */
      }
      setTimeout(
        () => say(met ? "Welcome back!" : "Hi, I'm Mochi! Point at a card and I'll hop over.", "greeting"),
        600
      )
    }, 500)
    return () => clearTimeout(t)
  }, [emerge, reduce, say, sink, visible])

  /* ---------------- input ---------------- */

  useEffect(() => {
    if (!visible) return

    const onMove = (e: PointerEvent) => {
      pointer.current = { x: e.clientX, y: e.clientY }
      wake()
      if (e.pointerType !== "mouse") return
      const el = (e.target as Element | null)?.closest?.<HTMLElement>("[data-perch]") ?? null
      if (el !== hoverEl.current) {
        hoverEl.current = el
        hoverSince.current = performance.now()
      }
    }
    const onDown = (e: PointerEvent) => {
      wake()
      if (e.pointerType === "mouse") return
      const el = (e.target as Element | null)?.closest?.<HTMLElement>("[data-perch]")
      if (el && el !== perch.current?.el && !trip.current) travel(perchOf(el))
    }
    const onFocus = (e: FocusEvent) => {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>("[data-perch]") ?? null
      if (el && el !== hoverEl.current) {
        hoverEl.current = el
        hoverSince.current = performance.now() - 300
      }
    }
    const onScroll = () => {
      wake()
      lastScroll.current = performance.now()
      needsCheck.current = true
    }
    const onLeave = () => {
      hoverEl.current = null
      pointer.current = null
    }

    window.addEventListener("pointermove", onMove, { passive: true })
    window.addEventListener("pointerdown", onDown, { passive: true })
    window.addEventListener("focusin", onFocus)
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("keydown", wake)
    document.documentElement.addEventListener("pointerleave", onLeave)
    return () => {
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerdown", onDown)
      window.removeEventListener("focusin", onFocus)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("keydown", wake)
      document.documentElement.removeEventListener("pointerleave", onLeave)
    }
  }, [travel, visible, wake])

  // Things happening elsewhere on the page.
  useEffect(() => {
    if (!visible) return
    return onMochi((ev) => {
      if (ev.type === "say") {
        say(ev.text, ev.once)
        if (ev.mood) flash(ev.mood === "wide" ? "surprised" : "happy", 1200)
      } else if (ev.type === "cheer") {
        flash("happy", 1100)
        hopInPlace(26)
        if (ev.text) say(ev.text, ev.once)
      } else {
        wake()
        flash("surprised", 1300)
      }
    })
  }, [flash, hopInPlace, say, visible, wake])

  // Blinking.
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>
    const loop = () => {
      t = setTimeout(
        () => {
          setBlink(true)
          setTimeout(() => setBlink(false), 120)
          loop()
        },
        2000 + Math.random() * 3500
      )
    }
    loop()
    return () => clearTimeout(t)
  }, [])

  /* ---------------- every frame ---------------- */

  useAnimationFrame(() => {
    if (!visible || document.hidden) return
    const p = perch.current
    if (!p) return
    const now = performance.now()
    const tr = trip.current

    if (!p.el.isConnected && !tr) {
      const el = bestPerch(window.innerWidth / 2)
      if (el) perch.current = perchOf(el)
      return
    }

    // Eyes follow the cursor.
    const s = screen.current
    if (s && pointer.current) {
      const dx = pointer.current.x - s.sx
      const dy = pointer.current.y - (s.sy - H * 0.35)
      const d = Math.hypot(dx, dy) || 1
      lookX.set((dx / d) * 2.4)
      lookY.set((dy / d) * 1.8)
    }

    if (!tr) {
      const pt = edgePoint(p.el, p.fx)
      px.set(pt.x)
      py.set(pt.y)
      tilt.set(pt.angle)
      screen.current = pt
      if (poseRef.current === "sleep") return

      // Scrolled away from her? Find a perch in view.
      if (needsCheck.current && now - lastScroll.current > 220) {
        needsCheck.current = false
        if (!onScreen(pt)) {
          const el = bestPerch(pt.sx, p.el)
          if (el) travel(perchOf(el))
          return
        }
      }

      // Visit what the reader is pointing at.
      const h = hoverEl.current
      if (h && h !== p.el && now - hoverSince.current > 650 && now - lastTrip.current > 1100) {
        const hp = perchOf(h)
        if (onScreen(edgePoint(h, hp.fx))) {
          travel(hp)
          return
        }
      }

      // Shuffle along the edge toward the cursor.
      if (h === p.el && pointer.current && now - lastTrip.current > 450) {
        const r = p.el.getBoundingClientRect()
        const min = parseFloat(p.el.dataset.perchMin ?? "") || 0.05
        const max = parseFloat(p.el.dataset.perchMax ?? "") || 0.62
        const want = clamp((pointer.current.x - r.left) / r.width, min, max)
        const delta = (want - p.fx) * p.el.offsetWidth
        if (Math.abs(delta) > 34) {
          const step = Math.sign(delta) * Math.min(Math.abs(delta), 48)
          travel({ el: p.el, fx: p.fx + step / p.el.offsetWidth }, { lift: 12 })
          return
        }
      }

      // Quiet time: wash, then nap.
      const idle = now - lastActive.current
      if (idle > SLEEP_AFTER) {
        setPose("sleep")
      } else if (idle > GROOM_AFTER && !groomed.current && poseRef.current === "sit") {
        groomed.current = true
        flash("groom", 2600)
      }
      return
    }

    if (tr.kind === "jump") {
      if (now < tr.t0) return // still crouching
      if (poseRef.current !== "air" && !tr.spin && poseRef.current !== "happy") setPose("air")
      const t = Math.min(1, (now - tr.t0) / tr.dur)
      const b = edgePoint(tr.to.el, tr.to.fx)
      const cx = (tr.from.x + b.x) / 2
      const cy = Math.min(tr.from.y, b.y) - tr.lift
      const u = 1 - t
      const x = u * u * tr.from.x + 2 * u * t * cx + t * t * b.x
      const y = u * u * tr.from.y + 2 * u * t * cy + t * t * b.y
      px.set(x)
      py.set(y)
      tilt.set(tr.from.angle + (b.angle - tr.from.angle) * t)
      const dir = Math.sign(b.x - tr.from.x)
      spin.set(tr.spin ? 360 * easeInOut(t) : dir * 10 * Math.sin(Math.PI * t))
      sqx.set(0.92)
      sqy.set(1.1)
      splay.set(t < 0.5 ? -10 : 18)
      screen.current = { ...b, sx: x - window.scrollX, sy: y - window.scrollY }
      if (t >= 1) land(tr.to)
      return
    }

    // Burrowing: glue to the current perch while sinking or rising.
    const pt = edgePoint(p.el, p.fx)
    px.set(pt.x)
    py.set(pt.y)
    tilt.set(pt.angle)
    screen.current = pt

    if (tr.kind === "dig") {
      const t = Math.min(1, (now - tr.t0) / 320)
      sink.set(t * t)
      if (t >= 1) {
        if (tr.to) {
          perch.current = tr.to
          emerge()
        } else {
          trip.current = null
          setHole(false)
          setHidden(true)
        }
      }
    } else {
      const t = Math.min(1, (now - tr.t0) / 460)
      sink.set(1 - easeOutBack(t))
      if (t >= 1) {
        sink.set(0)
        setHole(false)
        land(p)
      }
    }
  })

  /* ---------------- you and Mochi ---------------- */

  const pet = () => {
    wake()
    const now = performance.now()
    pets.current = [...pets.current.filter((t) => now - t < 1300), now]
    const id = now
    setHearts((hs) => [...hs.slice(-5), id])
    setTimeout(() => setHearts((hs) => hs.filter((v) => v !== id)), 1000)
    if (pets.current.length >= 3) {
      pets.current = []
      flash("happy", 1300)
      hopInPlace(64, true)
      say("That's a binky. It means I'm very happy!", "binky")
    } else {
      flash("happy", 800)
      hopInPlace(16)
    }
  }

  const tuckIn = () => {
    queue.current = []
    setBubble(null)
    try {
      localStorage.setItem("mochi-hidden", "1")
    } catch {
      /* private mode */
    }
    if (reduce || !perch.current) {
      setHidden(true)
      return
    }
    trip.current = { kind: "dig", to: null, t0: performance.now() }
    setHole(true)
    setBurst((n) => n + 1)
  }

  const callBack = () => {
    try {
      localStorage.removeItem("mochi-hidden")
    } catch {
      /* private mode */
    }
    perch.current = null
    trip.current = null
    setPose("sit")
    setHidden(false)
    setTimeout(() => say("I'm back!"), 1200)
  }

  const asleep = pose === "sleep"

  return (
    <>
      {visible ? (
        <motion.div
          className="pointer-events-none absolute top-0 left-0 z-30"
          style={{ x: left, y: top, rotate: tilt, width: W, height: H, originX: 0.5, originY: 1 }}
        >
          {/* speech */}
          <AnimatePresence>
            {bubble ? (
              <motion.p
                key={bubble.id}
                aria-hidden
                className={cn(
                  "absolute w-max max-w-[14rem] rounded-xl border-2 border-foreground bg-card px-3 py-2 text-[0.8rem] leading-snug font-semibold shadow-brutal-sm",
                  bubble.align !== "side" && "bottom-[calc(100%+0.75rem)]",
                  bubble.align === "left" && "-left-2",
                  bubble.align === "center" && "left-1/2 -translate-x-1/2",
                  bubble.align === "right" && "-right-2",
                  bubble.align === "side" && "bottom-1 left-[calc(100%+0.9rem)]"
                )}
                initial={{ opacity: 0, y: 8, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 420, damping: 26 }}
              >
                {bubble.text}
                <span
                  className={cn(
                    "absolute size-3 rotate-45 border-foreground bg-card",
                    bubble.align === "side"
                      ? "bottom-3 -left-[7px] border-b-2 border-l-2"
                      : "-bottom-[7px] border-r-2 border-b-2",
                    bubble.align === "left" && "left-6",
                    bubble.align === "center" && "left-1/2 -ml-1.5",
                    bubble.align === "right" && "right-6"
                  )}
                />
              </motion.p>
            ) : null}
          </AnimatePresence>

          {/* asleep */}
          <AnimatePresence>
            {asleep ? (
              <motion.div key="z" aria-hidden className="absolute -top-5 -right-3 font-heading text-primary" exit={{ opacity: 0 }}>
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="absolute text-lg [text-shadow:1.5px_1.5px_0_#000]"
                    initial={{ opacity: 0, x: 0, y: 0 }}
                    animate={{ opacity: [0, 1, 0], x: [0, 8 + i * 4], y: [0, -24] }}
                    transition={{ duration: 2.4, delay: i * 0.8, repeat: Infinity, ease: "easeOut" }}
                  >
                    z
                  </motion.span>
                ))}
              </motion.div>
            ) : null}
          </AnimatePresence>

          {/* hearts */}
          <AnimatePresence>
            {hearts.map((id, i) => (
              <motion.span
                key={id}
                aria-hidden
                className="absolute top-0 left-1/2 text-xl text-primary [text-shadow:1px_1px_0_#000]"
                initial={{ opacity: 1, y: 0, x: "-50%", scale: 0.5 }}
                animate={{ opacity: 0, y: -46, x: `${-50 + (i % 2 ? 70 : -70)}%`, scale: 1.15 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.95, ease: "easeOut" }}
              >
                ♥
              </motion.span>
            ))}
          </AnimatePresence>

          {/* the hole she burrows through */}
          <AnimatePresence>
            {hole ? (
              <motion.span
                key="hole"
                aria-hidden
                className="absolute -bottom-1 left-1/2 -ml-[23px] h-2.5 w-[46px] rounded-[50%] border-2 border-foreground bg-[#5c2340]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                exit={{ scaleX: 0, transition: { duration: 0.18 } }}
                transition={{ type: "spring", stiffness: 500, damping: 22 }}
              />
            ) : null}
          </AnimatePresence>
          {burst ? (
            <span key={burst} aria-hidden className="absolute bottom-0 left-1/2">
              {[-1, -0.5, 0, 0.5, 1].map((d, i) => (
                <motion.span
                  key={d}
                  className={cn(
                    "absolute size-2 rounded-full border border-foreground",
                    i % 2 ? "bg-secondary" : "bg-[#5c2340]"
                  )}
                  initial={{ x: 0, y: 0, opacity: 1 }}
                  animate={{ x: d * 30, y: [0, -18 - (1 - Math.abs(d)) * 10, 4], opacity: [1, 1, 0] }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />
              ))}
            </span>
          ) : null}

          {/* Mochi, clipped at her feet so she can sink into the hole */}
          <div className="group/mochi absolute -inset-x-4 -top-6 -bottom-1.5 overflow-hidden">
            <motion.div className="absolute top-6 left-4" style={{ y: sinkY, width: W, height: H }}>
              <motion.button
                type="button"
                onClick={pet}
                onPointerEnter={() => setBlush(true)}
                onPointerLeave={() => setBlush(false)}
                aria-label="Mochi the bunny. Pet her."
                className="pointer-events-auto block size-full rounded-[40%] focus-visible:outline-offset-4"
                style={{ scaleX: sqx, scaleY: sqy, originY: 1 }}
              >
                <motion.span className="block size-full" style={{ rotate: spin }}>
                  <BunnyArt
                    pose={pose}
                    blink={blink}
                    splay={splay}
                    lookX={lookX}
                    lookY={lookY}
                    blush={blush}
                    className="die-cut size-full"
                  />
                </motion.span>
              </motion.button>
            </motion.div>
          </div>
          <button
            type="button"
            onClick={tuckIn}
            aria-label="Tuck Mochi into her burrow"
            title="Tuck Mochi into her burrow"
            className={cn(
              "pointer-events-auto absolute -top-2 -right-6 grid size-7 place-items-center rounded-full border-2 border-foreground bg-lilac shadow-brutal-sm transition-opacity hover:opacity-100 focus-visible:opacity-100",
              blush ? "opacity-100" : "opacity-0"
            )}
          >
            <MoonIcon className="size-3.5" aria-hidden />
          </button>
        </motion.div>
      ) : null}

      <AnimatePresence>{active && hidden ? <Burrow key="burrow" onClick={callBack} /> : null}</AnimatePresence>
    </>
  )
}

/** Where Mochi naps. Her ears poke out; click to call her back. */
function Burrow({ onClick }: { onClick: () => void }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label="Bring Mochi back"
      title="Bring Mochi back"
      className="fixed right-4 bottom-0 z-30 h-12 w-20"
      initial={{ y: 56 }}
      animate={{ y: 0 }}
      exit={{ y: 56 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
    >
      <svg viewBox="0 0 80 48" aria-hidden className="die-cut size-full overflow-visible">
        <motion.g
          style={{ originX: 0.5, originY: 1 }}
          animate={{ rotate: [0, 0, -7, 0, 0] }}
          transition={{ duration: 3.4, times: [0, 0.7, 0.78, 0.86, 1], repeat: Infinity }}
        >
          <g stroke="#000" strokeWidth="3">
            <ellipse cx="33" cy="16" rx="6" ry="14" fill="#fff" transform="rotate(-8 33 16)" />
            <ellipse cx="47" cy="16" rx="6" ry="14" fill="#fff" transform="rotate(8 47 16)" />
          </g>
          <ellipse cx="33" cy="18" rx="2.6" ry="8.5" fill="var(--carnation)" transform="rotate(-8 33 18)" />
          <ellipse cx="47" cy="18" rx="2.6" ry="8.5" fill="var(--carnation)" transform="rotate(8 47 18)" />
        </motion.g>
        <path d="M4 48C8 30 24 24 40 24s32 6 36 24Z" fill="var(--carnation)" stroke="#000" strokeWidth="3" strokeLinejoin="round" />
        <ellipse cx="40" cy="38" rx="15" ry="6" fill="#5c2340" stroke="#000" strokeWidth="2.5" />
      </svg>
    </motion.button>
  )
}
