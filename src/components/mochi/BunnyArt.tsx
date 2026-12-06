import { motion, useMotionValue, useTransform, type MotionValue } from "motion/react"

export type Pose = "sit" | "air" | "sleep" | "groom" | "happy" | "surprised"

type Props = {
  pose?: Pose
  blink?: boolean
  /** Ears splay outward by this many degrees (negative pulls them together). */
  splay?: MotionValue<number>
  /** Pupil offset in SVG units. */
  lookX?: MotionValue<number>
  lookY?: MotionValue<number>
  blush?: boolean
  className?: string
}

const INK = "#000"

/**
 * Mochi, front-on: a round white rice-cake bunny with long ears, a rose bow,
 * pink cheeks and a tiny "w" mouth. Feet sit on the bottom of the viewBox.
 */
export function BunnyArt({ pose = "sit", blink = false, splay, lookX, lookY, blush = false, className }: Props) {
  const zero = useMotionValue(0)
  const sp = splay ?? zero
  const leftSplay = useTransform(sp, (v) => -v)
  const asleep = pose === "sleep"
  const earPose = asleep ? 64 : pose === "surprised" ? -5 : pose === "happy" ? 10 : 0
  const closedEyes = asleep || pose === "groom"
  const spring = { type: "spring", stiffness: 300, damping: 14 } as const

  const paws =
    pose === "air"
      ? { l: [38, 84], r: [62, 84] }
      : pose === "groom"
        ? { l: [43, 76], r: [57, 76] }
        : { l: [41, 93], r: [59, 93] }

  return (
    <svg viewBox="0 0 100 106" aria-hidden className={className} style={{ overflow: "visible" }}>
      <motion.g
        style={{ originX: 0.5, originY: 1 }}
        initial={false}
        animate={{ scaleX: asleep ? 1.1 : 1, scaleY: asleep ? 0.86 : 1 }}
        transition={spring}
      >
        {/* ears sit behind the head */}
        <g stroke={INK} strokeWidth={3.6} strokeLinejoin="round">
          <motion.g style={{ originX: 0.5, originY: 1, rotate: leftSplay }}>
            <motion.g style={{ originX: 0.5, originY: 1 }} initial={false} animate={{ rotate: -earPose }} transition={spring}>
              <motion.g
                style={{ originX: 0.5, originY: 1 }}
                animate={asleep ? { rotate: 0 } : { rotate: [0, 0, -9, 3, 0, 0] }}
                transition={{ duration: 6.1, times: [0, 0.8, 0.84, 0.88, 0.92, 1], repeat: Infinity }}
              >
                <ellipse cx="37" cy="27" rx="9.5" ry="22" fill="#fff" transform="rotate(-8 37 27)" />
                <ellipse cx="37" cy="29" rx="4.2" ry="14" fill="var(--carnation)" stroke="none" transform="rotate(-8 37 29)" />
              </motion.g>
            </motion.g>
          </motion.g>
          <motion.g style={{ originX: 0.5, originY: 1, rotate: sp }}>
            <motion.g style={{ originX: 0.5, originY: 1 }} initial={false} animate={{ rotate: earPose }} transition={spring}>
              <ellipse cx="63" cy="27" rx="9.5" ry="22" fill="#fff" transform="rotate(8 63 27)" />
              <ellipse cx="63" cy="29" rx="4.2" ry="14" fill="var(--carnation)" stroke="none" transform="rotate(8 63 29)" />
            </motion.g>
          </motion.g>

          {/* body */}
          <path d="M14 93C12 61 28 42 50 42S88 61 86 93C86 99 82 103 76 103H24C18 103 14 99 14 93Z" fill="#fff" />
          {/* feet */}
          <ellipse cx="33" cy="102" rx="10" ry="4.6" fill="#fff" strokeWidth={3.2} />
          <ellipse cx="67" cy="102" rx="10" ry="4.6" fill="#fff" strokeWidth={3.2} />

          {/* bow on the right ear */}
          <g strokeWidth={2.6}>
            <path d="M64 46 55 40.5 56 51Z" fill="var(--rose)" />
            <path d="M64 46 73 40.5 72 51Z" fill="var(--rose)" />
            <circle cx="64" cy="46" r="3.2" fill="var(--rose)" />
          </g>
        </g>

        {/* cheeks */}
        <ellipse cx="29" cy="79" rx="6" ry="3.6" fill="var(--carnation)" opacity={blush ? 1 : 0.7} />
        <ellipse cx="71" cy="79" rx="6" ry="3.6" fill="var(--carnation)" opacity={blush ? 1 : 0.7} />

        {/* eyes */}
        {closedEyes ? (
          <g fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round">
            <path d="M34 69q5 4 10 0" />
            <path d="M56 69q5 4 10 0" />
          </g>
        ) : pose === "happy" ? (
          <g fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round">
            <path d="M34 71l5-5 5 5" />
            <path d="M56 71l5-5 5 5" />
          </g>
        ) : (
          <motion.g style={{ x: lookX ?? zero, y: lookY ?? zero }}>
            {[39, 61].map((cx) => (
              <g key={cx}>
                <motion.ellipse
                  cx={cx}
                  cy="68"
                  rx={pose === "surprised" ? 4.4 : 3.6}
                  fill={INK}
                  initial={{ ry: 4.4 }}
                  animate={{ ry: blink ? 0.6 : pose === "surprised" ? 5.6 : 4.4 }}
                  transition={{ duration: 0.07 }}
                />
                {!blink ? <circle cx={cx + 1.3} cy="66.2" r="1.3" fill="#fff" /> : null}
              </g>
            ))}
          </motion.g>
        )}

        {/* nose and mouth */}
        <path d="M47.6 73.4h4.8L50 76.2Z" fill="var(--rose)" stroke={INK} strokeWidth={1.4} strokeLinejoin="round" />
        {pose === "surprised" ? (
          <ellipse cx="50" cy="80.5" rx="2.4" ry="2.8" fill={INK} />
        ) : (
          <path
            d="M45 78.5q2.5 3 5 0q2.5 3 5 0"
            fill="none"
            stroke={INK}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {/* front paws */}
        <g stroke={INK} strokeWidth={3}>
          {(["l", "r"] as const).map((side) => {
            const [cx, cy] = paws[side]
            const groom =
              side === "l"
                ? { cx: [43, 45, 43, 45, 43], cy: [76, 73, 76, 73, 76] }
                : { cx: [57, 55, 57, 55, 57], cy: [76, 73, 76, 73, 76] }
            return (
              <motion.ellipse
                key={side}
                rx="6"
                ry="4.6"
                fill="#fff"
                initial={{ cx, cy }}
                animate={pose === "groom" ? groom : { cx, cy }}
                transition={pose === "groom" ? { duration: 1.6, repeat: Infinity } : spring}
              />
            )
          })}
        </g>
      </motion.g>
    </svg>
  )
}

/** Just Mochi's head, for the logo. public/favicon.svg is the same drawing. */
export function BunnyMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={className}>
      <g stroke={INK} strokeWidth={3} strokeLinejoin="round">
        <ellipse cx="23" cy="17" rx="6.5" ry="14" fill="#fff" transform="rotate(-10 23 17)" />
        <ellipse cx="41" cy="17" rx="6.5" ry="14" fill="#fff" transform="rotate(10 41 17)" />
        <ellipse cx="23" cy="19" rx="2.8" ry="8.5" fill="#ffa6c9" stroke="none" transform="rotate(-10 23 19)" />
        <ellipse cx="41" cy="19" rx="2.8" ry="8.5" fill="#ffa6c9" stroke="none" transform="rotate(10 41 19)" />
        <ellipse cx="32" cy="42" rx="22" ry="18" fill="#fff" />
        <g strokeWidth={2.2}>
          <path d="M41 26.5 35 23 35.6 30Z" fill="#f23d86" />
          <path d="M41 26.5 47 23 46.4 30Z" fill="#f23d86" />
          <circle cx="41" cy="26.5" r="2.2" fill="#f23d86" />
        </g>
      </g>
      <ellipse cx="18.5" cy="46" rx="4" ry="2.4" fill="#ffa6c9" />
      <ellipse cx="45.5" cy="46" rx="4" ry="2.4" fill="#ffa6c9" />
      <ellipse cx="24.5" cy="39" rx="2.6" ry="3.2" fill={INK} />
      <ellipse cx="39.5" cy="39" rx="2.6" ry="3.2" fill={INK} />
      <path d="M30.4 43.6h3.2L32 45.6Z" fill="#f23d86" stroke={INK} strokeWidth={1} strokeLinejoin="round" />
      <path d="M28.6 47.4q1.7 2 3.4 0q1.7 2 3.4 0" fill="none" stroke={INK} strokeWidth={1.6} strokeLinecap="round" />
    </svg>
  )
}
