import { motion, useInView } from "motion/react"
import {
  ArrowUpIcon,
  BriefcaseIcon,
  CopyIcon,
  ExternalLinkIcon,
  FileTextIcon,
  GraduationCapIcon,
  MailIcon,
  UserIcon,
  UsersIcon,
} from "lucide-react"
import { useRef, useState, type ReactNode } from "react"
import { toast } from "sonner"
import CountUp from "@/components/CountUp"
import ScrollVelocity from "@/components/ScrollVelocity"
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons"
import {
  BowArt,
  CameraArt,
  CardArt,
  CloudArt,
  DaisyArt,
  GhungrooArt,
  HeartArt,
  LabelSticker,
  PillArt,
  PlanetArt,
  RosetteArt,
  ShuttlecockArt,
  SparkleArt,
  Sticker,
} from "@/components/stickers"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import {
  certificates,
  education,
  experience,
  offKeyboard,
  profile,
  projects,
  skills,
  type Certificate,
  type Project,
} from "@/data/profile"
import { emitMochi } from "@/lib/mochi"
import { cn } from "@/lib/utils"

const YEAR = new Date().getFullYear()
const BASE = import.meta.env.BASE_URL

function SectionHeading({ id, title, say, children }: { id: string; title: string; say?: string; children?: ReactNode }) {
  return (
    <div className="max-w-2xl">
      <h2 id={id} data-perch="0.06" data-perch-max="0.45" data-perch-say={say} className="font-heading text-5xl leading-[0.95] sm:text-6xl [text-shadow:4px_4px_0_var(--carnation)]">
        {title}
      </h2>
      {children ? <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{children}</p> : null}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Tape bands                                                          */
/* ------------------------------------------------------------------ */

/** One line of phrases joined by stars. ScrollVelocity puts each `texts` item on its own row. */
function bandLine(items: string[]) {
  return items.map((t) => (
    <span key={t} className="inline-flex items-center">
      {t}
      <span className="px-5 text-[0.7em]">✦</span>
    </span>
  ))
}

export function TapeBands() {
  return (
    <div aria-hidden className="relative my-6 flex h-52 items-center sm:h-60">
      <div className="absolute inset-x-[-5%] -rotate-[4.5deg] border-y-2 border-foreground bg-primary py-3 shadow-brutal">
        <ScrollVelocity
          texts={[bandLine(["Machine learning", "Fraud detection", "Forecasting", "Vision-language models", "Model serving"])]}
          velocity={45}
          fontSize="clamp(1.4rem, 3vw, 2.2rem)"
          color="#000"
          className="font-heading"
          scrollerStyle={{ lineHeight: 1.15 }}
        />
      </div>
      <div className="absolute inset-x-[-5%] rotate-[3.5deg] border-y-2 border-foreground bg-accent py-2.5 shadow-brutal">
        <ScrollVelocity
          texts={[
            bandLine([
              "0.98 ROC-AUC on card fraud",
              "284,807 transactions modelled",
              "Smart India Hackathon 2026",
              "ET AI Hackathon 2026",
              "CGPA 9.35",
              "7 years of Bharatanatyam",
            ]),
          ]}
          velocity={-38}
          fontSize="clamp(1rem, 1.8vw, 1.3rem)"
          fontWeight={700}
          color="#000"
          scrollerStyle={{ lineHeight: 1.3 }}
        />
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

const TONE: Record<Project["tone"], string> = {
  carnation: "bg-secondary",
  lilac: "bg-lilac",
  butter: "bg-accent",
  paper: "bg-card",
}

const PROJECT_ART: Record<string, (p: { className?: string }) => ReactNode> = {
  fraud: CardArt,
  satquery: PlanetArt,
  aqi: CloudArt,
  meditrack: PillArt,
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-15% 0px" })
  const Art = PROJECT_ART[project.slug]
  const tilt = index % 2 === 0 ? "md:-rotate-[0.6deg]" : "md:mt-14 md:rotate-[0.6deg]"

  return (
    <div
      ref={ref}
      data-perch="0.22"
      data-perch-say={project.slug === "fraud" ? "This one catches card fraud. 0.98 ROC-AUC!" : undefined}
      className={cn("relative", tilt)}
    >
      <Card className={cn("h-full", TONE[project.tone])}>
        <CardHeader>
          <div className="flex flex-wrap items-center gap-2 pr-16">
            <Badge variant="ink">{project.date}</Badge>
            <Badge variant="outline" className="gap-1">
              {project.kind === "Team" ? <UsersIcon aria-hidden /> : <UserIcon aria-hidden />}
              {project.event ?? "Solo project"}
            </Badge>
          </div>
          <CardTitle className="mt-3 text-3xl">{project.title}</CardTitle>
          <CardDescription className="text-base font-medium text-foreground">{project.tagline}</CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-5">
          {project.metrics ? (
            <div className="flex flex-col gap-3">
              <div className="grid grid-cols-3 gap-2.5">
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border-2 border-foreground bg-card px-2 py-2.5 text-center shadow-brutal-sm"
                  >
                    <div className="font-heading text-2xl leading-none tabular-nums sm:text-3xl">
                      <CountUp to={m.value} decimals={m.decimals ?? 0} duration={1.4} />
                    </div>
                    <div className="mt-1.5 text-xs font-semibold">{m.label}</div>
                  </div>
                ))}
              </div>
              <p className="flex flex-wrap items-center gap-1.5 text-sm font-medium">
                Every payment gets a decision:
                <Badge variant="default">approve</Badge>
                <Badge variant="accent">review</Badge>
                <Badge variant="ink">block</Badge>
              </p>
            </div>
          ) : null}

          <ul className="flex flex-col gap-2.5">
            {project.points.map((pt) => (
              <li key={pt} className="flex gap-3 leading-relaxed">
                <span aria-hidden className="mt-2 size-2.5 shrink-0 rotate-45 border-2 border-foreground bg-primary" />
                {pt}
              </li>
            ))}
          </ul>
        </CardContent>

        <CardFooter className="mt-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((s) => (
              <Badge key={s} variant="outline">
                {s}
              </Badge>
            ))}
          </div>
          {project.repo ? (
            <Button asChild size="sm" variant="outline">
              <a href={project.repo} target="_blank" rel="noreferrer">
                <GithubIcon data-icon="inline-start" />
                View code
              </a>
            </Button>
          ) : null}
        </CardFooter>
      </Card>
      <Sticker show={inView} delay={0.15} rotate={index % 2 ? -12 : 12} className="-top-8 -right-4 size-20">
        <Art className="size-full" />
      </Sticker>
    </div>
  )
}

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHeading id="projects-title" title="Things I've built">
        Three machine learning projects, from a fraud model I built solo to models served at two national
        hackathons, plus the desktop app where I started.
      </SectionHeading>
      <div className="mt-16 grid gap-x-10 gap-y-16 md:grid-cols-2 md:items-start">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} />
        ))}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <SectionHeading id="about-title" title="A bit about me" />
          <div className="mt-7 flex max-w-[60ch] flex-col gap-5 text-lg leading-relaxed">
            <p>
              I study Information and Communication Technology at Pandit Deendayal Energy University in{" "}
              {profile.location}. Most of my time goes into machine learning: cleaning messy data, picking the
              right metric, and then wrapping the model in an API that can stand up to real traffic.
            </p>
            <p>
              I care about the boring parts that make a model trustworthy: chronological splits so the test set
              looks like the future, PR-AUC when classes are badly imbalanced, and tests around every endpoint.
            </p>
            <p className="font-semibold">{profile.lookingFor}</p>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <Card className="rotate-[1deg]" data-perch="0.3" data-perch-say="A 9.35 CGPA. Very shiny!">
            <CardHeader>
              <div className="flex items-center gap-2">
                <GraduationCapIcon className="size-5" aria-hidden />
                <Badge variant="ink">{education.years}</Badge>
              </div>
              <CardTitle className="mt-2">{education.school}</CardTitle>
              <CardDescription className="text-base text-foreground">{education.degree}</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center gap-4">
              <div className="grid size-24 shrink-0 place-items-center rounded-full border-2 border-foreground bg-accent text-center shadow-brutal">
                <div>
                  <div className="font-heading text-3xl leading-none">
                    <CountUp to={education.cgpa} decimals={2} duration={1.2} />
                  </div>
                  <div className="mt-1 text-[0.65rem] font-bold">CGPA / 10</div>
                </div>
              </div>
              <p className="text-sm font-medium text-muted-foreground">{education.place}</p>
            </CardContent>
          </Card>

          <Card className="-rotate-[0.8deg] bg-secondary">
            <CardHeader>
              <div className="flex items-center gap-2">
                <BriefcaseIcon className="size-5" aria-hidden />
                <Badge variant="ink">{experience.dates}</Badge>
              </div>
              <CardTitle className="mt-2">{experience.role}</CardTitle>
              <CardDescription className="text-base font-semibold text-foreground">{experience.org}</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="flex flex-col gap-2">
                {experience.points.map((pt) => (
                  <li key={pt} className="flex gap-3 leading-relaxed">
                    <span aria-hidden className="mt-2 size-2.5 shrink-0 rotate-45 border-2 border-foreground bg-card" />
                    {pt}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Certificates: a pinboard. Click one to see it full size.            */
/* ------------------------------------------------------------------ */

const PIN_TILT = [-2.2, 1.6, -1.2, 2, -1.8, 1.2, -1.4]
const TAPE = ["bg-butter/90", "bg-carnation/90", "bg-lilac/90"]

function certSrc(c: Certificate, size: "thumb" | "full") {
  return `${BASE}certificates/${c.slug}${size === "thumb" ? "-thumb" : ""}.webp`
}

function PinnedCertificate({ cert, index, onOpen }: { cert: Certificate; index: number; onOpen: () => void }) {
  const tilt = PIN_TILT[index % PIN_TILT.length]
  return (
    <motion.li
      data-perch="0.16"
      data-perch-max="0.26"
      className="relative list-none"
      style={{ rotate: tilt }}
      whileHover={{ rotate: 0, y: -6 }}
      transition={{ type: "spring", stiffness: 320, damping: 18 }}
    >
      <span
        aria-hidden
        className={cn(
          "washi absolute -top-3.5 left-1/2 z-10 h-7 w-24 -translate-x-1/2",
          TAPE[index % TAPE.length],
          index % 2 ? "rotate-[4deg]" : "-rotate-[5deg]"
        )}
      />
      <button
        type="button"
        onClick={onOpen}
        className="group block w-full rounded-2xl border-2 border-foreground bg-card p-3 text-left shadow-brutal-lg transition-shadow hover:shadow-brutal-xl"
      >
        <span className="pattern-dots block aspect-[4/3] overflow-hidden rounded-xl border-2 border-foreground bg-muted">
          <img
            src={certSrc(cert, "thumb")}
            alt=""
            loading="lazy"
            decoding="async"
            className="size-full object-contain transition-transform duration-300 group-hover:scale-[1.04]"
          />
        </span>
        <span className="mt-3 block px-1 font-semibold leading-snug">{cert.title}</span>
        <span className="mt-1 block px-1 pb-1 text-sm text-muted-foreground">
          {cert.issuer}, {cert.date}
        </span>
      </button>
      {cert.award ? (
        <Sticker rotate={12} className="-right-4 -bottom-5 size-14">
          <RosetteArt className="size-full" />
        </Sticker>
      ) : null}
    </motion.li>
  )
}

const CERT_GROUPS = [
  {
    title: "Training",
    note: "One month, October to November 2024",
    items: certificates.filter((c) => !c.issuer.startsWith("Younity")),
  },
  {
    title: "Younity.in internship",
    note: "Business development, December 2024",
    items: certificates.filter((c) => c.issuer.startsWith("Younity")),
  },
]

export function Certificates() {
  const [open, setOpen] = useState<Certificate | null>(null)
  const awards = certificates.filter((c) => c.award).length

  return (
    <section id="certificates" aria-labelledby="certificates-title" className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHeading id="certificates-title" title="Pinned to my board" say="Seven certificates. I counted twice!">
        Seven certificates, including AI training with Mood Indigo, IIT Bombay, and {awards} awards from my
        business development internship at Younity.in. Click any of them to see it up close.
      </SectionHeading>

      <div className="mt-14 grid gap-x-8 gap-y-12 lg:grid-cols-[1fr_3fr]">
        {CERT_GROUPS.map((group, gi) => (
          <div key={group.title}>
            <h3 className="font-heading text-2xl">{group.title}</h3>
            <p className="mt-1 text-sm font-medium text-muted-foreground">{group.note}</p>
            <ul className={cn("mt-8 grid gap-x-8 gap-y-14", gi === 0 ? "sm:grid-cols-2 lg:grid-cols-1" : "sm:grid-cols-2 lg:grid-cols-3")}>
              {group.items.map((c) => {
                const i = certificates.indexOf(c)
                return (
                  <PinnedCertificate
                    key={c.slug}
                    cert={c}
                    index={i}
                    onOpen={() => {
                      setOpen(c)
                      emitMochi({
                        type: "cheer",
                        text: c.award ? "That one's an award!" : "Ooh, a closer look.",
                        once: `cert-${c.award ? "award" : "doc"}`,
                      })
                    }}
                  />
                )
              })}
            </ul>
          </div>
        ))}
      </div>

      <Dialog open={open !== null} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent className="sm:max-w-3xl">
          {open ? (
            <>
              <DialogHeader className="pr-10">
                <DialogTitle>{open.title}</DialogTitle>
                <DialogDescription className="text-base text-foreground">
                  {open.detail} <span className="text-muted-foreground">{open.issuer}, {open.date}.</span>
                </DialogDescription>
              </DialogHeader>
              <div className="pattern-dots overflow-hidden rounded-xl border-2 border-foreground bg-muted">
                <img
                  src={certSrc(open, "full")}
                  alt={`${open.title} certificate, issued to Jainee Patel by ${open.issuer}`}
                  className={cn(
                    "mx-auto w-full object-contain",
                    open.orientation === "portrait" ? "max-h-[62vh]" : "max-h-[66vh]"
                  )}
                />
              </div>
              <DialogFooter>
                {open.pdf ? (
                  <Button asChild variant="outline">
                    <a href={`${BASE}certificates/${open.slug}.pdf`} target="_blank" rel="noreferrer">
                      <FileTextIcon data-icon="inline-start" />
                      Open the PDF
                    </a>
                  </Button>
                ) : null}
                <Button asChild>
                  <a href={certSrc(open, "full")} target="_blank" rel="noreferrer">
                    <ExternalLinkIcon data-icon="inline-start" />
                    Open full size
                  </a>
                </Button>
              </DialogFooter>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Off the keyboard                                                    */
/* ------------------------------------------------------------------ */

function YearBells({ years }: { years: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-10% 0px" })
  return (
    <div ref={ref} aria-hidden className="mt-5 flex items-end gap-1.5">
      {Array.from({ length: years }, (_, i) => (
        <motion.span
          key={i}
          className="grid size-8 place-items-center rounded-full border-2 border-foreground bg-accent text-xs font-bold shadow-brutal-sm"
          initial={{ y: -14, opacity: 0, rotate: -30 }}
          animate={inView ? { y: 0, opacity: 1, rotate: 0 } : undefined}
          transition={{ type: "spring", stiffness: 500, damping: 13, delay: 0.25 + i * 0.12 }}
        >
          {i + 1}
        </motion.span>
      ))}
    </div>
  )
}

export function OffKeyboard() {
  const { club, dance, badminton } = offKeyboard
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-15% 0px" })

  return (
    <section id="life" aria-labelledby="life-title" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHeading id="life-title" title="Off the keyboard">
        When I'm not training models, I'm dancing, on a badminton court, or running photo events on campus.
      </SectionHeading>

      <div ref={ref} className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr]">
        {/* Bharatanatyam: the headline */}
        <div className="relative md:col-span-2 lg:col-span-1">
          <Card
            className="h-full -rotate-[0.8deg] bg-secondary"
            data-perch="0.2"
            data-perch-say="Seven whole years of dance! I only know how to hop."
          >
            <CardHeader>
              <CardTitle className="text-3xl">{dance.name}</CardTitle>
              <CardDescription className="text-base text-foreground">Indian classical dance</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="flex items-end gap-3">
                <span className="font-heading text-8xl leading-[0.8] text-card text-stroke [text-shadow:5px_5px_0_#000]">
                  <CountUp to={dance.years} duration={1.2} />
                </span>
                <span className="pb-1 text-lg leading-tight font-semibold">
                  full years
                  <br />
                  completed
                </span>
              </p>
              <YearBells years={dance.years} />
              <p className="mt-5 leading-relaxed">{dance.summary}</p>
            </CardContent>
          </Card>
          <Sticker show={inView} delay={0.2} rotate={-10} className="-top-9 -right-3 size-24">
            <GhungrooArt className="size-full" />
          </Sticker>
        </div>

        <div className="relative">
          <Card className="h-full rotate-[1deg] bg-accent" data-perch="0.25" data-perch-say="State level! I'd chase that shuttlecock all day.">
            <CardHeader>
              <Badge variant="ink" className="w-fit">
                {badminton.level}
              </Badge>
              <CardTitle className="mt-2 text-3xl">{badminton.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="leading-relaxed">{badminton.summary}</p>
            </CardContent>
          </Card>
          <Sticker show={inView} delay={0.35} rotate={18} className="-top-8 -right-3 size-20">
            <ShuttlecockArt className="size-full" />
          </Sticker>
          <Sticker show={inView} delay={0.45} rotate={-8} className="-bottom-7 -left-4 size-16">
            <RosetteArt className="size-full" />
          </Sticker>
        </div>

        <div className="relative">
          <Card className="h-full -rotate-[0.6deg] bg-lilac" data-perch="0.25">
            <CardHeader>
              <Badge variant="ink" className="w-fit">
                {club.role}
              </Badge>
              <CardTitle className="mt-2 text-3xl">{club.name}</CardTitle>
              <CardDescription className="text-base font-semibold text-foreground">{club.long}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="leading-relaxed">{club.summary}</p>
            </CardContent>
          </Card>
          <Sticker show={inView} delay={0.5} rotate={10} className="-top-8 -right-3 size-20">
            <CameraArt className="size-full" />
          </Sticker>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

const SKILL_TONE = ["secondary", "accent", "lilac", "outline"] as const

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHeading id="skills-title" title="My toolkit" />
      <div className="relative mt-12">
      <Card data-perch="0.12" data-perch-max="0.8">
        <CardContent className="flex flex-col">
          {skills.map((g, i) => (
            <div key={g.group}>
              {i > 0 ? <Separator className="my-4 bg-foreground/15" /> : null}
              <div className="grid gap-3 sm:grid-cols-[13rem_1fr] sm:items-center">
                <h3 className="font-heading text-xl">{g.group}</h3>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <Badge key={s} variant={SKILL_TONE[i % SKILL_TONE.length]} className="px-3 py-1 text-sm shadow-brutal-sm">
                      {s}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
      <Sticker rotate={-12} className="-top-10 -right-4 size-20">
        <SparkleArt className="size-full" />
      </Sticker>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Contact + footer                                                    */
/* ------------------------------------------------------------------ */

export function Contact() {
  const boxRef = useRef<HTMLDivElement>(null)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      toast.success("Email copied")
      emitMochi({ type: "cheer", text: "Copied! I'll wait right here.", once: "copied" })
    } catch {
      toast.error("Couldn't copy. Select the address and copy it instead.")
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <div
        ref={boxRef}
        data-perch="0.12"
        data-perch-max="0.5"
        data-perch-say="Go on, say hi!"
        className="pattern-dots relative overflow-hidden rounded-3xl border-2 border-foreground bg-primary px-6 py-16 shadow-brutal-xl sm:px-14 sm:py-20"
        style={{ backgroundSize: "20px 20px" }}
      >
        <div className="relative z-10 max-w-2xl">
          <h2
            id="contact-title"
            className="font-heading text-5xl leading-[0.95] text-card text-stroke sm:text-7xl [text-shadow:5px_5px_0_#000]"
          >
            Let's build something reliable
          </h2>
          <p className="mt-6 max-w-[48ch] text-lg leading-relaxed font-medium">
            {profile.lookingFor} The fastest way to reach me is email.
          </p>
          <p className="mt-6 inline-block rounded-xl border-2 border-foreground bg-card px-4 py-2 font-semibold break-all shadow-brutal-sm select-all">
            {profile.email}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" variant="accent">
              <a href={`mailto:${profile.email}`}>
                <MailIcon data-icon="inline-start" />
                Email me
              </a>
            </Button>
            <Button size="lg" variant="outline" onClick={copy}>
              <CopyIcon data-icon="inline-start" />
              Copy email
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={profile.github} target="_blank" rel="noreferrer">
                <GithubIcon data-icon="inline-start" />
                GitHub
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <LinkedinIcon data-icon="inline-start" />
                LinkedIn
              </a>
            </Button>
          </div>
        </div>

        <Sticker dragWithin={boxRef} rotate={-12} className="top-8 right-8 hidden size-24 sm:block lg:right-24">
          <HeartArt className="size-full" />
        </Sticker>
        <Sticker dragWithin={boxRef} rotate={14} className="top-40 right-40 hidden size-20 lg:block">
          <BowArt className="size-full" />
        </Sticker>
        <Sticker dragWithin={boxRef} rotate={-6} className="right-10 bottom-10 hidden size-24 md:block lg:right-28">
          <DaisyArt className="size-full" />
        </Sticker>
        <Sticker dragWithin={boxRef} rotate={8} dieCut={false} className="right-56 bottom-24 hidden lg:block">
          <LabelSticker className="bg-card">say hi!</LabelSticker>
        </Sticker>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 pt-4 pb-24 text-sm font-medium sm:px-8">
      <p>
        © {YEAR} {profile.name}. Made with lots of pink.
      </p>
      <Button asChild variant="ghost" size="sm">
        <a href="#top">
          <ArrowUpIcon data-icon="inline-start" />
          Back to top
        </a>
      </Button>
    </footer>
  )
}
