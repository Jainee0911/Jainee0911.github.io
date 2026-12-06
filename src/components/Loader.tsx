import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform } from "motion/react"
import { useEffect, useState } from "react"
import { BunnyArt } from "@/components/mochi/BunnyArt"
import { BowArt, DaisyArt, HeartArt, SparkleArt } from "@/components/stickers"

const SHEET = [
  { Art: HeartArt, at: 18, tilt: -10 },
  { Art: BowArt, at: 42, tilt: 8 },
  { Art: DaisyArt, at: 66, tilt: -6 },
  { Art: SparkleArt, at: 88, tilt: 12 },
]

const NAME = "Jainee".split("")

/**
 * Full-screen intro: a sticker sheet fills up while Mochi hops along the
 * progress bar. Progress eases toward 90% on its own, then waits for the
 * fonts and the page before it completes and calls onDone.
 */
export function Loader({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion()
  const progress = useMotionValue(0)
  const width = useTransform(progress, (v) => `${v}%`)
  const bunnyLeft = useTransform(progress, (v) => `calc(${v}% - 22px)`)
  const [pct, setPct] = useState(0)

  useMotionValueEvent(progress, "change", (v) => setPct(Math.round(v)))

  useEffect(() => {
    let cancelled = false
    const minTime = reduce ? 400 : 1800
    const head = animate(progress, 90, { duration: minTime / 1000, ease: [0.3, 0.7, 0.4, 1] })

    const pageLoaded = new Promise<void>((resolve) => {
      if (document.readyState === "complete") resolve()
      else window.addEventListener("load", () => resolve(), { once: true })
    })
    const minWait = new Promise((r) => setTimeout(r, minTime))

    Promise.all([document.fonts.ready, pageLoaded, minWait]).then(async () => {
      if (cancelled) return
      head.stop()
      await animate(progress, 100, { duration: reduce ? 0.15 : 0.4, ease: "easeOut" })
      if (!cancelled) setTimeout(onDone, reduce ? 100 : 380)
    })

    return () => {
      cancelled = true
      head.stop()
    }
  }, [onDone, progress, reduce])

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label={`Loading, ${pct}%`}
      className="pattern-dots fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-secondary px-6"
      style={{ backgroundSize: "22px 22px" }}
      initial={{ y: 0 }}
      exit={reduce ? { opacity: 0 } : { y: "-100%", transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] } }}
    >
      <motion.div
        className="w-full max-w-sm rounded-3xl border-2 border-foreground bg-card p-7 shadow-brutal-xl"
        initial={{ rotate: -2, scale: 0.92, opacity: 0 }}
        animate={{ rotate: -2, scale: 1, opacity: 1 }}
        exit={{ rotate: 4, scale: 0.9, transition: { duration: 0.35 } }}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
      >
        {/* The sticker sheet: each slot fills as progress passes its mark. */}
        <div className="grid grid-cols-4 gap-3">
          {SHEET.map(({ Art, at, tilt }) => {
            const placed = pct >= at
            return (
              <div
                key={at}
                className="relative grid aspect-square place-items-center rounded-2xl border-2 border-dashed border-foreground/40 bg-muted"
              >
                <motion.div
                  className="die-cut size-[78%]"
                  initial={false}
                  animate={placed ? { scale: 1, rotate: tilt, opacity: 1 } : { scale: 0.2, rotate: tilt - 40, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 420, damping: 14 }}
                >
                  <Art className="size-full" />
                </motion.div>
              </div>
            )
          })}
        </div>

        <p className="mt-7 flex justify-center font-heading text-5xl leading-none text-primary text-stroke [text-shadow:4px_4px_0_#000]">
          {NAME.map((ch, i) => (
            <motion.span
              key={i}
              className="inline-block"
              animate={reduce ? undefined : { y: [0, -10, 0] }}
              transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut", delay: i * 0.09 }}
            >
              {ch}
            </motion.span>
          ))}
        </p>

        <div className="mt-14 flex items-center gap-3">
          <div className="relative h-6 flex-1 rounded-full border-2 border-foreground bg-background">
            <div className="absolute inset-0 overflow-hidden rounded-full">
              <motion.div
                className="h-full border-r-2 border-foreground bg-primary"
                style={{
                  width,
                  backgroundImage:
                    "repeating-linear-gradient(-45deg, transparent 0 8px, rgb(255 255 255 / 0.35) 8px 16px)",
                }}
              />
            </div>
            {/* Mochi hops along the bar */}
            <motion.div className="absolute bottom-[calc(100%-4px)] w-11" style={{ left: bunnyLeft }}>
              <motion.div
                animate={reduce ? undefined : { y: [0, -12, 0], scaleY: [0.9, 1.08, 0.92] }}
                transition={{ duration: 0.42, repeat: Infinity, ease: "easeInOut" }}
                className="origin-bottom"
              >
                <BunnyArt className="die-cut size-11" />
              </motion.div>
            </motion.div>
          </div>
          <span className="w-14 text-right font-heading text-xl tabular-nums">{pct}%</span>
        </div>
        <p className="mt-3 text-center text-sm font-medium text-muted-foreground">
          Mochi is filling the sticker sheet
        </p>
      </motion.div>
    </motion.div>
  )
}
