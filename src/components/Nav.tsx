import { motion } from "motion/react"
import { BunnyMark } from "@/components/mochi/BunnyArt"
import { Button } from "@/components/ui/button"
import { profile } from "@/data/profile"

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#certificates", label: "Certificates" },
  { href: "#skills", label: "Skills" },
]

export function Nav({ play }: { play: boolean }) {
  return (
    <motion.header
      className="fixed inset-x-0 top-3 z-40 px-3 sm:top-4 sm:px-6"
      initial={{ y: -96 }}
      animate={{ y: play ? 0 : -96 }}
      transition={{ type: "spring", stiffness: 260, damping: 24, delay: play ? 0.5 : 0 }}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl border-2 border-foreground bg-card py-2 pr-2 pl-2.5 shadow-brutal"
      >
        <a href="#top" aria-label={`${profile.name}, back to top`} className="flex items-center gap-2.5 rounded-xl pr-2">
          <span className="grid size-10 place-items-center overflow-hidden rounded-full border-2 border-foreground bg-primary shadow-brutal-sm">
            <BunnyMark className="mt-1 size-9" />
          </span>
          <span className="hidden font-heading text-xl sm:inline">{profile.firstName}</span>
        </a>

        <div className="flex items-center gap-1 sm:gap-2">
          {LINKS.map((l) => (
            <Button key={l.href} variant="ghost" size="sm" asChild className="hidden md:inline-flex">
              <a href={l.href}>{l.label}</a>
            </Button>
          ))}
          <Button asChild size="sm" className="ml-1 sm:ml-2">
            <a href="#contact">Say hi</a>
          </Button>
        </div>
      </nav>
    </motion.header>
  )
}
