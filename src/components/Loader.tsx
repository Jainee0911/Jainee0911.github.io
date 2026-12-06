import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react"
import { useEffect, useState } from "react"
import { BunnyArt } from "@/components/mochi/BunnyArt"

/**
 * A quiet intro: Mochi sits on a short bar while it fills, hops once when the
 * page is ready, and the screen fades away. Progress eases toward 90% on its
 * own, then waits for the fonts and the page before it completes.
 */
export function Loader({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion()
  const progress = useMotionValue(0)
  const width = useTransform(progress, (v) => `${v}%`)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false
    const minTime = reduce ? 300 : 1100
    const head = animate(progress, 90, { duration: minTime / 1000, ease: [0.3, 0.7, 0.4, 1] })

    const pageLoaded = new Promise<void>((resolve) => {
      if (document.readyState === "complete") resolve()
      else window.addEventListener("load", () => resolve(), { once: true })
    })
    const minWait = new Promise((r) => setTimeout(r, minTime))

    Promise.all([document.fonts.ready, pageLoaded, minWait]).then(async () => {
      if (cancelled) return
      head.stop()
      await animate(progress, 100, { duration: reduce ? 0.1 : 0.25, ease: "easeOut" })
      if (cancelled) return
      setReady(true)
      setTimeout(onDone, reduce ? 100 : 480)
    })

    return () => {
      cancelled = true
      head.stop()
    }
  }, [onDone, progress, reduce])

  return (
    <motion.div
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-[100] grid place-items-center bg-background"
      exit={{ opacity: 0, transition: { duration: reduce ? 0.15 : 0.4, ease: "easeOut" } }}
    >
      <div className="flex w-44 flex-col items-center">
        <motion.div
          className="origin-bottom"
          initial={reduce ? false : { y: 12, opacity: 0 }}
          animate={
            ready && !reduce
              ? { y: [0, -26, 0], scaleY: [1, 1.08, 1], opacity: 1 }
              : { y: 0, opacity: 1 }
          }
          transition={ready ? { duration: 0.42, ease: "easeOut" } : { type: "spring", stiffness: 300, damping: 20 }}
        >
          <BunnyArt pose={ready ? "happy" : "sit"} className="die-cut size-[4.5rem]" />
        </motion.div>
        <div className="mt-1 h-3.5 w-full overflow-hidden rounded-full border-2 border-foreground bg-card">
          <motion.div className="h-full bg-primary" style={{ width }} />
        </div>
      </div>
    </motion.div>
  )
}
