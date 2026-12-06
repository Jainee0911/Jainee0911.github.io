import { motion, type MotionProps } from "motion/react"
import type { ReactNode, RefObject } from "react"
import { emitMochi } from "@/lib/mochi"
import { cn } from "@/lib/utils"

/* ------------------------------------------------------------------ */
/* Sticker art. Every piece shares one ink outline and the site palette. */
/* ------------------------------------------------------------------ */

const INK = "#000"
const STROKE = 4

type ArtProps = { className?: string }

const svgBase = {
  viewBox: "0 0 100 100",
  xmlns: "http://www.w3.org/2000/svg",
  "aria-hidden": true,
  focusable: false,
} as const

export function HeartArt({ className }: ArtProps) {
  return (
    <svg {...svgBase} className={className}>
      <path
        d="M50 88C22 68 6 50 13 31 19 15 41 13 50 30 59 13 81 15 87 31 94 50 78 68 50 88Z"
        fill="var(--rose)"
        stroke={INK}
        strokeWidth={STROKE}
        strokeLinejoin="round"
      />
      <ellipse cx="30" cy="34" rx="7" ry="4.5" fill="#fff" transform="rotate(-35 30 34)" />
    </svg>
  )
}

export function SparkleArt({ className }: ArtProps) {
  return (
    <svg {...svgBase} className={className}>
      <path
        d="M50 5C54 36 64 46 95 50 64 54 54 64 50 95 46 64 36 54 5 50 36 46 46 36 50 5Z"
        fill="var(--butter)"
        stroke={INK}
        strokeWidth={STROKE}
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function BowArt({ className }: ArtProps) {
  return (
    <svg {...svgBase} className={className}>
      <g stroke={INK} strokeWidth={STROKE} strokeLinejoin="round" strokeLinecap="round">
        <path d="M46 54 31 88 41 85 45 94 53 57Z" fill="var(--rose)" />
        <path d="M54 54 69 88 59 85 55 94 47 57Z" fill="var(--rose)" />
        <path d="M50 50C30 22 6 26 8 48 10 70 32 72 50 50Z" fill="var(--carnation)" />
        <path d="M50 50C70 22 94 26 92 48 90 70 68 72 50 50Z" fill="var(--carnation)" />
        <path d="M20 40C30 43 38 46 44 49M80 40C70 43 62 46 56 49" fill="none" strokeWidth={3} />
        <rect x="41" y="40" width="18" height="20" rx="6" fill="var(--rose)" />
      </g>
    </svg>
  )
}

export function DaisyArt({ className }: ArtProps) {
  return (
    <svg {...svgBase} className={className}>
      <g stroke={INK} strokeWidth={STROKE}>
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <ellipse key={deg} cx="50" cy="25" rx="13" ry="19" fill="#fff" transform={`rotate(${deg} 50 50)`} />
        ))}
        <circle cx="50" cy="50" r="14" fill="var(--butter)" />
      </g>
    </svg>
  )
}

export function SmileyArt({ className }: ArtProps) {
  return (
    <svg {...svgBase} className={className}>
      <circle cx="50" cy="50" r="42" fill="var(--butter)" stroke={INK} strokeWidth={STROKE} />
      <ellipse cx="36" cy="42" rx="4.5" ry="7" fill={INK} />
      <ellipse cx="64" cy="42" rx="4.5" ry="7" fill={INK} />
      <ellipse cx="25" cy="58" rx="7" ry="4.5" fill="var(--carnation)" />
      <ellipse cx="75" cy="58" rx="7" ry="4.5" fill="var(--carnation)" />
      <path d="M36 62C42 71 58 71 64 62" fill="none" stroke={INK} strokeWidth={STROKE} strokeLinecap="round" />
    </svg>
  )
}

export function PlanetArt({ className }: ArtProps) {
  return (
    <svg {...svgBase} className={className}>
      <g transform="rotate(-20 50 50)" fill="none" strokeLinecap="round">
        <ellipse cx="50" cy="50" rx="44" ry="13" stroke={INK} strokeWidth={10} />
        <ellipse cx="50" cy="50" rx="44" ry="13" stroke="var(--butter)" strokeWidth={4} />
        <circle cx="50" cy="50" r="25" fill="var(--lilac)" stroke={INK} strokeWidth={STROKE} />
        <path d="M6 50A44 13 0 0 0 94 50" stroke={INK} strokeWidth={10} />
        <path d="M6 50A44 13 0 0 0 94 50" stroke="var(--butter)" strokeWidth={4} />
      </g>
      <circle cx="42" cy="38" r="4" fill="#fff" />
    </svg>
  )
}

export function CloudArt({ className }: ArtProps) {
  return (
    <svg {...svgBase} className={className}>
      <path
        d="M26 74C11 74 7 56 20 50 18 35 35 27 46 35 52 20 76 20 79 39 94 40 96 62 83 68 81 73 77 74 72 74Z"
        fill="#fff"
        stroke={INK}
        strokeWidth={STROKE}
        strokeLinejoin="round"
      />
      <circle cx="42" cy="54" r="3.5" fill={INK} />
      <circle cx="62" cy="54" r="3.5" fill={INK} />
      <path d="M47 61C50 64 54 64 57 61" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <ellipse cx="34" cy="61" rx="5" ry="3" fill="var(--carnation)" />
      <ellipse cx="70" cy="61" rx="5" ry="3" fill="var(--carnation)" />
    </svg>
  )
}

export function PillArt({ className }: ArtProps) {
  return (
    <svg {...svgBase} className={className}>
      <g transform="rotate(-38 50 50)" stroke={INK} strokeWidth={STROKE} strokeLinejoin="round">
        <path d="M50 34H30A16 16 0 0 0 30 66H50Z" fill="var(--rose)" />
        <path d="M50 34H70A16 16 0 0 1 70 66H50Z" fill="#fff" />
        <path d="M27 42H40" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
      </g>
    </svg>
  )
}

export function CardArt({ className }: ArtProps) {
  return (
    <svg {...svgBase} className={className}>
      <g transform="rotate(-10 50 50)" stroke={INK} strokeWidth={STROKE} strokeLinejoin="round">
        <rect x="10" y="24" width="80" height="54" rx="9" fill="var(--carnation)" />
        <path d="M10 37H90" strokeWidth={9} />
        <rect x="19" y="52" width="15" height="12" rx="3" fill="var(--butter)" />
        <path d="M71 66C64 61 61 57 63 53 65 50 69 50 71 53 73 50 77 50 79 53 81 57 78 61 71 66Z" fill="var(--rose)" strokeWidth={3} />
      </g>
    </svg>
  )
}

export function CameraArt({ className }: ArtProps) {
  return (
    <svg {...svgBase} className={className}>
      <g stroke={INK} strokeWidth={STROKE} strokeLinejoin="round">
        <rect x="33" y="20" width="28" height="16" rx="5" fill="var(--carnation)" />
        <rect x="10" y="30" width="80" height="54" rx="12" fill="var(--carnation)" />
        <circle cx="50" cy="57" r="18" fill="#fff" />
        <circle cx="50" cy="57" r="9" fill="var(--lilac)" />
        <rect x="72" y="38" width="10" height="7" rx="2" fill="var(--butter)" strokeWidth={3} />
      </g>
      <circle cx="46" cy="53" r="3" fill="#fff" />
    </svg>
  )
}

export function ShuttlecockArt({ className }: ArtProps) {
  return (
    <svg {...svgBase} className={className}>
      <g transform="rotate(-28 50 50)" stroke={INK} strokeWidth={STROKE} strokeLinejoin="round">
        <path d="M28 16Q34 7 40 16Q45 7 50 16Q55 7 60 16Q66 7 72 16L61 62H39Z" fill="#fff" />
        <path d="M40 17 45 61M50 17V61M60 17 55 61" fill="none" strokeWidth={2.5} />
        <rect x="37" y="60" width="26" height="7" rx="2" fill="var(--rose)" />
        <path d="M38 67A12 12 0 0 0 62 67Z" fill="var(--butter)" />
      </g>
    </svg>
  )
}

export function GhungrooArt({ className }: ArtProps) {
  const bells = [
    [18, 45],
    [34, 53],
    [50, 55],
    [66, 53],
    [82, 45],
  ]
  return (
    <svg {...svgBase} className={className}>
      <path d="M10 40Q50 70 90 40" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <path d="M10 40Q50 70 90 40" fill="none" stroke="var(--rose)" strokeWidth={4} strokeLinecap="round" />
      {bells.map(([x, y]) => (
        <g key={x} stroke={INK} strokeWidth={3}>
          <circle cx={x} cy={y + 9} r={8.5} fill="var(--butter)" />
          <path d={`M${x - 5} ${y + 11}H${x + 5}`} strokeLinecap="round" />
          <circle cx={x} cy={y + 14.5} r={1.2} fill={INK} />
        </g>
      ))}
      <circle cx="9" cy="40" r="5" fill="var(--carnation)" stroke={INK} strokeWidth={3} />
      <circle cx="91" cy="40" r="5" fill="var(--carnation)" stroke={INK} strokeWidth={3} />
    </svg>
  )
}

export function RosetteArt({ className }: ArtProps) {
  const petals = Array.from({ length: 12 }, (_, i) => (i * Math.PI * 2) / 12)
  return (
    <svg {...svgBase} className={className}>
      <g stroke={INK} strokeWidth={STROKE} strokeLinejoin="round">
        <path d="M40 56 28 95 38 89 44 97 52 60Z" fill="var(--lilac)" />
        <path d="M60 56 72 95 62 89 56 97 48 60Z" fill="var(--lilac)" />
        {petals.map((a) => (
          <circle key={a} cx={50 + Math.cos(a) * 27} cy={40 + Math.sin(a) * 27} r={10} fill="var(--butter)" />
        ))}
        <circle cx="50" cy="40" r="27" fill="var(--butter)" strokeWidth={0} />
        <circle cx="50" cy="40" r="21" fill="var(--rose)" />
        <path d="M50 27C51.8 35 53 36.5 61 38.5 53 40.5 51.8 42 50 50 48.2 42 47 40.5 39 38.5 47 36.5 48.2 35 50 27Z" fill="#fff" strokeWidth={2.5} />
      </g>
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* Sticker wrapper: die-cut edge, optional drag, pop-in on cue.        */
/* ------------------------------------------------------------------ */

type StickerProps = {
  children: ReactNode
  className?: string
  /** Resting tilt in degrees. */
  rotate?: number
  /** Container the sticker may be dragged within. Omit to make it static. */
  dragWithin?: RefObject<HTMLElement | null>
  /** When false the sticker waits off-stage; flips true to pop it in. */
  show?: boolean
  delay?: number
  /** Text stickers are HTML and draw their own border, so skip the SVG die-cut. */
  dieCut?: boolean
} & Pick<MotionProps, "style">

export function Sticker({
  children,
  className,
  rotate = 0,
  dragWithin,
  show = true,
  delay = 0,
  dieCut = true,
  style,
}: StickerProps) {
  const draggable = Boolean(dragWithin)
  return (
    <motion.div
      aria-hidden
      className={cn(
        "absolute select-none",
        dieCut && "die-cut",
        draggable && "cursor-grab touch-none active:cursor-grabbing",
        className
      )}
      style={style}
      initial={{ opacity: 0, scale: 0.3, rotate: rotate - 30 }}
      animate={show ? { opacity: 1, scale: 1, rotate } : { opacity: 0, scale: 0.3, rotate: rotate - 30 }}
      transition={{ type: "spring", stiffness: 380, damping: 15, delay: show ? delay : 0 }}
      whileHover={draggable ? { scale: 1.08, rotate: rotate - 6 } : undefined}
      drag={draggable}
      dragConstraints={dragWithin}
      dragElastic={0.18}
      dragMomentum={false}
      whileDrag={{ scale: 1.15, rotate: rotate + 10, zIndex: 50 }}
      onDragStart={() => emitMochi({ type: "watch" })}
      onDragEnd={() => emitMochi({ type: "cheer", text: "Ooh, redecorating!", once: "sticker-drag" })}
    >
      {children}
    </motion.div>
  )
}

/** A text sticker: chunky label with ink border and hard shadow. */
export function LabelSticker({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "rounded-xl border-2 border-foreground px-3 py-1.5 font-heading text-lg leading-none whitespace-nowrap shadow-brutal",
        className
      )}
    >
      {children}
    </div>
  )
}
