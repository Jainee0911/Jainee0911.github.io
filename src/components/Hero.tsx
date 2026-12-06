import { motion, type Variants } from "motion/react"
import { HandIcon, ImageIcon, MailIcon } from "lucide-react"
import { useRef } from "react"
import CircularText from "@/components/CircularText"
import RotatingText from "@/components/RotatingText"
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons"
import {
  BowArt,
  DaisyArt,
  HeartArt,
  LabelSticker,
  SmileyArt,
  SparkleArt,
  Sticker,
} from "@/components/stickers"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { education, profile } from "@/data/profile"

const letter: Variants = {
  hidden: { y: "-120%", rotate: -14, opacity: 0 },
  show: (i: number) => ({
    y: 0,
    rotate: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 520, damping: 16, delay: 0.15 + i * 0.05 },
  }),
}

const rise: Variants = {
  hidden: { y: 24, opacity: 0 },
  show: (d: number) => ({ y: 0, opacity: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: d } }),
}

function Word({ text, offset, className }: { text: string; offset: number; className: string }) {
  return (
    <span aria-hidden className={`block ${className}`}>
      {text.split("").map((ch, i) => (
        <motion.span key={i} className="inline-block" variants={letter} custom={offset + i}>
          {ch}
        </motion.span>
      ))}
    </span>
  )
}

export function Hero({ play }: { play: boolean }) {
  const heroRef = useRef<HTMLElement>(null)
  const state = play ? "show" : "hidden"

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative mx-auto grid max-w-6xl items-center gap-x-10 gap-y-20 px-5 pt-40 pb-16 sm:px-8 lg:min-h-[94vh] lg:grid-cols-[1.1fr_0.9fr] lg:pt-32"
    >
      {/* Left: name and pitch */}
      <motion.div className="relative flex flex-col items-start" initial="hidden" animate={state}>
        <h1 className="font-heading leading-[0.86] tracking-tight">
          <motion.span
            variants={rise}
            custom={0.1}
            data-perch="0.5"
            data-perch-start=""
            data-perch-min="0.2"
            data-perch-max="0.8"
            className="mb-3 block w-fit font-sans text-2xl font-semibold tracking-normal"
          >
            Hi, I'm
          </motion.span>
          <span className="sr-only">{profile.name}</span>
          <span className="block text-[clamp(4rem,12vw,8.5rem)]">
            <Word text={profile.firstName} offset={0} className="text-primary text-stroke [text-shadow:6px_6px_0_#000]" />
            <span className="relative inline-block pl-[0.55em]">
              <Word
                text={profile.lastName}
                offset={profile.firstName.length}
                className="text-foreground [text-shadow:6px_6px_0_var(--carnation)]"
              />
              <Sticker
                show={play}
                delay={1.2}
                rotate={14}
                dragWithin={heroRef}
                dieCut={false}
                className="top-[28%] -right-14 text-base leading-none tracking-normal sm:-right-20"
              >
                <LabelSticker className="bg-lilac font-sans font-extrabold">{"</>"}</LabelSticker>
              </Sticker>
            </span>
          </span>
        </h1>

        <motion.p
          variants={rise}
          custom={0.7}
          className="mt-9 flex flex-wrap items-center gap-x-3 gap-y-2 text-xl font-semibold sm:text-2xl"
        >
          I build
          <RotatingText
            texts={profile.roles}
            mainClassName="overflow-hidden rounded-xl border-2 border-foreground bg-secondary px-3 py-1 shadow-brutal"
            splitLevelClassName="overflow-hidden pb-0.5"
            effect="flip"
            staggerFrom="first"
            staggerDuration={0.018}
            rotationInterval={2600}
          />
        </motion.p>

        <motion.p variants={rise} custom={0.8} className="mt-6 max-w-[50ch] text-lg leading-relaxed">
          {profile.intro}
        </motion.p>

        <motion.div variants={rise} custom={0.9} className="mt-9 flex flex-wrap items-center gap-3">
          <Button asChild size="lg">
            <a href="#projects">See my projects</a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={`mailto:${profile.email}`}>
              <MailIcon data-icon="inline-start" />
              Email me
            </a>
          </Button>
          <div className="flex gap-3">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button asChild size="icon-lg" variant="accent">
                  <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
                    <GithubIcon />
                  </a>
                </Button>
              </TooltipTrigger>
              <TooltipContent>GitHub</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button asChild size="icon-lg" variant="secondary">
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
                    <LinkedinIcon />
                  </a>
                </Button>
              </TooltipTrigger>
              <TooltipContent>LinkedIn</TooltipContent>
            </Tooltip>
          </div>
        </motion.div>
      </motion.div>

      {/* Right: photo frame wearing the stickers */}
      <div className="mx-auto w-full max-w-[16.5rem] sm:max-w-[22rem] lg:max-w-[23rem]">
        <div className="relative">
          <motion.figure
            className="relative rounded-2xl border-2 border-foreground bg-card p-3.5 pb-10 shadow-brutal-xl sm:pb-4"
            initial={{ y: 80, rotate: 14, opacity: 0 }}
            animate={play ? { y: 0, rotate: 3, opacity: 1 } : { y: 80, rotate: 14, opacity: 0 }}
            transition={{ type: "spring", stiffness: 140, damping: 15, delay: play ? 0.35 : 0 }}
          >
            <span aria-hidden className="washi absolute -top-3.5 -left-5 h-8 w-24 -rotate-[24deg] bg-butter/90" />
            <span aria-hidden className="washi absolute -top-3 -right-6 h-8 w-24 rotate-[28deg] bg-carnation/90" />

            <div className="aspect-[4/5] overflow-hidden rounded-xl border-2 border-foreground">
              {profile.photo ? (
                <img
                  src={`${import.meta.env.BASE_URL}${profile.photo}`}
                  alt={`Portrait of ${profile.name}`}
                  className="size-full object-cover"
                />
              ) : (
                <div className="pattern-dots flex size-full flex-col items-center justify-center gap-3 bg-secondary">
                  <span className="font-heading text-8xl text-card text-stroke [text-shadow:5px_5px_0_#000]">JP</span>
                  <span className="flex items-center gap-2 rounded-full border-2 border-foreground bg-card px-3 py-1 text-sm font-semibold">
                    <ImageIcon className="size-4" aria-hidden />
                    Photo coming soon
                  </span>
                </div>
              )}
            </div>
            <figcaption className="mt-3.5 hidden pr-1 pl-20 text-right text-[0.95rem] font-medium italic sm:block">
              training models, shipping APIs
            </figcaption>
          </motion.figure>

          {/* Draggable stickers */}
          <Sticker show={play} delay={0.75} rotate={-8} dragWithin={heroRef} className="-top-12 left-1/2 -ml-11 size-22">
            <BowArt className="size-full" />
          </Sticker>
          <Sticker show={play} delay={0.85} rotate={-12} dragWithin={heroRef} dieCut={false} className="top-10 -left-10 sm:-left-14">
            <LabelSticker className="bg-accent">hi!</LabelSticker>
          </Sticker>
          <Sticker show={play} delay={0.95} rotate={14} dragWithin={heroRef} className="top-24 -right-7 size-16 sm:-right-10">
            <SparkleArt className="size-full" />
          </Sticker>
          <Sticker show={play} delay={1.05} rotate={-14} dragWithin={heroRef} className="top-[52%] -left-9 size-20 sm:-left-12">
            <DaisyArt className="size-full" />
          </Sticker>
          <Sticker show={play} delay={1.15} rotate={10} dragWithin={heroRef} className="-right-6 -bottom-9 size-20 sm:-right-9">
            <SmileyArt className="size-full" />
          </Sticker>
          <Sticker show={play} delay={1.25} rotate={-5} dragWithin={heroRef} dieCut={false} className="top-[44%] -right-8 sm:-right-12">
            <LabelSticker className="bg-lilac text-base">
              CGPA <span className="text-xl">{education.cgpa}</span>
            </LabelSticker>
          </Sticker>
          <Sticker show={play} delay={1.3} rotate={0} className="-bottom-20 -left-10 sm:-left-16" dieCut={false}>
            <CircularText
              text="open to ML internships ✦ "
              size={124}
              fontSize={12}
              fontWeight={700}
              color="#000"
              spinDuration={16}
              onHover="speedUp"
              className="border-2 border-foreground bg-primary shadow-brutal"
            >
              <HeartArt className="die-cut size-12" />
            </CircularText>
          </Sticker>
        </div>

        <motion.p
          className="mt-28 flex items-center justify-center gap-2 text-sm font-medium text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: play ? 1 : 0 }}
          transition={{ delay: play ? 1.8 : 0 }}
        >
          <HandIcon className="size-4" aria-hidden />
          Psst, the stickers peel off. Drag them around.
        </motion.p>
      </div>
    </section>
  )
}
